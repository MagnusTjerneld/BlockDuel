// Blockduell service worker: the whole app is cached so it starts offline.
// Bump VERSION when any file changes so phones pick up the new version.
const VERSION = 'blockduell-v22';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'vendor/ably-pubsub-device-3.3.0.min.js',
  'fonts/press-start-2p-latin-400-normal.woff2', 'fonts/rubik-latin-700-italic.woff2', 'fonts/rubik-latin-800-italic.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'music/menu.mp3', 'music/ingame.mp3'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first for the page itself (so updates arrive quickly), cache first for everything else.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
