const C='calendario-v1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('calendario-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* prima la rete, poi la copia salvata: funziona anche senza internet */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const own=new URL(e.request.url).origin===location.origin;
e.respondWith(fetch(e.request).then(r=>{if(r.ok&&own){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||Response.error())))});
