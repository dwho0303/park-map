// 앱 파일을 저장해 두고, 지도·가게 정보는 항상 네트워크에서 가져와요.
const C="park-v18",FILES=["./","index.html","style.css","app.js","regions/ilsanseo.js","regions/ilsandong.js","regions/deogyang.js","config.js","manifest.webmanifest","icon-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,e.request.mode==="navigate"?{cache:"no-cache"}:{}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
