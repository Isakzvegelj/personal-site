(()=>{
'use strict';
'use strict';
const urls={"adora": "https://www.adorabled.com/", "pomona": "https://villa-pomona-bled.com/", "isak": "https://isakzvegelj.com/", "gallery": "https://gallerybled.com/", "maxis": "https://maxisbled.com/", "breakfast": "https://adorabreakfast.com/", "zakistar": "https://try.zakistar.com/"};
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)],stage=$('#stage'),urlFor=name=>'/design26/photos/'+(name.includes('.')?name:name+'.webp'),num=n=>String(n).padStart(2,'0');
const titles={adora:'Villa Adora',pomona:'Villa Pomona',isak:'Isak Žvegelj',gallery:'Galerija Omerzel',maxis:'Maxis Penthouse'};
const key='isak',live=urls[key],siteName=titles[key];
const routes={
 adora:{hotel:'The hotel',rooms:'Rooms & suites',dining:'Dining',events:'Private stays',contact:'Contact'},
 pomona:{bedrooms:'Stays',garden:'Pool & sauna',gallery:'Gallery',visit:'Location',contact:'Contact'},
 isak:{ai:'AI development',about:'About',results:'Rowing',projects:'Websites',contact:'Work with me'},
 gallery:{collection:'Collection',about:'About',visit:'Plan a visit',contact:'Contact'},
 maxis:{'stay-info':'Apartment',gallery:'Gallery',reviews:'Reviews',visit:'Bled guide',book:'Check dates'}
}[key];
const purposes={adora:'Plan a stay',pomona:'Plan a stay',isak:'Work with me',gallery:'Collection',maxis:'Check dates'};
const addresses={adora:['Cesta svobode 35','evita.vilebled@gmail.com','+386 51 603 858'],pomona:['Črtomirova ulica 2','info@villa-pomona-bled.com'],gallery:['Cesta svobode 19','info@gallerybled.com','+386 40 855 755'],maxis:['Prešernova cesta 15','info@maxisbled.com']};
document.body.dataset.site=key;
stage.classList.add(key);

