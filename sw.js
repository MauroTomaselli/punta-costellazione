// Prima la rete, poi la copia salvata: così funziona anche senza segnale
const C='costellazioni-1',F=['./','manifest.webmanifest','icona.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))))});
