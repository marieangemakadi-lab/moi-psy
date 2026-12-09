// Moi, psy ? — cache hors ligne simple
const CACHE = 'moipsy-v4';
const FILES = [
  '/', '/index.html', '/contenu.js', '/manifest.webmanifest', '/logo-illu.png',
  '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png',
  '/fraunces-latin-400-normal.woff2', '/fraunces-latin-600-normal.woff2',
  '/fraunces-latin-400-italic.woff2', '/karla-latin-400-normal.woff2',
  '/karla-latin-700-normal.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('/index.html')))
  );
});
