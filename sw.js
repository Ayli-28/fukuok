// Хранит приложение в телефоне, чтобы оно открывалось без интернета
const V='fukuok-88409822',F='fukuok-fonts',A=["./", "map.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "aqua.jpg", "bbq.jpg", "beach.jpg", "cable.jpg", "coffee.jpg", "gw.jpg", "kiss.jpg", "kshow.jpg", "plane.jpg", "sao.jpg", "star.jpg", "sunset.jpg", "symph.jpg", "tiger.jpg", "town.jpg", "vin.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fukuok-')&&x!==V&&x!==F).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const net=async(q,n)=>{const r=await fetch(q);if(r.ok)(await caches.open(n)).put(q,r.clone());return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
if(q.mode==='navigate'&&u.origin===location.origin)e.respondWith((async()=>{const c=await caches.open(V),t=new AbortController(),i=setTimeout(()=>t.abort(),4000);try{const r=await fetch(q.url,{signal:t.signal});if(!r.ok)throw 0;c.put('./',r.clone());return r}catch(x){return(await c.match('./'))||Response.error()}finally{clearTimeout(i)}})());
else if(u.origin===location.origin)e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)));
else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.open(F).then(c=>c.match(q)).then(r=>r||fetch(q).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(F).then(c=>c.put(q,y))}return x})))});
