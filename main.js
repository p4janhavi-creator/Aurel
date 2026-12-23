const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* loading screen */
const loader=$('#loader');
const done=()=>loader.classList.add('off');
if(calm||location.hash) done(); else {
  const t0=performance.now(), steps=$$('li',loader);
  const tick=t=>{const p=Math.min(100,(t-t0)/2600*100);loader.style.setProperty('--p',p);$('#pct').textContent=String(p|0).padStart(2,'0');
    steps.forEach((l,i)=>l.classList.toggle('on',i===Math.min(3,p/25|0)));p<100?requestAnimationFrame(tick):setTimeout(done,300)};
  requestAnimationFrame(tick); loader.onclick=done; setTimeout(done,4500);
}

/* Scroll through the architectural arrival and handwritten welcome. */
const walk=$('.walk'), stage=$('.stage'), scenes=$$('.scene',walk), copies=$$('.copy',stage), dots=$$('.pager li');
const clamp=v=>Math.max(0,Math.min(1,v));
const helloStroke=$('.hello-script');
let helloWriting=null;
function updateHelloWriting(progress){
  if(calm || !helloStroke)return;
  if(progress<.12 && helloWriting){
    helloWriting.cancel();
    helloWriting=null;
  }else if(progress>=.34 && !helloWriting){
    helloWriting=helloStroke.animate(
      [{strokeDashoffset:'1'},{strokeDashoffset:'0'}],
      {duration:3800,easing:'cubic-bezier(.32,.08,.64,.96)',fill:'forwards'}
    );
  }
}
function setWalkState(progress){
  updateHelloWriting(progress);
  const hello=progress>=.47;
  dots.forEach((d,i)=>d.classList.toggle('on',i===(hello?1:0)));
  stage.classList.toggle('light',!hello);
  stage.classList.toggle('at-hero',!hello);
  scenes.forEach((scene,i)=>scene.classList.toggle('live',i===(hello?1:0)));
}
function initWalkthrough(){
  const script=$('.hello-script');
  if(window.gsap&&window.ScrollTrigger&&!calm){
    document.documentElement.classList.add('gsap-enabled');
    gsap.registerPlugin(ScrollTrigger);
    gsap.set(scenes[0],{autoAlpha:1,scale:1});
    gsap.set(scenes[1],{autoAlpha:0});
    gsap.set(copies[0],{autoAlpha:1,y:0});
    const tl=gsap.timeline({scrollTrigger:{trigger:walk,start:'top top',end:'bottom bottom',scrub:1,invalidateOnRefresh:true,onUpdate:self=>setWalkState(self.progress)}});
    tl.to(copies[0],{autoAlpha:0,y:-18,duration:.22,ease:'power1.in'},.02)
      .to(scenes[1],{autoAlpha:1,duration:.38,ease:'power1.inOut'},.08)
      .to(scenes[0],{autoAlpha:0,scale:1.025,duration:.38,ease:'power1.inOut'},.08)
      .to('.hello-svg',{yPercent:-22,opacity:0,duration:.27,ease:'power1.inOut'},.92);
    setWalkState(0);
    ScrollTrigger.refresh();
  }else if(!calm){
    const fallback=()=>{
      const q=clamp((scrollY-walk.offsetTop)/Math.max(1,walk.offsetHeight-stage.offsetHeight));
      const mix=clamp((q-.08)/.38);
      scenes[0].style.opacity=1-mix;
      scenes[1].style.opacity=mix;
      scenes.forEach(s=>s.style.visibility='visible');
      copies[0].style.opacity=1-mix;
      copies[0].style.visibility=mix<1?'visible':'hidden';
      const exit=clamp((q-.81)/.19);
      const svg=$('.hello-svg');
      svg.style.opacity=1-exit;
      svg.style.transform='translateY('+(-22*exit)+'%)';
      setWalkState(q);
    };
    addEventListener('scroll',fallback,{passive:true});addEventListener('resize',fallback);fallback();
  }
}

