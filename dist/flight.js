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
const section=$('#vlucht');
if(!section)return;
const sky=$('.sky'),glass=$('.glass'),craft=$('.craft'),jet=$('.jet'),stage=$('.stage'),motion=$('#motion'),dialog=$('.cinema'),video=$('.cinema video');
$('.watch').onclick=()=>{dialog.showModal();video.play().catch(()=>{})};
$('.cinema button').onclick=()=>dialog.close();
dialog.onclose=()=>video.pause();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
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
 glass.style.opacity=1-.92*land;
 craft.querySelector('.hose').style.opacity=1-land;
 const x=compact?45+3*bank:71+2.6*bank;
 sky.style.transform=paused?'none':'translateY('+Math.min(scrollY*.23,innerHeight*.28)+'px) scale(1.035)';
 glass.style.transform='translateY('+(-36*t)+'%) rotateY('+(-48+9*bank)+'deg) rotateZ('+(-4+6*t)+'deg)';
 craft.style.transform='translate(-50%,-50%) translate3d('+ (x-(compact?46:67))+'vw,'+(y-38)+'svh,'+(-85+130*arc-70*land)+'px) rotateY('+(-16+29*t)+'deg) rotateX('+(8*bank)+'deg) rotateZ('+(-5+9*bank)+'deg)';
 jet.style.opacity=paused?0:clamp((t-.075)*14)*clamp((.42-t)*14);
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
})();
