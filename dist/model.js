(()=>{
const host=document.querySelector('.craft');
if(!host||!window.THREE||!document.createElement("canvas").getContext("webgl2"))return;
const T=THREE,V=T.Vector3,scene=new T.Scene(),camera=new T.PerspectiveCamera(18,750/365,.1,80);
let renderer;
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch{return}
const canvas=renderer.domElement;
canvas.className='aircraft';
const model=new T.Group();scene.add(model);
camera.position.set(0,0,19.5);camera.lookAt(0,0,0);
const studio=document.createElement('canvas');studio.width=1024;studio.height=512;
const ctx=studio.getContext('2d'),g=ctx.createLinearGradient(0,0,0,512);
for(const [v,c] of [[0,'#83adc7'],[.36,'#eff7ff'],[.5,'#cbd7dc'],[.51,'#343c44'],[.66,'#657077'],[1,'#202732']])g.addColorStop(v,c);
ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);
for(const x of [40,300,510,835]){
 ctx.fillStyle='#192532';ctx.fillRect(x,172,78,143);
 ctx.fillStyle='white';ctx.fillRect(x+80,42,94,184);
}
const env=new T.CanvasTexture(studio);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;scene.environment=env;
// Reflections pick up the sky, mullions and warm stone of the facade.
new T.TextureLoader().load('/assets/tower.webp',photo=>{
 photo.mapping=T.EquirectangularReflectionMapping;
 photo.colorSpace=T.SRGBColorSpace;
 scene.environment=photo;
 schedule();
});
const surface=document.createElement('canvas');surface.width=surface.height=256;
const grain=surface.getContext('2d'),noise=grain.createImageData(256,256);
for(let i=0;i<noise.data.length;i+=4){
 const shade=225+Math.floor(Math.random()*30);
 noise.data.set([shade,shade,shade,255],i);
}
grain.putImageData(noise,0,0);
const texture=new T.CanvasTexture(surface);texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.repeat.set(3,3);
const mat=(color,metalness=.1,roughness=.38)=>new T.MeshStandardMaterial({color,metalness,roughness});
const white=mat(0xf3f4f4,.18,.26),pearl=mat(0xb2bac1,.33,.32),dark=mat(0x1d2126,.58,.21),rubber=mat(0x0c1015,.03,.68),steel=mat(0xa2acb8,.92,.16),alloy=mat(0x414951,.84,.27),black=mat(0x080c10,.32,.35),gold=mat(0xc98929,.76,.32),red=mat(0xcf2210),orange=mat(0xff9300),blue=new T.MeshBasicMaterial({color:0x68d8ff});
for(const finish of [white,alloy,dark,steel]){finish.roughnessMap=texture}
const globe=new T.SphereGeometry(1,48,24),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,48);
function add(geo,m,x,y,z,parent=model){
 const a=new T.Mesh(geo,m);a.position.set(x,y,z);parent.add(a);return a;
}
function box(x,y,z,w,h,d,m){const a=add(cube,m,x,y,z);a.scale.set(w,h,d);return a}
function round(x,y,z,w,h,d,r,m){
 const s=new T.Shape(),a=w/2,b=h/2;
 s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
 const geo=new T.ExtrudeGeometry(s,{depth:d,bevelThickness:r*.55,bevelSize:r*.55,bevelSegments:5,curveSegments:7});geo.center();return add(geo,m,x,y,z);
}
const up=new V(0,1,0);
function rod(a,b,r,m){
 const v=new V(...b).sub(new V(...a)),o=add(cyl,m,...new V(...a).addScaledVector(v,.5).toArray());o.scale.set(r,v.length(),r);o.quaternion.setFromUnitVectors(up,v.normalize());return o
}
function wire(points,r,m){return add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new V(...p))),24,r,8,false),m,0,0,0)}
function drum(x,y,z,r,h,m){const o=add(cyl,m,x,y,z);o.scale.set(r,h,r);return o}
function bolt(x,y,z){drum(x,y,z,.035,.024,steel);box(x,y+.014,z,.038,.008,.008,black)}
// Central frame, upper battery enclosure, seals and mounting straps
round(0,.27,0,2.1,.42,1.22,.14,white);
round(0,.037,0,1.94,.09,1.22,.04,dark);
round(-.08,-.09,0,1.54,.18,1.03,.06,alloy);
round(-.08,.76,0,1.66,.47,1.04,.075,white);
round(-.08,1.016,0,1.62,.038,1,.028,pearl);
for(const x of [-.61,.46]){
 round(x,.78,0,.103,.524,1.14,.026,rubber);
 box(x,.62,.594,.146,.14,.048,alloy);box(x,.62,.62,.09,.07,.009,black);
 for(const z of [-.42,.42])bolt(x,1.057,z);
}
for(const side of [-1,1]){
 for(let i=0;i<8;i++)box(-.48+i*.084,.31,side*.69,.046,.135,.009,dark).rotation.z=-.22;
 for(const x of [-.9,.86]){rod([x,.32,side*.68],[x,.32,side*.7],.034,steel)}
 box(.69,.33,side*.686,.28,.052,.018,orange);
}
drum(-.11,1.12,0,.074,.2,dark);drum(-.11,1.22,0,.244,.09,pearl);drum(-.11,1.274,0,.227,.03,white);
const label=document.createElement('canvas');label.width=512;label.height=184;
const pen=label.getContext('2d');pen.font='900 72px Arial';pen.fillStyle='#10151c';
pen.fillText('DRONE',20,78);pen.fillText('MACH',20,148);
pen.fillStyle='#ff9800';pen.fillRect(4,23,7,128);
const decal=new T.CanvasTexture(label);decal.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());decal.colorSpace=T.SRGBColorSpace;
add(new T.PlaneGeometry(.76,.273),new T.MeshBasicMaterial({map:decal,transparent:true}),.012,.788,.567);
const rotors=[];
const disc=new T.CircleGeometry(1.43,72);
const blur=document.createElement('canvas');blur.width=blur.height=256;
const brush=blur.getContext('2d'),falloff=brush.createRadialGradient(128,128,0,128,128,128);
for(const [radius,opacity] of [[0,0],[.18,.27],[.43,.18],[.77,.12],[.93,.085],[1,0]])falloff.addColorStop(radius,'rgba(24,36,45,'+opacity+')');
brush.fillStyle=falloff;brush.fillRect(0,0,256,256);
const air=new T.MeshBasicMaterial({map:new T.CanvasTexture(blur),transparent:true,opacity:.76,side:T.DoubleSide,depthWrite:false});
for(const sx of [-1,1])for(const sz of [-1,1]){
 const x=3.04*sx,z=2.14*sz;
 const point=t=>[sx*(.65+2.39*t),.12+.25*t,sz*(.42+1.72*t)];
 rod(point(0),point(1),.093,dark);
 for(const [a,b,r,m] of [[.035,.18,.142,alloy],[.18,.21,.115,steel],[.22,.235,.1,black],[.76,.8,.099,sx===1?orange:red],[.895,1,.125,alloy]])rod(point(a),point(b),r,m);
 wire([point(.1),[sx*1.12,.03,sz*.79],[sx*1.55,.12,sz*1.11],point(.68),point(.94)],.021,rubber);
 for(const [y,r,h,m] of [[.27,.22,.11,black],[.34,.234,.04,steel],[.43,.21,.14,dark],[.52,.2,.04,steel],[.63,.213,.17,alloy],[.73,.19,.04,black],[.79,.084,.09,steel],[.862,.069,.056,dark]])drum(x,y,z,r,h,m);
 for(let i=0;i<16;i++){
 const a=i*Math.PI/8;
 box(x+Math.cos(a)*.211,.634,z+Math.sin(a)*.211,.016,.105,.031,black).rotation.y=-a;
 }
 box(x,.422,z+.211,.145,.05,.024,sz>0?blue:red);
 const hub=new T.Group();model.add(hub);hub.position.set(x,.809,z);rotors.push(hub);
 const disk=add(disc,air,0,0,0,hub);disk.rotation.x=-Math.PI/2;
 for(const sign of [-1,1]){const blade=add(globe,new T.MeshBasicMaterial({color:0x151f2a,transparent:true,opacity:.115,depthWrite:false}),.743*sign,0,.028*sign,hub);blade.scale.set(.69,.018,.087);blade.rotation.x=.24}
}
// Skids, clamps, plumbing and stainless spray boom
for(const z of [-.77,.77]){
 for(const sign of [-1,1]){
 const a=[sign*.53,-.13,z*.62],b=[sign*.98,-1.69,z];
 rod(a,b,.055,dark);rod(a,[sign*.59,-.34,z*.67],.089,alloy);
 rod(b,[sign*.94,-1.53,z*.97],.077,black);
 }
 rod([-1.53,-1.7,z],[1.53,-1.7,z],.063,dark);
 for(const sign of [-1,1])rod([sign*1.4,-1.7,z],[sign*1.57,-1.7,z],.069,sign<0?red:rubber);
}
rod([-.67,-.29,0],[.69,-.29,0],.118,alloy);
rod([.56,-.29,0],[4.29,-.29,0],.048,steel);
for(const [a,b,r,m] of [[.66,.81,.103,gold],[.82,1.13,.084,dark],[1.2,1.35,.072,black],[3.48,3.55,.068,black],[4.16,4.31,.079,gold],[4.31,4.43,.071,red]])rod([a,-.29,0],[b,-.29,0],r,m);
wire([[-.68,-.29,0],[-1.03,-.39,.19],[-1.12,-.86,.34],[-1.37,-1.21,.47]],.042,rubber);
wire([[.3,-.08,.34],[.51,-.47,.38],[.94,-.53,.22],[1.29,-.29,0]],.023,black);
scene.add(new T.HemisphereLight(0xfffaff,0x5d6570,.62));
function light(pos,color,strength){const l=new T.DirectionalLight(color,strength);l.position.set(...pos);scene.add(l)}
light([4,8,4],0xfff4e3,1.75);light([-3,2,-5],0xe2f3ff,2);
// Moving rim lights and detailed mechanical fittings
const rim=new T.DirectionalLight(0xffb450,1.3);scene.add(rim);
const strip=new T.DirectionalLight(0xc3e6ff,1);scene.add(strip);
for(const s of [-1,1]){
 for(const z of [-1,1]){
  const x=s*3.04,k=z*2.14;
  drum(x,.79,k,.114,.032,alloy);
  drum(x,.897,k,.043,.019,steel);
  for(const a of [0,1.57,3.14,4.71])drum(x+.142*Math.cos(a),.76,k+.142*Math.sin(a),.017,.02,steel);
  for(const t of [.29,.31,.70,.72]){
   const end=u=>[s*(.65+2.39*u),.12+.25*u,z*(.42+1.72*u)];
   rod(end(t),end(t+.009),.098,steel);
  }
  rod([s*.95,-1.7,z*.77],[s*1.04,-1.7,z*.77],.08,alloy);
 }
 for(let i=0;i<6;i++)box(-.43+i*.128,1.044,s*.385,.08,.008,.024,alloy);
 for(const x of [-.51,.35])bolt(x,1.053,s*.31);
}
round(-.026,.08,.69,.32,.115,.038,.022,rubber);
rod([0,.08,.713],[0,.08,.75],.055,alloy);
rod([0,.08,.75],[0,.08,.758],.038,black);
const lens=add(globe,mat(0x102838,.65,.1),0,.08,.758);lens.scale.set(.03,.03,.008);
// Soft contact shading between the battery case and frame.
const shade=new T.MeshBasicMaterial({map:new T.CanvasTexture(blur),transparent:true,opacity:1,depthWrite:false});
const baseShade=add(new T.PlaneGeometry(2.24,1.42),shade,-.08,.555,0);
baseShade.rotation.x=-Math.PI/2;
// Recessed inspection lens, seals and a braided supply line.
const optics=mat(0x102e45,.72,.08);
round(.43,-.23,.36,.48,.29,.43,.075,alloy);
for(const [z,r,m] of [[.61,.145,rubber],[.64,.121,steel],[.66,.102,black],[.68,.083,optics]]){
 rod([.43,-.23,z-.04],[.43,-.23,z],r,m);
}
for(const side of [-1,1]){
 box(-.08,.963,.554*side,1.52,.012,.008,alloy);
 for(const x of [-.78,.63])rod([x,.72,.548*side],[x,.72,.574*side],.025,steel);
 const curve=new T.CatmullRomCurve3([new V(-.7,-.1,.4*side),new V(-1.07,-.32,.56*side),new V(-1.45,-.04,.9*side),new V(-1.68,.2,1.15*side)]);
 model.add(new T.Mesh(new T.TubeGeometry(curve,24,.024,8,false),rubber));
}
const hose=host.querySelector('.hose path'),jet=host.querySelector('.jet');
function project(x,y,z){
 const p=new V(x,y,z).applyMatrix4(model.matrixWorld).project(camera);
 return [(1+p.x)*375,(1-p.y)*182.5];
}

