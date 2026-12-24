import { artists, brand, captions, dimensions, museum, shows, verses, works } from './collection.ts';

const nav = ['Exhibitions','Artists','Projects','About','Open Calls','Contact'];
const slug = (s:string)=>s.toLowerCase().replaceAll(' ','-');
export const routes = ['',...nav.map(slug),...shows.map(s=>'exhibitions/'+s.slug),...artists.map(a=>'artists/'+a.slug),'credits'];
const arrow = '<svg aria-hidden="true" width="25" height="18" viewBox="0 0 25 18" fill="none" stroke="currentColor" stroke-width="1.35"><path d="M1 9h22m-8-7 8 7-8 7"/></svg>';
const flower = `<svg aria-hidden="true" width="40" height="40" viewBox="-21 -21 42 42" fill="none" stroke="currentColor" stroke-width="1.25">${Array.from({length:8},(_,i)=>`<path transform="rotate(${i*45})" d="M0-20C-10-10 -3-4 0 0C3-4 10-10 0-20Z"/>`).join('')}<circle r="2.6" fill="currentColor"/></svg>`;
const count=(n:number)=>String(n).padStart(2,'0');
const close = '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26" stroke="currentColor" stroke-width="1.4"><path d="m4 4 18 18M22 4 4 22"/></svg>';
const viewer = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1 7V1h6m4 0h6v6m0 4v6h-6m-4 0H1v-6"/></svg>';

