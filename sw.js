/* sw.js — fast repeat visits
   · versioned files (?v=N)  → cache-first (a new version is a new URL)
   · page, images, the rest  → network-first, cache when offline (a replaced image shows at once)
   · mp3                     → never cached here (too big) */
const C='g49-v3';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const put=(r,res)=>{if(res&&res.ok&&res.type==='basic'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp).then(()=>old(c,r.url)))}return res};
/* the last three numbers of a file are kept, older ones go: before, every version ever seen (4 MB each for the 3D engine) stayed on the device. Three, because two pages may ask for the same file with numbers of their own */
const old=(c,url)=>{const u=new URL(url);if(!/[?&]v=/.test(u.search))return;return c.keys(url,{ignoreSearch:true}).then(L=>{L=L.filter(q=>/[?&]v=/.test(q.url));return Promise.all(L.slice(0,Math.max(0,L.length-3)).map(q=>c.delete(q)))})};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||/\.mp3$/.test(u.pathname))return;
 if(/[?&]v=/.test(u.search)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))));return}
 e.respondWith(fetch(r).then(res=>put(r,res)).catch(()=>caches.match(r).then(m=>m||caches.match('./'))))});