const paths={
 arrow:'M3 12h18m-7-7 7 7-7 7',north:'M5 19 19 5M6 5h13v13',left:'M21 12H3m7-7-7 7 7 7',
 down:'M12 3v18m-7-7 7 7 7-7',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 sun:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8',
 zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 waves:'M2 11Q4 8 7 11T12 11T17 11T22 11 M2 16Q4 13 7 16T12 16T17 16T22 16',
 tick:'M4 12l5 5L20 6',
 pin:'M19 10c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 14 0ZM12 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5',
 bed:'M2 20V6m0 11h20v3m0-4v-3a3 3 0 0 0-3-3H11v7M6.5 9a2 2 0 1 0 0 4 2 2 0 1 0 0-4',
 car:'M3 18v2m18-2v2M2 17v-6l3-6h14l3 6v6H2Zm0-6h20M6 14h2m8 0h2',
 guests:'M9 4a3 3 0 1 1 0 6 3 3 0 1 1 0-6M2 20c0-9 14-9 14 0m0-16c4 0 4 6 0 6m2 4q4 1 4 6',
 clock:'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20m0 4v6l4 2'
};
function ico(name){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'}
function link(url,label,cls=''){if(url.startsWith(live)&&url!==live&&['cta','under','inline'].includes(cls)) return heroLink(url,label,cls);return '<a target="_blank" rel="noopener noreferrer" href="'+url+'" class="'+cls+'">'+label+'</a>'}
const el=(tag,cls,contents)=>'<'+tag+' class="'+cls+'">'+contents+'</'+tag+'>';
const div=(cls,c)=>el('div',cls,c), pic=(src,alt,cls='')=>'<img src="'+urlFor(src)+'" alt="'+alt+'" class="'+cls+'">';
const label=s=>el('p','eyebrow',s), title=s=>el('h1','title',s), body=s=>el('p','body',s);
const cta=(href,txt)=>link(href,txt+ico('arrow'),'cta');
function masthead(brand,nav){return el('header','mast',div('brand',brand)+el('nav','',nav.map(([text,href])=>link(href,text)).join('')))}
function controls(len){return div('arrows','<button data-dir="-1" aria-label="Previous view">'+ico('left')+'</button><span><b data-index>01</b> / '+num(len)+'</span><button data-dir="1" aria-label="Next view">'+ico('arrow')+'</button>')}
function pick(opts,cls='tabs'){return div(cls,opts.map((t,i)=>'<button data-idx="'+i+'" aria-pressed="'+(i===0)+'" '+(i===1?'':'')+'>'+t+'</button>').join(''))}
function status(cls=''){return '<div class="status '+cls+'" aria-live="polite" aria-atomic="true"></div>'}
function visual(cls=''){return div('visual '+cls,'')}
function appear(elem,html){
 elem.innerHTML=div('fresh',html)
}
function changeImage(src,alt){
 const frame=stage.querySelector('.visual');
 if(!frame||frame.dataset.last===src)return;
 const image=new Image();image.alt=alt;image.src=urlFor(src);frame.dataset.last=src;
 const old=frame.querySelector('img:last-of-type');
 if(!old){frame.append(image);return}
 image.decode().catch(()=>{}).then(()=>{
  if(!frame.isConnected||frame.dataset.last!==src)return;
  frame.replaceChildren(old,image);
  old.alt='';image.className='incoming';
  setTimeout(()=>{if(image===frame.lastElementChild)old.remove()},850);
 });
}
function sequence(rows,update){
 let active=0;
 const draw=next=>{
  const n=rows.length;active=(next+n)%n;
  stage.querySelectorAll('[data-idx]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.idx===active)));
  stage.querySelectorAll('[data-index]').forEach(x=>x.textContent=num(active+1));
  stage.style.setProperty('--pos',active);
  stage.style.setProperty('--progress',((active+1)/n*100)+'%');
  stage.dataset.slide=active;update(rows[active],active)
 };
 stage.querySelectorAll('[data-dir],[data-idx]').forEach(x=>x.onclick=()=>draw(x.dataset.dir?active+Number(x.dataset.dir):Number(x.dataset.idx)));
 let touch;
 const frame=stage.querySelector('.visual');
 if(frame){
  frame.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  frame.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)draw(active+(dx<0?1:-1));touch=null},{passive:true});
 }
 draw(0);return draw
}
paths.moon='M20.7 14.35A9 9 0 0 1 9.65 3.3a9 9 0 1 0 11.05 11.05Z';
const modeControl=()=>action('mode','','modeKey','moon','aria-label="Night mode" aria-pressed="false"');
function syncMode(){
 document.dispatchEvent(new Event('themechange'));updateOptions();
 const dark=document.documentElement.dataset.mode==='dark';
 all('.modeKey').forEach(btn=>{btn.innerHTML=ico(dark?'sun':'moon');btn.title='Switch to '+(dark?'day':'night')+' mode';btn.setAttribute('aria-pressed',String(dark))})
}
function changeMode(){
 explicitMode=document.documentElement.dataset.mode==='dark'?'light':'dark';
 document.documentElement.dataset.mode=explicitMode;
 try{localStorage.setItem(preference,explicitMode)}catch{}
 syncMode()
}
deviceDark.addEventListener?.('change',()=>{document.documentElement.dataset.mode=preferredTheme();syncMode()});
function refine(){
 if(tucked()){
   all('.mast .menuToggle,#dock .menuToggle').forEach(b=>{b.innerHTML='<span>Menu</span>'+ico('menu');b.title='Menu and appearance';b.setAttribute('aria-label','Open menu and appearance settings')});
   if(!$('.fine [data-act=appearance]'))$('.fine').insertAdjacentHTML('beforeend',action('appearance','Appearance','line',''));
 }else all('.mast .menuToggle,#dock .menuToggle').forEach(n=>n.insertAdjacentHTML('beforebegin',modeControl()));
 if(key==='adora'||key==='pomona'){
  collections.house=[['adora-house','Villa Adora and Bled Castle'],['shore19.jpg','The villa on the shore'],['shore65.jpg','On the balcony'],['afternoon','By the water']];
  collections.pomHero=[['villa01.jpg','The villa and the pool'],['pomona-pool-house','Inside the Pool House'],['pomona-whole','The private garden and pool']];
  const launch=action('openPhoto','','inspect','zoom','aria-label="View photographs"');
  if(key==='adora')$('.foot').insertAdjacentHTML('afterbegin',launch);
  else{$('.scene').insertAdjacentHTML('beforeend',launch);$('.stamp').remove()}
 }
}
function aiStory(){
 paths.play='M7 4l13 8L7 20Z';
 const traces=Array.from({length:26},(_,j)=>{
  const t=j/25,y=56+t*128;
  return `<path d="M-10 ${y} C94 ${y+40} 158 ${205-215*t} 255 ${125-65*t} S388 ${225-146*t} 471 ${126-83*t} S580 ${52+108*t} 668 ${50+98*t}"/>`
 }).join('');
 const motif=`<svg class="studyMark" viewBox="0 0 640 230" aria-hidden="true">${traces}</svg>`;
 return section('ai','wrap aiLab',div('aiIntro',intro('01  /  AI development','From Penn <i>to Bled.</i>','How do we learn from just a few examples? Computational cognitive science brings together psychology and computer science to study questions like this.')+copy('I graduated from Penn in 2025 with a degree in this field. Today I work as an AI developer in Bled.')+div('actions',inquire('AI project','Discuss an AI project','solid')+action('learnWave','Try a model','line','play')))+div('study',kicker('Philadelphia  /  Class of 2025')+motif+el('h3','','University <i>of</i><br>Pennsylvania')+copy('Penn is one of eight Ivy League universities. Its engineers built ENIAC, one of the first general-purpose electronic computers.')+ext('https://www.upenn.edu/about/history','Penn’s history')))
}

