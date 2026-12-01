const CACHE='coh-sandbox-0.2.2';
const ASSETS=['./index.html','./manifest.json','./icon.svg','./version.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('coh-sandbox-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')e.waitUntil(self.skipWaiting())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(async c=>(await c.match(new URL('index.html',self.registration.scope)))||fetch(e.request)));return}e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)))});