export function renderPage(path:string){
 const root=path?'../'.repeat(path.split('/').length):'./';
 const to=(dest='')=>root+(dest?dest+'/':'');
 const src=(k:string)=>root+'art/'+k+'.webp';
 const link=(href:string,label:string)=>`<a class="link" href="${to(href)}">${label}${arrow}</a>`;
 const size=(k:string)=>dimensions[k] ? `width="${dimensions[k][0]}" height="${dimensions[k][1]}"` : "";
 const img=(k:string,first=false)=>`<img ${size(k)} ${first?'fetchpriority="high"':'loading="lazy"'} src="${src(k)}" alt="${works[k][2]}">`;
 const logo=`<a class="logo" href="${root}" aria-label="${brand} home">${flower}${brand}</a>`;
 const links=nav.map(n=>`<a href="${to(slug(n))}" ${path.split('/')[0]===slug(n)?'aria-current="page"':''}>${n}${n==='Contact'?arrow:''}</a>`).join('');
 const header=`<header><a class="skip" href="#main">Skip to content</a>${logo}<button id="menu" aria-expanded="false" aria-controls="nav">Menu <span></span></button><nav id="nav" aria-label="Main">${links}</nav></header>`;
 const footer=`<footer><div>${logo}<span>Independent art representation<br>and exhibitions · London, UK</span></div><div class="footnav">${links}</div><div class="legal"><span>© 2026 Epoch Ltd</span><a href="${to('credits')}">Prototype · Image credits</a><a href="#top">Back to top ↑</a></div></footer>`;
 const controls=(prefix:string)=>`<div class="controls"><button aria-label="Previous ${prefix}" data-step="-1">${arrow}</button><button aria-label="Next ${prefix}" data-step="1">${arrow}</button></div>`;
 const dialog=`<dialog aria-label="Artwork viewer"><button class="close" aria-label="Close artwork">${close}</button><div class="stage"><div class="frame"><img alt=""></div></div><div class="rail"><div aria-live="polite"><strong></strong><span></span></div>${controls('artwork')}</div></dialog>`;
 const enlarge=(k:string)=>`data-art="${k}" data-label="${works[k][0]}" data-credit="${works[k][1]}${k.startsWith('m')?' · The Met, Open Access':''}" aria-label="Enlarge ${works[k][0]}"`;
 const figure=(k:string,first=false)=>`<figure><button class="enlarge" ${enlarge(k)}>${img(k,first)}<span>${viewer}</span></button><figcaption>${works[k][0]}<small>${works[k][1]} ${k.startsWith('m')?` · <a href="${museum(k)}">The Met ↗</a>`:''}</small></figcaption></figure>`;
 const plate=(k:string,i:number)=>{
   const v=verses[k];
   const print=v?`<bdi class="poem" lang="${v.lang}" dir="${v.dir}">${v.quote}</bdi>`:'';
   const credit=v?`<small class="reading">“${v.english.replace(/\.$/,'')}” · <a href="${v.url}">${v.by} ↗</a></small>`:'';
   return `<figure class="plate">
     <button class="enlarge" ${enlarge(k)}><span class="print">${img(k)}${print}</span><span class="magnify">${viewer}</span></button>
     <figcaption><div class="plate-line"><small>${count(i+1)} / 06</small><h3>${works[k][0]}</h3></div><p>${captions[k]}</p>${credit}</figcaption>
   </figure>`;
 };
 const series=(id:string)=>`<section class="essay" aria-label="Six works">
    <div class="essay-title"><h2>Visual essay</h2><small>Six AI-generated studies</small></div>
    <div class="plates ${id}">${Array.from({length:6},(_,i)=>plate(id+'-'+(i+1),i)).join('')}</div>
 </section>`;
 const label=(s:string)=>`<span class="label">${s}</span>`;
 const intro=(k:string,t:string,d:string)=>`<div class="intro">${label(k)}<h1>${t}</h1><p>${d}</p></div>`;
 const section=(title:string,body:string)=>`<section class="pair"><h2>${title}</h2><div>${body}</div></section>`;
 const cards=`<div class="cards">${shows.map((s,i)=>`<a class="card" href="${to('exhibitions/'+s.slug)}"><div>${img(s.art)}</div><small>Study ${count(i+1)} &nbsp; / &nbsp; ${s.focus}</small><h3>${s.title}${arrow}</h3></a>`).join('')}</div>`;
 const showcase=`<section class="hero" aria-roledescription="carousel" aria-label="Featured exhibitions"><h1 class="sr">Featured exhibitions</h1>
 ${shows.map((s,i)=>`<article class="slide" ${i?'inert aria-hidden="true"':'data-active'}><img class="back" src="${src(s.art)}" alt="${works[s.art][2]}" ${!i?'fetchpriority="high"':'fetchpriority="low"'}><div class="hero-copy">${label('Featured exhibition')}<h2>${s.top}<br><em>${s.bottom}</em></h2><p>${s.theme}</p><a class="cta" href="${to('exhibitions/'+s.slug)}">Explore exhibition ${arrow}</a></div><button class="full" ${enlarge(s.art)}>${viewer}</button></article>`).join('')}
 <div class="stepper">${controls('exhibition')}<div class="progress" style="--total:${shows.length}" aria-live="polite"><span>01</span><i></i>${count(shows.length)}</div></div></section>`;
 const about=`<div class="agency"><div class="kicker">${flower} The agency</div><div><h2>${brand} is an independent art representation and exhibition agency based in London, working with artists across the Middle East and South Asia.</h2>${link('about','About the agency')}</div></div>`;
 const projectCopy=section('Commissions','<p>Ten cities, one question. What place would you still recognise if its landmarks disappeared? This proposed commission invites ten artists to respond in their own medium, from a painted detail of a doorway to a photograph of the morning light.</p>'+link('open-calls','View sample brief'))+
 section('Gallery partnerships','<p>A host gallery brings a room and its local audience. We bring the exhibition proposal, work with the artists on selection and coordinate transport, installation and the exhibition text. The room study below imagines how a small group of manuscript paintings might share a wall.</p>'+figure('gallery'))+
 section('Art fairs','<p>For each fair, we select a group of works that can hold a conversation across a single stand. Where the organiser permits it, we attend on behalf of artists who cannot travel and follow up on their behalf after the fair.</p>'+link('contact','Discuss a project'));
 const study=shows.find(s=>'exhibitions/'+s.slug===path);
 const artist=artists.find(a=>'artists/'+a.slug===path);
 let title=study?.title||artist?.name||nav.find(n=>slug(n)===path)||'Image credits';
 let content='';
 if(path===''){
   title='Artist representation and exhibitions in London';
   content=showcase+`<div class="wrap">${about}<section class="programme"><div class="row"><h2>Exhibition studies</h2>${link('exhibitions','All exhibitions')}</div>${cards}</section><section class="split">${figure('gallery')}<div>${label('Projects')}<h2>A gallery in motion</h2><p>We work with artists and partner venues to take an idea from the first studio conversation to the exhibition floor. Each project finds its own home.</p>${link('projects','Explore projects')}</div></section></div>`;
 }else if(study){
   const next=shows[(shows.indexOf(study)+1)%shows.length];
   content=`<div class="wrap">${intro('Exhibition concept · '+count(shows.indexOf(study)+1),study.title,study.theme)}${figure(study.art,true)}${section('Curatorial note','<p>'+study.note+'</p><p>'+study.story+'</p>')}${series(study.series)}${study.works.length?`<section class="programme"><h2>Works in dialogue</h2><p>Museum references for a proposed exhibition. No loans or participation are implied.</p><div class="grid">${study.works.map(k=>figure(k)).join('')}</div></section>`:''}<div class="next">${link('exhibitions','All exhibitions')}${link('exhibitions/'+next.slug,'Next · '+next.title)}</div></div>`;
 }else if(artist){
   const s=shows.find(s=>s.works.includes(artist.art))!;
   content=`<div class="wrap"><div class="split bio"><div>${label('Historical reference')}<h1>${artist.name}</h1><small>${artist.place} · ${artist.period}</small><p>${artist.text}</p>${link('exhibitions/'+s.slug,s.title)}</div>${figure(artist.art,true)}</div><div class="next">${link('artists','All artists')}${link('credits','Sources and credits')}</div></div>`;
 }else{
   const pages:Record<string,string>={
   exhibitions:intro('Programme','Exhibitions','Five curatorial studies for future shows. Each pairs a visual essay of six new images with a different way of looking at place, pattern or identity.')+cards,
   artists:intro('Research index','Artists','Historical artists whose work informs our exhibition studies. These profiles are for research and do not imply representation.')+`<div class="index">${artists.map(a=>`<a href="${to('artists/'+a.slug)}"><div>${img(a.art)}</div><h2>${a.name}</h2><span>${a.place} · ${a.period}</span>${arrow}</a>`).join('')}</div>`,
   projects:intro('The agency','Projects','A project can begin with a single work, an invitation from a gallery or a question shared by artists in different cities.')+projectCopy,
   about:intro('London · United Kingdom','About the agency',brand+' represents artists internationally and produces exhibitions with partner venues across the UK and Europe.')+figure('gallery',true)+
    section('Our purpose','<p>We want artists to be able to take part in an exhibition even when they cannot travel to it. We seek out suitable opportunities, prepare proposals and represent artists in person where the venue allows.</p><p>Our first connections are in the Middle East and South Asia. We welcome work from other places and across traditional and contemporary practices.</p>')+
    section('A nomadic gallery','<p>Each exhibition starts with the work. We might build a solo show around a single body of paintings, invite several artists to respond to a brief or bring two works into a new conversation at an art fair.</p><p>We choose the space for each project and take care of the details, from transport and installation to the introductions that follow the show.</p>'+link('projects','How we work'))+
    section('Our outlook','<p>We want geography and access to established networks to matter less in deciding whose work gets seen. Our aim is to build lasting relationships between independent artists, galleries and audiences.</p><p>Art Deal is the working name of a project by Epoch Ltd. This site previews its proposed programme.</p>'+link('contact','Contact')),
   'open-calls':intro('Sample brief · Applications closed','Open calls','This example shows how an invitation to artists could work. There is no live call or submission deadline.')+
    section('Ten cities','<p>Which place would you recognise without its landmarks? Choose a detail of your city that a visitor might overlook. Respond with a single work in a medium of your choice.</p><p>The proposed group exhibition would bring together ten perspectives, one from each participating city.</p>')+
    section('Artist proposals','<p>A future application would ask for a short account of your idea, examples of your work and any practical requirements for showing it. The published call would set out funding, rights, transport and selection arrangements before applications open.</p><button disabled class="inactive">Submissions closed</button>'),
   contact:intro('London · United Kingdom','Contact','This is a public prototype. Enquiries and applications are closed. No personal details are collected through this page.')+
    section('Artists','<p>For future representation enquiries, a portfolio link, a short introduction and the location of your work will help us understand what you would like to show.</p>'+link('open-calls','Open calls'))+
    section('Galleries and fairs','<p>For a collaboration or guest curation enquiry, useful starting points include your programme, the dates, the space and the audience you hope to reach.</p>'+link('projects','Project formats'))+
    section('General enquiries','<p>For press, research and collector enquiries, please include the artist or exhibition title. We will publish contact details when the agency launches.</p><button disabled class="inactive">Enquiries closed</button>'),
   credits:intro('Public prototype','Image credits','Exhibition ideas and installation views are illustrative. The agency makes no claim to represent these historical artists, hold the works or offer them for sale.')+
    section('The Met','<p>Public-domain images from The Metropolitan Museum of Art, New York, released under CC0 through its <a href="https://www.metmuseum.org/hubs/open-access">Open Access programme</a>.</p>'+Object.keys(works).filter(k=>k.startsWith('m')).map(k=>`<p><a href="${museum(k)}">${works[k][0]} ↗</a><small>${works[k][1]}</small></p>`).join(''))+
    section('Visual studies','<p>The five covers, thirty works in the visual essays and gallery interior are AI-generated illustrations for this prototype, made with OpenAI. The scenes, characters and exhibitions are imagined. The museum images above remain separate historical references.</p>')+
    section('Poetry in the prints','<p>Short excerpts appear in their original scripts. The English readings here are our own. Follow each poet’s name to read the source.</p>'+Object.entries(verses).map(([k,v])=>`<p><bdi lang="${v.lang}" dir="${v.dir}">${v.quote}</bdi><small>${v.english}</small><small><a href="${v.url}">${v.by} ↗</a> · ${v.title} · ${works[k][0]}</small></p>`).join(''))};
   content='<div class="wrap inner">'+pages[path]+'</div>';
 }
 return `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} — ${brand}</title>
<meta name="description" content="Independent art representation and exhibition studies in London, with a focus on the Middle East and South Asia."><meta name="robots" content="noindex"><meta name="theme-color" content="#f8f6f0"><link rel="icon" href="${root}mark.svg"><link rel="stylesheet" href="${root}style.css"><script defer src="${root}interact.js"></script></head>
<body id="top">${header}<main id="main">${content}</main>${footer}${dialog}</body></html>`;
}
