const tabs=document.querySelectorAll('#st button'),sc=document.querySelectorAll('.scene');
let cur=0;
function show(i){cur=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));sc.forEach((s,j)=>{s.hidden=i!==j;s.classList.remove('play')});void document.body.offsetWidth;sc[i].classList.add('play')}
tabs.forEach((b,i)=>b.onclick=()=>show(i));
document.getElementById('replay').onclick=()=>show(cur);
show(0);
