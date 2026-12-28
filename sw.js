const CACHE='koma-66f3a7ec2b';
const FILES=["./","./assets/pdf.worker.min-rsCePomN.mjs","./assets/index-BoMM2pj-.css","./assets/index-BDdLz3fM.js","./assets/jszip.min-D1rAymSC.js","./assets/panel-model-CRnBpYo5.bin","./assets/balloon-model-Bscz1YeE.bin","./assets/pageAnalysis.worker-BrzrtCD0.js","./icon.png","./manifest.webmanifest"];
self.addEventListener('install',(e)=>e.waitUntil(caches.open(CACHE).then((c)=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',(e)=>e.waitUntil(caches.keys().then((ks)=>Promise.all(ks.filter((k)=>k.startsWith('koma-')&&k!==CACHE).map((k)=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',(e)=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    // Com sinal ruim, não espera a rede mais que 3 segundos
    const saved=caches.open(CACHE).then((c)=>c.match('./'));
    const late=new Promise((r)=>setTimeout(r,3000)).then(()=>saved);
    const net=fetch(e.request);
    e.respondWith(Promise.race([net,late.then((r)=>r||net)]).catch(()=>saved.then((r)=>r||Response.error())));
    return;
  }
  e.respondWith(caches.match(e.request).then((r)=>r||fetch(e.request)));
});
