'use strict';
const CACHE='p80-v8';
const FILES=["./index.html", "./manifest.json", "./icon.png", "./icon-512.png", "./training.js", "./p80-v8.js", "./p80-v8.css", "./chapter0.jpg", "./chapter1.jpg", "./chapter2.jpg", "./chapter3.jpg", "./photo-ankle.jpg", "./photo-back.jpg", "./photo-balance.jpg", "./photo-bird.jpg", "./photo-bridge.jpg", "./photo-chair.jpg", "./photo-curl.jpg", "./photo-heel.jpg", "./photo-knee.jpg", "./photo-march.jpg", "./photo-shoulder.jpg", "./photo-wall.jpg"];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&(k.startsWith('p80-')||k.startsWith('project80-'))).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin||req.headers.has('range'))return;
 const scope=new URL(self.registration.scope);
 if(!u.pathname.startsWith(scope.pathname))return;
 if(req.mode==='navigate'){event.respondWith(fetch(req,{cache:'no-store'}).then(r=>r.ok?r:caches.match(new URL('index.html',scope).href)).catch(()=>caches.match(new URL('index.html',scope).href)));return}
 if(!FILES.some(f=>new URL(f,scope).pathname===u.pathname))return;
 event.respondWith(caches.match(req,{ignoreSearch:true}).then(cached=>cached||fetch(req)));
});
