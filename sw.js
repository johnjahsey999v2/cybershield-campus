const C='cs-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){
  e.respondWith(new Promise(res=>{
   const t=setTimeout(()=>caches.match(r).then(m=>{if(m)res(m)}),3000);
   fetch(r).then(x=>{clearTimeout(t);const c=x.clone();caches.open(C).then(h=>h.put(r,c));res(x)})
    .catch(()=>{clearTimeout(t);caches.match(r).then(m=>res(m||caches.match('index.html')))});
  }));
  return;
 }
 e.respondWith(caches.match(r).then(m=>{
  const n=fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(h=>h.put(r,c))}return x}).catch(()=>m);
  return m||n;
 }));
});
