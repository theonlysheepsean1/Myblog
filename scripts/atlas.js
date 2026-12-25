const atlas = document.querySelector('#atlas');
const sky = document.querySelector('#sky');
const preview = document.querySelector('#preview');
const entry = document.querySelector('#entry');
const body = document.querySelector('#entry-body');
const homeViews = { car:'projects', writing:'learning', ideas:'ideas' };
// Each group continues along the same horizontal path, in reading order.
const projectGroups = [
  ['Workshop', [
    ['51-car','红外寻迹小车'], ['oled-display','OLED 显示'],
    ['pid-sailboard','PID 帆板'], ['solidworks-modeling','SolidWorks'],
    ['diansai','电子设计竞赛']
  ]],
  ['51 MCU', [
    ['51-hw1','基础 I/O'], ['51-hw2','定时与中断'],
    ['51-hw3','串口通信'], ['51-hw4','LCD1602'],
    ['51-hw5','I²C / SPI'], ['51-hw6','综合应用']
  ]],
  ['STM32', [
    ['stm32-hw1','基础外设'], ['stm32-hw2','中断与定时器'],
    ['stm32-hw3','显示与采集'], ['stm32-hw4','通信协议'],
    ['stm32-hw5','传感器'], ['stm32-brushless','无刷电机']
  ]]
];
const notes = [
  ['overview','电赛规划','diansai-school'],
  ['c-basics','嵌入式 C','51-hw1'],
  ['gpio-output','GPIO 输出','stm32-hw1'],
  ['input-interrupt','输入与中断','stm32-hw2'],
  ['timer-pwm','定时器 · PWM','stm32-hw2'],
  ['uart','串口通信','51-hw3'],
  ['servo-stepper','舵机与步进电机','stm32-brushless'],
  ['encoder-modules','编码器与模块','stm32-hw5']
];
const projectImage = id => 'assets/projects/' + id + '.jpg';
const projects = new Map();
function addProject(id,short,group){
  const p=projectData[id];
  if(!p)return;
  projects.set(id,{...p,id,short,group,cover:p.cover || p.images?.[0]?.src || projectImage(id),
    status:p.done?'已完成':'进行中'});
}
for (const [group,points] of projectGroups) {
  for (const [id,short] of points) addProject(id,short,group);
}
for(const [id,p] of Object.entries(projectData)){
  if(!projects.has(id))addProject(id,p.short||p.title.slice(0,9),p.group||'Workshop');
}
const idea = {id:'ideas',short:'想法',title:'新想法',group:'Ideas',done:false,
  cover:'assets/stars/guitar-mobile.png',date:'时间待定',status:'酝酿中'};
const learning = blogPosts.map((post,i)=>{
  const meta=notes.find(([slug])=>post.file==='2026-diansai-'+slug+'.md');
  return {...post,id:post.file,short:post.short || meta?.[1] || post.title.slice(0,9),
    group:i<5?'Basics':'Practice & Ideas',
    cover:post.cover || (meta?projectImage(meta[2]):idea.cover),done:true,status:'已发布'};
});
learning.push(idea);

const penStar='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3Q35 26 41 27L61 32Q39 35 38 41L31 61Q28 40 23 38L3 31Q24 28 26 23Z"/><path d="M29 21L25 29L18 31"/></svg>';
let current, pinned, pending;
const buttons = new Map();
function element(tag, text, className) {
  const el=document.createElement(tag);
  if(text) el.textContent=text;
  if(className) el.className=className;
  return el;
}
function hidePreview(){
  clearTimeout(pending);
  current?.classList.remove('active');
  current?.setAttribute('aria-expanded','false');
  preview.hidden=true;
  current=pinned=null;
}
function placePreview(){
  const b=current.getBoundingClientRect();
  const w=preview.offsetWidth, h=preview.offsetHeight;
  const cx=b.x+b.width/2,cy=b.y+b.height/2;
  const clamp=(v,max)=>Math.min(max-10,Math.max(10,v));
  const labels=[...sky.querySelectorAll('.point,.point span,h2')].map(el=>el.getBoundingClientRect());
  // Prefer the nearby gap that covers the fewest other stars and labels.
  const options=[[cx-w/2,b.top-h-5],[cx-w/2,b.bottom+24],
    [b.right+8,cy-h/2],[b.left-w-8,cy-h/2]];
  const [{x,y}]=options.map(([left,top])=>{
    const x=clamp(left,innerWidth-w),y=clamp(top,innerHeight-h);
    const covers=rect=>rect.right>x && rect.left<x+w && rect.top<y+h && rect.bottom>y;
    const score=(covers(b)?100:0)+labels.filter(covers).length;
    return {x,y,score};
  }).sort((a,b)=>a.score-b.score);
  preview.style.left=x+'px';
  preview.style.top=y+'px';
}
function showPreview(btn, item) {
  clearTimeout(pending);
  if(current===btn) return;
  hidePreview();
  current=btn;
  btn.classList.add('active');
  btn.setAttribute('aria-expanded','true');
  preview.querySelector('img').src=item.cover;
  preview.querySelector('strong').textContent=item.title;
  preview.querySelector('.when').textContent=item.date || '时间待定';
  preview.querySelector('.progress').textContent=item.status;
  preview.querySelector('.open-entry').textContent=item.file?'阅读记录 ↗':'查看详情 ↗';
  preview.hidden=false;
  preview.onclick=()=>openItem(btn,item);
  placePreview();
}
function leave(){
  if(!pinned) pending=setTimeout(hidePreview,350);
}
preview.onpointerenter=()=>clearTimeout(pending);
preview.onpointerleave=leave;
atlas.addEventListener('click',e=>{if(!e.target.closest('.point,#preview'))hidePreview()});

