const C='docrop-1.16';
const ASSETS=['./','./index.html','./app.js?v=1.16','./app.js','./manifest.json','./icon.png','./icon.png?v=1.16'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('doccrop-')||k.startsWith('docrop-'))&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const c=await caches.open(C);
  try{const response=await fetch(r,{cache:'no-cache'});if(response.ok){try{await c.put(r,response.clone());}catch(_){}return response;}if(response.status<500)return response;throw Error('Server unavailable');}
  catch(err){const cached=await c.match(r);if(cached)return cached;if(r.mode==='navigate'){const page=await c.match('./index.html');if(page)return page;}return Response.error();}
 })());
});
