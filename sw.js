const C='asrar-20261219a',AC='asrar-audio-v1',HAS=new Set();
const load=()=>caches.open(AC).then(c=>c.keys()).then(k=>{HAS.clear();k.forEach(r=>HAS.add(r.url))}).catch(()=>{});load();
self.addEventListener('message',e=>{if(e.data==='audio-changed')load()});
const F=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','privacy.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==AC).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(u.origin!==location.origin){if(HAS.has(e.request.url))e.respondWith(caches.open(AC).then(c=>c.match(e.request.url)).then(r=>r||fetch(e.request)));return}
if(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('index.html',cp));return r}).catch(()=>caches.match('index.html')));return}
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>new Response('',{status:404}))))});
const C='asrar-20261230a',AC='asrar-audio-v1',MC='asrar-tasmee-wasl-e31',HAS=new Set();
const load=()=>caches.open(AC).then(c=>c.keys()).then(k=>{HAS.clear();k.forEach(r=>HAS.add(r.url))}).catch(()=>{});load();
self.addEventListener('message',e=>{if(e.data==='audio-changed')load()});
const F=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','privacy.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled([...F,'makharij.mp4'].map(f=>c.add(f)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==AC&&x!==MC).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(u.origin!==location.origin){if(HAS.has(e.request.url))e.respondWith(caches.open(AC).then(c=>c.match(e.request.url)).then(r=>r||fetch(e.request)));return}
if(u.pathname.endsWith('/model.tsm')){e.respondWith(caches.open(MC).then(c=>c.match('model.tsm').then(r=>r||fetch(e.request).then(n=>{if(n.ok)e.waitUntil(c.put('model.tsm',n.clone()).catch(()=>{}));return n}))));return}
if(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('index.html',cp));return r}).catch(()=>caches.match('index.html')));return}
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>new Response('',{status:404}))))});
