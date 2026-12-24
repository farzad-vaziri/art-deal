const one = (selector, root = document) => root.querySelector(selector);
const menu = one('#menu');
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open));
  one('header').classList.toggle('open',open);
}
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && one('header.open')) { toggle(false); menu.focus(); }
});
document.addEventListener('click', e => { if (!e.target.closest('header')) toggle(false); });
one('header').addEventListener('focusout', e=>{if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) toggle(false)});

function stepControls(parent, move) {
  for(const button of parent.querySelectorAll('[data-step]')) button.onclick=()=>move(Number(button.dataset.step));
  let start;
  parent.addEventListener('touchstart', e=>{ start=e.touches.length===1 ? e.touches[0] : null },{passive:true});
  parent.addEventListener('touchend', e=>{
    if(!start || e.touches.length) return;
    const dx=start.clientX-e.changedTouches[0].clientX;
    if(Math.abs(dx)>60 && Math.abs(dx)>2*Math.abs(start.clientY-e.changedTouches[0].clientY)) move(Math.sign(dx));
    start=null;
  });
}
const hero=one('.hero'), dialog=one('dialog');
const slides=[...document.querySelectorAll('.slide')];
let slide=0;
function select(n) {
  slide=(n+slides.length)%slides.length;
  slides.forEach((s,i)=>{
    s.inert=i!==slide;
    s.setAttribute('aria-hidden',String(i!==slide));
    s.toggleAttribute('data-active',i===slide);
  });
  one('.progress span').textContent=String(slide+1).padStart(2,'0');
  one('.progress').style.setProperty('--pos',slide);
}
if(hero) stepControls(hero,delta=>select(slide+delta));
const works=[...document.querySelectorAll('[data-art]')];
let current=0;
function view(n) {
  current=(n+works.length)%works.length;
  const btn=works[current], img=one('img',btn.closest('article')||btn);
  const target=one('img',dialog);
  target.src=img.src;
  target.alt=img.alt;
  one('strong',dialog).textContent=btn.dataset.label;
  one('.rail span',dialog).textContent=btn.dataset.credit;
}
works.forEach((btn,i)=>btn.onclick=()=>{view(i);dialog.showModal()});
if(works.length<2) one('.controls',dialog).hidden=true;
stepControls(dialog,delta=>view(current+delta));
one('.close',dialog).onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target.matches('dialog,.stage'))dialog.close()};
document.addEventListener('keydown', e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey) return;
 const dir=e.key==='ArrowRight'?1:-1;
 if(dialog.open) view(current+dir);
 else if(hero && hero.getBoundingClientRect().bottom>0){
   const focused=document.activeElement.closest('.slide');
   select(slide+dir);
   if(focused) one('.cta',slides[slide]).focus({preventScroll:true});
 }
});