function onScroll(){
  const y=scrollY,max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  $('#top-bar').classList.toggle('solid',y>20);
  const enquiry=$('#enquiry');
  document.body.classList.toggle('light-opening',y>walk.offsetTop+(walk.offsetHeight-stage.offsetHeight)*.38 && y<enquiry.offsetTop+enquiry.offsetHeight-80);
  $('#progress').style.transform=`scaleX(${clamp(y/max)})`;
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();initWalkthrough();
dots.forEach((d,i)=>d.firstChild.onclick=()=>{
  const target=(walk.offsetHeight-stage.offsetHeight)*(i===0?0:.60);
  window.scrollTo({top:walk.offsetTop+target,behavior:calm?'auto':'smooth'});
});
/* liquid navigation */
const menu=$('#menu'), mb=$('.menu-btn'), menuClose=$('.menu-close'), menuLinks=$$('.m-links a',menu);
const liquidNoise=$('#liquid-noise'), liquidMap=$('#liquid-map');
let menuOpen=false, menuTl=null;
function setMenu(open){
  if(open===menuOpen)return;
  menuOpen=open;
  menu.inert=!open;menu.setAttribute('aria-hidden',String(!open));
  mb.setAttribute('aria-expanded',String(open));
  $('.menu-label',mb).textContent=open?'CLOSE':'MENU';
  document.body.classList.toggle('menu-open',open);
  if(window.gsap&&!calm){
    if(menuTl)menuTl.kill();
    if(open){
      menu.classList.add('open');
      gsap.set(menu,{autoAlpha:1,clipPath:'inset(0 0 100% 0)'});
      gsap.set('.menu-liquid',{filter:'url(#aurel-liquid)',scaleY:1,transformOrigin:'top'});
      gsap.set(menuLinks,{y:34,autoAlpha:0,clipPath:'inset(0 0 100% 0)'});
      gsap.set('.menu-top,.menu-aside,.menu-bottom',{autoAlpha:0,y:18});
      if(liquidNoise)gsap.set(liquidNoise,{attr:{baseFrequency:'0.035 0.055'}});
      if(liquidMap)gsap.set(liquidMap,{attr:{scale:82}});
      menuTl=gsap.timeline({onComplete:()=>{gsap.set('.menu-liquid',{clearProps:'filter'});if(menuClose)menuClose.focus()}})
        .to(menu,{clipPath:'inset(0 0 0% 0)',duration:.92,ease:'power4.inOut'})
        .to(liquidMap,{attr:{scale:0},duration:1.05,ease:'power3.out'},.12)
        .to(liquidNoise,{attr:{baseFrequency:'0.012 0.02'},duration:1.05,ease:'power2.out'},.12)
        .to('.menu-top',{autoAlpha:1,y:0,duration:.42,ease:'power2.out'},.34)
        .to(menuLinks,{autoAlpha:1,y:0,clipPath:'inset(0 0 0% 0)',duration:.58,stagger:.075,ease:'power3.out'},.42)
        .to('.menu-aside,.menu-bottom',{autoAlpha:1,y:0,duration:.5,stagger:.08,ease:'power2.out'},.72);
    }else{
      menuTl=gsap.timeline({onComplete:()=>{menu.classList.remove('open');gsap.set(menu,{clearProps:'all'});menu.inert=true;mb.focus()}})
        .to(menuLinks,{autoAlpha:0,y:-14,duration:.22,stagger:.025,ease:'power2.in'})
        .to(menu,{clipPath:'inset(0 0 100% 0)',duration:.58,ease:'power3.inOut'},.12);
    }
  }else{
    menu.classList.toggle('open',open);
    if(!open)mb.focus();else menuClose?.focus();
  }
}
mb.onclick=()=>setMenu(!menuOpen);menuClose.onclick=()=>setMenu(false);
menuLinks.forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menuOpen){setMenu(false);return}
  if(e.key==='Tab'&&menuOpen){const focusables=$$('a[href],button:not([disabled])',menu).filter(el=>el.offsetParent!==null);if(!focusables.length)return;const first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
});


