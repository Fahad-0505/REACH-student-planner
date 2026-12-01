const CACHE='reach-student-planner-v21';
const CORE=['./','./index.html','./release-patch.js','./wellbeing-release.js','./manifest.webmanifest','./assets/favicon.svg'];
const scope=new URL(self.registration.scope);
const corePaths=new Set(CORE.map(p=>new URL(p,scope).pathname));
const indexURL=new URL('./index.html',scope).href;
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('reach-student-planner-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
async function navigationResponse(request){
  try {
    const fresh=await fetch(request,{cache:'no-store'});
    if(fresh.ok&&fresh.headers.get('content-type')?.includes('text/html')){
      const cache=await caches.open(CACHE);await cache.put(indexURL,fresh.clone());
    }
    return fresh;
  }catch{return (await caches.match(indexURL))||Response.error()}
}
async function assetResponse(request){
  const cache=await caches.open(CACHE);
  const cached=await cache.match(request);
  return cached||fetch(request);
}
self.addEventListener('fetch',event=>{
  const r=event.request,u=new URL(r.url);
  // Never cache API/auth responses, cross-origin requests, or arbitrary URLs.
  if(r.method!=='GET'||u.origin!==scope.origin||r.headers.has('authorization')||!corePaths.has(u.pathname))return;
  if(r.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL(indexURL).pathname)){event.respondWith(navigationResponse(r));return}
  if(!u.search&&r.mode!=='navigate')event.respondWith(assetResponse(r));
});
