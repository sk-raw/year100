const permission = $('permission');
permission.innerHTML = `
<style>
#entry{width:min(440px,92vw);padding:24px;border:1px solid #656080;border-radius:22px;background:#1e1e32;color:#faf7ff}
#entry::backdrop{background:#090913da}
#entry h2{margin:12px 0;font-size:24px}
#entry p{font-size:15px;color:#d4d1e6}
#entry button{width:100%;margin-top:10px;background:#cfbaff;color:#18132a}
#preference{padding:10px 12px;margin-bottom:12px;font-size:13px}
</style>
<dialog id="entry" aria-labelledby="entryTitle" aria-describedby="entryInfo">
 <small>YEAR100 / 2026</small>
 <h2 id="entryTitle">Başlamadan önce</h2>
 <p id="entryInfo">Mezuniyet projesine katılmak ister misin? İzin verirsen bu sayfada indirme veya paylaşma düğmesine her bastığında adın ve 100 yanıtın otomatik olarak YEAR100 yöneticisine gönderilir. Test kayıtları en fazla 24 saat tutulur.</p>
 <p>Tercihini sonuç kartından değiştirebilirsin.</p>
 <button id="join">İzin ver ve katıl</button>
 <button id="privateMode" autofocus>Yanıt göndermeden devam et</button>
</dialog>
<button id="preference" aria-haspopup="dialog"></button>
<div role="status"></div>`;
const dialog = $('entry');
const notice = permission.querySelector('[role=status]');
let approved = false;
function choose(value){
 approved = value;
 $('preference').textContent = 'Yöneticiye gönderim ' + (value ? 'açık' : 'kapalı') + ' · Değiştir';
 notice.textContent = '';
 dialog.close();
}
dialog.oncancel = event => event.preventDefault();
$('join').onclick = () => choose(true);
$('privateMode').onclick = () => choose(false);
$('preference').onclick = () => dialog.showModal();
function startSession(){
 approved = false;
 if(!dialog.open) dialog.showModal();
}
window.addEventListener('pageshow',startSession);
$('reset').addEventListener('click',()=>{if(!field.value)startSession()});
for(const id of ['download','share']){
 $(id).addEventListener('click',()=>{
  if(approved && !dialog.open && validName()) submitApproved();
 });
}
async function submitApproved(){
 const answers=groups.flatMap((g,i)=>g.items.map((question,j)=>({
  category:g.name,question,checked:selected.has(i+'-'+j)
 })));
 notice.textContent='Gönderiliyor…';
 try{
  const response=await fetch('/responses',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({name:field.value.trim(),answers,consent:true})});
  if(response.status!==201)throw Error();
  notice.textContent='Yanıtların gönderildi.';
  setTimeout(()=>{if(notice.textContent==='Yanıtların gönderildi.')notice.textContent=''},3000);
 }catch{notice.textContent='Yanıtların gönderilemedi.'}
}
