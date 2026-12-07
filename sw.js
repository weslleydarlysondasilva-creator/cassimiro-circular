const CACHE = 'cassimiro-circular-v19-equipe';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css?v=19.0',
  './assets/gre-smsf.webp',
  './assets/equipe-alice.webp',
  './assets/equipe-ada.webp',
  './assets/equipe-emilly.webp',
  './assets/equipe-vitoria.webp',
  './assets/equipe-weslley.webp',
  './assets/governo-pe.webp',
  './app.js?v=19.0',
  './manifest.webmanifest',
  './icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './assets/erefemac-logo.jpeg',
  './assets/cassi-mascote.webp',
  './assets/cassi-recebe.webp',
  './assets/cassi-localiza.webp',
  './assets/cassi-organiza.webp',
  './assets/cassi-explica.webp',
  './assets/cassi-acao.webp',
  './assets/cassi-comemora.webp'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('cassimiro-circular-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

async function networkFirst(request, fallback) {
  try {
    const response = await fetch(request, { cache: 'no-store' });
    if (response.ok && new URL(request.url).origin === self.location.origin) {
      const cache = await caches.open(CACHE);
      await cache.put(fallback || request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(fallback || request);
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, './index.html'));
    return;
  }

  if (new URL(request.url).origin === self.location.origin) {
    event.respondWith(networkFirst(request));
  }
});
