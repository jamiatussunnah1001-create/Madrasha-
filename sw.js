const C='madrasa-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','favicon-32.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('madrasa-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(r.method!=='GET'||(u.origin!==location.origin&&!font))return;
 e.respondWith(fetch(r).then(res=>{
  if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(font?r:u.origin+u.pathname,copy)))}
  return res;
 }).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||(r.mode==='navigate'&&await caches.match('index.html'))||Response.error()));
});
