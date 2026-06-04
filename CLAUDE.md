# Kinderspiele — ruhige Klassiker für 4-8 Jahre

## Projekt-Kontext

Sammlung kleiner, werbefreier **Spiel**-Klassiker für die eigenen Kinder
(Altersklasse 4-8). Anders als das Schwester-Projekt *Lernspiele*
(Lernen zuerst) stehen hier bekannte **Spielmechaniken** im Vordergrund —
Snake, Tetris & Co. — aber konsequent nach Montessori-Prinzip vom *Druck*
befreit. Lernen darf eingebettet sein, ist aber nicht der Hauptzweck.

**Monorepo:** ein Repository, mehrere Spiele — jedes Spiel ein eigener
Unterordner mit eigener PWA. Eltern installieren *eine* App (die Sammlung).

Schwester-Projekt (Lernspiele): https://github.com/BreuerChristian/Lernspiele

## Die Kern-Idee: Klassiker ohne Druck

Klassische Arcade-Spiele sind auf genau dem gebaut, was wir hier verbieten:
Punkte, Tempo, Game-Over, „nochmal!"-Sog. Wir übernehmen die **Mechanik**
und streichen den **Druck**. Konkret pro Spiel:

- **Raupe füttern (Snake)** — Steuern + Sammeln + Wachsen. Wand = sanfter
  Stopp (kein Tod). Kein Sich-selbst-Beißen-Game-Over. Kein Score: das
  *Länger-Werden* ist die sichtbare Belohnung. Tempo fix und langsam,
  ändert sich nie. **Eine** Variante, keine Stufenwahl, kein Frucht-Ziel —
  gespielt wird, bis die Raupe das ganze Feld füllt.
