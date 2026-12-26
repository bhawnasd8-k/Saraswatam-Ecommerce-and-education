// Saraswatam PWA Service Worker
const CACHE_NAME = 'saraswatam-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass-through fetch for regular website traffic
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
