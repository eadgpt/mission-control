// Mission Control offline copy. Pages load from the network first, so updates always show when online.
// eadgpt.github.io is shared by all the apps: only ever touch caches that start with "mission-control-".
const CACHE='mission-control-1';
const CORE=['./','manifest.json','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mission-control-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=='GET')return;
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!font&&u.origin!==location.origin)return; // GitHub dates always go to the network
  e.respondWith((async()=>{
    const c=await caches.open(CACHE),key=q.mode==='navigate'?'./':q;
    if(font){const hit=await c.match(q);if(hit)return hit;}
    try{
      const r=await fetch(q);
      if(r.ok||r.type==='opaque')e.waitUntil(c.put(key,r.clone()));
      return r;
    }catch(err){const hit=await c.match(key);if(hit)return hit;throw err;}
  })());
});
