'use strict';
// Bump VERSION whenever any app file changes. Cache name is unique to this app URL.
const VERSION = '1.0.0';
const PREFIX = 'my-week-shell-' + self.registration.scope + '-';
const CACHE = PREFIX + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'pwa.js', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'].map(file => new URL(file, self.registration.scope).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(url => new Request(url, {cache: 'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const base = new URL(self.registration.scope);
  const isEntry = request.mode === 'navigate' && (url.pathname === base.pathname || url.pathname === base.pathname + 'index.html');
  const key = isEntry ? FILES[1] : url.href;
  if (!FILES.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(key);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') await cache.put(key, response.clone());
      return response;
    } catch (_) {
      return new Response('My Week is not cached. Reconnect to the internet and open the app again.', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
    }
  })());
});
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
  if (event.data?.type === 'CHECK_OFFLINE' && event.ports[0]) {
    event.waitUntil((async () => {
      try {
        const cache = await caches.open(CACHE);
        const matches = await Promise.all(FILES.map(url => cache.match(url)));
        event.ports[0].postMessage({ready: matches.every(Boolean), version: VERSION});
      } catch (_) { event.ports[0].postMessage({ready: false}); }
    })());
  }
});
