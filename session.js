import {getApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getAuth,onAuthStateChanged,signOut,setPersistence,browserSessionPersistence} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
const auth=getAuth(getApp());
const IDLE=30*60*1000,MAX=8*60*60*1000,WARN=60*1000,K='cs_last',S='cs_start';
const now=()=>Date.now(),L=window.localStorage;
const gv=k=>{try{return +L.getItem(k)||0}catch(e){return 0}};
const sv=(k,v)=>{try{L.setItem(k,v)}catch(e){}};
const rm=k=>{try{L.removeItem(k)}catch(e){}};
setPersistence(auth,browserSessionPersistence).catch(()=>{});
if(/[?&]expired=1/.test(location.search)){
 const m=document.getElementById('lm');
 if(m){m.textContent='Your session expired for your security. Please log in again.';m.className='msg bad';m.hidden=false}
}
const bar=document.createElement('div');
bar.id='idle';bar.hidden=true;bar.setAttribute('role','alert');
bar.style.cssText='position:fixed;left:0;right:0;top:0;z-index:30;background:#b45309;color:#fff;padding:10px 16px;text-align:center';
bar.innerHTML='You will be signed out soon because of inactivity. <button type="button" style="margin-left:8px;padding:4px 12px;border:0;border-radius:4px;cursor:pointer">Stay signed in</button>';
document.body.append(bar);
const expired=()=>{const l=gv(K),s=gv(S);return (l&&now()-l>IDLE)||(s&&now()-s>MAX)};
async function out(){
 try{await signOut(auth)}catch(e){}
 rm(K);rm(S);
 location.href='login.html?expired=1';
}
function check(){
 if(!auth.currentUser)return;
 if(expired())return out();
 bar.hidden=!(now()-(gv(K)||now())>IDLE-WARN);
}
let t=0;
const bump=()=>{const n=now();if(auth.currentUser&&n-t>5000){t=n;sv(K,n)}};
['click','keydown','touchstart','scroll','mousemove'].forEach(e=>addEventListener(e,bump,{passive:true}));
bar.querySelector('button').onclick=()=>{sv(K,now());bar.hidden=true};
onAuthStateChanged(auth,u=>{
 if(!u){rm(K);rm(S);bar.hidden=true;return}
 if(!gv(S))sv(S,now());
 if(expired())return out();
 sv(K,now());
});
setInterval(check,15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