// A small kernel ridge regressor. Training and evaluation stay in the page.
function learnWave(){
 const signal=x=>0.62*Math.sin(2*Math.PI*x+.1)+.26*Math.sin(6*Math.PI*x-.4)+.14*Math.sin(10*Math.PI*x+.6);
 const kernel=(x,y)=>Math.exp(-((x-y)*(x-y))/.019);
 function fit(xs){
  const n=xs.length;
  const a=xs.map((x,i)=>[...xs.map((y,j)=>kernel(x,y)+(i===j?.001:0)),signal(x)]);
  // The regularized Gaussian Gram matrix is positive definite.
  for(let i=0;i<n;i++){
   const pivot=a[i][i];
   for(let j=i;j<=n;j++)a[i][j]/=pivot;
   for(let r=0;r<n;r++){
    if(r===i)continue;
    const factor=a[r][i];
    for(let j=i;j<=n;j++)a[r][j]-=factor*a[i][j]
   }
  }
  return x=>xs.reduce((v,s,i)=>v+kernel(s,x)*a[i][n],0)
 }
 const pts=Array.from({length:201},(_,i)=>i/200);
 const path=ys=>ys.map((v,i)=>(i?'L':'M')+(16+i*3)+' '+(132-112*v).toFixed(2)).join('');
 const graph=`<div class="waveArea"><svg viewBox="0 0 632 264" role="img" aria-label="The model’s solid curve compared with a dashed target wave and training examples drawn as dots.">
 <path class="gridline" d="M16 66H616M16 132H616M16 198H616M166 12V252M316 12V252M466 12V252"/>
 <path class="source" d="${path(pts.map(signal))}"/><path id="fit"/><g id="dots"></g></svg>
 <div class="waveKey"><span>Target</span><span>Model</span><span>Examples</span></div></div>`;
 const buttons=div('modelSteps',[4,7,13].map(n=>'<button type="button" value="'+n+'">'+n+' points</button>').join(''));
 show(kicker('Interactive illustration')+modalTitle('Learning a <i>wave.</i>')+copy('A model sees a handful of points on a wave and predicts the curve between them. Give it more points to see how its prediction changes.')+graph+buttons+'<p class="metric" aria-live="polite"></p>'+note('The model uses kernel ridge regression on a generated wave. Error is measured at 120 other points.'),'learning');
 let prev=pts.map(()=>0),raf;
 function run(n){
  cancelAnimationFrame(raf);
  const xs=Array.from({length:n},(_,i)=>i/(n-1)),model=fit(xs);
  const pred=pts.map(model),from=prev.slice(),start=performance.now();
  const test=Array.from({length:120},(_,i)=>(i+.5)/120);
  const error=test.reduce((s,x)=>s+Math.abs(model(x)-signal(x)),0)/test.length;
  all('.modelSteps button').forEach(t=>t.setAttribute('aria-pressed',String(+t.value===n)));
  $('#dots').innerHTML=xs.map(x=>`<circle cx="${16+600*x}" cy="${132-112*signal(x)}" r="7"/>`).join('');
  $('.metric').textContent='Mean absolute error · '+error.toFixed(3);
  const line=$('#fit'),instant=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function paint(now){
   if(!line.isConnected)return;
   const t=instant?1:Math.min(1,Math.max(0,(now-start)/650)),s=t*t*(3-2*t);
   prev=pred.map((v,i)=>from[i]+s*(v-from[i]));
   line.setAttribute('d',path(prev));
   if(t<1)raf=requestAnimationFrame(paint)
  }
  paint(start)
 }
 all('.modelSteps button').forEach(t=>t.onclick=()=>run(Number(t.value)));run(4)
}

const logoA='Villa Adora';
const templates={};
function build(id){stage.replaceChildren();stage.removeAttribute('style');templates[id](urls[id])}
templates.isak=u=>{
 const paths=[
 ['AI development','AI developer & Olympic rower','I’m an AI developer based in Bled, Slovenia. I studied computational cognitive science at the University of Pennsylvania.','AI & education','ai','Rowing results','results'],
 ['Rowing','Slovenian Olympic rower','I raced the single sculls in Paris in 2024. On the erg, my bests are 5:49 for 2 km and 18:47 for 6 km.','Race results','results','Sponsorship','sponsorship'],
 ['Websites','Web developer in Bled','I build websites for hotels and independent brands, from room selection to direct booking.','Selected work','projects','Start a project','website-project']
 ];
 stage.innerHTML=masthead('I<span>Ž</span>',[])+div('split',div('copyblock',label('AI developer & Olympic rower')+title('Isak<br><i>Žvegelj</i>')+pick(paths.map(r=>r[0]))+status())+div('portrait',pic('isak-rowing','Isak Žvegelj rowing on the lake in a Slovenian racing kit')+div('photo-caption','<span>Slovenia &nbsp; / &nbsp; Single sculls</span>')));
 sequence(paths,([section,kicker,p,primary,a,secondary,b])=>appear($('.status'),body(p)+div('actions',cta(u+'#'+a,primary)+link(u+'#'+b,secondary,'under'))))
};

