fetch('data.json').then(r=>r.json()).then(d=>{
  document.getElementById('activities-list').innerHTML=d.activities.map(a=>`<li><b>${a.title}</b> — ${a.meta}</li>`).join('');
  document.getElementById('staff-list').innerHTML=d.staff.map(s=>`<div class="card"><b>${s.name}</b>${s.designation}${s.subject?' • '+s.subject:''}</div>`).join('');
  document.getElementById('gallery-list').innerHTML=(d.gallery||[]).map(g=>`<figure class="card"><img src="${g.src}" alt="${g.caption}"><figcaption>${g.caption}</figcaption></figure>`).join('');
}).catch(()=>{});
