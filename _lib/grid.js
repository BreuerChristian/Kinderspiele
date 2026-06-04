/*
 * Kinderspiele Grid-Helper
 *
 * Duenner Canvas-Layer fuer gitterbasierte Spiele (Raupe, Formen einpassen).
 * Kuemmert sich um:
 *   - Canvas auf Container-Groesse + devicePixelRatio skalieren (scharf, kein Blur)
 *   - quadratische Zellen (Gitter bleibt proportional, zentriert im Container)
 *   - Hilfsfunktionen zum Zeichnen von Zellen mit abgerundeten Ecken
 *
 * Verwendung:
 *   const grid = Kinderspiele.Grid.create({
 *     canvas: document.getElementById('board'),
 *     cols: 12, rows: 12,
 *     gap: 2,                 // Pixel-Abstand zwischen Zellen (im Zell-Raster)
 *   });
 *   grid.resize();            // bei Start + window 'resize' aufrufen
 *   grid.clear();
 *   grid.fillCell(x, y, '#5fa867');         // eine Zelle
 *   grid.fillCell(x, y, '#5fa867', 0.5);    // mit Eck-Radius-Faktor (0..0.5)
 *   grid.ctx;                 // roher 2D-Context, falls man mehr braucht
 *   grid.cell;                // aktuelle Zellgroesse in CSS-px
 *
 * Koordinaten: (0,0) ist oben links, x nach rechts, y nach unten.
 */

(function (global) {
  'use strict';

  function create(opts) {
    opts = opts || {};
    const canvas = opts.canvas;
    const ctx = canvas.getContext('2d');

    const api = {
      canvas: canvas,
      ctx: ctx,
      cols: opts.cols || 12,
      rows: opts.rows || 12,
      gap: opts.gap != null ? opts.gap : 2,
      cell: 0,
      originX: 0,
      originY: 0,
      resize: resize,
      setSize: setSize,
      clear: clear,
      fillCell: fillCell,
      strokeCell: strokeCell
    };

    function setSize(cols, rows) {
      api.cols = cols;
      api.rows = rows;
      resize();
    }

    function resize() {
      const dpr = global.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const wCss = rect.width;
      const hCss = rect.height;

      // Backing-Store in Geraete-Pixeln, scharf
      canvas.width = Math.round(wCss * dpr);
      canvas.height = Math.round(hCss * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // groesstmoegliche quadratische Zelle, die ins Raster passt
      const cw = wCss / api.cols;
      const ch = hCss / api.rows;
      api.cell = Math.floor(Math.min(cw, ch));

      // Raster im Container zentrieren
      const gridW = api.cell * api.cols;
      const gridH = api.cell * api.rows;
      api.originX = Math.floor((wCss - gridW) / 2);
      api.originY = Math.floor((hCss - gridH) / 2);
    }

    function clear() {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
    }

    function roundRect(px, py, w, h, r) {
      // r nie negativ (z.B. wenn vor dem ersten resize() mit cell=0 gezeichnet
      // wird -> inner < 0); arcTo wirft sonst einen IndexSizeError.
      r = Math.max(0, Math.min(r, w / 2, h / 2));
      ctx.beginPath();
      ctx.moveTo(px + r, py);
      ctx.arcTo(px + w, py, px + w, py + h, r);
      ctx.arcTo(px + w, py + h, px, py + h, r);
      ctx.arcTo(px, py + h, px, py, r);
      ctx.arcTo(px, py, px + w, py, r);
      ctx.closePath();
    }

    function fillCell(x, y, color, radiusFactor) {
      const inner = api.cell - api.gap;
      const px = api.originX + x * api.cell + api.gap / 2;
      const py = api.originY + y * api.cell + api.gap / 2;
      const r = (radiusFactor != null ? radiusFactor : 0.22) * inner;
      ctx.fillStyle = color;
      roundRect(px, py, inner, inner, r);
      ctx.fill();
    }

    function strokeCell(x, y, color, lineWidth, radiusFactor) {
      const inner = api.cell - api.gap;
      const px = api.originX + x * api.cell + api.gap / 2;
      const py = api.originY + y * api.cell + api.gap / 2;
      const r = (radiusFactor != null ? radiusFactor : 0.22) * inner;
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth || 2;
      roundRect(px, py, inner, inner, r);
      ctx.stroke();
    }

    return api;
  }

  global.Kinderspiele = global.Kinderspiele || {};
  global.Kinderspiele.Grid = { create: create };
})(window);
