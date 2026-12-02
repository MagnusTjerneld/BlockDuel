// Block Duel service worker: the whole app is cached so it starts offline.
// Bump VERSION when any file changes so phones pick up the new version.
const VERSION = 'blockduell-v73';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'vendor/ably-pubsub-device-3.3.0.min.js', 'vendor/ably-liveobjects-3.3.0.umd.min.js',
  'fonts/press-start-2p-latin-400-normal.woff2', 'fonts/rubik-latin-700-italic.woff2', 'fonts/rubik-latin-800-italic.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'TV/', 'TV/index.html', 'music/menu.mp3', 'music/ingame.mp3', 'music/ingame-hop.mp3', 'music/ingame-bounce.mp3'
];

// cache: 'reload' skips the browser's HTTP cache (GitHub Pages lets it keep files for 10 minutes),
// so a new version is filled with the new files and not with stale copies.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// The page itself: always asked of the server first (revalidated, never from the HTTP cache),
// the cached copy only when offline. Everything else: cache first.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); }
      return r;
    }).catch(() => caches.match('index.html', { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});