/* 3-step enquiry */
const wz=$('#wizard'), fs=$$('fieldset',wz), tabs=$$('.tabs li',wz); let step=0;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function go(n){step=n;fs.forEach((f,i)=>f.classList.toggle('on',i===n));tabs.forEach((t,i)=>{t.classList.toggle('on',i===n);t.classList.toggle('ok',i<n)});
  if(n===2){const d=new FormData(wz);$('.summary',wz).innerHTML=`<button type="button">Edit</button><b>${esc(d.getAll('need').join(', '))}</b><br>${esc(d.get('type'))} · ${esc(d.get('area'))} · ${esc(d.get('when'))}`;$('.summary button',wz).onclick=()=>go(0)}
  if(wz.getBoundingClientRect().top<0) wz.scrollIntoView()}
$$('.next',wz).forEach(b=>b.onclick=()=>{const err=$('.err',fs[0]);if(step===0&&!$('input:checked',fs[0])){err.textContent='Pick at least one option to continue.';return}err.textContent='';go(step+1)});
$$('.back',wz).forEach(b=>b.onclick=()=>go(step-1));
wz.onsubmit=e=>{e.preventDefault();if(step<2){$('.next',fs[step]).click();return}
  const bad=$$('input',fs[2]).find(i=>!i.checkValidity());
  if(bad){$('.err',fs[2]).textContent={name:'Enter your name.',phone:'Enter a phone number with at least 10 digits.',email:'Check the email address.',ok:'Tick the box so we can contact you.'}[bad.name];bad.focus();return}
  wz.classList.add('sent')};
$('#quick').onsubmit=e=>{e.preventDefault();e.target.reset();$('.ok',e.target).textContent='Thank you. Your enquiry is in. (Sample: nothing was sent.)'};

/* properties */
const props=$$('.prop'); let kind='';
function filter(){const l=$('#f-loc').value,b=$('#f-bhk').value,m=+$('#f-bud').value;let n=0;
  props.forEach(p=>{const d=p.dataset,ok=(!kind||d.kind===kind)&&(!l||d.loc===l)&&(!b||d.bhk===b)&&(!m||(d.price&&+d.price<=m));p.hidden=!ok;n+=ok});
  $('.empty').hidden=n>0}
$$('.filters select').forEach(s=>s.onchange=filter);
$$('.chips').forEach(c=>$$('button',c).forEach(b=>b.onclick=()=>{$$('button',c).forEach(x=>x.classList.toggle('on',x===b));
  if(c.dataset.f==='kind'){kind=b.dataset.v;filter()}else $$('.masonry figure').forEach(f=>f.hidden=!!b.dataset.v&&f.dataset.cat!==b.dataset.v)}));
$('.clear').onclick=()=>{$$('.filters select').forEach(s=>s.value='');$('.filters .chips button').click()};
$$('.locs button').forEach(b=>b.onclick=()=>{$('.clear').click();$('#f-loc').value=b.dataset.loc;filter();$('#projects').scrollIntoView()});

