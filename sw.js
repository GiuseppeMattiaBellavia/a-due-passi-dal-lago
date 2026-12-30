// Salva la guida sul telefono, cosi si apre anche senza internet.
const N='guida-78676e51da',F=["./", "manifest.json", "icona-192.png", "img/armadio.jpg", "img/bagno-bidet.jpg", "img/bagno-doccia.jpg", "img/camera.jpg", "img/como.jpg", "img/cucina.jpg", "img/facciata.jpg", "img/fornelli.jpg", "img/scala.jpg", "img/vassoio.jpg", "font/figtree-400.woff2", "font/figtree-600.woff2", "font/gabarito-600.woff2", "font/gabarito-800.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('guida-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put('./',c)))}return r}).catch(()=>caches.match('./')));
else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
