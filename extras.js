const MAIL='cybershield.campus@gmail.com';
const root=document.documentElement,$=id=>document.getElementById(id);
root.classList.add('js');
const sys=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
const tb=$('theme');
function setT(t,save){
 root.dataset.theme=t;
 if(save){try{localStorage.setItem('cs_theme',t)}catch(e){}}
 if(tb){tb.textContent=t==='dark'?'Light':'Dark';tb.setAttribute('aria-label','Switch to '+(t==='dark'?'light':'dark')+' mode')}
}
setT(root.dataset.theme||sys,false);
if(tb)tb.onclick=()=>setT(root.dataset.theme==='dark'?'light':'dark',true);
const items=document.querySelectorAll('.hero>*,.card,main h2,details,.art');
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
 items.forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
}
const cf=$('cf');
if(cf)cf.onsubmit=e=>{
 e.preventDefault();
 const g=i=>$(i).value.trim(),m=$('cm'),er=[];
 if(g('cn').length<2)er.push('Enter your name.');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g('ce')))er.push('Enter a valid email.');
 if(!g('cs'))er.push('Choose a subject.');
 if(g('cg').length<10)er.push('Write at least 10 characters.');
 if(er.length){m.textContent=er.join(' ');m.className='msg bad';m.hidden=false;return}
 const body=g('cg')+'\n\nFrom: '+g('cn')+' ('+g('ce')+')';
 location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(g('cs'))+'&body='+encodeURIComponent(body);
 m.textContent='Your email app should open with the message ready to send.';m.className='msg';m.hidden=false;
};
