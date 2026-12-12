(()=>{
const $=s=>document.querySelector(s),directory=$('.directory');
if(directory){
 const prints=$('.prints'),images=[...prints.children];
 directory.querySelectorAll('.index a').forEach((a,i)=>{
  const select=()=>{prints.classList.add('chosen');images.forEach((img,j)=>img.classList.toggle('chosen',i===j))};
  a.addEventListener('pointerenter',select);a.addEventListener('focus',select);
 });
}
const lowMotion=matchMedia('(prefers-reduced-motion: reduce)');
const interactive=matchMedia('(hover:hover) and (pointer:fine)');
document.querySelectorAll('.button,.index a,.marleo').forEach(el=>{
 el.addEventListener('pointermove',event=>{
  if(!interactive.matches||lowMotion.matches)return;
  const r=el.getBoundingClientRect();
  el.style.setProperty('--beam',Math.round(event.clientX-r.left)+'px');
 });
});
if('IntersectionObserver' in window&&!lowMotion.matches){
 const entrance=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return;
   entrance.unobserve(target);
   if(!document.body.classList.contains('motion-paused')&&target.animate)
    target.animate([{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'translateY(0)'}],{duration:680,easing:'cubic-bezier(.2,.7,.25,1)'});
  });
 },{threshold:.08});
 document.querySelectorAll('.passes article,.catalog h2,.faq h2,.touchdown h2,.footmain>div').forEach(el=>entrance.observe(el));
}
document.querySelectorAll('.questions details').forEach(box=>{
 const summary=box.querySelector('summary');
 let tween;
 summary.addEventListener('click',e=>{
  if(lowMotion.matches||!box.animate||document.body.classList.contains('motion-paused'))return;
  e.preventDefault();
  const from=box.getBoundingClientRect().height;
  const opening=tween?!tween.opening:!box.open;
  tween?.cancel();
  box.open=true;
  const to=opening?box.offsetHeight:summary.offsetHeight+1;
  tween=box.animate([{height:from+'px'},{height:to+'px'}],{duration:340,easing:'cubic-bezier(.25,.7,.25,1)'});
  tween.opening=opening;
  tween.onfinish=()=>{box.open=opening;tween=null};
 });
});
const dialog=$('.cinema'),video=$('.cinema video');
if(dialog){
document.querySelectorAll('.watch').forEach(button=>button.onclick=()=>{
 dialog.showModal();video.play().catch(()=>{});
});
$('.cinema button').onclick=()=>dialog.close();
dialog.onclose=()=>video.pause();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
}
const flyby=$('.flyby');
if(flyby){
 const image=flyby.firstElementChild;
 const side=$('.contact-note')?-1:1;
 let scheduled=false;
 function glide(){
  scheduled=false;
  const r=flyby.getBoundingClientRect();
  const t=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
  image.style.transform=lowMotion.matches?'none':
   'translate3d('+((t-.5)*side*29)+'%,'+((t-.5)*26)+'%,0) rotate('+((t-.5)*side*9)+'deg)';
 }
 function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(glide)}}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);
 lowMotion.addEventListener?.('change',queue);glide();
}
const section=$('#vlucht');
if(!section)return;
const sky=$('.sky'),glass=$('.glass'),craft=$('.craft'),jet=$('.jet'),stage=$('.stage'),motion=$('#motion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches,frame=0,progress,goal,compact;
const clamp=t=>Math.max(0,Math.min(1,t));
// Alternate camera samples for browsers without GPU rendering
function boot(){
 const probe=document.createElement('canvas').getContext('webgl2');
 if(!probe){useFrames();return}
 probe.getExtension('WEBGL_lose_context')?.loseContext();
 function script(src,done){
  const node=document.createElement('script');node.src=src;node.onload=done;node.onerror=useFrames;document.head.appendChild(node);
 }
 craft.addEventListener('ready3d',measure,{once:true});
 script('/assets/three.min.js',()=>script('/model.js?v=12',()=>{if(!craft.pose)useFrames()}));
}
function useFrames(){
 const poses=[["M288.0969236339119 241.70351049830603 C178.0969236339119 361.70351049830606 340 750 206 1300 S265 2200 170 3200","85.3054%","60.5033%"],["M290.1980181767269 246.75681233004312 C180.19801817672692 366.7568123300431 340 750 206 1300 S265 2200 170 3200","85.5582%","56.7391%"],["M293.90322338044535 252.1669667884275 C183.90322338044535 372.1669667884275 340 750 206 1300 S265 2200 170 3200","85.0867%","52.4399%"],["M298.3896851645635 257.0672577088873 C188.3896851645635 377.0672577088873 340 750 206 1300 S265 2200 170 3200","84.1896%","48.4132%"],["M302.5190193365091 260.7687049739764 C192.51901933650907 380.7687049739764 340 750 206 1300 S265 2200 170 3200","83.2456%","45.313%"],["M305.2061793767037 262.8734099482877 C195.2061793767037 382.8734099482877 340 750 206 1300 S265 2200 170 3200","82.5957%","43.5469%"],["M305.7419600890292 263.23199095624716 C195.7419600890292 383.23199095624716 340 750 206 1300 S265 2200 170 3200","82.4566%","43.2863%"],["M303.98015317575044 261.85339730118454 C193.98015317575044 381.85339730118454 340 750 206 1300 S265 2200 170 3200","82.8737%","44.5102%"],["M300.37306476515056 258.87860476318303 C190.37306476515056 378.87860476318303 340 750 206 1300 S265 2200 170 3200","83.7132%","47.0264%"],["M295.8560930379649 254.6383495356785 C185.8560930379649 374.63834953567846 340 750 206 1300 S265 2200 170 3200","84.6912%","50.4584%"],["M291.5835009315269 249.7108060300534 C181.58350093152688 369.7108060300534 340 750 206 1300 S265 2200 170 3200","85.4399%","54.2375%"],["M288.5675604013582 244.8640441498374 C178.5675604013582 364.8640441498374 340 750 206 1300 S265 2200 170 3200","85.6082%","57.6631%"],["M287.35500525399345 240.84936426362205 C177.35500525399345 360.8493642636221 340 750 206 1300 S265 2200 170 3200","84.9806%","60.0682%"],["M287.8910744691088 238.14555701175698 C177.8910744691088 358.145557011757 340 750 206 1300 S265 2200 170 3200","83.5746%","61.0525%"],["M289.62160590597676 236.8127498797417 C179.62160590597676 356.81274987974166 340 750 206 1300 S265 2200 170 3200","81.6648%","60.6589%"],["M291.7479772274774 236.5382799938535 C181.7479772274774 356.5382799938535 340 750 206 1300 S265 2200 170 3200","79.7062%","59.3636%"],["M293.49596816573904 236.8267794664931 C183.49596816573904 356.8267794664931 340 750 206 1300 S265 2200 170 3200","78.1868%","57.867%"],["M294.30699412858866 237.2203348813627 C184.30699412858866 357.2203348813627 340 750 206 1300 S265 2200 170 3200","77.4821%","56.8102%"],["M293.9364877631772 237.4600251770285 C183.93648776317718 357.4600251770285 340 750 206 1300 S265 2200 170 3200","77.7622%","56.5573%"],["M292.48478648627923 237.55880645919115 C182.48478648627923 357.55880645919115 340 750 206 1300 S265 2200 170 3200","78.959%","57.0988%"],["M290.38099155676264 237.78847651261304 C180.38099155676264 357.78847651261304 340 750 206 1300 S265 2200 170 3200","80.7807%","58.0666%"],["M288.3142137617965 238.5841503576162 C178.3142137617965 358.5841503576162 340 750 206 1300 S265 2200 170 3200","82.7777%","58.8565%"],["M287.08908139261644 240.37309930139463 C177.08908139261644 360.37309930139463 340 750 206 1300 S265 2200 170 3200","84.4652%","58.8512%"],["M287.3976431082667 243.36968926541533 C177.39764310826672 363.36968926541533 340 750 206 1300 S265 2200 170 3200","85.4738%","57.6732%"]],photo=craft.querySelector('.drone-model'),line=craft.querySelector('.hose path');
 const frames=[0,1].map(n=>{const img=new Image();img.src='/assets/angles-'+n+'.webp?v=8';return img});
 let current=-1;
 function paint(t){
  const k=Math.round(t*23),sheet=frames[Math.floor(k/12)];
  if(k===current||!sheet.naturalWidth)return;
  current=k;
  const [path,left,top]=poses[k];
  photo.style.objectFit='none';
  photo.style.display='none';
  const surface=photo.parentNode;
  surface.style.aspectRatio='750/365';
  surface.style.backgroundImage='url("'+sheet.src+'")';
  surface.style.backgroundSize='400% 300%';
  surface.style.backgroundPosition=((k%4)*100/3)+'% '+(Math.floor(k%12/4)*50)+'%';
  line.setAttribute('d',path);jet.style.left=left;jet.style.top=top;
 }
 craft.pose=paint;
 frames.forEach(img=>img.onload=()=>paint(paused?.46:progress||0));
}
// Project the spray from the moving nozzle onto the photographed wall.
const spray=document.createElement('canvas'),water=spray.getContext('2d');
stage.append(spray);spray.className='rinse';
glass.insertAdjacentHTML('afterend','<svg class="dial" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="52.5"/><g transform="rotate(-90 50 50)"><circle class="pass" cx="50" cy="50" r="52.5" pathLength="1" stroke-dasharray="1"/><circle class="point" cx="102.5" cy="50" r="1.15"/></g></svg>');
const hose=craft.querySelector('.hose');
hose.insertAdjacentHTML('afterbegin','<defs><linearGradient id="tether" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="285" y2="810"><stop stop-color="#1b2528"/><stop offset="1" stop-color="#1b2528" stop-opacity="0"/></linearGradient></defs>');
hose.querySelector('path').setAttribute('stroke','url(#tether)');
const dial=stage.querySelector('.dial'),passLine=dial.querySelector('.pass'),point=dial.querySelector('.point');
const dirt=document.createElement('div');glass.append(dirt);
let power=0,rinseFrame=0;
const drops=Array.from({length:680},()=>[Math.random(),Math.random()-.5,Math.random()]);
function rinse(ms){
 rinseFrame=0;
 const r=stage.getBoundingClientRect(),w=r.width,h=r.height;
 if(!power||paused||r.bottom<=0||r.top>=innerHeight||document.hidden){spray.hidden=true;return}
 spray.hidden=false;
 const d=Math.min(2,Math.max(1.5,devicePixelRatio)),nozzle=jet.getBoundingClientRect();
 const x=nozzle.left-r.left,y=nozzle.top-r.top;
 const lens=glass.getBoundingClientRect();
 const end=lens.left-r.left+lens.width*(.72+.047*Math.sin(progress*13)),len=end-x;
 const impact=y+len*.05;
 const edge=impact-lens.top+r.top;
 dirt.style.setProperty('--edge',edge+'px');
 const radius=Math.min(len*.5,h*.096,w*.095);
 const sw=Math.ceil(.52*w),sh=Math.ceil(.48*h);
 const left=Math.floor(x-8),top=Math.floor(impact-sh*.49);
 if(spray.width!==Math.round(sw*d)||spray.height!==Math.round(sh*d)){
  spray.width=Math.round(sw*d);spray.height=Math.round(sh*d);
  spray.style.width=sw+'px';spray.style.height=sh+'px';
 }
 spray.style.transform='translate3d('+left+'px,'+top+'px,0)';
 water.setTransform(d,0,0,d,0,0);water.clearRect(0,0,sw,sh);
 water.translate(-left,-top);
 const dy=impact-y;
 const scale=Math.min(1.6,Math.max(.7,len/200));
 // Water leaves the nozzle under pressure, curving slightly under gravity.
 water.save();
 water.translate(x,y);
 water.rotate(Math.atan2(dy,len));
 const L=Math.hypot(len,dy);
 const sag=p=>-L*.045*p*(1-p);
 const spread=p=>scale*1.35+L*(.012*p+.09*p*p);
 const film=water.createLinearGradient(0,0,L,0);
 film.addColorStop(0,'#215a72');film.addColorStop(.4,'#48809fc5');film.addColorStop(.7,'#b3d5e799');film.addColorStop(1,'#ffffff25');
 water.globalAlpha=power;
 water.beginPath();
 for(const sign of [1,-1])for(let i=0;i<=24;i++){
  const p=sign===1?i/24:1-i/24;
  water.lineTo(L*p,sag(p)+sign*spread(p)*.52);
 }
 water.fillStyle=film;water.fill();
 water.lineCap='round';
 for(let i=0;i<19;i++){
  const [a,b,c]=drops[i];
  water.beginPath();
  for(let j=0;j<=26;j++){
   const p=j/26;
   water.lineTo(p*L,sag(p)+spread(p)*(b*1.55+.12*Math.sin(32*p-ms*.023+i*3))*p);
  }
  water.strokeStyle=i%3?'#f0fcff':'#2d627f';
  water.lineWidth=scale*(.32+c*.65);water.globalAlpha=power*(.09+a*.24);water.stroke();
 }
 for(let i=0;i<380;i++){
  const [a,b,c]=drops[i],p=(a+ms*(.0038+c*.0018))%1;
  const u=p*L,v=sag(p)+spread(p)*b*2.35;
  water.strokeStyle=i%4?'#fff':'#3e718c';water.globalAlpha=power*(.12+c*.65);
  water.lineWidth=scale*(.36+c*.82);water.beginPath();water.moveTo(u,v);
  water.lineTo(u+scale*(1+4*c),v+1.6*b*p);water.stroke();
 }
 water.restore();
 // Irregular mist blooms along the face of the glass.
 water.save();water.translate(end,impact);
 for(let i=0;i<22;i++){
  const [a,b,c]=drops[i],p=(a+ms*.0014)%1;
  const u=-radius*p*c*.57,v=radius*b*p*1.6;
  const size=radius*(.18+p*.53);
  water.globalAlpha=power*.36*(1-p);
  const fog=water.createRadialGradient(u,v,0,u,v,size);
  fog.addColorStop(0,'#fff');fog.addColorStop(1,'#e1f6ff00');
  water.fillStyle=fog;water.fillRect(u-size,v-size,2*size,2*size);
 }
 water.lineCap='round';
 for(let i=380;i<drops.length;i++){
  const [a,b,c]=drops[i],p=(a+ms*(.0018+c*.0015))%1;
  const vx=radius*(.32-c)*1.24,vy=radius*b*2.7;
  water.globalAlpha=power*(1-p)*(.38+c*.6);
  water.strokeStyle=i%6?'#f6fcff':'#6da4b8';water.lineWidth=scale*(.5+c);
  const u=vx*p,v=vy*p+radius*p*p*.66;
  water.beginPath();water.moveTo(u,v);water.lineTo(u+vx*.024,v+(vy+radius*1.32*p)*.024);water.stroke();
 }
 for(let i=0;i<24;i++){
  const [a,b,c]=drops[i],p=(a+ms*(.00048+c*.0004))%1;
  const u=b*radius*.8,v=p*p*radius*1.7;
  water.globalAlpha=power*(1-p)*.51;
  water.strokeStyle='#d9f4ff';water.lineWidth=scale*(.45+c);
  water.beginPath();water.moveTo(u,v);water.lineTo(u+.55,v+radius*p*.39);water.stroke();
 }
 water.restore();
 rinseFrame=requestAnimationFrame(rinse);
}
document.addEventListener('visibilitychange',measure);

function measure(){
 document.body.classList.toggle('scrolled',scrollY>35);
 const rect=section.getBoundingClientRect(),h=stage.offsetHeight;
 compact=innerWidth<=760&&innerHeight>=innerWidth;
 goal=clamp(-rect.top/Math.max(1,rect.height-h));
 if(progress==null||paused)progress=goal;
 if(!frame)frame=requestAnimationFrame(draw);
}
let lastPaint=0;
function draw(now){
 const delta=Math.min(35,now-lastPaint||16);
 lastPaint=now;
 frame=0;
 const t=paused ? 0.46:(progress+=(goal-progress)*(1-Math.exp(-delta/72))),arc=Math.sin(t*Math.PI),bank=Math.sin(t*2*Math.PI);
 const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
 const inView=ease(t/.18),out=ease((t-.86)/.14),travel=ease((t-.1)/.82);
 const reveal=.64+.36*inView-.12*out;
 const size=glass.offsetWidth;
 const y=(compact?27:52)+(travel-.5)*size/stage.offsetHeight*48-3*bank;
 craft.pose?.(t,paused);
 const x=compact?33+1.5*bank+9*(1-inView):59+1.6*bank+6*(1-inView);
 sky.style.transform=paused?'none':'translateY('+Math.min(scrollY*.23,innerHeight*.28)+'px) scale(1.035)';
 const zoom=1+.44*arc;
 glass.style.setProperty('--zoom',zoom);
 glass.style.setProperty('--pan',(-travel*(zoom-.54)) * 100+'%');
 glass.style.clipPath='circle('+50*reveal+'% at 50% 50%)';
 dial.style.transform='translate(-50%,-50%) scale('+reveal+')';
 passLine.style.strokeDashoffset=1-t;
 point.setAttribute('transform','rotate('+(360*t)+' 50 50)');
 craft.style.transform='translate(-50%,-50%) translate3d('+(x-(compact?46:67))+'vw,'+(y-38)+'svh,0) rotateZ('+(-4+7*bank)+'deg) scale('+(1+.17*(1-inView)+.09*out)+')';
 power=paused?0:ease((t-.105)/.07)*(1-ease((t-.87)/.055));
 if(!rinseFrame)rinseFrame=requestAnimationFrame(rinse);
 if(!power)dirt.style.setProperty('--edge',t<.5&&!paused?'-120px':'120vh');
 if(!paused&&Math.abs(goal-progress)>.0003)frame=requestAnimationFrame(draw);
}
function sync(){
 document.body.classList.toggle('motion-paused',paused);
 motion.textContent=paused?'Animaties hervatten':'Animaties pauzeren';
 motion.setAttribute('aria-pressed',String(paused));measure();
}
motion.onclick=()=>{paused=!paused;sync()};
reduced.addEventListener?.('change',()=>{paused=reduced.matches;sync()});
if(window.ResizeObserver)new ResizeObserver(measure).observe(section);
addEventListener('scroll',measure,{passive:true});addEventListener('resize',measure);addEventListener('pageshow',measure);sync();
const pending=document.querySelector('.field');
if(pending){
 const introDone=new MutationObserver(()=>{if(!pending.isConnected){introDone.disconnect();boot()}});
 introDone.observe(pending.parentElement,{childList:true});
}else boot();
})();
