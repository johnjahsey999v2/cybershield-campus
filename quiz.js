const BANK=[
{q:"An email from 'IT Support' says your account will close today unless you confirm your password through a link. What should you do?",a:["Do not click; report it as phishing","Click the link and confirm quickly","Reply with your password","Forward it to friends to warn them"],e:"Urgent threats and requests for passwords are classic phishing signs. Report the email instead of acting on it."},
{q:"Which password is the strongest?",a:["Blue!Tea7Moon$Walk","Maria2005","password123","12345678"],e:"Long, unpredictable passphrases are much harder to guess than names, dates or common patterns."},
{q:"You must use public Wi-Fi. What is the safest choice?",a:["Avoid sensitive logins, or use a trusted VPN","Log in to online banking as usual","Disable your screen lock","Share your password with the person next to you"],e:"Public networks can be watched, so avoid sensitive logins or add a VPN."},
{q:"What does 2-step verification add to your account?",a:["A second proof of identity besides your password","A second copy of your password","Faster logins","Automatic virus scanning"],e:"Even if someone steals your password, they still need the second step."},
{q:"You lose your phone while signed in to your campus email. What first?",a:["Change your password and report the loss","Wait a week in case it turns up","Post about it on social media only","Do nothing, it has a screen lock"],e:"Block access first, then report so IT can help."},
{q:"Which web address looks most suspicious?",a:["http://campus-login.secure-verify.example","https://www.campus.example/login","https://campus.example/help","https://mail.campus.example"],e:"Look-alike names and a missing HTTPS padlock are warning signs."},
{q:"Which is a common red flag in a phishing message?",a:["Pressure to act now and a generic greeting","Your full name used correctly","A reply to a message you sent","A link you typed yourself"],e:"Phishers rely on urgency and mass-mailed wording."},
{q:"You get an unexpected attachment from an unknown sender. What should you do?",a:["Do not open it; delete it or report it","Open it to check what it is","Forward it to your whole class","Save it to a USB drive"],e:"Unexpected attachments are a common way to spread malware."},
{q:"Why should you install software updates?",a:["They fix security holes attackers use","They only add new emojis","They delete old files","They remove your passwords"],e:"Updates patch known weaknesses."},
{q:"A friend asks for your password to finish a group assignment. What should you do?",a:["Never share it; add them to the shared document instead","Share it if they are trustworthy","Share it, then change it next month","Post it in the group chat"],e:"Passwords are personal. Use sharing features instead."},
{q:"You find a USB drive in the car park. What should you do?",a:["Do not plug it in; hand it to IT","Plug it in to find the owner","Plug it in on a lab computer","Keep it to use later"],e:"Found drives can carry malware."},
{q:"How should you handle passwords across different sites?",a:["Use a unique password for each account","Use one password everywhere","Reuse one on two or three important accounts","Reuse your email password for banking"],e:"If one site is breached, a reused password exposes all your accounts."},
{q:"What is 'smishing'?",a:["Phishing sent by text message","A virus that slows Wi-Fi","Sharing a screen by mistake","A strong password style"],e:"Smishing is SMS phishing: fake texts with links or urgent requests."},
{q:"A website address starts with https and shows a padlock. Does that prove the site is safe?",a:["No, it only means the connection is encrypted","Yes, it is always legitimate","Yes, if it loads fast","Only on mobile"],e:"Scam sites can use HTTPS too. Check the full address and who owns it."},
{q:"What is the best way to store many passwords?",a:["A reputable password manager","A text file called passwords on your desktop","A note stuck to your monitor","Your email drafts folder"],e:"Password managers create and store unique passwords securely."},
{q:"Someone calls claiming to be campus IT and asks for your one-time login code. What do you do?",a:["Hang up and never share the code","Read it out quickly","Send it by text instead","Share only the first three digits"],e:"One-time codes prove it is you. Real IT staff never ask for them."},
{q:"What is the safest way to get rid of an old laptop with personal data?",a:["Wipe it properly before recycling or selling","Throw it in the bin as it is","Give it away without a reset","Only delete your documents folder"],e:"Deleting files is not enough; a proper wipe or factory reset removes the data."},
{q:"You think you clicked a phishing link. What should you do first?",a:["Disconnect if needed, change your password, then report it","Ignore it and hope nothing happens","Delete your account","Click the link again to check"],e:"Quick action limits the damage, and reporting helps IT protect others."},
{q:"What makes a backup useful against ransomware?",a:["A copy kept offline or separate from your computer","A copy in the same folder","A shortcut to the files","A screenshot of the files"],e:"Ransomware locks connected files, so a separate copy lets you recover."},
{q:"Which social media post could help attackers guess your security answers?",a:["Your pet's name, school and birthday","A photo of a sunset","A recipe","A funny meme"],e:"Personal details are often used for security questions and password guesses."},
{q:"A pop-up says 'Your computer is infected, call this number now'. What is it?",a:["A scam; close it and do not call","A real alert from your antivirus","A message from campus IT","A gift from the manufacturer"],e:"Fake alerts try to scare you into calling scammers or installing malware."},
{q:"Why should you lock your screen when you step away?",a:["It stops others using your open accounts","It only saves battery","It speeds up the computer","It deletes cookies"],e:"An unlocked screen gives anyone nearby access to your accounts."},
{q:"Which permission request from a simple flashlight app is suspicious?",a:["Access to your contacts and messages","Access to the camera flash","Permission to run on your phone","Permission to use the screen"],e:"Apps should only ask for permissions they really need."},
{q:"Your browser warns that a site is dangerous. What should you do?",a:["Go back to safety and do not continue","Continue because you are in a hurry","Continue because a friend sent the link","Continue because the page looks nice"],e:"Browser warnings flag dangerous sites; continuing can expose your data."}
];
const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const box=document.getElementById('qbox'),res=document.getElementById('qr');
let set=[];
function start(){
 let seen=[];try{seen=JSON.parse(localStorage.getItem('cs_seen')||'[]')}catch(x){}
 let pool=BANK.map((q,i)=>i).filter(i=>!seen.includes(i));
 if(pool.length<8){seen=[];pool=BANK.map((q,i)=>i)}
 const pick=sh(pool).slice(0,8);
 try{localStorage.setItem('cs_seen',JSON.stringify(seen.concat(pick)))}catch(x){}
 set=pick.map(i=>({...BANK[i],o:sh(BANK[i].a)}));res.innerHTML='';
 box.innerHTML='<form id="qf" novalidate>'+set.map((q,i)=>`<fieldset><legend>${i+1}. ${q.q}</legend>`+q.o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('')+'</fieldset>').join('')+'<p id="qm" role="alert" hidden></p><button class="btn">Submit answers</button></form>';
 document.getElementById('qf').onsubmit=mark;
}
function mark(e){
 e.preventDefault();
 const f=e.target,m=document.getElementById('qm');
 const ans=set.map((q,i)=>{const c=f.querySelector(`input[name=q${i}]:checked`);return c?+c.value:-1});
 if(ans.includes(-1)){m.textContent='Answer every question first. Missing: '+ans.map((a,i)=>a<0?i+1:0).filter(Boolean).join(', ')+'.';m.className='msg bad';m.hidden=false;return}
 let s=0;
 const rows=set.map((q,i)=>{const ok=q.o[ans[i]]===q.a[0];if(ok)s++;return `<div class="card"><p><b>${i+1}.</b> ${q.q}</p><p><span class="${ok?'right':'wrong'}">${ok?'Correct':'Not quite'}</span> Your answer: ${q.o[ans[i]]}</p>${ok?'':`<p>Correct answer: <b>${q.a[0]}</b></p>`}<p class="hint">${q.e}</p></div>`}).join('');
 const pct=Math.round(s/set.length*100);
 const tier=pct>=75?'Cyber-aware: well done!':pct>=50?'Getting there: review the tips and try again.':'Keep learning: read the tips and try again.';
 let best=pct;try{best=Math.max(pct,+localStorage.getItem('cs_best')||0);localStorage.setItem('cs_best',best)}catch(x){}
 box.innerHTML='';
 res.innerHTML=`<h2>Your result</h2><p class="score">${s} / ${set.length} (${pct}%)</p><p>${tier}</p><p class="hint">Best score on this device: ${best}%</p>${rows}<p><button class="btn" id="qa">Try new questions</button> <a class="btn" href="index.html#tips">Read the tips</a></p>`;
 document.getElementById('qa').onclick=start;
 res.scrollIntoView({behavior:'smooth'});
}
start();
