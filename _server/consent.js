const permission=document.getElementById('permission');
permission.innerHTML='<label><input type="checkbox" autocomplete="off">Story kartını indirirken veya sonucu paylaşırken adımın ve 100 yanıtımın YEAR100 yöneticisine otomatik gönderilmesine izin veriyorum. İsteğe bağlıdır. Test kayıtları en fazla 24 saat tutulur.</label><p role="status"></p>';
const optIn=permission.querySelector('input');
const notice=permission.querySelector('p');
function resetConsent(){optIn.checked=false;notice.textContent=''}
resetConsent();
window.addEventListener('pageshow',resetConsent);
field.addEventListener('input',resetConsent);
$('reset').addEventListener('click',resetConsent);
async function submitApproved(){
 if(!optIn.checked||!validName())return;
 optIn.checked=false;
 const answers=groups.flatMap((g,i)=>g.items.map((question,j)=>({
  category:g.name,question,checked:selected.has(i+'-'+j)
 })));
 notice.textContent='Gönderiliyor…';
 try{
  const response=await fetch('/responses',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({name:field.value.trim(),answers,consent:true})});
  if(response.status!==201)throw Error();
  notice.textContent='Yanıtların yöneticiye gönderildi.';
 }catch{notice.textContent='Yanıtların gönderilemedi.'}
}
for(const id of ['download','share'])$(id).addEventListener('click',submitApproved);