document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && !document.querySelector('dialog[open]')){
    if(current) hidePreview();
    else if(!atlas.hidden) location.hash='home';
  }
});
// Letterforms follow the slant, baseline and pen width of the home lettering.
const lettering={
  W:[46,'M5 9Q1 56 10 45L27 14Q19 62 32 44Q46 20 46 8'],
  o:[19,'M13 30C4 24 -4 46 5 47S19 29 13 30Q12 40 21 31'],
  r:[15,'M-1 39L6 26L14 28Q4 42 11 46L18 40'],
  k:[19,'M0 45Q25 8 14 8Q8 8 1 47Q13 26 18 30Q21 34 6 39Q11 54 22 39'],
  s:[16,'M0 39Q18 22 12 30C5 35 21 44 9 47Q4 48 2 44L18 40'],
  h:[20,'M0 41C30 8 11 -8 4 31L1 47Q22 13 16 42Q15 51 23 40'],
  p:[20,'M4 29L-3 60Q5 23 17 30Q24 40 6 46Q12 51 22 39'],
  B:[33,'M14 15L5 47M2 21C11 4 49 4 19 27C47 21 25 53 4 46'],
  a:[20,'M16 32C6 20 -6 46 3 47Q9 48 16 31Q12 57 23 38'],
  i:[10,'M5 30Q-4 58 13 38M8 19L9 17'],
  c:[17,'M13 32C16 23 2 29 1 40S12 49 21 36'],
  t:[15,'M10 14Q-3 57 17 43M-5 26L20 23'],
  e:[17,'M1 40C20 36 12 23 5 31S-2 59 20 36'],
  d:[22,'M16 32C6 21 -7 49 5 46C17 42 28 2 21 9Q7 62 24 39'],
  P:[31,'M15 15L5 48M3 20C15 2 44 6 28 25Q22 31 11 32'],
  I:[22,'M5 12L25 10M16 12L6 46M-1 47L16 45'],
  '&':[31,'M26 31C7 67 -9 39 12 27C42 8 4 1 10 23Q16 41 28 47'],
  S:[29,'M29 16C32 0 0 16 12 26S33 41 14 47Q5 50 1 41'],
  T:[27,'M1 15L32 10M18 14L9 48'],
  M:[38,'M1 46L15 10L16 43L38 10L32 46'],
  C:[32,'M30 20C43 -3 9 9 4 33Q-1 59 28 39'],
  U:[34,'M9 10C-9 66 19 51 32 11L25 46'],
  1:[16,'M0 20L13 11L5 46'],
  2:[25,'M4 19C10 5 39 9 4 41L1 47Q13 44 23 46'],
  3:[25,'M4 17Q12 7 23 13Q28 20 11 27C39 22 17 60 1 42'],
  5:[26,'M26 11L10 13L5 29C37 13 19 58 1 43'],
  ' ':[13,'']
};
function writeHeading(text){
  chapter.dataset.group=text;
  chapter.textContent=text;
  if([...text].some(c=>!lettering[c]))return;
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');
  const label=element('span',text,'reader');
  svg.setAttribute('aria-hidden','true');
  let x=6;
  for(const c of text){
    const [advance,d]=lettering[c];
    const path=document.createElementNS(ns,'path');
    path.setAttribute('d',d);
    path.setAttribute('transform','translate('+x+' 0)');
    svg.append(path);
    x+=advance;
  }
  const rule=document.createElementNS(ns,'path');
  rule.setAttribute('d','M'+x*.22+' 58Q'+x*.45+' 54 '+x*.79+' 58');
  rule.setAttribute('stroke','#d49b47');
  rule.setAttribute('stroke-width','2');
  svg.append(rule);
  svg.setAttribute('viewBox','0 0 '+(x+6)+' 66');
  chapter.replaceChildren(label,svg);
}

