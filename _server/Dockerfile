FROM node:24-alpine
USER node
EXPOSE 8090
# Retire the old service without leaving the response collector running.
CMD ["node","-e","require('node:http').createServer((req,res)=>{res.setHeader('Referrer-Policy','no-referrer');if(req.url==='/healthz')return res.end('ok');if(['GET','HEAD'].includes(req.method)&&['/','/index.html'].includes(req.url.split('?')[0]))res.writeHead(302,{Location:'https://year100.vercel.app/'});else res.writeHead(410);res.end()}).listen(Number(process.env.PORT||8090),'0.0.0.0')"]
