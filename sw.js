// Home Ledger service worker: offline app shell + cached libraries
const V='home-ledger-v4';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  // Never cache Google sign-in or Drive traffic
  if(/(^|\.)googleapis\.com$/.test(url.hostname)&&url.hostname!=='fonts.googleapis.com')return;
  if(url.hostname==='accounts.google.com')return;
  if(url.origin===location.origin){
    // App files: network first so updates arrive, cache as fallback for offline
    e.respondWith(fetch(req).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(req,c));return r}).catch(()=>caches.match(req).then(r=>r||caches.match('./index.html'))));
    return;
  }
  // Libraries and fonts: cache first
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(req,c))}return r})));
});
