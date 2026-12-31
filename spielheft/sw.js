const C='spielheft-d6d4d658',F=["./","manifest.webmanifest","icon-192.png","icon-512.png","karte.webp"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('spielheft-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const net=()=>fetch(r).then(a=>{if(a.ok||a.type=='opaque'){const b=a.clone();caches.open(C).then(c=>c.put(r,b))}return a});
e.respondWith(r.mode=='navigate'?net().catch(()=>caches.match('./')):caches.match(r).then(a=>a||net()))});