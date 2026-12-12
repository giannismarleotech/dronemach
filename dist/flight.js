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
const section=$('#vlucht');
if(!section)return;
const sky=$('.sky'),glass=$('.glass'),craft=$('.craft'),jet=$('.jet'),stage=$('.stage'),motion=$('#motion');
const photos=$('.scene-photos'),shadow=$('.shadow'),list=$('.index'),rows=[...list.children];
let hovered=-1,active=-1,fade=0;
rows.forEach((row,i)=>{
 const pick=()=>{hovered=i;measure()};
 const release=()=>{hovered=-1;measure()};
 row.addEventListener('mouseenter',pick);row.addEventListener('focus',pick);
 row.addEventListener('mouseleave',release);row.addEventListener('blur',release);
});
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
 script('/assets/three.min.js',()=>script('/model.js?v=8',()=>{if(!craft.pose)useFrames()}));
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
const mist=document.createDocumentFragment();
for(let i=0;i<32;i++){
 const drop=document.createElement('i');
 drop.style.cssText='--spread:'+((i*37%31)-15)+'deg;--delay:-'+((i*91)%420)+'ms;--speed:'+(310+i%7*32)+'ms';
 mist.appendChild(drop);
}
jet.appendChild(mist);

function measure(){
 document.body.classList.toggle('scrolled',scrollY>35);
 const rect=section.getBoundingClientRect(),h=stage.offsetHeight;
 compact=innerWidth<=760&&innerHeight>=innerWidth;
 goal=clamp((h*.15-rect.top)/(rect.height-h*.85));
 const area=list.getBoundingClientRect();
 const focus=h*(compact?.67:.53);
 fade=clamp((focus-area.top+180)/180)*clamp((area.bottom-focus+180)/180);
 const index=hovered>=0?hovered:Math.min(rows.length-1,Math.floor(clamp((focus-area.top)/area.height)*rows.length));
 if(active!==index){
   active=index;
   [...photos.children].forEach((img,j)=>img.classList.toggle('chosen',j===active));
 }
 photos.style.opacity=paused?0:fade;
 
 if(progress==null||paused)progress=goal;
 if(!frame)frame=requestAnimationFrame(draw);
}
let lastPaint=0;
function draw(now){
 const delta=Math.min(35,now-lastPaint||16);
 lastPaint=now;
 frame=0;
 const t=paused ? 0.46:(progress+=(goal-progress)*(1-Math.exp(-delta/95))),arc=Math.sin(t*Math.PI),bank=Math.sin(t*2*Math.PI);
 const land=clamp((t-.8)*5),pass=clamp(t*1.65);
 const y=compact?(innerHeight<650?24+8*pass:20+12*pass+3*land):27+23*pass+28*land;
 craft.pose?.(t,paused);
 shadow.style.opacity=land;
 glass.style.opacity=(1-.90*land)*(1-fade);
 craft.querySelector('.hose').style.opacity=1-land;
 const x=compact?45+3*bank:71+2.6*bank;
 sky.style.transform=paused?'none':'translateY('+Math.min(scrollY*.23,innerHeight*.28)+'px) scale(1.035)';
 glass.style.transform='translateY('+(-17*t)+'%) scale('+(1.03+.048*arc)+')';
 craft.style.transform='translate(-50%,-50%) translate3d('+ (x-(compact?46:67))+'vw,'+(y-38)+'svh,'+(-85+130*arc-70*land)+'px) rotateY('+(-16+29*t)+'deg) rotateX('+(8*bank)+'deg) rotateZ('+(-5+9*bank)+'deg)';
 const pressure=paused?0:clamp((t-.075)*14)*clamp((.42-t)*14);
 jet.style.opacity=pressure;
 jet.classList.toggle('flowing',pressure>0);
 jet.style.transform='translateY(-50%) rotate('+(-6+bank*4)+'deg)';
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
