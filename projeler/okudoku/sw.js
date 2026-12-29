/* Çevrimdışı çalışma: önce ağ, ağ yoksa son görülen kopya. Yalnızca bu sitenin kendi dosyaları saklanır. */
const DEPO='okudoku-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('okudoku-')&&k!==DEPO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(y=>{if(y.ok){const k=y.clone();caches.open(DEPO).then(d=>d.put(r,k))}return y}).catch(async()=>await caches.match(r)||(r.mode==='navigate'&&await caches.match('./'))||Response.error()));
});
