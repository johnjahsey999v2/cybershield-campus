import {getApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getAuth,sendPasswordResetEmail} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
const auth=getAuth(getApp()),$=id=>document.getElementById(id);
const f=$('pf'),m=$('pm');
const say=(t,bad)=>{m.textContent=t;m.className='msg'+(bad?' bad':'');m.hidden=false};
$('fp').onclick=e=>{e.preventDefault();f.hidden=!f.hidden;if(!f.hidden)$('pe').focus()};
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{f.hidden=true}));
f.onsubmit=async e=>{
 e.preventDefault();
 const em=$('pe').value.trim().toLowerCase();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return say('Enter a valid email address.',1);
 try{await sendPasswordResetEmail(auth,em)}
 catch(x){if(x.code==='auth/network-request-failed')return say('No connection. Check your internet and try again.',1)}
 say('If an account exists for that email, a reset link has been sent. Check your inbox and spam folder.');
};
