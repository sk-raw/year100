const permission=document.getElementById('permission');
permission.innerHTML=`
<dialog aria-labelledby="choiceTitle" aria-describedby="choiceInfo"
 style="width:min(390px,92vw);color:white;background:#1e1e32;border:1px solid #696384;border-radius:22px;padding:24px">
 <h2 id="choiceTitle">Yanıtlarını da göndermek ister misin?</h2>
 <p id="choiceInfo">İstersen adın ve 100 yanıtın YEAR100 yöneticisine gönderilir. Kayıtlar en fazla 24 saat tutulur.</p>
 <div style="display:grid;gap:10px">
  <button type="button" id="onlyAction"></button>
  <button type="button" id="withAnswers"></button>
  <button type="button" id="cancelAction">Vazgeç</button>
 </div>
</dialog>
<div role="status"></div>`;
const dialog=permission.querySelector('dialog');
const notice=permission.querySelector('[role=status]');
$('cancelAction').onclick=()=>dialog.close();
for(const [id,verb] of [['download','İndir'],['share','Paylaş']]){
 const action=$(id).onclick;
 $(id).onclick=()=>{
  if(!validName())return;
  notice.textContent='';
  $('onlyAction').textContent='Yalnızca '+verb.toLocaleLowerCase('tr');
  $('withAnswers').textContent=verb+' ve yöneticiye gönder';
  $('onlyAction').onclick=()=>{
   dialog.close();
   action();
  };
  $('withAnswers').onclick=()=>{
   if(!dialog.open)return;
   dialog.close();
   if(!validName())return;
   action();
   submitApproved();
  };
  dialog.showModal();
 };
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
