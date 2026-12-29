const q=document.querySelector('#query'), category=document.querySelector('#category');
document.querySelector('.team-controls').hidden=false;
function filterTeam(){
 const words=q.value.toLowerCase().trim().split(/\s+/);
 let n=0;
 for(const section of document.querySelectorAll('[data-team]')){
  let found=0;
  for(const card of section.querySelectorAll('.team-card')){
   const content=(card.textContent+' '+card.dataset.bio).toLowerCase();
   card.hidden=!!(category.value && category.value!==section.dataset.team)||!words.every(w=>content.includes(w));
   if(!card.hidden)found++;
  }
  section.hidden=!found;n+=found;
 }
 document.querySelector('#total').textContent=n?n+(n===1?' person':' people'):'No matches. Try a last name or clear the filters.';
}
q.addEventListener('input',filterTeam);
category.addEventListener('change',filterTeam);
document.querySelector('#reset').onclick=()=>{q.value=category.value='';filterTeam();q.focus()};
window.addEventListener('pageshow',filterTeam);filterTeam();