const chapter=document.querySelector('.chapter');
let track=[],drag=null,ignoreClick=false;
function positionUI(){
  if(!track.length || atlas.hidden)return;
  const field=sky.firstElementChild;
  const center=(sky.scrollLeft+sky.clientWidth/2)/field.clientWidth;
  const index=Math.min(track.length-1,Math.max(0,Math.floor(center*track.length)));
  const group=track[index].group;
  if (chapter.dataset.group!==group) writeHeading(group);
}
function move(direction){
  sky.scrollBy({left:direction*sky.clientWidth*.72,behavior:reduced.matches?'instant':'smooth'});
}

// A stationary mouse at the margin keeps the paper moving. Accumulate the
// fractional distance as scrollLeft is rounded to whole pixels on some displays.
let frame=0, velocity=0, lastTime=0, travel=0;
function stopPan(){
  cancelAnimationFrame(frame);
  frame=velocity=0;
}
function pan(now){
  if (drag || atlas.hidden || document.querySelector('dialog[open]')) return stopPan();
  const end=sky.scrollWidth-sky.clientWidth;
  travel+=velocity*Math.min(40,Math.max(0,now-lastTime))/1000;
  lastTime=now;
  sky.scrollLeft=Math.max(0,Math.min(end,travel));
  if(velocity<0 ? travel<=0 : travel>=end)return stopPan();
  frame=requestAnimationFrame(pan);
}
atlas.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.buttons||drag||e.target.closest('a,button,#preview'))return stopPan();
  const edge=Math.min(145,innerWidth*.115);
  const depth=1-Math.min(e.clientX,innerWidth-e.clientX)/edge;
  if(depth<=0)return stopPan();
  const direction=e.clientX<innerWidth/2?-1:1;
  velocity=direction*(40+depth*depth*Math.min(610,innerWidth*.49))*(reduced.matches ? .55 : 1);
  if(frame)return;
  travel=sky.scrollLeft;
  lastTime=performance.now();
  frame=requestAnimationFrame(pan);
});
atlas.addEventListener('pointerleave',stopPan);
atlas.addEventListener('pointerdown',stopPan);
atlas.addEventListener('wheel',stopPan,{passive:true});
window.addEventListener('blur',stopPan);
document.addEventListener('visibilitychange',stopPan);
document.addEventListener('keydown',stopPan);
sky.addEventListener('scroll',()=>{hidePreview();positionUI()},{passive:true});
window.addEventListener('resize',()=>{hidePreview();positionUI()});
atlas.addEventListener('wheel',event=>{
  if(event.ctrlKey || event.shiftKey || Math.abs(event.deltaX)>Math.abs(event.deltaY))return;
  event.preventDefault();
  sky.scrollLeft+=event.deltaY*(event.deltaMode===1?18:1);
},{passive:false});
sky.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  ignoreClick=false;
  drag={x:e.clientX,left:sky.scrollLeft,id:e.pointerId};
});
sky.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId || !(e.buttons&1))return;
  const dx=e.clientX-drag.x;
  if(!ignoreClick && Math.abs(dx)<5)return;
  if(!ignoreClick){
    ignoreClick=true;
    sky.setPointerCapture(e.pointerId);
    sky.classList.add('dragging');
    hidePreview();
  }
  sky.scrollLeft=drag.left-dx;
});
function stopDrag(){
  drag=null;
  sky.classList.remove('dragging');
  setTimeout(()=>ignoreClick=false,0);
}
window.addEventListener('pointerup',stopDrag);
window.addEventListener('pointercancel',stopDrag);
sky.addEventListener('click',e=>{if(ignoreClick)e.stopImmediatePropagation()},true);
sky.addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  e.preventDefault();
  const direction=e.key==='ArrowRight'?1:-1;
  if(e.target===sky)move(direction);
  else{
    const target=direction===1?e.target.nextElementSibling:e.target.previousElementSibling;
    if(target?.matches('.point')){
      target.scrollIntoView({block:'nearest',inline:'center'});
      target.focus({preventScroll:true});
    }
  }
});
function drawTrack(items) {
  track=items;
  const canvas=element('div',null,'field');
  canvas.style.setProperty('--count',items.length);
  const lines=document.createElementNS('http://www.w3.org/2000/svg','svg');
  lines.setAttribute('viewBox','0 0 '+items.length*100+' 100');
  lines.setAttribute('preserveAspectRatio','none');
  lines.setAttribute('aria-hidden','true');
  canvas.append(lines);
  // Each stroke joins two stars. Tuck loops back across the trail at irregular
  // intervals. The start and end tangents leave space for the captions.
  const strokes=[
    [58, 'C 32 59 69 26 49 26 C 24 26 48 48 69 29 Q 83 17 100 21'],
    [21, 'C 43 25 47 65 100 54'],
    [54, 'C 30 47 62 26 57 19 C 45 4 26 34 54 48 S 75 71 100 68'],
    [68, 'C 48 68 30 30 67 32 Q 85 34 100 29'],
    [29, 'C 25 21 37 17 58 28 C 81 40 44 60 42 43 S 80 39 100 49'],
    [49, 'C 35 65 68 17 100 24'],
    [24, 'C 31 24 78 52 58 69 C 36 87 28 59 56 57 Q 76 56 100 63'],
    [63, 'C 46 64 44 34 100 58']
  ];
  const level=i=>strokes[i%strokes.length][0];
  const curve=document.createElementNS(lines.namespaceURI,'path');
  let d='M50 '+level(0);
  for(let i=0;i<items.length-1;i++){
    const offset=50+i*100;
    d+=' '+strokes[i%strokes.length][1].replace(/(\d+) (\d+)/g,(_,x,y)=>(offset+Number(x))+' '+y);
  }
  curve.setAttribute('d',d);
  lines.append(curve);
  for (const [i,item] of items.entries()) {
    const btn=element('button',null,'point '+(item.done?'lit':'unlit'));
    btn.innerHTML=penStar;
    btn.append(element('span',item.short));
    btn.style.left=(i+.5)*100/items.length+'%';
    btn.style.top=level(i)+'%';
    btn.dataset.id=item.id;
    btn.setAttribute('aria-label',item.title+'，'+item.status);
    btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-controls','preview');
    const hover=e=>{
      if(e.pointerType!=='mouse'||e.buttons||drag||ignoreClick||pinned||entry.open||dialog.open)return;
      // Let stars pass under a parked pointer. Moving onto one pauses the track.
      if(frame && e.type==='pointerenter')return;
      stopPan();
      showPreview(btn,item);
    };
    btn.onpointerenter=btn.onpointermove=hover;
    btn.onpointerleave=leave;
    btn.onfocus=()=>{if(btn.matches(':focus-visible')) showPreview(btn,item)};
    btn.onkeydown=e=>{
      if(e.key==='Enter'){
        e.preventDefault();
        openItem(btn,item);
      }
    };
    btn.onblur=leave;
    btn.onclick=()=>{
      if(pinned===btn) return openItem(btn,item);
      showPreview(btn,item);
      pinned=btn;
    };
    buttons.set(item.id,{btn,item});
    canvas.append(btn);
  }
  sky.append(canvas);
  sky.scrollLeft=0;
  positionUI();
}

