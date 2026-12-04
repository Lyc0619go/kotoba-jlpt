// 웹 주소로 열었을 때 인터넷 없이도 열리게 한다. 연결되어 있으면 늘 새 파일을 받고, 끊겼을 때만 저장해 둔 것을 쓴다.
const CACHE='kotoba-v1';
self.addEventListener('install',event=>{
 self.skipWaiting();
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])));
});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy))}
  return response;
 }).catch(()=>caches.match(event.request,{ignoreSearch:true}).then(hit=>hit||caches.match('./'))));
});
