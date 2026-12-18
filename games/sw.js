/* Offline shell. Everything the app needs is cached on install; when the
   network is gone the cached copy answers. */
const CACHE = 'games-f83d282b';
const FILES = ['./', './index.html', './manifest.json', './icon-48.png', './audio/state-calm.wav', './audio/state-correct.wav', './audio/state-done.wav', './audio/state-follow.wav', './audio/state-listening.wav', './audio/state-trying.wav', './audio/state-waiting.wav', './audio/state-wrong.wav'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
