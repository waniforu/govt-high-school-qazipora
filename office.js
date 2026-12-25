// Standalone School Office on Netlify Database + Netlify Functions. No student data in this file.
(function(){
const $=id=>document.getElementById(id);
const status=(m,show=true)=>{const e=$('office-status');e.hidden=!show;e.textContent=m};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let students=[],user=null;
const tok=()=>localStorage.getItem('office_token')||'';
async function api(path,opts={}){const r=await fetch('/.netlify/functions/'+path,{...opts,headers:{'content-type':'application/json',authorization:'Bearer '+tok(),...(opts.headers||{})}});
 const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||('Error '+r.status));return d}
function showLoginTab(w){const l=w==='login';$('panel-login').hidden=!l;$('panel-create').hidden=l;$('tab-login').classList.toggle('on',l);$('tab-create').classList.toggle('on',!l)}
window.showLoginTab=showLoginTab;
$('office-signup-form').addEventListener('submit',async e=>{e.preventDefault();status('Creating account...');
 try{const d=await api('auth-signup',{method:'POST',body:JSON.stringify({name:$('su-name').value,username:$('su-user').value,email:$('su-email').value,phone:$('su-phone').value,role:$('su-role').value,password:$('su-password').value})});
 $('su-password').value='';status('✅ '+d.message);showLoginTab('login')}catch(x){status('❌ '+x.message)}});
$('office-login-form').addEventListener('submit',async e=>{e.preventDefault();status('Logging in...');
 try{const d=await api('auth-login',{method:'POST',body:JSON.stringify({email:$('login-email').value,password:$('login-password').value})});
 localStorage.setItem('office_token',d.token);$('login-password').value='';await loadOffice()}catch(x){status('❌ '+x.message)}});
$('office-logout').onclick=()=>{localStorage.removeItem('office_token');location.reload()};
async function loadOffice(){if(!tok())return;
 try{const d=await api('me');user=d.user}catch{localStorage.removeItem('office_token');return}
 $('office-app').hidden=false;$('panel-login').hidden=true;$('panel-create').hidden=true;
 $('office-welcome').textContent='Welcome, '+(user.name||user.email);
 $('office-role').textContent='Role: '+user.role+(user.approved?' · Approved':' · Pending approval');
 if(!user.approved){$('office-pending').hidden=false;status('⏳ Awaiting school office approval');return}
 status('',false);$('students-panel').hidden=false;
 try{const d=await api('students');students=d.students||[];renderStudents()}catch(x){status('❌ '+x.message)}
 if(user.role==='Admin'){$('admin-panel').hidden=false;loadUsers()}}
function filtered(){const q=$('stu-search').value.toLowerCase(),c=$('stu-class').value,s=$('stu-section').value;
 return students.filter(x=>(!c||String(x.class_level)===c)&&(!s||x.section===s)&&(!q||JSON.stringify(x).toLowerCase().includes(q)))}
function renderStudents(){const rows=filtered();
 const c9=students.filter(x=>x.class_level===9).length,c10=students.filter(x=>x.class_level===10).length;
 $('students-count').textContent=`Total ${students.length} students · Class 9th: ${c9} · Class 10th: ${c10} · Showing ${rows.length}`;
 $('students-list').innerHTML=rows.map(x=>`<details class="stu-card"><summary>${esc(x.name)} — Class ${x.class_level}${esc(x.section)} · PEN ${esc(x.pen)}</summary><div class="stu-grid">${Object.entries(x).filter(([k])=>!['id','created_at','updated_at'].includes(k)).map(([k,v])=>`<div><b>${esc(k.replace(/_/g,' '))}:</b> ${esc(v)}</div>`).join('')}</div></details>`).join('')||'<p>No students found.</p>'}
['stu-search','stu-class','stu-section'].forEach(id=>$(id).addEventListener('input',renderStudents));
$('stu-export').onclick=()=>{const rows=filtered();if(!rows.length)return;const cols=Object.keys(rows[0]);
 const csv=[cols.join(','),...rows.map(r=>cols.map(c=>`"${String(r[c]??'').replace(/"/g,'""')}"`).join(','))].join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='students.csv';a.click()};
async function loadUsers(){try{const d=await api('admin-users');
 $('profiles-list').innerHTML=(d.users||[]).map(p=>`<div class="stu-card"><b>${esc(p.name)}</b> · ${esc(p.role)} · ${p.approved?'✅ Approved':'⏳ Pending'}<br><small>${esc(p.email)} ${esc(p.phone||'')}</small><br>
 ${p.approved?'':`<button class="btn" onclick="approveUser(${p.id},'${esc(p.role)}')">Approve</button>`}</div>`).join('')}catch(x){status('❌ '+x.message)}}
window.approveUser=async(id,role)=>{try{await api('admin-users',{method:'POST',body:JSON.stringify({id,approved:true,role})});status('✅ Account approved');loadUsers()}catch(x){status('❌ '+x.message)}};
loadOffice();
if(location.hash==='#login')setTimeout(()=>$('login').scrollIntoView(),300);
})();
