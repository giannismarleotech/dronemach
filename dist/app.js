(()=>{'use strict';document.documentElement.classList.add('js');const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;const intro=document.querySelector('.intro');
const introTemplate=intro?.cloneNode(true);
const finishIntro=(el)=>{el.querySelector('video')?.pause();el.classList.add('intro-dismiss');setTimeout(()=>el.remove(),220)};
async function playIntro(el){
 el.querySelector('.skip-intro').addEventListener('click',()=>finishIntro(el));
 const film=el.querySelector('.field-film');
 if(film&&!reduce){
  film.muted=true;
  film.src=film.dataset.src;
  film.load();
 }
 const logo=el.querySelector('img');
 if(logo&&logo.decode)await Promise.race([logo.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,700))]);
 if(document.hidden)await new Promise(resolve=>{const show=()=>{if(!document.hidden){document.removeEventListener('visibilitychange',show);resolve()}};document.addEventListener('visibilitychange',show)});
 if(!el.isConnected||el.classList.contains('intro-dismiss'))return;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(!el.isConnected||el.classList.contains('intro-dismiss'))return;
  el.classList.add('intro-ready');
  if(film&&!reduce)film.play().then(()=>film.classList.add('playing')).catch(()=>{});

  setTimeout(()=>finishIntro(el),reduce?850:2070);
 }));
}
function showIntro(){document.querySelector('.intro')?.remove();const el=introTemplate.cloneNode(true);document.body.appendChild(el);playIntro(el)}
if(intro){
 playIntro(intro);
 const replay=document.querySelector('.intro-replay');
 if(replay){replay.hidden=false;replay.addEventListener('click',showIntro)}
 addEventListener('pageshow',event=>{if(event.persisted)showIntro()});
}
const menu=document.querySelector('.menu-toggle');const closeMenu=()=>{document.body.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Menu openen')};menu.addEventListener('click',()=>{const open=document.body.classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Menu sluiten':'Menu openen')});const wideScreen=matchMedia('(min-width:761px)');const onWideScreen=e=>{if(e.matches)closeMenu()};if(wideScreen.addEventListener)wideScreen.addEventListener('change',onWideScreen);else if(wideScreen.addListener)wideScreen.addListener(onWideScreen);document.querySelectorAll('header nav a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Tab'&&document.body.classList.contains('menu-open')){const items=[...document.querySelectorAll('header a,header button')].filter(n=>n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden');const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}if(e.key==='Escape'){closeMenu();document.querySelector('.drop').classList.remove('open');document.querySelector('.drop-toggle').setAttribute('aria-expanded','false')}});document.querySelector('.drop-toggle').addEventListener('click',e=>{const open=document.querySelector('.drop').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open))});const reveals=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}}),{threshold:.08});reveals.forEach(e=>obs.observe(e))}else reveals.forEach(e=>e.classList.add('in'));const top=document.querySelector('.top');addEventListener('scroll',()=>top.classList.toggle('visible',scrollY>600),{passive:true});top.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'instant':'smooth'}));const form=document.querySelector('#contact-form');if(form){const q=new URLSearchParams(location.search);for(const field of ['type','dienst'])if(q.has(field)&&[...form.elements[field].options].some(o=>o.value===q.get(field)))form.elements[field].value=q.get(field);form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const labels={offerte:'Offerteaanvraag',testdag:'Aanvraag vrijblijvende testdag',vraag:'Vraag'};const subject=(labels[data.get('type')]||'Aanvraag')+' — Drone Mach';const body=['Naam: '+data.get('naam'),'Bedrijf: '+data.get('bedrijf'),'E-mail: '+data.get('email'),'Telefoon: '+data.get('telefoon'),'Dienst: '+form.elements.dienst.selectedOptions[0].text,'',data.get('bericht')].join('\n');location.href='mailto:info@dronemach.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);document.querySelector('#form-status').textContent='Uw e-mailprogramma wordt geopend. Verstuur daar uw bericht om de aanvraag af te ronden. Opent er niets? Mail rechtstreeks naar info@dronemach.com.'})}})();
