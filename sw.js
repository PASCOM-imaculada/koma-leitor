const CACHE='koma-c6f99aa282';
const FILES=["./","./assets/pdf.worker.min-rsCePomN.mjs","./assets/index-Dig4eEma.css","./assets/index-D2rVeRtA.js","./assets/jszip.min-g8EZAuRW.js","./assets/balloon-model-Bscz1YeE.bin","./assets/panel-model-CU-3TOsk.bin","./assets/pageAnalysis.worker-D0p4CQAg.js","./icon.png","./manifest.webmanifest"];
// Só o que está em assets/ muda de nome a cada versão; o resto vem sempre da rede, não da memória do navegador
const fresh=(f)=>new Request(f,{cache:f.startsWith('./assets/')?'default':'reload'});
self.addEventListener('install',(e)=>e.waitUntil(caches.open(CACHE).then((c)=>c.addAll(FILES.map(fresh))).then(()=>self.skipWaiting())));
self.addEventListener('activate',(e)=>e.waitUntil(caches.keys().then((ks)=>Promise.all(ks.filter((k)=>k.startsWith('koma-')&&k!==CACHE).map((k)=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',(e)=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    // Com sinal ruim, não espera a rede mais que 3 segundos
    const saved=caches.open(CACHE).then((c)=>c.match('./'));
    const late=new Promise((r)=>setTimeout(r,3000)).then(()=>saved);
    const net=fetch('./',{cache:'no-cache'}).then((r)=>r.ok?r:saved.then((s)=>s||r));
    e.respondWith(Promise.race([net,late.then((r)=>r||net)]).catch(()=>saved.then((r)=>r||Response.error())));
    return;
  }
  e.respondWith(caches.match(e.request).then((r)=>r||fetch(e.request)));
});
