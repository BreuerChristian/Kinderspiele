# Kinderspiele — ruhige Klassiker für 4-8 Jahre

Kleine, werbefreie **Spiel**-Klassiker für Kinder (4-8 Jahre). Bekannte
Mechaniken wie Snake oder Tetris — aber konsequent nach Montessori-Prinzip
vom Druck befreit: kein Punktezählen, kein „Game Over", kein Zeitdruck.

Schwester-Projekt mit Lern-Spielen (Lernen zuerst):
[Lernspiele](https://github.com/BreuerChristian/Lernspiele).

## Leitprinzipien

- **Keine Werbung. Keine Tracker. Keine externen CDNs.** Voll offline-fähig.
- **Keine In-App-Käufe, keine Engagement-Hooks.** Das Spiel endet, wenn das
  Kind fertig ist — nicht wenn der nächste Belohnungs-Loop greift.
- **Lokal-first.** Spielstände im LocalStorage. Kein Account, kein Backend.
- **Klassiker ohne Druck.** Mechanik ja, Wettbewerb/Strafe nein.

## Spiele

| Spiel | Klassiker | Idee |
|---|---|---|
| **Raupe füttern** | Snake | Raupe zum Obst steuern, sie wächst. Wand = sanfter Stopp, kein Tod, kein Score. |

_(in Planung: Formen einpassen / Tetris)_

## Lokal ausprobieren

```bash
python -m http.server 8000
# dann http://localhost:8000/
```

## Technik

Vanilla HTML/CSS/JS, keine Build-Tools, keine npm-Dependencies. Jedes Spiel
ist eine eigenständige PWA in einem Unterordner; die Sammlung selbst ist
ebenfalls eine PWA (eine App, alle Spiele).

Geteilte Bausteine unter `_lib/`:

- `audio.js` — Sound-Vokabular (`Kinderspiele.Audio`)
- `loop.js` — sicherer rAF-Loop mit festem, konstantem Takt (`Kinderspiele.Loop`)
- `input.js` — Richtungs-Steuerung: Swipe + D-Pad + Tastatur (`Kinderspiele.Input`)
- `grid.js` — Canvas-Gitter-Helfer (`Kinderspiele.Grid`)
- `icons/` — OpenMoji-Icon-Sammlung (CC BY-SA 4.0)

Neues Spiel anlegen: `bash scripts/scaffold-game.sh <id> "<Name>" "#hex"`.
Details und Konventionen in [CLAUDE.md](CLAUDE.md).

## Lizenz

Code: [MIT](LICENSE). Icons aus [OpenMoji](https://openmoji.org/)
([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)).
