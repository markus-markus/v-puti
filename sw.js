const cacheName='trip-30d8d825f537531981070160';
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll([new Request('./',{cache:'reload'}),'./icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
const url=new URL(e.request.url);url.hash='';
if(url.href===self.registration.scope||url.href===self.registration.scope+'index.html')e.respondWith(fetch(e.request).then(r=>{if(!r.ok)throw Error();return r}).catch(async()=> (await caches.open(cacheName)).match('./')));
});