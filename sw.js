// Service worker della versione offline: tutto in memoria alla prima apertura, poi si gioca senza rete.
// La versione è scritta da build.js. Si cancellano solo le memorie di questo gioco: lo stesso sito può ospitare altre app.
// D = file pesanti (rose, audio, 3D) con la loro impronta: si riscaricano solo se cambiano.
const VERSIONE='1.29.1';
const V='mister-72a35cba4ab',F=['./','index.html','manifest.json','icona.png','icona-180.png'],D='mister-dati',PES={"rose.js":"eaf9a5ee9c","audio.js":"9f24796d1e","tre.js":"9274bbcec8"};
const chiave=n=>new URL(n+'?v='+PES[n],self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(F.map(f=>new Request(f,{cache:'reload'})));
 const d=await caches.open(D);for(const n in PES)if(!await d.match(chiave(n))){const r=await fetch(chiave(n),{cache:'reload'});if(!r.ok)throw Error(n);await d.put(chiave(n),r)}await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('mister-')&&k!==V&&k!==D)await caches.delete(k);
 const d=await caches.open(D),ok=new Set(Object.keys(PES).map(chiave));for(const q of await d.keys())if(!ok.has(q.url))await d.delete(q);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const n=new URL(e.request.url).pathname.split('/').pop();if(PES[n]){const x=await(await caches.open(D)).match(chiave(n));if(x)return x}
  const c=await caches.open(V);return await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('index.html'))||fetch(e.request)})())});
