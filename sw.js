const C='tpnb-v24',A=['./','index.html','manifest.json','icon-192.png','icon-512.png','karte.webp','rahmen.webp','style.css','app.js','daten.js','a-hylia.webp','a-ebene.webp','a-ordon-faron.webp','a-hain-stadt.webp','a-zora-schnee.webp','a-wueste-eldin.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match('index.html'))))});
