const C="controle-v10",TC="controle-tuiles-v1",OC="controle-ouvrages-v1",F=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>![C,TC,OC].includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
let n=0;const trim=(c,max)=>{if(++n%50)return;c.keys().then(k=>{if(k.length>max)Promise.all(k.slice(0,k.length-Math.round(max*.85)).map(x=>c.delete(x)))})};
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;const u=new URL(q.url);
 // Tuiles swisstopo : cache d'abord (cartes déjà vues disponibles hors connexion)
 if(u.hostname==="wmts.geo.admin.ch"){e.respondWith(caches.open(TC).then(c=>c.match(q).then(m=>m||fetch(q).then(r=>{if(r.ok){c.put(q,r.clone());trim(c,5000)}return r}))));return}
 // Ouvrages du cadastre cantonal : réseau d'abord, copie gardée pour le hors-connexion
 if(/(^|\.)geo\.fr\.ch$/.test(u.hostname)||u.hostname==="maps.fr.ch"){e.respondWith(fetch(q).then(r=>{if(r.ok&&r.type!=="opaque"){const c2=r.clone();caches.open(OC).then(c=>{c.put(q,c2);trim(c,3000)})}return r}).catch(()=>caches.match(q).then(m=>m||Response.error())));return}
 if(u.origin!==self.location.origin)return;
 e.respondWith(fetch(q,{cache:"no-cache"}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(q,c));return r}).catch(()=>caches.match(q).then(m=>m||caches.match("./"))))});
