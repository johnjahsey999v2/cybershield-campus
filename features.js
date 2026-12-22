if(!window.__cs){window.__cs=1;
const $=s=>document.querySelector(s);
const rp=document.getElementById('rp');
if(rp){
 const m=document.createElement('div');
 m.innerHTML='<div class="meter"><i></i></div><p class="hint" aria-live="polite">Strength: none yet</p>';
 rp.after(m);
 rp.addEventListener('input',()=>{
  const p=rp.value;let s=0;
  if(p.length>=8)s++;if(p.length>=12)s++;
  if(/[a-z]/.test(p)&&/[A-Z]/.test(p))s++;
  if(/\d/.test(p))s++;if(/[^A-Za-z0-9]/.test(p))s++;
  if(/password|qwerty|12345|letmein/i.test(p))s=Math.min(s,1);
  if(p.length<8)s=Math.min(s,1);
  const L=['Too short','Weak','Fair','Good','Strong','Very strong'],C=['#b91c1c','#b91c1c','#d97706','#ca8a04','#15803d','#15803d'];
  const bar=m.querySelector('i');
  bar.style.width=p?(Math.max(s,1)/5*100)+'%':'0';bar.style.background=C[s];
  m.querySelector('p').textContent=p?'Strength: '+L[s]:'Strength: none yet';
 });
}
document.querySelectorAll('form').forEach(f=>{
 const ps=f.querySelectorAll('input[type=password]');
 if(!ps.length)return;
 const l=document.createElement('label');l.className='chk';l.innerHTML='<input type="checkbox"> Show password';
 ps[ps.length-1].after(l);
 l.firstChild.addEventListener('change',e=>ps.forEach(p=>p.type=e.target.checked?'text':'password'));
});
const pk=a=>a[Math.floor(Math.random()*a.length)],sh2=a=>[...a].sort(()=>Math.random()-.5);
const R=[
[/\b(hi|hello|hey)\b|good (morning|afternoon|evening)/,['Hello, I am Jahsey. What would you like to know about staying safe online?','Hi there! Ask me about reporting, accounts or security tips.','Hey! I can help with incidents, passwords and phishing.']],
[/who are you|your name|jahsey|what are you|are you (a )?(bot|human|real)/,['I am Jahsey, the CyberShield virtual assistant. I answer common questions about reporting, accounts and staying safe online.','Jahsey here, an automated assistant. I can guide you through reporting, security tips and the quiz.']],
[/phish|scam|suspicious|fake/,['Do not click links or open attachments. Check the sender address, then <a href="report.html">report it</a> as Phishing.','Real IT staff never ask for your password by email. Delete the message and <a href="report.html">report it</a>.','Urgency is a warning sign. Preview links before clicking, and <a href="report.html">report it</a> as Phishing. You can also <a href="learn.html">watch how a phishing attack works</a>.']],
[/lost|stolen|phone|laptop|device/,['Report it straight away as Lost or stolen device, and change the passwords of accounts used on it.','Lock or wipe it remotely if you can, then <a href="report.html">report the loss</a>.','Speed matters: <a href="report.html">report the missing device</a>, then change your passwords. <a href="learn.html">See the lost device story</a>.']],
[/hack|compromis|breach|unauthor/,['Change your password first, then <a href="report.html">report it</a> as Account compromise.','Turn on 2-step verification, change your password and <a href="report.html">report the incident</a>.','If you see a login you did not make, change your password now, then <a href="report.html">report it</a>.']],
[/malware|virus|pop-?up|slow/,['Disconnect from Wi-Fi, do not enter passwords, and <a href="report.html">report it</a> as Malware.','Run a security scan, avoid logging in to anything, and <a href="report.html">report it</a>.','Unexpected pop-ups or a sudden slowdown can mean malware. Disconnect first, then <a href="report.html">report it</a>.']],
[/status|track|progress|my reports?/,['Log in and open My reports. Each report shows Submitted, Under Review or Resolved, plus comments from the IT team.','Your reports are listed under My reports, with their status and any comments from IT.']],
[/evidence|attach|file|screenshot/,['Only the file name is recorded, not the file. Describe what you saw and never include passwords or ID numbers.','The form stores the file name only. Put the key details in the description instead.']],
[/privacy|private|confidential|who can see|data/,['Only you and the administrators can see your reports. Read the <a href="privacy.html">privacy policy</a>.','Your reports are limited to you and the IT team. Details are in the <a href="privacy.html">privacy policy</a>.']],
[/register|sign ?up|account|log ?in|verify|verification/,['Register on the <a href="login.html">Log in page</a> (Register tab). We email you a link: open it to verify, then log in.','You need a verified email to report. Register, open the link we send, then log in.']],
[/password|forgot/,['Use a long passphrase, never reuse it and never share it. If you forgot yours, use Forgot password? on the <a href="login.html">Log in page</a>.','A password manager helps you keep a unique password for each account. If you forgot it, use Forgot password? on the <a href="login.html">Log in page</a>.']],
[/animat|stor(y|ies)|watch|demo|video/,['Watch short animated examples of phishing, lost devices, account takeover and malware on the <a href="learn.html">incident stories page</a>.','See how attacks unfold step by step on the <a href="learn.html">incident stories page</a>.']],
[/customi[sz]e|theme|dark mode|font|text size|contrast|colou?r|accessib/,['Use the <b>Customize this page</b> button at the bottom left to change the theme, accent colour, font, spacing and text size.','You can personalise the site with the Customize this page button: try dark mode, easy-read text or larger text.']],
[/quiz|test/,['Try the <a href="quiz.html">awareness quiz</a>. You get new questions each time, with instant marking.','Ready to test yourself? <a href="quiz.html">Take the quiz</a>.']],
[/tip|safe|safety|advice|secure/,['Tip: turn on 2-step verification wherever you can.','Tip: check the sender address before you click any link.','Tip: use a different password for every account.','Tip: install updates quickly, since they fix security holes.','Tip: lock your screen whenever you step away.','Tip: never share one-time codes, even with someone claiming to be IT.']],
[/contact|support|email us/,['Use the <a href="contact.html">contact page</a> to message the IT Security Office.','You can reach the team through the <a href="contact.html">contact page</a>.']],
[/report|submit|incident/,['To report: <a href="report.html">open the report form</a> (log in with a verified email), pick a category, add the date and a description, then submit. You get a report ID.','Log in, open the <a href="report.html">report form</a>, fill in the details and submit. Keep your report ID to track it.']],
[/thank|bye/,['You are welcome. Stay safe online!','Any time. Stay safe!']]
];
const reply=t=>{t=t.toLowerCase();const kb=window.csKb&&window.csKb(t);if(kb)return kb;for(const [r,a] of R)if(r.test(t))return pk(a);return pk(['I am not sure about that. Try a topic below, or use the <a href="contact.html">contact page</a>.','I did not catch that. Ask about reporting, phishing, passwords or tips.','Hmm, I cannot answer that one. I can explain topics such as malware, firewalls, phishing, encryption and VPNs.'])};
const b=document.createElement('button');
b.id='cb';b.type='button';b.textContent='Ask Jahsey';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','cp');
const p=document.createElement('div');
p.id='cp';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Jahsey, virtual assistant');
p.innerHTML='<div class="ch"><span>Jahsey<small>Virtual assistant</small></span><button type="button" id="cx" aria-label="Close chat">&times;</button></div><div id="cl" role="log" aria-live="polite"></div><div class="chips" id="cc"></div><form id="cbf"><input id="cbi" placeholder="Ask Jahsey a question" aria-label="Your question" maxlength="120" autocomplete="off"><button class="btn small">Send</button></form>';
document.body.append(b,p);
const t=document.createElement('div');
t.id='ct';t.hidden=true;t.innerHTML='<span>Need assistance? Ask Jahsey</span><button type="button" aria-label="Dismiss">&times;</button>';
document.body.append(t);
let seenT=false;try{seenT=sessionStorage.getItem('cs_t')}catch(e){}
if(!seenT){setTimeout(()=>{if(p.hidden){t.hidden=false;try{sessionStorage.setItem('cs_t','1')}catch(e){}}},2500);setTimeout(()=>{t.hidden=true},12000)}
t.querySelector('button').onclick=()=>{t.hidden=true};
t.querySelector('span').onclick=()=>toggle(true);
const log=$('#cl');
function add(t,c,html){const d=document.createElement('div');d.className='m '+c;if(html)d.innerHTML=t;else d.textContent=t;log.append(d);log.scrollTop=log.scrollHeight}
function ask(t){t=t.trim();if(!t)return;add(t,'u');setTimeout(()=>{add(reply(t),'b',true);chips()},250)}
const CH=['How do I report?','Spot phishing','Lost device','Track my report','Take the quiz','Give me a tip','Watch an animation','Is my data private?','Hacked account','Attach evidence?','Customize the page','Types of malware','What is a firewall?','What is phishing?'];
function chips(){const c=$('#cc');c.innerHTML='';sh2(CH).slice(0,5).forEach(t=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.onclick=()=>ask(t);c.append(x)})}
chips();
function toggle(o){p.hidden=!o;if(o)t.hidden=true;b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Ask Jahsey';if(o){if(!log.children.length)add('Hi, I am Jahsey, the CyberShield virtual assistant. Ask me about reporting incidents, accounts or staying safe online.','b');$('#cbi').focus()}}
b.onclick=()=>toggle(p.hidden);
$('#cx').onclick=()=>{toggle(false);b.focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden)toggle(false)});
$('#cbf').onsubmit=e=>{e.preventDefault();const i=$('#cbi');ask(i.value);i.value=''};
}
(function(){
if(window.__a1)return;window.__a1=1;
const r=document.documentElement,D={fs:1,hc:0,rm:0,ul:0,th:'auto',ac:'teal',fo:'default',sp:'normal'};
let st={...D};
try{st={...D,...JSON.parse(localStorage.getItem('cs_a11y')||'{}')}}catch(e){}
const mq=matchMedia('(prefers-color-scheme:dark)');
const seg=(t,k,o)=>`<p>${t}</p><div class="sg" role="group" aria-label="${t}">`+o.map(([v,l])=>`<button type="button" data-k="${k}" data-v="${v}" aria-pressed="false">${l}</button>`).join('')+'</div>';
const sw=(t,k,o)=>`<p>${t}</p><div class="sg sw" role="group" aria-label="${t}">`+o.map(([v,l])=>`<button type="button" data-k="${k}" data-v="${v}" aria-label="${l}" title="${l}" aria-pressed="false"></button>`).join('')+'</div>';
const b=document.createElement('button');
b.id='ab';b.type='button';b.setAttribute('aria-label','Customize this page');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','ap');
b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg><span>Customize<span class="lw"> this page</span></span>';
const p=document.createElement('div');
p.id='ap';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Customize this page');
p.innerHTML='<div class="ch"><span>Customize this page</span><button type="button" id="ax" aria-label="Close">&times;</button></div><div class="ao">'
+seg('Theme','th',[['auto','Auto'],['light','Light'],['dark','Dark']])
+sw('Accent colour','ac',[['teal','Teal'],['blue','Blue'],['purple','Purple'],['orange','Orange']])
+seg('Font style','fo',[['default','Default'],['serif','Serif'],['easy','Easy-read']])
+seg('Spacing','sp',[['normal','Comfortable'],['spacious','Spacious']])
+'<p>Text size</p><div class="sg"><button type="button" data-a="-">A-</button><button type="button" data-a="0">Reset</button><button type="button" data-a="+">A+</button></div>'
+'<p>Accessibility</p><label class="chk"><input type="checkbox" data-c="hc"> High contrast (ignores accent colour)</label><label class="chk"><input type="checkbox" data-c="ul"> Underline all links</label><label class="chk"><input type="checkbox" data-c="rm"> Reduce motion</label>'
+'<button type="button" class="btn small" id="ar0" style="margin-top:12px;width:100%">Reset all</button></div>';
document.body.append(b,p);
function sync(){
 p.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',st[x.dataset.k]===x.dataset.v));
 p.querySelectorAll('[data-c]').forEach(c=>{c.checked=!!st[c.dataset.c]});
}
function ap(){
 r.style.setProperty('--fs',st.fs);
 ['hc','rm','ul'].forEach(k=>r.classList.toggle(k,!!st[k]));
 r.dataset.theme=st.th==='auto'?(mq.matches?'dark':'light'):st.th;
 [['ac','accent','teal'],['fo','font','default'],['sp','space','normal']].forEach(([k,a,d])=>{if(st[k]===d)delete r.dataset[a];else r.dataset[a]=st[k]});
 try{localStorage.setItem('cs_a11y',JSON.stringify(st))}catch(e){}
 sync();
}
p.addEventListener('click',e=>{
 const x=e.target.closest('button');if(!x||x.id==='ax')return;
 if(x.dataset.k){st[x.dataset.k]=x.dataset.v;ap()}
 else if(x.dataset.a){const a=x.dataset.a;st.fs=a==='0'?1:Math.min(1.5,Math.max(.85,+(st.fs+(a==='+'?.125:-.125)).toFixed(3)));ap()}
 else if(x.id==='ar0'){st={...D};ap()}
});
p.addEventListener('change',e=>{const c=e.target;if(c.dataset.c){st[c.dataset.c]=c.checked?1:0;ap()}});
const tg=o=>{p.hidden=!o;b.setAttribute('aria-expanded',o)};
b.onclick=()=>tg(p.hidden);
p.querySelector('#ax').onclick=()=>{tg(false);b.focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden)tg(false)});
mq.addEventListener('change',()=>{if(st.th==='auto')ap()});
ap();
})();
(function(){
if(window.__sec)return;window.__sec=1;
const L=window.localStorage,now=()=>Date.now(),pg=document.body.dataset.page;
const get=(k,d)=>{try{return JSON.parse(L.getItem(k))||d}catch(e){return d}},put=(k,v)=>{try{L.setItem(k,JSON.stringify(v))}catch(e){}};
document.querySelectorAll('#fr,#cf').forEach(f=>{const d=document.createElement('div');d.style.cssText='position:absolute;left:-9999px';d.setAttribute('aria-hidden','true');d.innerHTML='<label>Website<input name="website" tabindex="-1" autocomplete="off"></label>';f.append(d)});
document.addEventListener('submit',e=>{const h=e.target.querySelector&&e.target.querySelector('input[name=website]');if(h&&h.value){e.preventDefault();e.stopImmediatePropagation()}},true);
function guard(o){
 const f=document.querySelector(o.f),m=document.querySelector(o.m);
 if(!f||!m)return;
 const S=()=>get(o.k,{t:[],u:0,n:0});
 let iv;
 const show=()=>{const s=S(),sec=Math.ceil((s.u-now())/1000);if(sec<=0){clearInterval(iv);m.hidden=true;return}
  m.textContent='Too many attempts. Please wait '+(sec>60?Math.ceil(sec/60)+' min':sec+' s')+' and try again.';m.className='msg bad';m.hidden=false};
 const lock=()=>{show();clearInterval(iv);iv=setInterval(show,1000)};
 const hit=()=>{const s=S();s.t=s.t.filter(x=>now()-x<o.w);s.t.push(now());
  if(s.t.length>=o.max){s.n++;s.u=now()+Math.min(o.b*Math.pow(2,s.n-1),9e5);s.t=[]}
  put(o.k,s);if(s.u>now())lock()};
 document.addEventListener('submit',e=>{
  if(e.target!==f)return;
  if(now()<S().u){e.preventDefault();e.stopImmediatePropagation();lock();return}
  if(o.mode==='attempt')hit();
 },true);
 if(o.re)new MutationObserver(()=>{if(o.re.test(m.textContent))hit()}).observe(m,{childList:true,characterData:true,subtree:true});
}
guard({f:'#fl',m:'#lm',k:'cs_g_login',re:/incorrect/i,max:5,w:6e5,b:3e4});
guard({f:'#fr',m:'#rm',k:'cs_g_reg',mode:'attempt',max:5,w:6e5,b:6e4});
guard({f:'#pf',m:'#pm',k:'cs_g_reset',mode:'attempt',max:2,w:6e4,b:6e4});
guard({f:'#rf',m:'#rm',k:'cs_g_rep',re:/Report submitted/i,max:3,w:3e5,b:6e4});
if(pg==='report'||pg==='dash')setTimeout(()=>{try{L.removeItem('cs_g_login')}catch(e){}},1500);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
(function(){
if(window.__mn)return;window.__mn=1;
const mb=document.getElementById('menu'),nv=document.getElementById('nav');
if(!mb||!nv)return;
mb.onclick=()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
try{
 const c=JSON.parse(localStorage.getItem('cs_nav')||'null');
 if(!nv.children.length){
  const pg=document.body.dataset.page,Ls=[['index.html','Home','home'],['index.html#tips','Tips','']];
  if(c){Ls.push(['report.html','Report','report'],['dashboard.html',c.role==='admin'?'Dashboard':'My reports','dash']);if(c.role==='admin')Ls.push(['analytics.html','Analytics','analytics'])}
  else Ls.push(['login.html','Log in','login']);
  nv.innerHTML=Ls.map(l=>'<a href="'+l[0]+'"'+(l[2]===pg?' aria-current="page"':'')+'>'+l[1]+'</a>').join('');
 }
}catch(e){}
new MutationObserver(()=>{
 const t=nv.textContent;let c;
 if(/Log out/.test(t))c={role:/Dashboard/.test(t)?'admin':'reporter'};
 else if(/Log in/.test(t))c=null;
 else return;
 try{c?localStorage.setItem('cs_nav',JSON.stringify(c)):localStorage.removeItem('cs_nav')}catch(e){}
}).observe(nv,{childList:true});
})();
(function(){
if(window.__rf)return;window.__rf=1;
const f=document.getElementById('rf');
if(!f)return;
const fl=document.getElementById('fl'),dt=document.getElementById('dt'),m=document.getElementById('rm');
const OK=/^[A-Za-z0-9 ._()-]{1,100}\.(png|jpe?g|pdf|txt)$/i,RISKY=/\.(exe|bat|cmd|com|scr|msi|js|vbs|sh|apk|jar|php|html?|torrent|zip|rar)(\.|$)/i;
const say=t=>{m.textContent=t;m.className='msg bad';m.hidden=false};
const y=new Date();y.setFullYear(y.getFullYear()-3);
dt.min=y.toISOString().slice(0,10);
fl.accept='.png,.jpg,.jpeg,.pdf,.txt';
const fileErr=()=>{
 const x=fl.files[0];
 if(!x)return '';
 if(!OK.test(x.name)||RISKY.test(x.name))return 'This file type or name is not allowed. Use a PNG, JPG, PDF or TXT file with a simple name (letters, numbers, spaces, dots, dashes and brackets).';
 if(x.size>5*1024*1024)return 'The file is larger than 5 MB.';
 return '';
};
const dateErr=()=>dt.value&&dt.value<dt.min?'The incident date cannot be more than 3 years ago.':'';
fl.addEventListener('change',()=>{const e=fileErr();if(e){say(e);fl.value=''}});
document.addEventListener('submit',e=>{
 if(e.target!==f)return;
 const r=fileErr()||dateErr();
 if(r){e.preventDefault();e.stopImmediatePropagation();say(r)}
},true);
})();
(function(){
const dt=document.getElementById('dt');
if(!dt||!document.getElementById('rf'))return;
const d=new Date(),p=n=>String(n).padStart(2,'0'),today=d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
dt.setAttribute('max',today);
Object.defineProperty(dt,'max',{get:()=>today,set:()=>{},configurable:true});
})();
