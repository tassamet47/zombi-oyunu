const CACHE='zombi-oyunu-v11';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','js/ek.js?v=10','js/ilerleme.js?v=10','lib/three.module.min.js','js/oyun.js?v=10','js/sahne.js?v=10','js/gorsel.js?v=10','js/model.js?v=10','js/yaratik.js?v=10','js/kural.js?v=10','js/harita.js?v=10','js/ses.js?v=10','js/kontrol.js?v=10'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zombi-oyunu-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const koy=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.url.includes('abacus.'))return;
  if(q.url.includes('fonts.g')||q.url.includes('/lib/')){e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>koy(q,r))));return}
  e.respondWith(fetch(q).then(r=>koy(q,r)).catch(()=>caches.match(q,{ignoreSearch:true})))});