/* dialog: property details, photos, legal */
const modal=$('#modal'), body=$('div',modal);
function open(html,cls=''){body.innerHTML=html;modal.className=cls;modal.showModal()}
$('.x').onclick=()=>modal.close(); modal.onclick=e=>e.target===modal&&modal.close();
props.forEach(p=>$('.view',p).onclick=()=>{
  const full=$('h3',p).textContent==='The Linden Terrace';
  open(`<small>${p.dataset.loc}, Pune · Sample listing</small><h2>${$('h3',p).innerHTML}</h2><img src="${full?'assets/img/linden_big.webp':$('img',p).getAttribute('src')}" alt=""><p>${$('p',p).innerHTML} · <b>${$('strong',p).textContent}</b></p>`+
  (full?`<div class="specs"><div><small>CARPET AREA</small>1,420 sq ft</div><div><small>CONFIGURATION</small>3 BHK + study</div><div><small>FLOOR</small>12 of 24</div><div><small>POSSESSION</small>Ready (sample)</div></div><p>Set on a quiet Balewadi lane, The Linden Terrace is planned around daylight and cross-ventilation. Each three-bedroom residence opens onto a deep balcony, with a study that doubles as a guest room.</p><p><b>Amenities:</b> clubhouse and lounge, lap pool, gym, kids' play court, landscaped courtyard, EV charging, power backup, 24-hour security.</p><p class="small">₹17,260 per sq ft carpet (sample) · RERA ID P5210000000 (sample only, not a real registration)</p>`:'')+
  `<a class="btn gold" href="#enquiry" style="margin-top:18px"><span>Request a visit</span><i>↗</i></a>`);
  $('a',body).onclick=()=>modal.close()});
$$('.masonry figure').forEach(f=>{f.onclick=()=>open($('img',f).outerHTML.replace('loading="lazy"','')+`<p>${$('figcaption',f).innerHTML}</p>`,'photo');f.onkeydown=e=>e.key==='Enter'&&f.click()});
$$('[data-legal]').forEach(b=>b.onclick=()=>open(b.dataset.legal==='privacy'?'<h2>Privacy</h2><p>This is a design concept. The forms do not send or store anything you type. The map is loaded from Google, which applies its own privacy policy.</p>':'<h2>Terms</h2><p>AUREL Estates is fictional. Listings, prices, people, reviews and contact details are placeholders and are not an offer of any property.</p>'));

/* why-us slider */
const tr=$('.track'), cards=$$('article',tr), stepW=()=>cards[1].offsetLeft-cards[0].offsetLeft;
function sync(){const max=tr.scrollWidth-tr.clientWidth, r=max?tr.scrollLeft/max:1;
  const i=r>.99?cards.length:Math.round(tr.scrollLeft/stepW())+1;
  $('.num').textContent=`0${i} / 0${cards.length}`;$('.bar i').style.width=`${20+r*80}%`;$('.prev').disabled=r<.01;$('.nxt').disabled=r>.99}
tr.onscroll=sync; $('.prev').onclick=()=>tr.scrollBy({left:-stepW(),behavior:'smooth'}); $('.nxt').onclick=()=>tr.scrollBy({left:stepW(),behavior:'smooth'}); sync();

/* client tabs */
$$('.who-tabs button').forEach((b,i,a)=>b.onclick=()=>{a.forEach(x=>x.classList.toggle('on',x===b));$$('.who').forEach((w,j)=>w.classList.toggle('on',i===j))});

/* counters and reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);
  if(t.dataset.count){const n=+t.dataset.count,s=performance.now();const f=x=>{const p=clamp((x-s)/1200);t.textContent=Math.round(n*p).toLocaleString('en-US');p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}else t.classList.add('in')}),{threshold:.15});
$$('[data-count]').forEach(e=>io.observe(e));
if(!calm) $$('.sec h2,.sec .lab,.values div,.locs button,blockquote,.team>div,.stats-story').forEach(e=>{e.classList.add('rv');io.observe(e)});

/* Keep the navigation available at the top edge and on keyboard focus. */

const topBar=$('#top-bar');
let pointerAtTop=false;
function updateOpeningNavigation(){
  topBar.classList.toggle('at-opening',scrollY<40&&!pointerAtTop);
}
addEventListener('pointermove',e=>{
  const next=e.clientY<72;
  if(next!==pointerAtTop){pointerAtTop=next;updateOpeningNavigation()}
},{passive:true});
addEventListener('scroll',updateOpeningNavigation,{passive:true});
updateOpeningNavigation();
