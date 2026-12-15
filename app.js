// Open the relevant case when following a capability link or a shared URL.
function revealCase(){
  const id=location.hash.slice(1);
  if(!id.startsWith('case-')) return;
  const item=document.getElementById(id);
  if(item instanceof HTMLDetailsElement) item.open=true;
}
window.addEventListener('hashchange',revealCase);
document.querySelectorAll('.evidence-link').forEach(link=>link.addEventListener('click',()=>{
  const item=document.getElementById(link.hash.slice(1));
  if(item instanceof HTMLDetailsElement) item.open=true;
}));
revealCase();
