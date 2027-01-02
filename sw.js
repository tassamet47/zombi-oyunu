const CACHE='zombi-oyunu-v21';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','js/ek.js?v=18','js/ilerleme.js?v=18','lib/three.module.min.js','js/oyun.js?v=18','js/coop.js?v=18','oda.js?v=2','peerjs.min.js','js/sahne.js?v=18','js/gorsel.js?v=18','js/model.js?v=18','js/yaratik.js?v=18','js/silahlar.js?v=18','silah/tar.webp?v=1','silah/hafif.webp?v=1','silah/agir.webp?v=1','silah/pom.webp?v=1','silah/cif.webp?v=1','silah/oto.webp?v=1','silah/nis.webp?v=1','silah/bom.webp?v=1','silah/sim.webp?v=1','js/kural.js?v=18','js/harita.js?v=18','js/ses.js?v=18','js/kontrol.js?v=18'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zombi-oyunu-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const koy=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.url.includes('abacus.'))return;
  if(q.url.includes('fonts.g')||q.url.includes('/lib/')){e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>koy(q,r))));return}
  e.respondWith(fetch(q).then(r=>koy(q,r)).catch(()=>caches.match(q,{ignoreSearch:true})))});
