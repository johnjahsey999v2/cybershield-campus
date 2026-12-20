import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {initializeAppCheck,ReCaptchaEnterpriseProvider} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-check.js';
import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,sendEmailVerification,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,updateDoc,arrayUnion,collection,query,where,onSnapshot} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
const app=initializeApp({
 apiKey:"AIzaSyDOuU7hbUb-OZRIbuj6SDOw4NU0xvl5NeU",
 authDomain:"cybershield-campus.firebaseapp.com",
 projectId:"cybershield-campus",
 storageBucket:"cybershield-campus.firebasestorage.app",
 messagingSenderId:"123798833866",
 appId:"1:123798833866:web:6482b81ddffd167b210233"});
const SITE_KEY='6LcbD0suAAAAADIPlSWSr0n86oDtQmXj34h8vxAC';
if(!SITE_KEY.startsWith('PASTE'))initializeAppCheck(app,{provider:new ReCaptchaEnterpriseProvider(SITE_KEY),isTokenAutoRefreshEnabled:true});
const auth=getAuth(app),db=getFirestore(app);
const $=(s,r=document)=>r.querySelector(s);
const CATS=['Phishing','Lost or stolen device','Account compromise','Malware','Other'];
const STAT=['Submitted','Under Review','Resolved'];
const SEV={Low:1,Medium:2,High:3,Critical:4};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const emailOk=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const fbMsg=e=>({'auth/invalid-credential':'Email or password is incorrect.','auth/email-already-in-use':'This email is already registered.','auth/weak-password':'Choose a stronger password.','auth/too-many-requests':'Too many attempts. Wait a few minutes and try again.','auth/network-request-failed':'No connection. Check your internet and try again.'}[e.code]||'Something went wrong. Try again.');
function note(el,t,bad){el.textContent=t;el.className='msg'+(bad?' bad':'');el.hidden=false}
const ready=new Promise(res=>onAuthStateChanged(auth,async u=>{
 if(!u||!u.emailVerified)return res(null);
 try{const p=await getDoc(doc(db,'users',u.uid));res(p.exists()?{id:u.uid,...p.data()}:{id:u.uid,name:u.email,role:'reporter'})}
 catch{res({id:u.uid,name:u.email,role:'reporter'})}
}));
function buildNav(s){
 const pg=document.body.dataset.page;
 const L=[['index.html','Home','home'],['index.html#tips','Tips','']];
 if(s)L.push(['report.html','Report','report'],['dashboard.html',s.role==='admin'?'Dashboard':'My reports','dash']);
 else L.push(['login.html','Log in','login']);
 if(s&&s.role==='admin')L.push(['analytics.html','Analytics','analytics']);
 $('#nav').innerHTML=L.map(l=>`<a href="${l[0]}"${l[2]===pg?' aria-current="page"':''}>${l[1]}</a>`).join('')+(s?`<span style="display:block;padding:10px 8px 0;font-size:.8rem;color:var(--mute)">${s.role==='admin'?'Administrator':'Reporter'}</span><a href="#" id="out">Log out (${esc(s.name)})</a>`:'');
 $('#menu').onclick=e=>{const o=$('#nav').classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
 const out=$('#out');if(out)out.onclick=async e=>{e.preventDefault();await signOut(auth);location.href='index.html'};
}
function authPage(){
 const tabs=document.querySelectorAll('.tabs button');
 tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>x.setAttribute('aria-selected',x===b));$('#fl').hidden=b.dataset.t!=='l';$('#fr').hidden=b.dataset.t!=='r'});
 $('#fl').onsubmit=async e=>{e.preventDefault();
  const em=$('#le').value.trim().toLowerCase(),pw=$('#lp').value,m=$('#lm');
  if(!emailOk(em)||!pw)return note(m,'Enter a valid email and your password.',1);
  try{const cr=await signInWithEmailAndPassword(auth,em,pw);
   await cr.user.reload();await cr.user.getIdToken(true);
   if(!cr.user.emailVerified){note(m,'Verify your email first. Open the link we sent (check spam), then log in again.',1);const rs=$('#rs');rs.hidden=false;rs.onclick=async()=>{try{await sendEmailVerification(auth.currentUser);note(m,'Verification email sent again.')}catch{note(m,'Please wait a minute before asking for another email.',1)}};return}
   const p=await getDoc(doc(db,'users',cr.user.uid));
   location.href=p.data()?.role==='admin'?'dashboard.html':'report.html'}
  catch(x){note(m,fbMsg(x),1)}};
 $('#fr').onsubmit=async e=>{e.preventDefault();
  const n=$('#rn').value.trim(),em=$('#re').value.trim().toLowerCase(),p=$('#rp').value,c=$('#rc').value,m=$('#rm'),er=[];
  if(n.length<2)er.push('Enter your full name.');
  if(!emailOk(em))er.push('Enter a valid email.');
  if(p.length<8||!/\d/.test(p))er.push('Password needs 8 or more characters and a number.');
  if(p!==c)er.push('Passwords do not match.');
  if(er.length)return note(m,er.join(' '),1);
  try{const cr=await createUserWithEmailAndPassword(auth,em,p);
   await setDoc(doc(db,'users',cr.user.uid),{name:n,email:em,role:'reporter'});
   await sendEmailVerification(cr.user);await signOut(auth);e.target.reset();
   note(m,`Account created. We sent a verification link to ${em}. Open it (check spam), then use the Log in tab.`)}
  catch(x){note(m,fbMsg(x),1)}};
}
function reportPage(s){
 if(!s){location.href='login.html';return}
 const d=$('#dt'),ds=$('#ds');
 $('#cat').innerHTML='<option value="">Select category</option>'+CATS.map(c=>`<option>${c}</option>`).join('');
 d.max=new Date().toISOString().slice(0,10);
 ds.oninput=()=>$('#cnt').textContent=ds.value.length+' / 500';
 $('#rf').onsubmit=async e=>{e.preventDefault();
  const m=$('#rm'),er=[],f=e.target;
  if(!$('#cat').value)er.push('Choose a category.');if(!$('#sev').value)er.push('Choose a severity level.');
  if(!d.value||d.value>d.max)er.push('Pick a valid date that is not in the future.');
  if(ds.value.trim().length<20)er.push('Describe the incident in at least 20 characters.');
  if(!$('#ok').checked)er.push('Confirm that the details are accurate.');
  if(er.length)return note(m,er.join(' '),1);
  const id='R'+Date.now().toString(36).toUpperCase().slice(-5);
  try{await setDoc(doc(db,'reports',id),{uid:s.id,by:s.name,cat:$('#cat').value,sev:$('#sev').value,date:d.value,desc:ds.value.trim(),file:$('#fl').files[0]?.name||'',status:'Submitted',made:Date.now(),cm:[]});
   f.reset();$('#cnt').textContent='0 / 500';
   note(m,`Report submitted. Your report ID is ${id}. Follow it under My reports.`)}
  catch{note(m,'Could not submit the report. Check your connection and try again.',1)}};
}
function dashPage(s){
 if(!s){location.href='login.html';return}
 const admin=s.role==='admin',open=new Set(),tb=$('#tb');let all=[];
 $('#dtitle').textContent=admin?'Admin dashboard':'My reports';$('#alink').hidden=!admin;
 $('#fs').innerHTML='<option value="">All statuses</option>'+STAT.map(x=>`<option>${x}</option>`).join('');
 const row=r=>`<tr><td>${r.id}</td><td>${esc(r.cat)}<br><span class="sv sv-${r.sev||'Low'}">${r.sev||'Low'}</span></td><td>${r.date}</td><td>${admin?`<select class="st" data-i="${r.id}" aria-label="Status of ${r.id}">${STAT.map(x=>`<option${x===r.status?' selected':''}>${x}</option>`).join('')}</select>`:`<span class="badge b-${r.status.replace(' ','')}">${r.status}</span>`}</td><td><button class="btn small" data-v="${r.id}">Details</button></td></tr><tr${open.has(r.id)?'':' hidden'}><td colspan="5"><p>${esc(r.desc)}</p>${r.file?`<p>Evidence: ${esc(r.file)}</p>`:''}${admin?`<p>Reported by ${esc(r.by)}</p>`:''}<ul>${(r.cm||[]).map(c=>`<li><b>${esc(c.by)}:</b> ${esc(c.text)}</li>`).join('')||'<li>No comments yet.</li>'}</ul>${admin?`<form class="cf" data-i="${r.id}"><label for="c-${r.id}">Add comment</label><input id="c-${r.id}" required maxlength="200"><button class="btn small">Post comment</button></form>`:''}</td></tr>`;
 function render(){
  const q=$('#q').value.toLowerCase(),st=$('#fs').value;
  const sv=$('#fv').value,so=$('#so').value;
  const rows=all.filter(r=>(!st||r.status===st)&&(!sv||(r.sev||'Low')===sv)&&(r.id+r.cat+r.desc).toLowerCase().includes(q));
  if(so==='sev')rows.sort((a,b)=>SEV[b.sev||'Low']-SEV[a.sev||'Low']||b.made-a.made);
  $('#c1').textContent=all.length;
  $('#c2').textContent=all.filter(r=>r.status!=='Resolved').length;
  $('#c3').textContent=all.filter(r=>r.status==='Resolved').length;
  tb.innerHTML=rows.length?rows.map(row).join(''):'<tr><td colspan="5">No reports yet. Submitted reports appear here.</td></tr>';
 }
 const src=admin?collection(db,'reports'):query(collection(db,'reports'),where('uid','==',s.id));
 onSnapshot(src,snap=>{all=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.made-a.made);render()},
  ()=>{tb.innerHTML='<tr><td colspan="5">Could not load reports. Check your connection and log in again.</td></tr>'});
 tb.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const i=b.dataset.v;open.has(i)?open.delete(i):open.add(i);render()};
 tb.onchange=e=>{if(e.target.classList.contains('st'))updateDoc(doc(db,'reports',e.target.dataset.i),{status:e.target.value})};
 tb.onsubmit=e=>{e.preventDefault();const f=e.target,i=f.dataset.i;open.add(i);updateDoc(doc(db,'reports',i),{cm:arrayUnion({by:s.name,text:f.querySelector('input').value.trim()})})};
 $('#q').oninput=render;$('#fs').onchange=render;$('#fv').onchange=render;$('#so').onchange=render;
}
const s=await ready;
buildNav(s);
const f={login:authPage,report:reportPage,dash:dashPage}[document.body.dataset.page];
if(f)f(s);
