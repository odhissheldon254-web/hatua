/* Hatua offline support: network first, fall back to the cached copy. */
const CACHE = 'hatua-v5';
const FILES = ['./', 'index.html', 'css/style.css?v=5', 'js/config.js?v=5', 'js/core.js?v=5', 'js/gen.js?v=5', 'js/topics-g7.js?v=5', 'js/topics-g8.js?v=5', 'js/topics-sci7.js?v=5', 'js/topics-sci8.js?v=5', 'js/challenge.js?v=5', 'js/sketch.js?v=5', 'js/plan.js?v=5', 'js/cloud.js?v=5', 'js/clip.js?v=5', 'js/app.js?v=5', 'manifest.json', 'icons/icon.svg', 'icons/icon-192.png', 'icons/qr.svg', 'icons/qr-domain.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: false }).then((m) => m || caches.match('index.html'))));
});
