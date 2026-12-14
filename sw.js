// שירות רקע מינימלי – מאפשר התקנה כאפליקציה, לא שומר עותקים ישנים
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
