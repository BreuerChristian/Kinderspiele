const CACHE = 'schatten-finden-v1';
const ASSETS = [
  './', './index.html', './manifest.json', './icon.svg', './icon-maskable.svg',
  '../_lib/audio.js',
  // Motiv-Icons (Pool in index.html) -- alle vorcachen fuer Offline.
  '../_lib/icons/katze.svg', '../_lib/icons/hund.svg', '../_lib/icons/baer.svg',
  '../_lib/icons/elefant.svg', '../_lib/icons/giraffe.svg', '../_lib/icons/loewe.svg',
  '../_lib/icons/frosch.svg', '../_lib/icons/eule.svg', '../_lib/icons/fisch.svg',
  '../_lib/icons/schmetterling.svg', '../_lib/icons/ente.svg', '../_lib/icons/hase.svg',
  '../_lib/icons/pferd.svg', '../_lib/icons/igel.svg'
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith('schatten-finden-')).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET') return; e.respondWith(caches.match(e.request).then((c) => c || fetch(e.request))); });
