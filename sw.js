const V='a5',O='ocr1',F=['./','index.html','app.js','add.js','share.js','print.js','app.css','read.js','dig.js','dig.bin','jsqr.js','pdf-lib.min.js','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==O).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// ملفات القراءة كبيرة، تنخزن أول مرة تنطلب. المحرك مضغوط وينفتح هنا
async function big(r,u){const c=await caches.open(O),n=u.pathname.split('/').pop(),gz=n==='ocr-core.js',k=gz?r.url+'.gz':r.url;let x=await c.match(k);if(!x){x=await fetch(k);if(!x.ok)return x;await c.put(k,x.clone())}
return gz?new Response(x.body.pipeThrough(new DecompressionStream('gzip')),{headers:{'Content-Type':'text/javascript'}}):x}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;if(/\/(ocr[\w-]*\.js|ara\.traineddata\.gz)$/.test(u.pathname))return e.respondWith(big(e.request,u));e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
