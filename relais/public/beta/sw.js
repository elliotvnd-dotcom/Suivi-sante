/* La bêta ne garde rien en cache : chaque ouverture charge la dernière version. */
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
