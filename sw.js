/* Keeps the whole app on the device so it opens with no signal. Never stores your data: that lives in the app's own storage. */
const NAME='ascent-c679685ace',LIST=["index.html", "app.js", "style.css", "foods.txt", "three.min.js", "inter.woff2", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(LIST.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ascent-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.shortcut'))return;e.respondWith(caches.open(NAME).then(c=>e.request.mode==='navigate'?c.match('index.html'):c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
