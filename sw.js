// Keeps the page itself available offline. It never sees or stores vault data or Microsoft requests.
const store='kf-C1F0EC200802',files=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(store).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kf-')&&x!==store).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request).then(r=>r||Response.error())))
})
