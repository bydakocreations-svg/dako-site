// Service worker de l'appli Père Noël : tout est mis en cache pour fonctionner hors ligne.
// La page se met à jour toute seule quand il y a du réseau. Changer VERSION seulement pour vider l'ancien cache.
const VERSION = 'pere-noel-v1';
const FICHIERS = [
  'index.html',
  'manifest.webmanifest'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Page : réseau d'abord (pour recevoir les mises à jour), sinon la copie en cache.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((rep) => {
          const copie = rep.clone();
          caches.open(VERSION).then((c) => c.put('index.html', copie));
          return rep;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  // Autres fichiers : cache d'abord.
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
