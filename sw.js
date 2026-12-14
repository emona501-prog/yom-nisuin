// שירות רקע – מאפשר התקנה כאפליקציה ותמיד מביא את הגרסה החדשה ביותר
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode === 'navigate' || r.url.includes('version.json')) { e.respondWith(fetch(r, { cache: 'no-store' })); return; }
  e.respondWith(fetch(r));
});
