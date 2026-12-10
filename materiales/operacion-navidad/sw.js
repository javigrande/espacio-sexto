const CACHE='operacion-navidad-espacio6-v1';
const CORE=['./','./index.html','./css/styles.css','./js/app.js','./data/missions.js','./assets/images/portada.webp','./assets/images/atlas.webp',...Array.from({length:10},(_,i)=>'./assets/images/escena_'+String(i+1).padStart(2,'0')+'.webp')];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){let copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}return r})));});
