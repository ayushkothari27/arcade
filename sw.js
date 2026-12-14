const CACHE = 'arcade-v3';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './og.png',
  './icon-192.png',
  './icon-512.png',
  './alibi/index.html',
  './asteroids/index.html',
  './beacons/index.html',
  './blackjack/index.html',
  './bounce/index.html',
  './corral/index.html',
  './dial/index.html',
  './drift/index.html',
  './flaggle/index.html',
  './flash-path/index.html',
  './flip/index.html',
  './forehead/index.html',
  './halves/index.html',
  './jigsaw/index.html',
  './kite/index.html',
  './lumen/index.html',
  './mosaic/index.html',
  './ping/index.html',
  './pipeline/index.html',
  './poker/index.html',
  './putt/index.html',
  './ricochet/index.html',
  './shatter/index.html',
  './shift/index.html',
  './snake/index.html',
  './sonar/index.html',
  './spot-kick/index.html',
  './stack/index.html',
  './sudoku/index.html',
  './swish/index.html',
  './tether/index.html',
  './trail/index.html',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Same-origin: cache-first with background refresh so games launch instantly offline and stay fresh online.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(CACHE).then(cache =>
        cache.match(req, { ignoreSearch: true }).then(cached => {
          const fresh = fetch(req).then(res => {
            if (res && res.ok) cache.put(req, res.clone());
            return res;
          }).catch(() => cached);
          return cached || fresh;
        })
      )
    );
    return;
  }

  // Fonts: cache-first when available, fail silently offline so system fonts take over.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(CACHE).then(cache =>
        cache.match(req).then(cached => cached || fetch(req).then(res => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => new Response('', { status: 504 })))
      )
    );
  }
});
