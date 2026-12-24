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
// Fit the image and the live poetry layer to the same rectangle.
const stage=one('.stage',dialog);
const frame=one('.frame',stage);
const fullImg=one('img',frame);
function fitFrame(){
  if(!dialog.open || !fullImg.naturalWidth) return;
  const scale=Math.min(stage.clientWidth*(innerWidth<=760?1:.89)/fullImg.naturalWidth,stage.clientHeight*.94/fullImg.naturalHeight);
  frame.style.width=fullImg.naturalWidth*scale+'px';
  frame.style.height=fullImg.naturalHeight*scale+'px';
  frame.style.visibility='visible';
}
new ResizeObserver(fitFrame).observe(stage);
fullImg.addEventListener('load',fitFrame);
function view(n) {
  current=(n+works.length)%works.length;
  const btn=works[current], img=one('img',btn.closest('article')||btn);
  const target=one('img',dialog);
  frame.style.visibility='hidden';
  one('.poem',frame)?.remove();
  const verse=one('.poem',btn);
  if(verse)frame.append(verse.cloneNode(true));
  target.src=img.src;
  requestAnimationFrame(fitFrame);
  target.alt=img.alt;
  one('strong',dialog).textContent=btn.dataset.label;
  const reading=btn.closest('figure')?.querySelector('.reading');
  one('.rail span',dialog).textContent=btn.dataset.credit+(reading?' · '+reading.textContent.replace(' ↗',''):'');
}
works.forEach((btn,i)=>btn.onclick=()=>{view(i);dialog.showModal();fitFrame()});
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
