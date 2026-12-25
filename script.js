const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
fetch('data.json').then(r=>r.json()).then(d=>{
  document.getElementById('stats').innerHTML=d.stats.map(s=>`<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('');
  document.getElementById('activities-list').innerHTML=d.activities.map(a=>`<div class="tile"><b>${esc(a.title)}</b><span class="muted">${esc(a.meta)}</span></div>`).join('');
  document.getElementById('staff-list').innerHTML=d.staff.map(s=>`<div class="tile"><b>${esc(s.name)}</b>${esc(s.designation)}${s.subject?' • '+esc(s.subject):''}</div>`).join('');
  const g=window.GALLERY||[];
  document.getElementById('gallery-count').textContent=g.length+' photos from school activities';
  document.getElementById('gallery-list').innerHTML=g.map((p,i)=>`<figure data-i="${i}"><img loading="lazy" src="${p.src}" alt="${esc(p.caption)}"><figcaption>${esc(p.caption)}</figcaption></figure>`).join('');
  if(g.length)document.getElementById('hm-photo').src=g[0].src;
  const lb=document.getElementById('lightbox'),img=document.getElementById('lb-img'),cap=document.getElementById('lb-cap');
  document.querySelectorAll('#gallery-list figure').forEach(f=>f.addEventListener('click',()=>{const p=g[+f.dataset.i];img.src=p.src;cap.textContent=p.caption;lb.hidden=false;}));
  document.getElementById('lb-close').addEventListener('click',()=>lb.hidden=true);
  lb.addEventListener('click',e=>{if(e.target===lb)lb.hidden=true;});
}).catch(e=>console.error(e));
