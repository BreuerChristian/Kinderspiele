const CACHE = 'schiebe-bild-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-maskable.svg',
  // Geteilte Bausteine: dieser SW kontrolliert die Spielseite und faengt damit
  // AUCH deren ../_lib/-Requests ab. Ein SW darf Dateien ausserhalb seines
  // Scopes cachen -- nur so funktioniert das Spiel offline.
  '../_lib/audio.js',
  // Motiv-Icons (der Pool in index.html). Alle vorcachen, weil pro Runde
  // zufaellig daraus gezogen wird -- sonst fehlen offline einzelne Bilder.
  '../_lib/icons/katze.svg',
  '../_lib/icons/hund.svg',
  '../_lib/icons/baer.svg',
  '../_lib/icons/elefant.svg',
  '../_lib/icons/loewe.svg',
  '../_lib/icons/frosch.svg',
  '../_lib/icons/eule.svg',
  '../_lib/icons/fisch.svg',
  '../_lib/icons/schmetterling.svg',
  '../_lib/icons/sonne.svg',
  '../_lib/icons/blume.svg',
  '../_lib/icons/apfel.svg',
  '../_lib/icons/auto.svg',
  '../_lib/icons/zug.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE && key.startsWith('schiebe-bild-'))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Cache-first: alle Spiel-, _lib- und Icon-Dateien sind vorgecacht.
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
