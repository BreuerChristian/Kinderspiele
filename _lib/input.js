/*
 * Kinderspiele Input-Helper
 *
 * Richtungs-Steuerung fuer 4-8-Jaehrige auf dem Tablet. Drei Eingabewege,
 * alle liefern dieselben Richtungen ('up' | 'down' | 'left' | 'right'):
 *   - Wischen auf der Spielflaeche (Swipe)
 *   - grosses On-Screen-D-Pad (Tap, Targets >= 64 px)
 *   - Pfeiltasten / WASD (Bonus fuer aeltere Kinder am Laptop)
 *
 * Verwendung:
 *   const input = Kinderspiele.Input.create({
 *     surface: document.getElementById('play-area'),  // Swipe-Flaeche
 *     dpad:    document.getElementById('dpad'),        // Container fuer D-Pad-Buttons
 *     onDir:   function (dir) { ... },                 // 'up'/'down'/'left'/'right'
 *     keyboard: true                                   // default true
 *   });
 *   input.enable();   // Listener aktiv
 *   input.disable();  // Listener entfernen (z.B. auf Start-Screen)
 *
 * Das D-Pad rendert der Helper selbst in den uebergebenen Container, inkl.
 * aria-labels und 64-px-Targets. CSS-Klassen: .ks-dpad, .ks-dpad-btn,
 * .ks-dpad-up/-down/-left/-right (Styling liegt beim Spiel).
 */

(function (global) {
  'use strict';

  const SWIPE_MIN = 24;   // Mindest-Distanz in px, damit es als Wisch zaehlt

  function create(opts) {
    opts = opts || {};
    const onDir = typeof opts.onDir === 'function' ? opts.onDir : function () {};
    const surface = opts.surface || null;
    const dpadEl = opts.dpad || null;
    const useKeyboard = opts.keyboard !== false;

    let startX = 0, startY = 0, tracking = false;
    let enabled = false;

    // ---- Swipe ----
    function onTouchStart(e) {
      const t = e.touches ? e.touches[0] : e;
      startX = t.clientX;
      startY = t.clientY;
      tracking = true;
    }
    function onTouchEnd(e) {
      if (!tracking) return;
      tracking = false;
      const t = (e.changedTouches && e.changedTouches[0]) || e;
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      const absX = Math.abs(dx), absY = Math.abs(dy);
      if (absX < SWIPE_MIN && absY < SWIPE_MIN) return;   // zu kurz -> Tap, kein Wisch
      if (absX > absY) onDir(dx > 0 ? 'right' : 'left');
      else             onDir(dy > 0 ? 'down' : 'up');
    }

    // ---- Tastatur ----
    const KEYMAP = {
      ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
      w: 'up', s: 'down', a: 'left', d: 'right',
      W: 'up', S: 'down', A: 'left', D: 'right'
    };
    function onKey(e) {
      const dir = KEYMAP[e.key];
      if (!dir) return;
      e.preventDefault();
      onDir(dir);
    }

    // ---- D-Pad rendern ----
    function buildDpad() {
      if (!dpadEl) return;
      dpadEl.classList.add('ks-dpad');
      dpadEl.innerHTML = '';
      const dirs = [
        { dir: 'up',    label: 'nach oben',  glyph: '▲' },
        { dir: 'left',  label: 'nach links', glyph: '◀' },
        { dir: 'right', label: 'nach rechts', glyph: '▶' },
        { dir: 'down',  label: 'nach unten', glyph: '▼' }
      ];
      dirs.forEach(function (d) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ks-dpad-btn ks-dpad-' + d.dir;
        btn.setAttribute('aria-label', d.label);
        btn.textContent = d.glyph;
        btn.addEventListener('click', function () { onDir(d.dir); });
        dpadEl.appendChild(btn);
      });
    }

    function enable() {
      if (enabled) return;
      enabled = true;
      if (surface) {
        surface.addEventListener('touchstart', onTouchStart, { passive: true });
        surface.addEventListener('touchend', onTouchEnd, { passive: true });
        surface.addEventListener('pointerdown', onTouchStart);
        surface.addEventListener('pointerup', onTouchEnd);
      }
      if (useKeyboard) global.addEventListener('keydown', onKey);
    }

    function disable() {
      if (!enabled) return;
      enabled = false;
      if (surface) {
        surface.removeEventListener('touchstart', onTouchStart);
        surface.removeEventListener('touchend', onTouchEnd);
        surface.removeEventListener('pointerdown', onTouchStart);
        surface.removeEventListener('pointerup', onTouchEnd);
      }
      if (useKeyboard) global.removeEventListener('keydown', onKey);
    }

    buildDpad();

    return { enable: enable, disable: disable };
  }

  global.Kinderspiele = global.Kinderspiele || {};
  global.Kinderspiele.Input = { create: create };
})(window);
