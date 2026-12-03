const CACHE='nekogo-offline-v1';
const offline=new URL('offline.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(offline)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nekogo-offline-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate'&&e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin){e.respondWith(fetch(e.request).catch(()=>caches.match(offline)));}});