- **Formen einpassen (Tetris)** — räumliches Denken. Stein fällt **nur** auf
  Kind-Aktion, nie von selbst. Volle Reihe löst sich ruhig auf und schafft
  wieder Platz. **Eine** Variante, keine Stufenwahl. Gebaut wird, bis kein
  Platz mehr ist — dann ein ruhiges, warmes Ende („schön gebaut, nochmal?"),
  nie ein rotes „Verloren!", kein Punkte-Pop.
- **Klang-Folge (Simon)** — Hören + Merken. Tempo konstant, nie schneller.
  **Eine** Variante: die Melodie wächst endlos, bis ein anderes Feld getippt
  wird — dann endet sie ruhig und warm, ohne Fehler-Ton/Strafe.
- **Mario / Jump'n'Run** — vorerst zurückgestellt (Reflexe + Tod schwer zu
  entschärfen). Falls später: ruhiges Erkunden/Sammeln, keine Gegner, kein
  Fall-Tod.

### Stufen-Auswahl oder eine Variante? (Faustregel beim Entwurf)

- **Mechanik mit künstlichem Zielwert** (sammle N, räume N Reihen, merke N
  Töne) → **eine** Variante, kein Stufen-Menü. Das Spiel läuft bis zur
  *natürlichen* Grenze (Feld voll, kein Platz mehr, Fehltipp) und skaliert sich
  so über die Spielzeit von selbst für 4- bis 8-Jährige. Ende immer warm
  („schön gemacht, nochmal?"), nie ein rotes „Verloren!", kein Score.
- **Such-/Lege-/Lösch-Spiel, das von selbst endet** (Memory, Schiebe-Bild,
  Lights Out) → Größen-/Mengenwahl als **Alters-Regler behalten**. Hier *ist*
  die Größe die Schwierigkeit; ein festes Maß nähme die Spannweite 4-8 weg.

## Leitprinzipien (NICHT verhandelbar)

- **Keine Werbung.** Nie. Nirgends.
- **Keine Tracker / Analytics / Telemetrie.** Kein GA, Plausible, Sentry, Pixel.
- **Keine externen CDNs.** Alle Assets lokal im Repo. Voll offline-fähig.
- **Keine In-App-Käufe, keine Engagement-Hooks.** Spiel endet, wenn das Kind
  fertig ist — nicht wenn der nächste Belohnungs-Loop greift.
- **Lokal-first.** Spielstände (falls überhaupt) im LocalStorage. Kein Account,
  kein Login, kein Backend.
- **Open Source auf GitHub.** Forkbar, anpassbar für andere Eltern.

## Anti-Patterns für DIESES Repo (Arcade-spezifisch)

Weil die Mechanik Arcade-nah ist, driftet es leicht zurück Richtung echtem
Arcade. Beim Bauen strikt vermeiden:

- **Kein Game Over als Strafe.** „Verlieren" gibt es nicht. Kollision →
  sanfter Stopp / Pause / freundlicher Neuanfang. Nie ein rotes „Verloren!".
- **Kein Score, keine Highscore-Liste, keine Sterne/Coins.** Fortschritt wird
  *im Spiel selbst* sichtbar (Raupe länger, Wand voller) — nicht als Zahl.
- **Kein Zeitdruck, keine Beschleunigung.** Kein Timer, kein „Schnell!", keine
  mit der Zeit steigende Geschwindigkeit. Takt bleibt konstant und langsam.
  Wo möglich: Bewegung passiert nur auf Kind-Aktion (Tetris-Stein fällt nicht
  von selbst).
- **Kein „nochmal um X freizuschalten".** Keine Levels, die nur durch
  Weiterspielen aufgehen. Stufen wählt das Kind frei am Start.
- **Keine Dopamin-/Casino-Sounds.** Töne ruhig, leise, informativ (siehe
  `_lib/audio.js`).
- **Keine Bewertungs-Sprache.** Kein „daneben", „leider falsch", „X Punkte".
  Warm formulieren: „magst du nochmal?", „schön gebaut!".

## Tech-Stack

- Vanilla HTML/CSS/JS, single-file pro Spiel wo möglich.
- Keine Build-Tools, keine npm-Dependencies.
- Canvas für Spielfeld-Rendering (Gitter-Spiele), DOM für Menüs/HUD.
- Web Audio API über `_lib/audio.js`.
- LocalStorage für Persistenz, Keys mit Spielname-Präfix.
- Pro Spiel: eigener Service Worker mit Scope auf den Unterordner.
- **Schrift:** `'Verdana', 'Tahoma', sans-serif` — keine Schnörkel-/Cursive.

## Geteilte Bausteine (`_lib/`)

| Datei | Zweck | Namespace |
|---|---|---|
| `audio.js` | Sound-Vokabular (correct/wrong/tap/tone/sequence) | `Kinderspiele.Audio` |
| `loop.js`  | sicherer rAF-Loop mit cancelAnimationFrame-Disziplin + festem Takt | `Kinderspiele.Loop` |
| `input.js` | Richtungs-Steuerung: Swipe + On-Screen-D-Pad + Tastatur | `Kinderspiele.Input` |
| `grid.js`  | Canvas-Gitter-Helfer (quadratische Zellen, fillCell, dpr-scharf) | `Kinderspiele.Grid` |
| `icons/`   | OpenMoji-Icon-Sammlung (CC-BY-SA 4.0) + Galerie + INDEX/NOTICE | — |

**`Kinderspiele.Loop`** ist der Schlüssel gegen den häufigsten Fallstrick
(mehrfaches `start()` → akkumulierende rAF-Loops). Immer den Helper nutzen,
nie selbst `requestAnimationFrame` rekursiv aufrufen. Der feste `step`-Takt
ist bewusst konstant — **nie beschleunigen**.

**`Kinderspiele.Input`** liefert `'up'|'down'|'left'|'right'` aus drei
Eingabewegen. Tablet-first: Swipe + großes D-Pad (≥64 px). Tastatur ist Bonus.

## Standardisierte Patterns (verbindlich)

Identisch zum Schwester-Projekt, damit Wiedererkennung entsteht:

- **CSS-Custom-Properties** im `:root` (`--color-primary/-light/-dark/-bg`),
  Manifest-`theme_color` + Meta-Tag müssen mit `--color-primary` übereinstimmen.
- **HUD** (Game-Screen): drei Zonen — links Stufe/Modus, Mitte Status-Pill,
  rechts ×-Button (44×44 px) zurück zum Start.
- **End-Screen-Buttons:** „Nochmal spielen" (primary), „Andere Stufe"
  (secondary), „Zur Übersicht" (`<a href="../">`). Warmer Wortlaut, keine
  Bewertung.
- **Standard-Animationen:** `correct-pulse`, `fade-in`; `prefers-reduced-motion`
  respektieren.
- **LocalStorage:** `const PREFS_KEY = GAME_ID + '-prefs';` mit try/catch.
- **A11y:** `aria-label` auf Icon-Buttons, sichtbare `:focus-visible`-Outline,
  Tap-Targets ≥ 44×44 px.

## Neues Spiel hinzufügen — Checkliste

0. **Plan-Pitch:** Konzept in 5-7 Sätzen + Bestätigung. Welche Klassiker-
   Mechanik, wie wird der Druck entfernt (Anti-Patterns oben durchgehen)?
1. **Scaffolden:** `bash scripts/scaffold-game.sh <id> "<Name>" "#hex"`
   → erzeugt `<id>/` aus `_templates/new-game/`.
2. Spiel-Logik im `<script>`-Block ersetzen. Für Gitter-Spiele `_lib/grid.js`
   + `_lib/loop.js` + `_lib/input.js` einbinden.
3. Eigene Icons (`icon.svg`, `icon-maskable.svg`) zeichnen (Maskable: 80 %
   Safe-Zone, Hintergrund vollflächig ohne `rx`).
4. Spiel-Inhalt-Icons aus `_lib/icons/` (erst Galerie ansehen).
5. In Wurzel-`index.html` die Spielkarte ergänzen.
6. **Spiel-`service-worker.js`:** alle genutzten `../_lib/`-Pfade stehen in
   `ASSETS` (Template cacht bereits alle vier vor — der Spiel-SW kontrolliert
   seine Seite und muss `_lib/` selbst cachen, sonst kein Offline). Wurzel-SW
   nur, falls eine *Sammlung*-Datei dazukommt.
7. Lokal testen: `python -m http.server 8000`.
8. **Philosophie-Check:** `bash scripts/check-philosophy.sh` (kein Score /
   Game Over / Strafe / Bewertungs-Sprache).
9. **Code-Review** (code-reviewer Agent) → Fixes → ggf. re-review.
10. Commit + push.

**Bei jeder Code-Änderung am Spiel:** SW-Cache-Version bumpen (v1 → v2 → …).

## Häufige Fallstricke

- **rAF-Loop-Akkumulation** — immer `Kinderspiele.Loop` nutzen statt eigenem
  rekursivem `requestAnimationFrame`. Der Helper hält genau einen Handle.
- **Tab-Wechsel-Schwung** — nach Hintergrund-Tab summiert sich Zeit; `loop.js`
  begrenzt den Nachhol-Schwung bereits (`stepAcc`-Clamp).
- **Tap-/Wisch-Race** — vor State-Mutation ein Lock-Flag prüfen UND setzen.
- **Canvas unscharf** — `grid.js` skaliert per `devicePixelRatio`; bei
  Größenänderung `grid.resize()` aufrufen (window 'resize' + Start).
- **Spiel-SW muss `_lib/` selbst cachen** — eine Spielseite wird vom
  *spezifischsten* Scope kontrolliert, also vom Spiel-SW. Der fängt damit ALLE
  Requests seiner Seite ab — auch `../_lib/…` außerhalb seines Scopes — und muss
  sie deshalb selbst cachen (ein SW *darf* fremde Pfade cachen). Dass der
  Sammlung-SW `_lib/` kennt, hilft den Spielseiten NICHT (er kontrolliert sie
  nicht). Häufiger Offline-Bug: `_lib/` fehlt im Spiel-SW → Spiel lädt offline
  nicht. Der Wurzel-SW behandelt daher nur direkte Sammlung-Dateien
  (`if (rel.includes('/')) return;`).
- **Belohnungs-Sprache** — End-Screen warm, ohne Wettbewerb. `scripts/check-philosophy.sh`
  fängt verbotene Muster (Score / Game Over / Strafe / „falsch") heuristisch ab.

## Inspiration / Referenz

- **GCompris** (gcompris.net) — größte Open-Source-Lernspielsammlung.
- Montessori-Grundsatz: das Material zieht das Kind, nicht der Belohnungs-Loop.
