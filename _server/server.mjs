import http from 'node:http';
import {readFileSync} from 'node:fs';
import {timingSafeEqual, createHash} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';

if(process.env.RENDER && !process.env.ADMIN_PASSWORD) throw Error("Set ADMIN_PASSWORD in Render Environment (at least 16 characters)");
const password=process.env.ADMIN_PASSWORD || readFileSync(process.env.ADMIN_PASSWORD_FILE || '/workspace/shared/YEAR100-admin.txt','utf8').trim();
if(password.length<16) throw Error('Use a strong ADMIN_PASSWORD (16+ characters)');
const port=Number(process.env.PORT || 8090);
const publicUrl=process.env.PUBLIC_ORIGIN || process.env.RENDER_EXTERNAL_URL;
const origin=publicUrl ? new URL(publicUrl).origin : 'http://127.0.0.1:'+port;
if(publicUrl && new URL(origin).protocol!=='https:') throw Error('HTTPS required');
process.umask(0o077);
const db=new DatabaseSync(process.env.DB_PATH || ':memory:');
db.exec('CREATE TABLE IF NOT EXISTS responses (id INTEGER PRIMARY KEY, created INTEGER, data TEXT)');
function prune(){
 db.exec('DELETE FROM responses WHERE created < unixepoch()-86400');
}
prune();
setInterval(prune,60000).unref();
const load=file=>readFileSync(new URL(file,import.meta.url),'utf8');
const page=load('../index.html')
 .replace(/<!-- entry-start -->[\s\S]*?<!-- entry-end -->/,'')
 .replace('Adın kartta görünmez ve tarayıcıya kaydedilmez.','Adın kartta görünmez.')
 .replace('Seçimlerin yalnızca bu cihazda saklanır.','Seçimlerin bu cihazda saklanır.')
 .replace('<p id="message"','<div id="permission"></div><p id="message"')
 .replace('</html>','<script>'+load('consent.js')+'</script></html>');
const admin=load('viewer.html');
const hash=s=>createHash('sha256').update(s).digest();
const expected=hash('Basic '+Buffer.from('admin:'+password).toString('base64'));
http.createServer(async(req,res)=>{
 const send=(code,data='',type='text/plain')=>{
  res.writeHead(code,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer'});
  res.end(data);
 };
 try{
  if(req.method==='GET' && req.url==='/healthz')return send(200,'ok');
  if(req.method==='GET' && req.url==='/version')return send(200,'YEAR100 v4 · '+(process.env.RENDER_GIT_COMMIT || 'local').slice(0,7));
  if(req.method==='GET' && req.url==='/admin.html'){
   if(!timingSafeEqual(hash(req.headers.authorization||''),expected)){
    res.setHeader('WWW-Authenticate','Basic realm="YEAR100", charset="UTF-8"');
    return send(401);
   }
   const rows=db.prepare('SELECT data FROM responses WHERE created >= unixepoch()-86400 ORDER BY id DESC LIMIT 100').all();
   const data=JSON.stringify(rows.map(r=>JSON.parse(r.data))).replaceAll('<','\\u003c');
   return send(200,admin.replace('/*ROWS*/',()=>data),'text/html');
  }
  if(req.method==='GET' && ['/','/index.html'].includes(req.url.split('?')[0]))return send(200,page,'text/html');
  if(req.method!=='POST'||req.url!=='/responses')return send(404);
  if(req.headers.origin!==origin||req.headers['content-type']!=='application/json')return send(403);
  const size=Number(req.headers['content-length']);
  if(size>16384)return send(413);
  let raw='';
  req.setEncoding('utf8');
  for await(const part of req){
   raw+=part;
   if(Buffer.byteLength(raw)>16384)return send(413);
  }
  const {consent,name,answers}=JSON.parse(raw);
  const valid=s=>typeof s==='string'&&s.length>0&&s.length<=200;
  if(consent!==true||!valid(name)||name.length>48||!name.trim()||!Array.isArray(answers)||answers.length!==100||
     !answers.every(a=>valid(a.category)&&valid(a.question)&&typeof a.checked==='boolean'))return send(400);
  if(db.prepare('SELECT count(*) AS n FROM responses').get().n>=100)return send(429);
  const record={name,answers:answers.map(({category,question,checked})=>({category,question,checked}))};
  db.prepare('INSERT INTO responses(created,data) VALUES(unixepoch(),?)').run(JSON.stringify(record));
  send(201);
 }catch{send(400)}
}).listen(port,publicUrl?'0.0.0.0':'127.0.0.1');
