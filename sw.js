/* Garde l'application sur le téléphone pour qu'elle s'ouvre sans internet. Ne touche jamais aux données de santé. */
const VERSION='suivi-747c2c4ac7',FICHIERS=['./','index.html','style.css','d3.min.js','moteur.js','ecrans.js','journal.js','catalogue.js','courses.js','references.js','choix.js','niveau.js','etapes.js','programme.js','accueil.js','adapte.js','coffre.js','garmin.js','apple.js','connexion.js','nouveau.js','foster.js','retours.js','apparence.js','carte.js','styles.js','vues.js','bilan.js','reglages.js','retour.js','outfit.woff2','manifest.webmanifest','icones/icone-192.png','icones/icone-512.png','icones/icone-masque.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('suivi-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='passe')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'&&await c.match('index.html'))||fetch(e.request)))});
