const CACHE = 'ntpc-mock-v3';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'config.js', 'questions.json',
               'manifest.webmanifest', 'icon.svg', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Questions: fresh copy when online (so new sets appear), cached copy offline.
  if (url.pathname.endsWith('questions.json')) {
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put('questions.json', copy));
      return res;
    }).catch(() => caches.match('questions.json')));
    return;
  }
  // App shell: cache first, refresh in background.
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
