// Guarda appaylater en el teléfono para que abra sin señal
const CACHE='appaylater';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.add(new Request('./',{cache:'reload'}))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const page=e.request.mode==='navigate';
 const key=page?'./':e.request;
 const fresh=fetch(e.request,page?{cache:'no-cache'}:undefined).then(async r=>{if(r.ok||r.type==='opaque')await (await caches.open(CACHE)).put(key,r.clone());return r});
 e.waitUntil(fresh.catch(()=>{}));
 e.respondWith(caches.match(key).then(saved=>saved||fresh));
});
