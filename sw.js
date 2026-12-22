// Abre na hora e funciona sem internet: busca a versão nova na rede e, se não der, usa a guardada.
const C='agenda-2027';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icone-180.png','icone-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.delete('convites-v4').then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const rede=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  const espera=new Promise(ok=>setTimeout(ok,2500));
  e.respondWith(Promise.race([rede,espera.then(()=>caches.match(e.request,{ignoreSearch:true})).then(r=>r||rede)]).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
});