paths.close='M5 5l14 14M19 5 5 19';paths.menu='M2 8h20M2 16h20';paths.up='M12 21V3m-7 7 7-7 7 7';paths.save='M5 21V3h14v18l-7-5Z';
const pages={},collections={},modal=$('#modal'),panel=$('#panel');
const local=(id,t,c='')=>`<a href="#${id}" class="${c}">${t}</a>`;
const ext=(url,t,c='line')=>link(url,t+ico('north'),c);
const action=(cmd,t,c='line',icon='arrow',extra='')=>`<button class="${c}" data-act="${cmd}" ${extra}>${t}${icon?ico(icon):''}</button>`;
const img=(name,alt='',cls='')=>`<img loading="lazy" decoding="async" class="${cls}" src="${urlFor(name)}" alt="${alt}">`;
const kicker=t=>el('p','kicker',t),copy=t=>el('p','prose',t),intro=(sub,t,s='')=>div('intro',kicker(sub)+el('h2','display',t)+(s?copy(s):''));
const section=(id,c,s)=>`<section class="${c}" id="${id}">${s}</section>`;
const tabs=(id,opts)=>`<div class="filter" id="${id}" role="group" aria-label="Filter by ${id}">${opts.map((t,i)=>`<button aria-pressed="${i===0}" data-filter="${id}" data-i="${i}">${t}</button>`).join('')}</div>`;
const row=(a,b)=>`<div class="item"><dt>${a}</dt><dd>${b}</dd></div>`;
const list=pairs=>el('dl','detailList',pairs.map(v=>row(...v)).join(''));
const faq=items=>section('faq','wrap faq',intro('Before you arrive','Good to <i>know.</i>')+div('answers',items.map(([q,a])=>`<details><summary>${q}${ico('plus')}</summary>${copy(a)}</details>`).join('')));
const note=t=>el('p','small',t);
const menus=()=>Object.entries(routes).map(([k,t])=>local(k,t)).join('');
const menuToggle=action('menu',ico('menu'),'menuToggle','', 'aria-label="Open menu"');
const findUs=()=>ext('https://maps.google.com/?q='+encodeURIComponent(addresses[key][0]+', Bled, Slovenia'),'Directions');
const inquire=(subject,t='Enquire',c='line')=>action('draft',t,c,'arrow','data-subject="'+subject+'"');
const strip=(id,photos,limit=photos.length)=>{collections[id]=photos;return div('strip',photos.slice(0,limit).map(([file,t],i)=>action('photos',img(file,t)+`<span>${i===limit-1&&photos.length>limit?'View all '+photos.length+' photos':t}${ico('zoom')}</span>`,'shot','','data-set="'+id+'" data-at="'+i+'"')).join(''))};
const contact=(heading,subject,desc='')=>{
 let [street,mail,tel]=addresses[key];
 return section('contact','wrap contact',div('reach',intro('Contact',heading,desc)+inquire(subject,'Prepare an enquiry','solid'))+div('address',kicker('Bled · Slovenia')+el('h3','',street+'<br>4260 Bled')+findUs()+div('ways',`<a href="mailto:${mail}">${mail}</a>`+(tel?`<a href="tel:${tel.replaceAll(' ','')}">${tel}</a>`:''))))};