// Only file previews need a snapshot. Netlify reads the Markdown directly.
let snapshot;
async function readPost(file) {
  if(location.protocol==='file:'){
    snapshot ||= new Promise((resolve,reject)=>{
      const script=element('script');
      script.src='scripts/offline-posts.js';
      script.onload=()=>resolve(offlinePosts);
      script.onerror=reject;
      document.head.append(script);
    });
    return (await snapshot)[file];
  }
  const response=await fetch('blog-posts/'+encodeURIComponent(file));
  if(!response.ok) throw Error(response.status);
  return response.text();
}
function mediaFigure(media,video){
  const figure=element('figure');
  const el=element(video?'video':'img');
  if(video){
    el.controls=true;
    el.playsInline=true;
    el.preload='metadata';
    el.onplay=()=>body.querySelectorAll('video').forEach(other=>{if(other!==el)other.pause()});
    el.setAttribute('aria-label',media.t);
  }else{
    el.alt=media.t;
    el.loading='lazy';
  }
  el.src=media.src;
  figure.append(el,element('figcaption',media.t));
  return figure;
}
async function openDetail(item){
  const title=element('h1',item.title);
  title.id='entry-title';
  body.replaceChildren(element('p',[item.date,item.status].filter(Boolean).join('  ·  '),'metadata'),title);
  entry.showModal();
  body.scrollTop=0;
  if(item.file){
    const content=element('div','正在打开…','prose');
    body.append(content);
    try{
      const md=await readPost(item.file);
      if(!md) throw Error('Missing post');
      content.innerHTML=marked.parse(md.replace(/^# [^\n]+\n/,''));
    }catch{
      content.textContent='暂时无法打开这篇记录。';
      const link=element('a','打开 Markdown 原文');
      link.href='blog-posts/'+item.file;
      content.append(link);
    }
  }else if(item.id==='ideas'){
    body.append(element('p','下一颗星星，正在酝酿。'));
  }else{
    body.append(element('p',item.desc),element('p',item.tags.join('   /   '),'tags'));
    const images=item.images || [{src:item.cover,t:item.title}];
    for(const image of images) body.append(mediaFigure(image,false));
    for(const clip of item.videos || []) body.append(mediaFigure(clip,true));
    if(item.knowledge?.length){
      const list=element('ul');
      for(const note of item.knowledge) list.append(element('li',note));
      body.append(element('h2','重点知识'),list);
    }
  }
}
function openItem(btn,item){
  btn.focus({preventScroll:true});
  hidePreview();
  if(item.id==='51-car')reveal(btn);
  else openDetail(item);
}
entry.querySelector('.dismiss').onclick=()=>entry.close();
entry.onclick=e=>{if(e.target===entry)entry.close()};
entry.onclose=()=>{
  if(entry.open)return;
  for(const video of body.querySelectorAll('video'))video.pause();
  body.replaceChildren();
  hidePreview();
};
document.querySelector('#car-notes').onclick=()=>{
  movie.pause();
  openDetail(buttons.get('51-car').item);
};
dialog.addEventListener('close',hidePreview);

function mapView(view,selected){
  stopPan();
  hidePreview();
  if(photo.open)photo.close();
  if(entry.open)entry.close();
  if(dialog.open){
    movie.pause();
    movie.currentTime=0;
    movie.controls=false;
    play.hidden=false;
    dialog.classList.remove('opened');
    dialog.close();
    source?.classList.remove('selected');
  }
  const home=view==='home';
  room.hidden=!home;
  atlas.hidden=home;
  buttons.clear();
  sky.replaceChildren();
  if(home){
    document.title='Tina · 星星里的故事';
    return;
  }
  const study=view!=='projects';
  const items=study?learning:[...projects.values()];
  atlas.dataset.view=study?'learning':'projects';
  for(const link of atlas.querySelectorAll('nav a')){
    if(link.hash==='#'+view){
      link.setAttribute('aria-current','page');
      document.title=link.textContent+' · Tina';
    }else link.removeAttribute('aria-current');
  }
  document.querySelector('#lit-label').textContent=study?'已发布':'已完成';
  document.querySelector('#dim-label').textContent=study?'酝酿中':'进行中';
  drawTrack(items);
  if(view==='ideas')selected='ideas';
  if(selected && buttons.has(selected)){
    const {btn,item}=buttons.get(selected);
    btn.scrollIntoView({block:'nearest',inline:'center'});
    openItem(btn,item);
  }
}
function route(){
  const hash=location.hash.slice(1);
  const query=new URLSearchParams(location.search);
  if(hash==='car') return mapView('projects','51-car');
  if(!hash && query.has('file'))return mapView('learning',query.get('file'));
  if(!hash && query.has('id'))return mapView('projects',query.get('id'));
  if(!hash && ['projects','learning'].includes(query.get('view')))return mapView(query.get('view'));
  mapView(Object.values(homeViews).includes(hash)?hash:'home');
}
for(const button of room.querySelectorAll('.star')){
  button.onclick=()=>location.hash=homeViews[button.dataset.star];
}
atlas.querySelector('a[href="#ideas"]').onclick=()=>{
  if(location.hash==='#ideas')mapView('ideas');
};
window.addEventListener('hashchange',route);
route();
