const CACHE_NAME = 'gas-pwa-shell-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

// 네트워크 우선 전략 (GAS 실시간 데이터 유지)
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
