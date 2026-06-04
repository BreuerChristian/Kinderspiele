#!/usr/bin/env bash
#
# check-philosophy.sh — Waechter gegen Arcade-Drift
#
# Scannt jedes Spiel (Unterordner mit index.html, ausser _templates/) auf
# Muster, die CLAUDE.md fuer dieses Repo VERBIETET: Score, Game Over, Strafe,
# Zeitdruck, Bewertungs-Sprache. Findet er etwas, listet er Fundstelle +
# Zeile und beendet mit Exit-Code 1 -- gut fuer einen schnellen Selbst-Check
# vor dem Commit.
#
# Verwendung:
#   bash scripts/check-philosophy.sh
#
# Hinweis: rein heuristisch. Ein Treffer ist eine Einladung zum Hinschauen,
# kein Beweis. Bewusste Ausnahmen (z.B. ein Kommentar, der ein Anti-Pattern
# erklaert) ggf. umformulieren.

set -u

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

# Verbotene Muster (case-insensitive, erweiterte Regex). Wortgrenzen, wo sinnvoll,
# damit z.B. "showScreen" nicht faelschlich als "score" zaehlt.
PATTERNS=(
  '\bgame[ -]?over\b'      # kein Game Over
  '\bhighscore\b'         # keine Bestenliste
  '\bscore\b'             # kein Punktestand
  'punktestand'           # kein Punktestand (deutsch)
  'punktzahl'             # keine Punktzahl
  '[0-9]+ *punkte'        # "5 Punkte" = Score ("Punkte verbinden" als Dots ist ok)
  '\bverloren\b'          # kein "Verloren!"
  '\bdaneben\b'           # keine Bewertungs-Sprache
  '\bfalsch\b'            # keine Bewertungs-Sprache
  '\bleider\b'            # keine Bewertungs-Sprache
  'Audio\.wrong'          # kein Strafe-Sound
  'wrong-wiggle'          # keine Strafe-Animation
  'color-error'           # kein Fehler-Rot
)

# Spiel-Dateien: Unterordner-index.html, _templates ausgenommen.
mapfile -t GAMES < <(find . -mindepth 2 -name index.html \
  -not -path './_templates/*' -not -path './.git/*' | sort)

if [ "${#GAMES[@]}" -eq 0 ]; then
  echo "Keine Spiel-Dateien gefunden (Unterordner mit index.html)."
  exit 0
fi

found=0
for f in "${GAMES[@]}"; do
  for p in "${PATTERNS[@]}"; do
    # -n Zeilennummern, -I nur Text, -E erweiterte Regex, -i case-insensitive
    hits="$(grep -niE "$p" "$f" || true)"
    if [ -n "$hits" ]; then
      if [ "$found" -eq 0 ]; then
        echo "Moegliche Arcade-Drift gefunden (siehe Anti-Patterns in CLAUDE.md):"
        echo ""
      fi
      found=1
      while IFS= read -r line; do
        echo "  $f  [$p]"
        echo "    $line"
      done <<< "$hits"
    fi
  done
done

if [ "$found" -eq 1 ]; then
  echo ""
  echo "Bitte pruefen. Bewusste, harmlose Treffer ggf. umformulieren."
  exit 1
fi

echo "OK — keine verbotenen Muster in ${#GAMES[@]} Spiel-Datei(en)."
exit 0
