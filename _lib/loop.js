/*
 * Kinderspiele Loop-Helper
 *
 * Sicherer requestAnimationFrame-Loop fuer die Klassiker-Spiele. Kapselt die
 * cancelAnimationFrame-Disziplin, damit nie zwei Loops parallel laufen
 * (haeufiger Fallstrick: mehrfaches start() ohne vorheriges cancel ->
 * akkumulierende Loops, State-Korruption).
 *
 * WICHTIG fuer das Montessori-Prinzip dieses Repos:
 *   Es gibt KEINEN automatischen Zeit-Tick fuer "Spielgeschwindigkeit".
 *   Der Loop dient zum fluessigen Rendern und zu RUHIGEN, gleichbleibenden
 *   Schritten (z.B. Raupe bewegt sich in festem, langsamem Takt) -- nie zum
 *   Aufbauen von Zeitdruck oder Beschleunigung.
 *
 * Verwendung:
 *   const loop = Kinderspiele.Loop.create({
 *     // step: optionaler fester Takt in ms (z.B. Raupe alle 400 ms ein Feld).
 *     //       Bleibt ueber das ganze Spiel KONSTANT -- nicht beschleunigen.
 *     step: 400,
 *     onStep: function () { ...Spielzustand einen Schritt weiter... },
 *     onFrame: function (dtMs) { ...optional: jedes Frame zeichnen... }
 *   });
 *   loop.start();
 *   loop.stop();          // pausiert (kein Strafgefuehl -- einfach Pause)
 *   loop.running;         // bool
 *   loop.setStep(ms);     // Takt aendern (z.B. zwischen Stufen, nicht waehrend)
 *
 * onStep wird in festen step-Intervallen aufgerufen (falls step gesetzt).
 * onFrame wird jedes Animations-Frame aufgerufen (fuer weiche Interpolation /
 * Neuzeichnen). Beide sind optional.
 */

(function (global) {
  'use strict';

  function create(opts) {
    opts = opts || {};
    const onStep = typeof opts.onStep === 'function' ? opts.onStep : null;
    const onFrame = typeof opts.onFrame === 'function' ? opts.onFrame : null;

    const api = {
      running: false,
      step: opts.step || 0,
      start: start,
      stop: stop,
      setStep: setStep
    };

    let handle = 0;          // rAF-Handle -- genau einer, sonst Akkumulation
    let lastTs = 0;          // Zeitstempel letztes Frame
    let stepAcc = 0;         // aufgelaufene Zeit seit letztem onStep

    function frame(ts) {
      if (!api.running) return;          // nach stop() nichts mehr tun
      const dt = lastTs ? (ts - lastTs) : 0;
      lastTs = ts;

      if (onStep && api.step > 0) {
        stepAcc += dt;
        // Begrenzen, damit nach Tab-Wechsel kein Schwung an Schritten kommt
        if (stepAcc > api.step * 5) stepAcc = api.step;
        while (stepAcc >= api.step) {
          stepAcc -= api.step;
          onStep();
          if (!api.running) return;      // onStep koennte gestoppt haben
        }
      }

      if (onFrame) onFrame(dt);

      if (api.running) handle = requestAnimationFrame(frame);
    }

    function start() {
      if (api.running) return;           // schon laufend -> kein zweiter Loop
      api.running = true;
      lastTs = 0;
      stepAcc = 0;
      handle = requestAnimationFrame(frame);
    }

    function stop() {
      api.running = false;
      if (handle) {
        cancelAnimationFrame(handle);
        handle = 0;
      }
    }

    function setStep(ms) {
      api.step = ms || 0;
      stepAcc = 0;
    }

    return api;
  }

  global.Kinderspiele = global.Kinderspiele || {};
  global.Kinderspiele.Loop = { create: create };
})(window);
