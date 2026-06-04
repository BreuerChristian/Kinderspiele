const CACHE = 'sortier-reihe-v1';
const ASSETS = [
  './', './index.html', './manifest.json', './icon.svg', './icon-maskable.svg',
  '../_lib/audio.js',
  '../_lib/icons/apfel.svg', '../_lib/icons/ball.svg', '../_lib/icons/stern.svg',
  '../_lib/icons/herz.svg', '../_lib/icons/blume.svg', '../_lib/icons/baum.svg'
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith('sortier-reihe-')).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET') return; e.respondWith(caches.match(e.request).then((c) => c || fetch(e.request))); });
