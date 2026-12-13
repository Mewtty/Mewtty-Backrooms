// Mewtty Backrooms: permite instalar el juego como app. Siempre pide la versión nueva a internet
// y solo usa la guardada si no hay conexión (así las actualizaciones llegan altiro).
const C='mewtty-backrooms-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // la página siempre se revalida con el servidor (sin la caché del navegador de 10 min)
  const html=r.mode==='navigate'||/\.html?$|\/$/.test(new URL(r.url).pathname);
  e.respondWith(fetch(html?new Request(r,{cache:'no-cache'}):r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
    .catch(()=>caches.match(r).then(m=>m||caches.match('./'))))});
