// ── Service Worker for Daily Stotra Path PWA ──
const CACHE_NAME = 'stotra-app-v10';
const PRECACHE_ASSETS = [
  './',
  'features.js',
  'manifest.json',
  'icon/icon-192.png',
  'icon/icon-512.png',
  'deity-photo/anandalahari.webp',
  'deity-photo/devi-prarthana.webp',
  'deity-photo/devyaparadha.webp',
  'deity-photo/ganesh.webp',
  'deity-photo/jayjaykar.webp',
  'deity-photo/laxmi.webp',
  'deity-photo/mahadev.webp',
  'deity-photo/manas.webp',
  'deity-photo/panchakshar.webp',
  'deity-photo/rudrastakam.webp',
  'deity-photo/saraswati.webp',
  'deity-photo/shanti.webp',
  'deity-photo/surya.webp',
  'deity-photo/tandav.webp',
  'deity-photo/vishnu.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) => Promise.all(
      names.filter((n) => n.startsWith('stotra-app-') && n !== CACHE_NAME)
           .map((n) => caches.delete(n))
    )).then(() => self.clients.claim())
  );
});

// नेटवर्कबाट ल्याएर सफल भए क्यासमा राख्ने
function fetchAndCache(event) {
  return fetch(event.request).then((res) => {
    if (res.ok || res.type === 'opaque') {
      const copy = res.clone();
      event.waitUntil(caches.open(CACHE_NAME).then((c) => c.put(event.request, copy)));
    }
    return res;
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== self.location.origin && !isFont) return;

  // पेज: पहिले नेटवर्क (अपडेट तुरुन्तै पुगोस्), अफलाइन भए क्यास
  if (req.mode === 'navigate') {
    event.respondWith(
      fetchAndCache(event).catch(() =>
        caches.match(req, { ignoreSearch: true })
          .then((hit) => hit || caches.match('./'))
      )
    );
    return;
  }

  // अरू फाइल: पहिले क्यास
  event.respondWith(caches.match(req).then((hit) => hit || fetchAndCache(event)));
});
