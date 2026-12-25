let DATA=null,cur=0,filter='All';
fetch('data.json?v=20261225h').then(r=>r.json()).then(d=>{DATA=d;render();});
function render(){const d=DATA;
 document.getElementById('hero-img').src=window.GALLERY_IMAGES[21]||window.GALLERY_IMAGES[0];
 document.getElementById('hm-photo').src=window.HEADMASTER_IMG;
 const tick=d.activities.map(a=>a.title).join('  ✦  ');
 document.getElementById('ticker').textContent=tick+'  ✦  '+tick;
 document.getElementById('stats').innerHTML='<div class="stat"><b>70+</b>Years · Est. 1956</div>'+d.stats.map(s=>`<div class="stat"><b>${s.value}</b>${s.label}</div>`).join('');
 const card=a=>`<div class="tile"><p class="meta">${a.meta}</p><h3>${a.title}</h3><p>${a.body}</p></div>`;
 document.getElementById('events').innerHTML=d.activities.filter(a=>a.kind==='event').map(card).join('');
 document.getElementById('ach-list').innerHTML=d.activities.filter(a=>a.kind==='achievement').map(card).join('');
 document.getElementById('ict-activity').innerHTML=d.activities.filter(a=>a.kind==='ict').map(card).join('');
 const pm=['Modern Infrastructure','Digital Learning','ICT & Smart Classrooms','Vocational Skills','Holistic Development','Sports & Yoga','Green & Clean Campus','Community Participation'];
 document.getElementById('pmshri-cards').innerHTML=pm.map(x=>`<div class="tile"><h3>${x}</h3><p>PM SHRI exemplar school standards at HS Qazipora.</p></div>`).join('');
 renderStaff('');renderGallery();
 const cats=['All',...new Set(d.gallery.map(g=>g.category))];
 document.getElementById('filters').innerHTML=cats.map(c=>`<button class="${c===filter?'on':''}" onclick="setFilter('${c}')">${c}</button>`).join('');
 const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('on')));
 document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}
function setFilter(c){filter=c;render();}
function renderGallery(){const items=DATA.gallery.map((g,i)=>({...g,i})).filter(g=>filter==='All'||g.category===filter);
 document.getElementById('gallery-count').textContent=DATA.gallery.length+' photos · showing '+items.length;
 document.getElementById('gallery-list').innerHTML=items.map(g=>`<figure onclick="openLB(${g.i})"><img loading="lazy" src="${window.GALLERY_IMAGES[g.i]}" alt="${g.caption}"><figcaption>${g.caption}</figcaption></figure>`).join('');}
function renderStaff(q){document.getElementById('staff-list').innerHTML=DATA.staff.filter(s=>s.name.toLowerCase().includes(q)).map(s=>{
 const ini=s.name.replace(/^(Mr\.|Mtr\.|Miss)\s*/,'').split(' ').map(w=>w[0]).slice(0,2).join('');
 return `<div class="tile"><div class="avatar">${ini}</div><h3>${s.name}</h3><p>${s.designation}${s.subject?' · '+s.subject:''}</p></div>`}).join('');}
document.getElementById('staff-search').addEventListener('input',e=>renderStaff(e.target.value.toLowerCase()));
function openLB(i){cur=i;showLB();document.getElementById('lightbox').hidden=false;}
function showLB(){document.getElementById('lb-img').src=window.GALLERY_IMAGES[cur];
 document.getElementById('lb-cap').textContent=(cur+1)+' / '+DATA.gallery.length+' — '+DATA.gallery[cur].caption;}
document.getElementById('lb-close').onclick=()=>document.getElementById('lightbox').hidden=true;
document.getElementById('lb-next').onclick=()=>{cur=(cur+1)%DATA.gallery.length;showLB();};
document.getElementById('lb-prev').onclick=()=>{cur=(cur-1+DATA.gallery.length)%DATA.gallery.length;showLB();};
let urdu=false;
function toggleLang(){urdu=!urdu;document.documentElement.lang=urdu?'ur':'en';
 document.querySelectorAll('[data-en]').forEach(el=>el.textContent=urdu?el.dataset.ur:el.dataset.en);
 document.getElementById('lang-btn').textContent=urdu?'English':'اردو';}
function enquiryText(){return `Admission Enquiry — Govt High School Qazipora%0AName: ${encodeURIComponent(document.getElementById('f-name').value)}%0APhone: ${encodeURIComponent(document.getElementById('f-phone').value)}%0AClass: ${encodeURIComponent(document.getElementById('f-class').value)}%0AQuestion: ${encodeURIComponent(document.getElementById('f-q').value)}`;}
document.getElementById('enquiry').addEventListener('submit',e=>{e.preventDefault();
 location.href='mailto:govthsqazipora@gmail.com?subject=Admission%20Enquiry&body='+enquiryText();});
document.getElementById('wa-btn').onclick=()=>window.open('https://wa.me/919906471001?text='+enquiryText(),'_blank');

const mb=document.getElementById('menu-btn'),nl=document.getElementById('nav-links');
mb.addEventListener('click',()=>{const o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'✕ Close':'☰ Menu';});
nl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nl.classList.remove('open');mb.textContent='☰ Menu';mb.setAttribute('aria-expanded','false');}));

// School Office Login tabs + account request (no password is collected on this public page)
function showLoginTab(which){
  const login=which==='login';
  document.getElementById('panel-login').hidden=!login;
  document.getElementById('panel-create').hidden=login;
  document.getElementById('tab-login').classList.toggle('on',login);
  document.getElementById('tab-create').classList.toggle('on',!login);
}
function reqText(){return `School Office Account Request — Govt High School Qazipora%0AName: ${encodeURIComponent(document.getElementById('req-name').value)}%0AUsername desired: ${encodeURIComponent(document.getElementById('req-user').value)}%0APhone: ${encodeURIComponent(document.getElementById('req-phone').value)}%0ARole: ${encodeURIComponent(document.getElementById('req-role').value)}%0AMessage: ${encodeURIComponent(document.getElementById('req-msg-text').value)}`;}
document.getElementById('req-wa-main').onclick=()=>window.open('https://wa.me/919906471001?text='+reqText(),'_blank');
document.getElementById('req-wa').onclick=()=>window.open('https://wa.me/919906471001?text='+reqText(),'_blank');
document.getElementById('req-mail').onclick=()=>{location.href='mailto:govthsqazipora@gmail.com?subject=School%20Office%20Account%20Request&body='+reqText();};
document.getElementById('office-access-request').addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.target;
  const body=new URLSearchParams(new FormData(form)).toString();
  fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body})
    .then(r=>{ if(!r.ok) throw new Error('form'); showReqSuccess(); })
    .catch(()=>{ showReqSuccess(true); });
});
function showReqSuccess(fallback){
  const m=document.getElementById('req-success');
  m.hidden=false;
  m.textContent=fallback?'✅ Almost done — please also tap Send on WhatsApp or Send by Email below so the school office receives your request.':'✅ Request sent. School office will approve and contact you.';
  m.scrollIntoView({behavior:'smooth',block:'center'});
}
// If page opened directly at #login, make sure section is visible on mobile
if(location.hash==='#login'){setTimeout(()=>document.getElementById('login').scrollIntoView(),300);}
