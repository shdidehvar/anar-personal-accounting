const CACHE='anar-hesab-mobile-v5-1';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith('anar-hesab-mobile-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 const path=new URL(event.request.url);
 if(event.request.mode==='navigate' && (path.pathname===new URL('./',self.location.href).pathname||path.pathname===new URL('./index.html',self.location.href).pathname)) {
  event.respondWith(caches.open(CACHE).then(cache=>cache.match('./index.html')).then(r=>r||fetch(event.request)));return;
 }
 if(ASSETS.some(asset=>new URL(asset,self.location.href).href===path.href))event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)).then(r=>r||fetch(event.request)));
});
