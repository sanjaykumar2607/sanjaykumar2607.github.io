const p = window.portfolio;
const $ = s => document.querySelector(s);
const icons = {
  network:'<rect x="9" y="2" width="6" height="5" rx="1"/><path d="M12 7v5M5 16v-4h14v4"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/>',
  data:'<path d="M3 3v18h18M8 16v-5m5 5V5m5 11V8"/>',
  shield:'<path d="m12 2 9 4v5q0 7-9 11-9-4-9-11V6zM8 12l3 3 5-6"/>',
  pin:'<circle cx="12" cy="10" r="2.5"/><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>',
  arrow:'<path d="M5 19 19 5M5 5h14v14"/>',
  down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  github:'<path d="M9 22v-4c0-1 .2-1.5 1-2-4-.4-7-2-7-7 0-1.3.4-2.6 1.5-3.5C4 4.3 4 3.3 4.5 2L8 3.5a14 14 0 0 1 8 0L19.5 2c.5 1.3.5 2.3 0 3.5C20.6 6.4 21 7.7 21 9c0 5-3 6.6-7 7 .8.5 1 1 1 2v4M9 20c-5 1-4-3-7-3"/>',
  linkedin:'<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7M7 7v.1M11 10v7m0-4a3 3 0 0 1 6 0v4"/>'
};
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
function link(label, url, symbol='arrow', className='link'){
  if (!/^(https:\/\/|mailto:|\/|#)/.test(url)) throw Error('Check link in content.js');
  return `<a class="${className}" href="${escape(url)}">${escape(label)}${icon(symbol)}</a>`;
}
const socials = ['github','linkedin'].map((id,i)=>`<a href="${escape(p[id])}">${icon(id)}${['GitHub','LinkedIn'][i]}</a>`).join('');
$('#resume').href=p.resume;
$('#resume').innerHTML='Résumé '+icon('arrow');
$('#intro').innerHTML=`
  <div class="meta"><span><i></i>${escape(p.status)}</span><span>${icon('pin')}${escape(p.location)}</span></div>
  <h1><span>${escape(p.name)}</span><br><span>${escape(p.surname)}<b>.</b></span></h1>
  <h3>${escape(p.role)}</h3>
  <p>${escape(p.intro)}</p>
  <div class="actions">${link('Explore work','#work','down','btn primary')}<a class="btn" href="mailto:${escape(p.email)}">${icon('mail')}Email me</a></div>
  <div class="socials">${socials}</div>`;
$('.cards').innerHTML=p.work.map(w=>`<article>
  <a class="area" href="${escape(w.site)}"><span>${icon(w.icon)}</span>${icon('arrow')}<h3>${escape(w.title)}</h3></a>
  ${w.metric ? `<div class="metric"><strong data-count="${Number(w.metric)}">${Number(w.metric).toLocaleString("en-US")}</strong> ${escape(w.unit)}</div>` : ""}
  <p>${escape(w.summary)}</p><div class="tags">${w.skills.map(x=>'<span>'+escape(x)+'</span>').join('')}</div>
  <div class="deep">${w.links.map(([name,url])=>link(name,url)).join('')}</div></article>`).join('');
const study=p.caseStudy;
$('#case').innerHTML=`<div><small>Lab walkthrough · DHCP</small><h2>${escape(study.title)}</h2><p>${escape(study.description)}</p></div>
  <ol>${study.steps.map(([title,text,name,url])=>`<li><h3>${escape(title)}</h3><p>${escape(text)}</p>${link(name,url)}</li>`).join('')}</ol>`;
$('#timeline').innerHTML=p.background.map(([date,title,org,text])=>`<div class="entry"><time>${escape(date)}</time><h3>${escape(title)}</h3><strong>${escape(org)}</strong><p>${escape(text)}</p></div>`).join('')+link('Academic projects',p.research);
$('#skills-list').innerHTML=p.skills.map(([name,text])=>`<strong>${escape(name)}</strong><p>${escape(text)}</p>`).join('');
$('#courses-list').innerHTML='<h3>Selected courses &amp; credentials</h3>'+p.courses.map(([name,issuer,url])=>`<div class="course"><div><strong>${escape(name)}</strong><br>${escape(issuer)}</div>${url?link('Badge',url):''}</div>`).join('')+link('View all training',p.training);
$('footer .wrap').innerHTML=`<small>Contact</small><h2>Get in touch</h2><p>${escape(p.contact)}</p>${link(p.email,'mailto:'+p.email)}<div class="socials">${socials}${link('Résumé',p.resume)}<a href="#top">Back to top ↑</a></div>`;
function menu(open){
  $('#toggle').setAttribute('aria-expanded',String(open));
  $('#menu').classList.toggle('open',open);
  $('#toggle').textContent=open?'×':'☰';
}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#toggle')) menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('#menu').classList.contains('open')){menu(false);$('#toggle').focus()}});
const anchors=[...document.querySelectorAll('nav a')];
function highlight(){
  const active=anchors.filter(a=>$(a.hash).getBoundingClientRect().top<150).pop();
  const bottom=innerHeight+scrollY>=document.documentElement.scrollHeight-3;
  anchors.forEach(a=>a.classList.toggle('current',bottom?a.hash==='#connect':a===active));
}
addEventListener('scroll',highlight,{passive:true});
highlight();
