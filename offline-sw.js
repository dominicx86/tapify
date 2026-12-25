/* Tapify offline cache. Install at the site root as /offline-sw.js. */
const SHELL_CACHE = 'tapify-shell-v2';
const DATA_CACHE = 'tapify-public-cards-v1';
const SHELL = ['/', '/public.html', '/card.js', '/templates.js', '/config.js', '/manifest.webmanifest'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(SHELL_CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => ![SHELL_CACHE, DATA_CACHE].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Cache public card JSON from Supabase REST after a successful online visit.
  if (url.pathname.endsWith('/rest/v1/cards') && url.searchParams.get('select') === 'data') {
    event.respondWith((async () => {
      const cache = await caches.open(DATA_CACHE);
      try {
        const live = await fetch(req);
        if (live.ok) await cache.put(req, live.clone());
        return live;
      } catch (_) {
        const saved = await cache.match(req);
        if (saved) return saved;
        return new Response(JSON.stringify({ message: 'This card has not been opened on this device while online yet.' }), { status: 503, headers: { 'Content-Type': 'application/json' } });
      }
    })());
    return;
  }
  if (url.origin === self.location.origin && req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      try {
        const live = await fetch(req);
        if (live.ok) await cache.put(req, live.clone());
        return live;
      } catch (_) {
        return (await cache.match(req)) || (await cache.match('/public.html')) || Response.error();
      }
    })());
    return;
  }
  if (url.origin === self.location.origin && SHELL.includes(url.pathname)) {
    event.respondWith(caches.match(req).then(saved => saved || fetch(req)));
  }
});
