// Offline play for Alexandre run. Only touches caches that start with its own name.
const P='alexandre-run-',C=P+'8943305f',F=["./", "character.png", "chaser.png", "icon-180.png", "icon-192.png", "icon-512.png", "kids.json", "laugh-boy.mp3", "laugh-girl.mp3", "lilita-one.woff2", "manifest.webmanifest", "nunito-700.woff2", "nunito-900.woff2", "sheet-boy.jpg", "sheet-girl.jpg", "three.module.min.js"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(P)&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(registration.scope))return;
 if(e.request.mode=='navigate')e.respondWith(fetch(e.request.url,{cache:'no-cache'}).catch(()=>caches.open(C).then(c=>c.match('./'))));
 else e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