const modalTitle=t=>`<h2 class="display" id="modalHeading">${t}</h2>`;
function show(html,type=''){
 modal.className=type;panel.innerHTML=html;modal.scrollTop=0;
 if(!modal.open)modal.showModal();else $('#close').focus({preventScroll:true})
}
function openMenu(){appearanceMenu()}
function draft(subject){
 const ai=subject==='AI project',sport=key==='isak',hotel=key==='adora'||key==='pomona'||key==='maxis',visit=key==='gallery'&&!subject.startsWith('GO-');
 const prompt=ai?'An AI development brief':sport?(subject==='Sponsorship'?'My brand, partnership goals and timing':'My current website, goals, budget and launch date'):hotel?'My dates, number of guests and any questions':visit?'Preferred day and time':'Questions about the work or a viewing';
 const base=sport?'Hello Isak,':key==='gallery'?'Hello Anton,':'Hello '+siteName+',';
 const ask=ai?'I’d like to explore an AI project.':sport?(subject==='Sponsorship'?'I’d like to discuss a sponsorship and see your partnership deck.':'I’d like to discuss a website project.'):(key==='gallery'&&!visit?'Could you share the price, dimensions and availability for '+subject+'?':'I’d like to ask about '+subject+'.');
 const recipient=sport?(subject==='Sponsorship'?'sponsor@isakzvegelj.com':'inquire@isakzvegelj.com'):addresses[key][1];
  show(kicker(siteName)+modalTitle('Your enquiry')+copy(subject)+`<label class="msg">${prompt}<textarea id="msg" rows="7"></textarea></label>`+div('actions',action('copy','Copy message','solid','')+`<a class="line" id="compose">Open email app ${ico('north')}</a>`)+note('Review and send the draft in your email app.')+'<div role="status" id="copied"></div>','side');
 const msg=$('#msg');
 const fields=ai?['Project idea','Who it is for','Timing']:sport?(subject==='Sponsorship'?['Brand','Partnership goals','Timing']:['Business and current website','Main goal','Budget range','Ideal launch date']):hotel?['Preferred arrival','Departure','Guests'+(subject.includes('entire Villa Pomona')?' (up to 8)':key==='maxis'?' (up to 2)':''),'Questions or requests']:visit?['Preferred day','Time']:['Further questions'];
 msg.value=base+'\n\n'+ask+'\n\n'+fields.map(f=>f+' — ').join('\n');
 function sync(){$('#compose').href='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg.value);$('#copied').textContent=''}
 sync();msg.oninput=sync;
}
async function copyMsg(){
 let ok=false;
 try{await navigator.clipboard.writeText($('#msg').value);ok=true}catch{if($('#msg')){$('#msg').select();try{ok=document.execCommand('copy')}catch{}}}
 if($('#copied'))$('#copied').textContent=ok?'Copied to clipboard.':'The draft is selected. Use Copy on your device.'
}
const pager=(i,n,caption='')=>div('pager',action('prev','','circle','left','aria-label="Previous"')+`<span aria-live="polite">${num(i+1)} &nbsp;/&nbsp; ${num(n)}${caption?' &nbsp; '+caption:''}</span>`+action('next','','circle','arrow','aria-label="Next"'));
let step=null;
function viewer(id,i=0){
 const items=collections[id],n=items.length;
 const update=d=>{i=(i+d+n)%n;const [src,t]=items[i];
 panel.innerHTML=`<h2 class="sr" id="modalHeading">${t}</h2>`+img(src,t,'fullImg')+pager(i,n,t)};
 show('','lightbox');step=update;update(0)
}
function bottom(){
 const extra=[["blog/", "Blog"], ["blog/hospitality-website-checklist.html", "Hospitality checklist"], ["mailto:sponsor@isakzvegelj.com", "Sponsorship"], ["mailto:inquire@isakzvegelj.com", "Project enquiries"]];
 return div('wrap footer',div('footerTop',local('top',siteName,'sig')+local('top','Back to top '+ico('up'),'line'))+div('sitemap',`<nav>${menus()}</nav>`+el('nav','',extra.map(([a,t])=>`<a href="${a}">${t}</a>`).join('')))+div('fine',`<span>© 2026 ${siteName}</span><a href="/design26/credits.html">Font licences</a>`))
}
const races=[
 ['2,000 m','Personal best','Indoor rowing','5:49'],
 ['6,000 m','Personal best','Indoor rowing','18:47'],
 ['2026','European Championships','Men’s pair','1st · Final B'],
 ['2026','World Rowing Cup III','Men’s single sculls','5th · Final B'],
 ['2026','World Rowing Cup I','Men’s pair','Finalist'],
 ['2024','Olympic Games, Paris','Men’s single sculls','Quarterfinalist'],
 ['2024','Olympic qualification','Men’s single sculls','Qualified for Paris'],
 ['10,000 m','Concept2 world record','Indoor rowing','31:48.3']
];
const folio=[
 ['adora','Villa Adora','Hotel · Bled','A direct booking site for an 1878 villa. Guests can compare eight very different rooms, see live dates and make plans for dinner.'],
 ['pomona','Villa Pomona','Hospitality · Bled','Three bedrooms, a separate Pool House and a whole villa. Guests can check a single room or enquire about a private stay.'],
 ['maxis','Maxis Penthouse','Accommodation · Bled','A tour for two. Guests can walk through the apartment in 360° and check dates directly.'],
 ['breakfast','Adora Breakfast','Restaurant · Bled','A breakfast site for visitors and hotel guests. The menu, opening times and table enquiries are close together.'],
 ['zakistar','Zakistar','E-commerce · Slovenia','A product site for handmade pebble sandals, with close-up photography of the textures and colour options.']
];
const caseNotes={
  "adora": [
    "How can a family narrow eight rooms down to the right two?",
    "I added a filter for four guests and put each room’s bed layout, size and outlook on its card. Families can compare the Executive and Superior suites before opening the booking form."
  ],
  "pomona": [
    "What changes when you book the entire villa?",
    "I separated the three ways to stay. A couple can open a room calendar or explore the Pool House. Groups can check what becomes private, including the kitchen and pool, and enquire for up to eight guests."
  ],
  "maxis": [
    "How much can a guest learn before choosing dates?",
    "I paired a 360° tour with the details that matter for a short stay, including two parking spaces and coffee facilities without a kitchen. Guests can switch between rates, the calendar and booking without leaving the page."
  ],
  "breakfast": [
    "What will breakfast cost for the whole table?",
    "I built a bilingual calculator that distinguishes day visitors, hotel guests and stays with breakfast included. Guests can review the total and seating preference before sending a request."
  ],
  "zakistar": [
    "How can shoppers inspect a handmade product online?",
    "I used close-up photographs to show the pebble texture and colour variations so shoppers can compare finishes before choosing a pair."
  ]
};
function renderWork(i){
 const [id,n,tag,s]=folio[i];
 const [question,answer]=caseNotes[id];
 const notes=`<details class="caseNotes"><summary>Project notes</summary><strong>${question}</strong>${copy(answer)}</details>`;
 $('#projectSpot').innerHTML=div('fade',ext(urls[id],img(id+'-site.jpg',n+' website')+'<span>View website</span>','screen')+div('projectBio',kicker(num(i+1)+' / 05 · '+tag)+el('h3','',n)+copy(s)+notes+ext(urls[id],'Visit live project')));
 all('.projectsList button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
function showRaces(i){
 $('#raceList').innerHTML=races.filter(r=>!i||(i===3?r[2]==='Indoor rowing':r[0]===['','2026','2024'][i])).map(([yr,name,boat,res])=>div('race fade',`<span>${yr}</span><strong>${name}</strong><span>${boat}</span><b>${res}</b>`)).join('')
}
pages.isak=()=>aiStory()+section('about','wrap pair bio',img('isak-portrait','Isak Žvegelj')+div('text',intro('02  /  About','From <i>Bled.</i>','I started rowing in 2014. Ten years later I lined up for Slovenia in the men’s single sculls at the Paris Olympics.')+copy('At Penn, I raced in the varsity eight. At home in Bled, I build websites for hotels and independent brands.')+div('actions',ext('https://worldrowing.com/athlete/isak-ivan-zvegelj?id=51030','World Rowing')+ext('https://pennathletics.com/sports/mens-rowing/roster/isak-zvegelj/23977','Penn Athletics'))))+
 section('results','wrap raceZone',intro('03  /  Rowing','On the <i>start line.</i>')+tabs('season',['Highlights','2026','2024','Indoor'])+'<div id="raceList" aria-live="polite"></div>'+local('sponsorship','Explore a partnership '+ico('arrow'),'line'))+
 section('media','wrap galleryStrip',div('align',intro('04  /  Media','On the <i>water.</i>')+ext('https://www.youtube.com/watch?v=oYZVvwUoSAQ&t=76s','Watch from the boat'))+strip('water',[['isak2','Lucerne · 2026'],['isak3','Seville · 2026'],['isak4','Team Slovenia']]))+
 section('projects','wrap work',intro('05  /  Websites','Selected <i>work.</i>','I build websites for places I know in Bled and independent brands across Slovenia.')+div('workGrid',div('projectsList',folio.map(([,n],i)=>action('project',`<small>${num(i+1)}</small> ${n}`,'','arrow','data-at="'+i+'"')).join(''))+'<div id="projectSpot" aria-live="polite"></div>')+div('actions',local('website-project','Start a project '+ico('arrow'),'solid')+ext(live+'blog/hospitality-website-checklist.html','My hospitality website checklist'))) +
 section('creator','wrap creator',div('text',intro('06  /  Creator','Rised <i>Creativity.</i>','I build original LEGO mechanisms and film them in action. I take each idea from a sketch to a working model, then work out how to show the trick on camera.')+ext('https://youtube.com/@RisedCreativity','See the builds on YouTube'))+div('numbers','<div>10k+<small>YouTube subscribers</small></div><div>4m+<small>Total views</small></div>'))+
 section('contact','wrap partner',intro('07  /  Contact','Work <i>with me.</i>')+div('partGrid',
 section('sponsorship','',kicker('Rowing')+el('h3','','Become a sponsor')+copy('Tell me about your brand, the audience you want to reach and your timing. Ask for my sponsorship deck to start the conversation.')+inquire('Sponsorship','Request my deck','solid'))+
 section('website-project','',kicker('AI & web development')+el('h3','','Build something together')+copy('Have an idea for an AI project or a website? Tell me what you want to build and who will use it.')+div('actions',inquire('AI project','Discuss an AI project','solid')+inquire('Website project','Plan a website'))))+copy('Za spletni projekt ali sponzorstvo mi lahko pišete tudi v slovenščini.')+div('actions',ext('https://instagram.com/isakzvegelj','Instagram')+ext('https://linkedin.com/in/isak-zvegelj','LinkedIn')+ext('https://github.com/Isakzvegelj','GitHub')+link('mailto:inquire@isakzvegelj.com','Email me','line')));

function wireHero(){
 const bar=$('.mast'),logo=$('.mast .brand'),brand=logo.innerHTML;
 bar.innerHTML=local('top',brand,'brand')+el('nav','',menus())+menuToggle;
 const primary=key==='isak'?'contact':key==='gallery'?'collection':'book';
 const dock=$('#dock');
 dock.innerHTML=local('top',siteName,'dockName')+el('nav','',menus())+local(primary,purposes[key],'jump')+menuToggle+'<div class="scrollTrack"></div>';
 const scrolled=()=>{
  const past=stage.getBoundingClientRect().bottom<60;dock.classList.toggle('on',past);dock.inert=!past;
  dock.style.setProperty('--reading',Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight))));
 };window.addEventListener('scroll',scrolled,{passive:true});window.addEventListener('resize',scrolled);scrolled();
 if(key==='maxis')$('.tour .visual').insertAdjacentHTML('afterend',action('heroZoom','','heroZoom','zoom','aria-label="Open full-size photo"'));
 if(key==='gallery')$('.wall .actions').insertAdjacentHTML('afterbegin',action('featured','View work','solid'));
}
function heroLink(url,t,c){
 const part=url.slice(live.length),id=part.replace(/^#/,'');
 if(part.endsWith('.html'))return action('heroDetail',t,c,'');
 if(id==='book')return action('heroBook',t,c,'');
 return local(id==='gallery/'?'collection':id==='contact/'?'visit':id,t,c)
}
function tucked(){return key==='adora'||key==='pomona'||key==='isak'}
function setPreference(value){
 explicitMode=value==='auto'?null:value;
 document.documentElement.dataset.mode=preferredTheme();
 try{if(explicitMode)localStorage.setItem(preference,value);else localStorage.removeItem(preference)}catch{}
 syncMode()
}
function updateOptions(){
 all('[data-act=setTheme]').forEach(b=>b.setAttribute('aria-pressed',String((explicitMode||'auto')===b.dataset.value)));
 const auto=$('#systemTheme');
 if(auto)auto.textContent=explicitMode?'':('Following device · '+(deviceDark.matches?'Dark':'Light'))
}
function appearanceMenu(){
 paths.system='M3 4h18v13H3zM8 21h8M12 17v4';
 const choices=[['auto','System','system'],['light','Light','sun'],['dark','Dark','moon']].map(([value,label,icon])=>action('setTheme',ico(icon)+label,'prefOption','','data-value="'+value+'"')).join('');
 const panel=`<div class="schemeBox"><div class="prefLabel"><span>Appearance</span><small id="systemTheme"></small></div><div class="schemeChoices" role="group" aria-label="Appearance">${choices}</div></div>`;
 const navigation=`<nav class="menuList">${menus()}</nav>`+div('drawerEnd',"");
 const villa=key==='adora'||key==='pomona';
 show(modalTitle(siteName)+(villa?navigation+panel:panel+navigation),villa?'side discreet villaMenu':'side discreet');
 updateOptions()
}

// Coordinates are measured in each of the two published, uncropped photographs.
// Each animation frame touches only the water surface. The original image stays behind it.
function lakeField(photo,canvas,host){
 const width=Math.max(host.clientWidth,host.clientHeight*1.5);
 const W=canvas.width=3*Math.round(Math.min(1008,Math.max(552,width*1.23))/3);
 const H=canvas.height=W*2/3,k=W/1536;
 const ctx=canvas.getContext('2d',{alpha:true,willReadFrequently:true});
 if(!ctx||photo.naturalWidth!==1536||photo.naturalHeight!==1024)throw Error('Lake source mismatch');
 ctx.drawImage(photo,0,0,W,H);
 const source=ctx.getImageData(0,0,W,H).data;
 ctx.save();ctx.fillStyle='white';ctx.fillRect(0,0,W,H);ctx.scale(k,k);
 ctx.lineCap=ctx.lineJoin='round';ctx.shadowColor='#000';ctx.shadowBlur=14*k;
 ctx.fillStyle=ctx.strokeStyle='#000';
 function protect(d,pad=10){
  const area=new Path2D(d);
  ctx.lineWidth=pad;ctx.fill(area);ctx.stroke(area)
 }
 // Athlete, shoes and rigging.
 protect('M730 320L750 279L775 270L811 281L825 313L829 353L810 382L817 390L865 407L903 459L946 512L941 551L896 555L851 531L858 557L916 572L974 619L990 634L1017 636L1026 618L1050 621L1067 649L957 675L650 646L652 614L707 601L704 563L615 557L606 530L626 486L643 467L659 430L691 401L742 378Z');
 protect('M148 612L165 615L168 542L199 539L206 625L265 625L680 628L985 641L1061 639L1544 672L1544 725L1002 710L757 701L535 691L319 680L163 668Z',9);
 protect('M97 723L245 692L265 698L267 717L211 738L141 742Z',8);
 protect('M553 586L566 572L620 565L709 637L649 637L619 609L573 625Z');
 protect('M926 587L1122 538L1141 554L931 610Z');
 protect('M1129 525L1187 521L1244 540L1248 565L1203 569L1194 581L1168 572L1132 558Z');
 for(const [d,stroke] of [['M249 707L775 531',24],['M824 494L1546 602',23]]){
  ctx.lineWidth=stroke;ctx.stroke(new Path2D(d))
 }
 ctx.restore();
 const mask=ctx.getImageData(0,0,W,H).data;
 ctx.clearRect(0,0,W,H);
 const frame=ctx.createImageData(W,H),out=frame.data;
 const phases=new Uint16Array(W*H*5),depth=new Float32Array(W*H),gain=new Float32Array(W*H);
 const unit=4096/(2*Math.PI),wave=new Float32Array(4096);
 for(let i=0;i<4096;i++)wave[i]=Math.sin(i/unit);
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x);
 // Gentle wind behind the boat. Near the camera, long reflections break into shorter ripples.
 for(let j=0;j<H;j++){
  const y=(j+.5)/k;
  const near=smooth(clamp((y-587)/187)),mid=smooth(clamp((y-90)/540));
  const strength=.27+.24*mid+.62*near;
  const v=1.55*y-.00052*y*y;
  for(let i=0;i<W;i++){
   const q=j*W+i,z=q*4;
   if(mask[z]<8)continue;
   const edge=clamp(Math.min(i,W-1-i,j,H-1-j)/(16*k));
   const a=smooth(edge)*smooth((mask[z]-8)/247);
   if(a<.03)continue;
   const x=(i+.5)/k;
   const r=q*5,u=x*(1.12-.00023*y);
   phases[r]=unit*(.017*u+.115*v+1.6*Math.sin(.013*u-.024*v));
   phases[r+1]=unit*(-.032*u+.17*v+1.1*Math.sin(.022*u+.032*v));
   phases[r+2]=unit*(.028*u+.325*v+.82*Math.cos(.035*u-.012*v));
   phases[r+3]=unit*(.006*u-.053*v+.65*Math.sin(.018*u+.006*v));
   phases[r+4]=unit*(.042*u-.61*v+1.44*Math.cos(.016*u+.083*v));
   depth[q]=k*strength*a;gain[q]=a*(.36+.6*near);
   out[z+3]=Math.round((180+70*near)*a)
  }
 }
 return time=>{
  const A=(time*unit*1.44)|0,B=(time*unit*1.93)|0,C=(time*unit*2.56)|0,D=(time*unit*.86)|0,E=(time*unit*2.92)|0;
  for(let q=0,r=0,z=0;q<depth.length;q++,r+=5,z+=4){
   const f=depth[q];if(!f)continue;
   const a=wave[(phases[r]-A)&4095],b=wave[(phases[r+1]-B)&4095],c=wave[(phases[r+2]+C)&4095],d=wave[(phases[r+3]+D)&4095],e=wave[(phases[r+4]-E)&4095];
   const dx=(3.4*a-3*b+1.5*c+3.1*d+.71*e)*f,dy=(1.87*a+1.09*b+.69*c+1.64*d+.46*e)*f;
   const ix=Math.floor(dx),iy=Math.floor(dy),fx=dx-ix,fy=dy-iy;
   const s=z+4*(ix+iy*W),t=s+4*W;
   if(s<0||t+7>=source.length||mask[s]<128){out[z]=source[z];out[z+1]=source[z+1];out[z+2]=source[z+2];continue}
   const crest=(a*.44+b*.33+c*.28+d*.27+.15*e);
   const glint=Math.max(0,crest-.72);
   const lift=gain[q]*(9*crest+glint*glint*56+2.9*e);
   for(let h=0;h<3;h++){
    const p=source[s+h]+fx*(source[s+h+4]-source[s+h]);
    const v=source[t+h]+fx*(source[t+h+4]-source[t+h]);
    out[z+h]=p+fy*(v-p)+lift
   }
  }
  ctx.putImageData(frame,0,0)
 }
}
function lakeMotion(){
 const host=$('.isak .portrait'),photo=host.querySelector('img'),canvas=document.createElement('canvas');
 canvas.className='lakeSurface';canvas.hidden=true;canvas.setAttribute('aria-hidden','true');photo.after(canvas);
 const control=document.createElement('button');
 control.type='button';control.className='lakeToggle';$('.photo-caption').append(control);
 paths.pause='M8 5v14M16 5v14';paths.play='M7 4l13 8L7 20Z';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=!reduced.matches,visible=false,raf=0,render=null,last=0,elapsed=0;
 const running=()=>enabled&&visible&&!document.hidden&&!modal.open;
 function frame(now){
  raf=0;if(!running())return;
  if(!render){
   try{render=lakeField(photo,canvas,host)}catch{control.remove();canvas.remove();enabled=false;return}
  }
  if(now-last>=39||!last){
   elapsed+=last?Math.min(.08,(now-last)/1000):0;
   last=now;render(elapsed);canvas.hidden=false;canvas.style.opacity=Math.min(1,elapsed/.5+.025)
  }
  raf=requestAnimationFrame(frame)
 }
 function update(){
  if(!running()){cancelAnimationFrame(raf);raf=last=0;return}
  if(!raf)raf=requestAnimationFrame(frame)
 }
 function toggle(){
  control.title=enabled?'Pause lake animation':'Play lake animation';
  control.setAttribute('aria-label',control.title);
  control.innerHTML=ico(enabled?'pause':'play');update()
 }
 control.onclick=()=>{enabled=!enabled;toggle()};
 reduced.addEventListener?.('change',()=>{enabled=!reduced.matches;if(!enabled){canvas.hidden=true;elapsed=0}toggle()});
 document.addEventListener('visibilitychange',update);
 new MutationObserver(update).observe(modal,{attributes:true,attributeFilter:['open']});
 toggle();
 photo.decode().then(()=>{
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(host)
 }).catch(()=>{control.remove();canvas.remove()})
}

