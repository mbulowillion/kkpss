/* Service worker: lets the site open fast and work offline. Change the version number below to force a refresh after big updates. */
const V="mw-v1";
const CORE=["./","index.html","style.css","script.js","layout.js","effects.js","manifest.webmanifest","images/logo.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 if(/\.(jpg|jpeg|png|svg|webp)$/i.test(r.url)){e.respondWith(caches.open(V).then(c=>c.match(r).then(h=>{const f=fetch(r).then(x=>{c.put(r,x.clone());return x}).catch(()=>h);return h||f})));return}
 e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(V).then(c=>c.put(r,cp));return x}).catch(()=>caches.match(r).then(h=>h||caches.match("index.html"))))});
