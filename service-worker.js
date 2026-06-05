const CACHE = 'kinderspiele-landing-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-maskable.svg',
  // Vorschau-Icons der Spielkarten auf der Startseite. Diese Requests stellt
  // die Startseite selbst (Wurzel-Scope), daher cacht und liefert sie der
  // Sammlung-SW -- so sind die Kacheln auch offline sichtbar.
  './raupe-fuettern/icon.svg',
  './formen-einpassen/icon.svg',
  './paerchen-finden/icon.svg',
  './schiebe-bild/icon.svg',
  './licht-an/icon.svg',
  './klang-folge/icon.svg',
  './punkte-verbinden/icon.svg',
  './schatten-finden/icon.svg',
  './zaehl-garten/icon.svg',
  './sortier-reihe/icon.svg',
  './seifenblasen/icon.svg',
  './blume-giessen/icon.svg',
  './mal-gitter/icon.svg',
  './spiegel-malen/icon.svg',
  './murmel-labyrinth/icon.svg',
  './wege-legen/icon.svg',
  './huepf-abenteuer/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE && key.startsWith('kinderspiele-landing-')).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Nur Requests im Wurzel-Scope behandeln. Eine Spielseite (z.B.
  // /Kinderspiele/raupe-fuettern/...) wird vom SPEZIFISCHSTEN Scope
  // kontrolliert -- das ist der jeweilige Spiel-SW. Dessen Requests sieht
  // dieser Handler gar nicht; hier landen nur Requests der Startseite selbst
  // (Sammlung-Dateien + Vorschau-Icons der Kacheln).
  const url = new URL(event.request.url);
  const swScope = new URL(self.registration.scope);
  if (!url.pathname.startsWith(swScope.pathname)) return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
