// Saves every file of the app for use without a signal. Only this app's own files are ever fetched or kept.
importScripts('offline-files.js'); // sets VERSION and FILES, written by tools/update-offline.ps1
const CACHE = `neko-cafe-${self.VERSION}`;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(self.FILES.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n.startsWith('neko-cafe-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'use-now') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(request.mode === 'navigate' && new URL(request.url).pathname.endsWith('/') ? './' : request, { ignoreSearch: true })) || fetch(request)));
});