function bootstrap(){
 build(key);const sections=pages[key]();if(!$('#content').children.length)$('#content').innerHTML=sections;if(!$('footer').children.length)$('footer').innerHTML=bottom();$('#close').innerHTML=ico('close');
 wireHero();refine();
 renderWork(0);showRaces(0);lakeMotion();
 const motion=window.matchMedia('(prefers-reduced-motion:no-preference)');
 if(motion.matches&&'IntersectionObserver' in window){
  let io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');io.unobserve(e.target)}}),{rootMargin:'0px 0px -3% 0px'});
  all('#content .intro,.roomCard,.strip .shot,.storyPictures,.edgePic,.projectBio,.partner .partGrid section,.raceZone .race,.stayInfo>img,.arch,.bio>img').forEach(n=>{n.classList.add('reveal');io.observe(n)})
 }
 if(location.hash){let dest=document.getElementById(location.hash.slice(1));if(dest)requestAnimationFrame(()=>dest.scrollIntoView({behavior:'instant'}))}
}
const filterFns={season:showRaces};
const act={menu:openMenu,draft:b=>draft(b.dataset.subject),copy:copyMsg,photos:(b,i)=>viewer(b.dataset.set,i),next:()=>step?.(1),prev:()=>step?.(-1),setTheme:b=>setPreference(b.dataset.value),appearance:()=>{appearanceMenu();$('.schemeChoices [aria-pressed=true]').focus()},learnWave,project:(b,i)=>renderWork(i),};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.id==='close'){modal.close();return}
 if(b.hasAttribute('data-filter')){
  b.parentElement.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',n===b));filterFns[b.dataset.filter](+b.dataset.i);
 }
 if(Object.hasOwn(act,b.dataset.act))act[b.dataset.act](b,Number(b.dataset.at||0));
 if(b.matches('a')&&modal.open)modal.close()
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
modal.addEventListener('close',()=>{step=null;panel.replaceChildren()});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key)||e.target.matches('input,textarea,select'))return;
 const d=e.key==='ArrowRight'?1:-1;
 if(modal.open){if(modal.matches('.lightbox,.wide')&&step){e.preventDefault();step(d)}return}
 if(stage.contains(e.target)&&e.target.closest('.thumbs,.tabs,.arrows')){
  const btn=$('#stage [data-dir="'+d+'"]');if(btn)btn.click();else{let buttons=all('#stage [data-idx]');let target=buttons[(+stage.dataset.slide+d+buttons.length)%buttons.length];target?.click();target?.focus()}
 }
});
let firstTouch=null;
modal.addEventListener('touchstart',e=>firstTouch=e.touches.length===1&&e.target.closest('.roomPhoto,.fullImg')?e.touches[0]:null,{passive:true});
modal.addEventListener('touchend',e=>{if(!firstTouch)return;const dx=e.changedTouches[0].clientX-firstTouch.clientX,dy=e.changedTouches[0].clientY-firstTouch.clientY;firstTouch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)step?.(dx<0?1:-1)},{passive:true});
bootstrap();syncMode();

})();

(()=>{const links={"home": "top", "main-content": "content", "on-the-water": "media", "work": "contact", "project-questions": "website-project", "rised-creativity": "creator"};function follow(){const id=location.hash.slice(1);if(Object.hasOwn(links,id))document.getElementById(links[id])?.scrollIntoView()}follow();addEventListener('hashchange',follow)})();
