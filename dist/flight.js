(()=>{
const $=s=>document.querySelector(s),directory=$('.directory');
if(directory){
 const prints=$('.prints'),images=[...prints.children];
 directory.querySelectorAll('.index a').forEach((a,i)=>{
  const select=()=>{prints.classList.add('chosen');images.forEach((img,j)=>img.classList.toggle('chosen',i===j))};
  a.addEventListener('pointerenter',select);a.addEventListener('focus',select);
 });
}
const section=$('#vlucht');
if(!section)return;
const sky=$('.sky'),glass=$('.glass'),craft=$('.craft'),jet=$('.jet'),stage=$('.stage'),motion=$('#motion'),dialog=$('.cinema'),video=$('.cinema video');
$('.watch').onclick=()=>{dialog.showModal();video.play().catch(()=>{})};
$('.cinema button').onclick=()=>dialog.close();
dialog.onclose=()=>video.pause();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches,frame=0,progress,goal,compact;
const clamp=t=>Math.max(0,Math.min(1,t));
function measure(){
 document.body.classList.toggle('scrolled',scrollY>35);
 const rect=section.getBoundingClientRect(),h=stage.offsetHeight;
 compact=innerWidth<=760&&innerHeight>=innerWidth;
 goal=clamp((h*.35-rect.top)/(rect.height-h*.45));
 if(progress==null||paused)progress=goal;
 if(!frame)frame=requestAnimationFrame(draw);
}
function draw(){
 frame=0;
 const t=paused ? 0.46:(progress+=(goal-progress)*.19),arc=Math.sin(t*Math.PI),bank=Math.sin(t*2*Math.PI);
 const y=compact?(innerHeight<650?23+10*t:19+18*t):23+48*t;
 const x=compact?45+3*bank:67+2.6*bank;
 sky.style.transform=paused?'none':'translateY('+Math.min(scrollY*.23,innerHeight*.28)+'px) scale(1.035)';
 glass.style.transform='translateY('+(-36*t)+'%) rotateY('+(-48+9*bank)+'deg) rotateZ('+(-4+6*t)+'deg)';
 craft.style.transform='translate(-50%,-50%) translate3d('+ (x-(compact?46:67))+'vw,'+(y-38)+'svh,'+(-140+185*arc)+'px) rotateY('+(-16+29*t)+'deg) rotateX('+(8*bank)+'deg) rotateZ('+(-5+9*bank)+'deg)';
 jet.style.opacity=paused?0:clamp((t-.18)*6)*clamp((.9-t)*8);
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
addEventListener('scroll',measure,{passive:true});addEventListener('resize',measure);addEventListener('pageshow',measure);sync();
})();
