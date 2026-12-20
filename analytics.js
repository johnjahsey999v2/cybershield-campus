import {getApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getAuth,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {getFirestore,doc,getDoc,collection,onSnapshot} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const $=id=>document.getElementById(id);
const CATS=['Phishing','Lost or stolen device','Account compromise','Malware','Other'];
const STAT=['Submitted','Under Review','Resolved'];
const SEVS=['Low','Medium','High','Critical'];
const SC={Low:'#15803d',Medium:'#a16207',High:'#c2410c',Critical:'#b91c1c'};
let all=[];
const n=(a,f)=>a.filter(f).length,sv=r=>r.sev||'Low';
function bars(id,rows){
 const max=Math.max(1,...rows.map(r=>r[1]));
 $(id).innerHTML=rows.map(r=>`<div class="hb"><span>${r[0]}</span><div><i style="width:${r[1]/max*100}%;background:${r[2]||'var(--p)'}"></i></div><b>${r[1]}</b></div>`).join('');
}
function draw(){
 $('k1').textContent=all.length;
 $('k2').textContent=n(all,r=>r.status!=='Resolved');
 $('k3').textContent=n(all,r=>r.status==='Resolved');
 $('k4').textContent=n(all,r=>sv(r)==='Critical'&&r.status!=='Resolved');
 bars('b-cat',CATS.map(c=>[c,n(all,r=>r.cat===c)]));
 bars('b-st',STAT.map(s=>[s,n(all,r=>r.status===s)]));
 bars('b-sev',SEVS.map(s=>[s,n(all,r=>sv(r)===s),SC[s]]));
 const days=[];
 for(let i=13;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);days.push(d)}
 const cnt=days.map(d=>n(all,r=>{const t=new Date(r.made);return t>=d&&t<new Date(d.getTime()+864e5)}));
 const mx=Math.max(1,...cnt);
 $('trend').innerHTML=cnt.map((c,i)=>`<div class="col"><b>${c||''}</b><i style="height:${Math.max(2,c/mx*90)}px"></i><span>${days[i].getDate()}</span></div>`).join('');
}
const cell=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
$('csv').onclick=()=>{
 const H=['Report ID','Reported by','Category','Severity','Status','Incident date','Submitted at','Description','Evidence file','Comments'];
 const rows=[...all].sort((a,b)=>(b.made||0)-(a.made||0)).map(r=>[r.id,r.by,r.cat,sv(r),r.status,r.date,r.made?new Date(r.made).toISOString():'',r.desc,r.file||'',(r.cm||[]).map(c=>c.by+': '+c.text).join(' | ')]);
 const csv='\ufeff'+[H,...rows].map(r=>r.map(cell).join(',')).join('\r\n');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
 a.download='cybershield-reports-'+new Date().toISOString().slice(0,10)+'.csv';
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
onAuthStateChanged(auth,async u=>{
 if(!u||!u.emailVerified){$('deny').hidden=false;return}
 const p=await getDoc(doc(db,'users',u.uid)).catch(()=>null);
 if(!p||!p.exists()||p.data().role!=='admin'){$('deny').hidden=false;return}
 $('app').hidden=false;
 onSnapshot(collection(db,'reports'),s=>{all=s.docs.map(d=>({id:d.id,...d.data()}));draw()},()=>{$('app').hidden=true;$('deny').hidden=false});
});
