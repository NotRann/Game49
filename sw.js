/* sw.js — fast repeat visits
   · versioned files (?v=N)  → cache-first (a new version is a new URL)
   · images                  → cached copy now, refresh in background
   · page + everything else  → network-first, cache when offline
   · mp3                     → never cached here (too big) */
const C='g49-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const put=(r,res)=>{if(res&&res.ok&&res.type==='basic'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||/\.mp3$/.test(u.pathname))return;
 if(/[?&]v=/.test(u.search)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))));return}
 if(/\.(jpe?g|png|webp|gif|svg|glb)$/i.test(u.pathname)){e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>put(r,res)).catch(()=>m);return m||net}));return}
 e.respondWith(fetch(r).then(res=>put(r,res)).catch(()=>caches.match(r).then(m=>m||caches.match('./'))))});