let pos=.33,paused=true,visible=false,raf=0,previous=0;
function render(time){
 raf=0;
 if(!visible)return;
 if(!paused&&time-previous<15){raf=requestAnimationFrame(render);return}
 previous=time;
 const arc=Math.sin(pos*2*Math.PI);
 rim.position.set(6*Math.cos(pos*7),2,-4);
 strip.position.set(-5,3,4*Math.sin(pos*8));
 model.rotation.set(.15+.215*Math.sin(pos*5.7+.3),-.32+Math.PI*2*pos,-.035+.096*arc,'ZXY');
 model.position.y=.12+(paused?0:.052*Math.sin(time*.0022));
 rotors.forEach((rotor,i)=>rotor.rotation.y=i*1.1+time*.042*(i%2?-1:1));
 renderer.render(scene,camera);
 const focus=[[0,.82,.52],[4.43,-.29,0],[.12,-1.7,.77]][Number(host.dataset.part)||0];
 const [px,py]=project(...focus);
 const marker=host.querySelector('.locator');
 marker.style.left=px/7.5+'%';marker.style.top=py/3.65+'%';
 const [x,y]=project(-1.37,-1.21,.47),[nx,ny]=project(4.43,-.29,0);
 hose.setAttribute('d','M'+x+' '+y+' C'+(x-110)+' '+(y+120)+' 340 750 206 1300 S265 2200 170 3200');
 jet.style.left=nx/7.5+'%';jet.style.top=ny/3.65+'%';
 host.classList.add('rendered');
 if(!paused)raf=requestAnimationFrame(render);
}
function schedule(){if(!raf&&visible)raf=requestAnimationFrame(render)}
function size(){

 const width=Math.min(3840,Math.ceil(host.clientWidth*Math.max(host.clientWidth>945?3.25:2.65,devicePixelRatio)));
 renderer.setSize(width,Math.round(width*365/750),false);schedule()
}
host.append(canvas);size();
new ResizeObserver(size).observe(host);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()},{rootMargin:'180px'}).observe(host.closest('.stage'));
canvas.addEventListener('webglcontextlost',()=>{visible=false;host.classList.remove('rendered')});
canvas.addEventListener('webglcontextrestored',()=>{visible=true;schedule()});
host.pose=(t,stop)=>{pos=t;paused=stop;schedule()};
host.dispatchEvent(new Event('ready3d'));
})();
