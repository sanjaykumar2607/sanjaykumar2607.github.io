// Progressive enhancement. Content stays readable without animation support.
const root = document.documentElement;
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const motion = $('#motion');
const scene = $('.scene');
let paused = false;
try { paused = localStorage.getItem('main-still') === 'yes' } catch {}
const enabled = () => !paused && !preference.matches && !!Element.prototype.animate;
const counters = [...document.querySelectorAll('[data-count]')];
function resetTilt(){
  scene.style.removeProperty('--rx');
  scene.style.removeProperty('--ry');
}
function applyMotion(){
  const play = enabled();
  root.classList.toggle('still',!play);
  motion.hidden = preference.matches || !Element.prototype.animate;
  motion.title = play ? 'Pause motion' : 'Enable motion';
  motion.setAttribute('aria-label',motion.title);
  motion.querySelector('svg').innerHTML = play
    ? '<path d="M8 5v14m8-14v14" stroke="currentColor" stroke-width="3"/>'
    : '<path d="M6 4 20 12 6 20Z" fill="currentColor"/>';
  if(!play){
    resetTilt();
    document.getAnimations().filter(a=>a.id==='portfolio').forEach(a=>a.cancel());
    counters.forEach(el=>el.textContent=Number(el.dataset.count).toLocaleString('en-US'));
  }
}
motion.onclick=()=>{
  paused=!paused;
  try{localStorage.setItem('main-still',paused?'yes':'no')}catch{}
  applyMotion();
};
preference.addEventListener('change',applyMotion);
applyMotion();

function animate(el,frames,duration,delay=0){
  if(!enabled())return;
  return el.animate(frames,{id:'portfolio',duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.75,.18,1)'});
}
function enter(el,delay){
  animate(el,[{opacity:0,transform:'translateY(26px)',filter:'blur(5px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0)'}],600,delay);
}
if(enabled() && (!location.hash || location.hash==='#top')){
  animate($('.brand img'),[{transform:'rotateY(-90deg) scale(.65)'},{transform:'none'}],740);
  document.querySelectorAll('#intro .meta,#intro h1 span,#intro h3,#intro p,#intro .actions,#intro .socials')
    .forEach((el,i)=>enter(el,i*64));
  for (const [idx,card] of [...document.querySelectorAll('.float')].entries()){
    animate(card,[{opacity:0,transform:'translate(25%,30%) rotateY(-68deg) rotate(19deg) scale(.72)'},
      {opacity:1,transform:getComputedStyle(card).transform}],1160,180+idx*160);
  }
}
scene.addEventListener('pointermove',e=>{
  if(!enabled() || e.pointerType!=='mouse')return;
  const box=scene.getBoundingClientRect();
  scene.style.setProperty('--rx',(0.5-(e.clientY-box.top)/box.height)*15+'deg');
  scene.style.setProperty('--ry',((e.clientX-box.left)/box.width-0.5)*20+'deg');
});
scene.addEventListener('pointerleave',resetTilt);
// Separate the panels as the title leaves the viewport.
function fan(){
  const progress = enabled()? Math.min(1,Math.max(0,scrollY / Math.max(scene.offsetHeight,1))):0;
  scene.style.setProperty('--fan',String(progress));
}
addEventListener('scroll',fan,{passive:true});
addEventListener('resize',fan);
motion.addEventListener('click',fan);
preference.addEventListener('change',fan);
fan();
function count(el){
  const goal=Number(el.dataset.count);
  const start=performance.now();
  function tick(now){
    if(!enabled())return;
    const t=Math.min(1,Math.max(0,(now-start)/1150));
    el.textContent=Math.round(goal*(1-(1-t)**3)).toLocaleString('en-US');
    if(t<1)requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
if('IntersectionObserver' in window){
  const reveal=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue;
      reveal.unobserve(target);
      if(!enabled() || target.matches(':focus-within'))continue;
      if(target.hasAttribute('data-count'))count(target);
      else enter(target,innerWidth>800 && target.matches('article')?[...target.parentElement.children].indexOf(target)*120:0);
    }
  },{threshold:.08});
  document.querySelectorAll('.block h2,article,[data-count],.entry,#courses-list,#skills-list,#case ol,footer .link').forEach(el=>reveal.observe(el));
}

// Turn the three existing evidence steps into keyboard-operable disclosures.
const steps=[...document.querySelectorAll('#case li')];
steps.forEach((li,i)=>{
  const h=li.querySelector('h3');
  const button=document.createElement('button');
  const panel=document.createElement('div');
  button.textContent=h.textContent;
  panel.id='evidence-'+i;
  panel.append(li.querySelector('p'),li.querySelector('a'));
  li.append(panel);
  h.replaceChildren(button);
  button.setAttribute('aria-controls',panel.id);
  button.setAttribute('aria-expanded',String(i===0));
  panel.hidden=i!==0;
  button.onclick=()=>{
    const expand=panel.hidden;
    for(const step of steps){
      step.querySelector('button').setAttribute('aria-expanded','false');
      step.querySelector('div').hidden=true;
    }
    if(expand){
      panel.hidden=false;
      button.setAttribute('aria-expanded','true');
      animate(panel,[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],360);
    }
  };
});
