/* Hatua offline support: network first, fall back to the cached copy. */
const CACHE = 'hatua-v10';
const FILES = ['./', 'index.html', 'css/style.css?v=10', 'js/config.js?v=10', 'js/core.js?v=10', 'js/gen.js?v=10', 'js/topics-g7.js?v=10', 'js/topics-g8.js?v=10', 'js/topics-sci7.js?v=10', 'js/topics-sci8.js?v=10', 'js/topics-sst.js?v=10', 'js/topics-pts.js?v=10', 'js/topics-agr.js?v=10', 'js/topics-cre.js?v=10', 'js/topics-cas.js?v=10', 'js/topics-eng.js?v=10', 'js/topics-kis.js?v=10', 'js/topics-more-sst.js?v=10', 'js/topics-more-pts.js?v=10', 'js/topics-more-cre.js?v=10', 'js/topics-more-lang.js?v=10', 'js/topics-more-sci.js?v=10', 'js/challenge.js?v=10', 'js/sketch.js?v=10', 'js/plan.js?v=10', 'js/cloud.js?v=10', 'js/clip.js?v=10', 'js/app.js?v=10', 'manifest.json', 'icons/icon.svg', 'icons/icon-192.png', 'icons/qr.svg', 'icons/qr-domain.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: false }).then((m) => m || caches.match('index.html'))));
});
