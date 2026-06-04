const CACHE = 'murmel-labyrinth-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-maskable.svg',
  // Geteilte Bausteine: dieser SW kontrolliert die Spielseite und faengt
  // damit AUCH deren ../_lib/-Requests ab. Ein SW darf Dateien ausserhalb
  // seines Scopes cachen -- nur so funktioniert das Spiel offline. Alle vier
  // sind hier vorgecacht, egal welche dein Spiel nutzt; ungenutzte schaden
  // nicht. Nimmst du eine weitere geteilte Datei dazu, hier ergaenzen.
  '../_lib/audio.js',
  '../_lib/loop.js',
  '../_lib/input.js',
  '../_lib/grid.js'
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
          .filter((key) => key !== CACHE && key.startsWith('murmel-labyrinth-'))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Cache-first: alle Spiel- und _lib/-Dateien sind vorgecacht, daher offline da.
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
