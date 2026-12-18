/*
 * Animierter Ballwechsel in der Draufsicht.
 * Nutzt dieselbe Geometrie wie die Tischskizze (TTSkizze.geo).
 *
 * Ablauf einer Übung (u.animation.ablauf), Schläge durch Leerzeichen getrennt:
 *   "3VH"        Eintrag 3 aus skizze.wege, mit Vorhand gespielt
 *   "2RH:wvh"    Eintrag 2, Ziel aus mehreren Möglichkeiten gewählt
 *   "1VH!"       Aufschlag (springt erst auf der eigenen Hälfte auf)
 *   "1VH+"       neuer Ball aus der Hand/dem Balleimer (Ballwechsel beginnt neu)
 *   "2RH^"       hoher Ball (Ballon); Zeichen auch vor dem Ziel möglich: "1VH!:rh"
 *   "B.VH>vh:l"  Schlag, der nicht in der Skizze steht: Spieler.Seite>Ziel:Länge
 * Weitere Angaben: distanz {A, B} (Abstand hinter dem Tisch), schatten "RH:rh VH:wrh" (ohne Ball).
 *
 * Modell: Der Ball fliegt vom Treffpunkt über den Aufsprung geradeaus weiter bis
 * zum Treffpunkt des Gegners. Der Körper steht neben dem Ball: bei Vorhand liegt
 * der Ball rechts vom Körper (Rechtshänder), bei Rückhand davor.
 */
(function () {
  'use strict';

  var G = TTSkizze.geo;
  var FARBE = TTSkizze.farbe;
  var NS = 'http://www.w3.org/2000/svg';

  var ENDE = { A: G.Y0 + G.LAENGE, B: G.Y0 };   // Grundlinien
  var RICHTUNG = { A: 1, B: -1 };                // weg vom Tisch in Bild-y
  var ABSTAND = { VH: 15, RH: -4 };              // Ball relativ zum Körper, aus Sicht des Spielers (+ = rechts)
  var TEMPO = { langsam: 2.4, normal: 1.3, schnell: 0.75 }; // Sekunden pro Zeiteinheit
  var LAGE = { wrh: 'weit in der RH-Ecke', rh: 'auf der RH-Seite', mi: 'in der Mitte', vh: 'auf der VH-Seite', wvh: 'weit auf der VH-Seite' };

  function r(n) { return Math.round(n * 10) / 10; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function weich(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function mod(a, n) { return ((a % n) + n) % n; }
  function gegner(sp) { return sp === 'A' ? 'B' : 'A'; }

  // „rechts aus Sicht des Spielers“ in Bild-x: A schaut nach oben, B nach unten.
  function seitX(spieler, wert) { return spieler === 'A' ? wert : -wert; }

  function el(name, attr, eltern) {
    var e = document.createElementNS(NS, name);
    for (var k in attr) e.setAttribute(k, attr[k]);
    if (eltern) eltern.appendChild(e);
    return e;
  }

  function escHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  // ───────── Ablauf lesen ─────────

  // Zeichen ! + ^ dürfen vor oder hinter dem gewählten Ziel stehen („1VH!:rh“ oder „1VH:rh!“)
  var RE_VERWEIS = /^(\d+)(VH|RH)([!+^]*)(?::([a-z]+))?([!+^]*)$/;
  var RE_FREI = /^([AB])\.(VH|RH)>([a-z]+)(?::([khl]))?([!+^]*)$/;

  /** Liest den Ablauf. Wirft einen Fehler mit Hinweis, wenn etwas nicht passt. */
  function leseAblauf(u) {
    var a = u.animation || {};
    if (a.schatten) {
      return a.schatten.split(/\s+/).map(function (t) {
        var p = t.split(':');
        return { spieler: 'A', seite: p[0], vonBahn: p[1], schatten: true, legende: -1,
          text: 'Schattenschlag ' + (LAGE[p[1]] || '') };
      });
    }
    var wege = (u.skizze && u.skizze.wege) || [];
    return String(a.ablauf || '').trim().split(/\s+/).map(function (t) {
      var m = RE_VERWEIS.exec(t), s;
      if (m) {
        var nr = +m[1], w = wege[nr - 1];
        if (!w) throw new Error(u.id + ': Schlag ' + t + ' verweist auf keinen Eintrag');
        var weg = G.parseWeg(w[0]);
        s = { spieler: weg.spieler, seite: m[2], vonBahn: weg.vonBahn, an: weg.an,
          ziel: m[4] || weg.ziele[0], laenge: weg.laenge, legende: nr - 1, text: w[1], flags: m[3] + m[5] };
      } else if ((m = RE_FREI.exec(t))) {
        s = { spieler: m[1], seite: m[2], vonBahn: 'mi', an: gegner(m[1]), ziel: m[3], laenge: m[4] || 'l',
          legende: -1, text: 'spielt zurück', flags: m[5] };
      } else {
        throw new Error(u.id + ': unbekannter Schlag „' + t + '“');
      }
      if (G.bahnX('A', s.ziel) === G.X0 + G.BREITE * 0.5 && s.ziel !== 'mi') {
        throw new Error(u.id + ': unbekanntes Ziel in ' + t);
      }
      s.aufschlag = s.flags.indexOf('!') !== -1;
      s.neu = s.aufschlag || s.flags.indexOf('+') !== -1;
      s.hoch = s.flags.indexOf('^') !== -1;
      return s;
    });
  }

  // ───────── Geometrie berechnen ─────────

  function berechne(u) {
    var schlaege = leseAblauf(u);
    var n = schlaege.length;
    var distanz = (u.animation && u.animation.distanz) || {};
    function grundTreffY(sp) { return ENDE[sp] + RICHTUNG[sp] * (16 + (distanz[sp] || 0)); }

    if (u.animation.schatten) {
      schlaege.forEach(function (s) {
        var tx = G.bahnX('A', s.vonBahn) + seitX('A', ABSTAND[s.seite]);
        s.treff = { x: tx, y: grundTreffY('A') };
      });
    } else {
      // Prüfen, ob die Schläge zusammenpassen
      schlaege.forEach(function (s, k) {
        var nach = schlaege[(k + 1) % n];
        if (!nach.neu && (nach.spieler !== s.an)) {
          throw new Error(u.id + ': Schlag ' + (k + 2 > n ? 1 : k + 2) + ' passt nicht zum Ball davor');
        }
        s.endetAus = nach.neu;
        s.aufsprung = { x: G.bahnX(s.an, s.ziel), y: G.zielY(s.an, s.laenge) };
      });

      // Treffpunkt des Empfängers: Ball geradeaus über den Aufsprung bis zur passenden Tiefe
      function treffTiefe(sp, laenge, aufY) {
        if (laenge === 'k') return aufY + RICHTUNG[sp] * 22;     // über dem Tisch
        if (laenge === 'h') return ENDE[sp] + RICHTUNG[sp] * 6;  // kurz hinter der Grundlinie
        return grundTreffY(sp);
      }
      function vorAufsprung(s) {
        // Punkt, von dem der Ball zuletzt vor dem Aufsprung auf der Gegenseite kommt
        return s.aufschlag ? s.eigenAuf : s.treff;
      }

      schlaege.forEach(function (s) {
        if (s.neu) s.treff = { x: G.bahnX(s.spieler, s.vonBahn) + seitX(s.spieler, ABSTAND[s.seite]), y: grundTreffY(s.spieler) };
        else s.treff = { x: G.bahnX(s.spieler, s.vonBahn), y: grundTreffY(s.spieler) };
      });
      for (var runde = 0; runde < 30; runde++) {
        for (var k = 0; k < n; k++) {
          var s = schlaege[k];
          if (s.aufschlag) {
            s.eigenAuf = { x: lerp(s.treff.x, s.aufsprung.x, 0.3), y: ENDE[s.spieler] - RICHTUNG[s.spieler] * 55 };
          }
          var v = vorAufsprung(s), b = s.aufsprung;
          var zielY = s.endetAus ? grundTreffY(s.an) + RICHTUNG[s.an] * 22 : treffTiefe(s.an, s.laenge, b.y);
          var f = (zielY - b.y) / (b.y - v.y);
          var punkt = { x: b.x + (b.x - v.x) * f, y: zielY };
          if (s.endetAus) s.aus = punkt;
          else schlaege[(k + 1) % n].treff = punkt;
        }
      }
    }

    // Körper neben den Ball stellen
    schlaege.forEach(function (s) {
      s.versatz = seitX(s.spieler, ABSTAND[s.seite]);
      s.koerperX = s.treff.x - s.versatz;
      var minY = ENDE[s.spieler] + RICHTUNG[s.spieler] * 10;
      var wunsch = s.treff.y + RICHTUNG[s.spieler] * 15;
      s.koerperY = s.spieler === 'A' ? Math.max(minY, wunsch) : Math.min(minY, wunsch);
    });

    // Zeitplan und Flugstrecken
    var t = 0;
    schlaege.forEach(function (s) {
      s.start = t;
      var segs = [];
      var z = 0;
      function seg(von, nach, dauer, h0, h1, spitze, mitAufsprung, ausblenden) {
        segs.push({ von: von, nach: nach, t0: z, t1: z + dauer, h0: h0, h1: h1, spitze: spitze,
          aufsprung: mitAufsprung, ausblenden: !!ausblenden });
        z += dauer;
      }
      if (s.schatten) {
        z = 1.1;
      } else {
        if (s.aufschlag) {
          seg(s.treff, s.eigenAuf, 0.35, 10, 0, 4, true);
          seg(s.eigenAuf, s.aufsprung, 0.6, 0, 0, 15, true);
        } else if (s.hoch) {
          seg(s.treff, s.aufsprung, 1.15, 12, 0, 75, true);
        } else {
          seg(s.treff, s.aufsprung, 0.72, 12, 0, 22, true);
        }
        if (s.endetAus) {
          seg(s.aufsprung, s.aus, 0.5, 0, 14, 3, false, true);
          z += 0.3; // kurze Pause, bevor der nächste Ball kommt
        } else {
          seg(s.aufsprung, schlaege[(schlaege.indexOf(s) + 1) % n].treff, 0.28, 0, 12, 3, false);
        }
      }
      s.segs = segs;
      s.dauer = z;
      t += z;
    });

    return { schlaege: schlaege, gesamt: t };
  }

  /** Welcher Schlag läuft zur Zeit zm (0 ≤ zm < gesamt)? */
  function schlagBei(plan, zm) {
    var s = plan.schlaege;
    for (var k = s.length - 1; k >= 0; k--) if (s[k].start <= zm + 1e-9) return k;
    return 0;
  }

  /** Position eines Spielers zur Zeit zm. */
  function spielerPos(plan, spieler, zm) {
    var s = plan.schlaege, T = plan.gesamt;
    var eigene = s.filter(function (x) { return x.spieler === spieler; });
    if (!eigene.length) return null;
    var a = null, b = null, ta, tb;
    eigene.forEach(function (x) {
      if (x.start <= zm + 1e-9) a = x;
      else if (!b) b = x;
    });
    if (a) ta = a.start; else { a = eigene[eigene.length - 1]; ta = a.start - T; }
    if (b) tb = b.start; else { b = eigene[0]; tb = b.start + T; }
    // Nach dem eigenen Schlag kurz ausschwingen, dann laufen; vor dem Ball ankommen.
    var start = ta + 0.25, ende = tb - 0.3;
    var t = ende > start ? weich((zm - start) / (ende - start)) : (zm >= ende ? 1 : 0);
    return {
      x: lerp(a.koerperX, b.koerperX, t),
      y: lerp(a.koerperY, b.koerperY, t),
      versatz: lerp(a.versatz, b.versatz, t),
      schlaegerY: lerp(a.treff.y, b.treff.y, t),
      laeuft: t > 0 && t < 1 && Math.abs(b.koerperX - a.koerperX) > 6,
      zielX: b.koerperX
    };
  }

  function ballPos(s, lokal) {
    if (s.schatten) return null;
    for (var i = 0; i < s.segs.length; i++) {
      var g = s.segs[i];
      if (lokal <= g.t1 || i === s.segs.length - 1) {
        var t = Math.max(0, Math.min(1, (lokal - g.t0) / (g.t1 - g.t0)));
        return {
          x: lerp(g.von.x, g.nach.x, t),
          y: lerp(g.von.y, g.nach.y, t),
          h: g.h0 * (1 - t) + g.h1 * t + 4 * g.spitze * t * (1 - t),
          sichtbar: g.ausblenden ? Math.max(0, 1 - Math.max(0, (lokal - g.t0) / (g.t1 - g.t0))) : 1
        };
      }
    }
    return null;
  }

  function welleBei(s, lokal) {
    if (s.schatten) return null;
    var best = null;
    s.segs.forEach(function (g) {
      if (g.aufsprung && lokal >= g.t1 && lokal - g.t1 < 0.3) best = { x: g.nach.x, y: g.nach.y, t: (lokal - g.t1) / 0.3 };
    });
    return best;
  }

  // ───────── Abspieler (gemeinsam für Ballwechsel und Bewegungen) ─────────

  /**
   * Bedienleiste und Zeitschleife.
   * @param {object} o { ziel, svg, gesamt, starts: [Zeitpunkte der Schritte], zeichne(zm), autostart }
   * @returns {{ pause, spiele, text: HTMLElement }}
   */
  function abspieler(o) {
    var L = window.TTI18n;
    var t = L ? L.t : function (k) { return k; };
    var T = o.gesamt;
    var starts = o.starts;

    var leiste = document.createElement('div');
    leiste.className = 'anim-leiste';
    leiste.innerHTML =
      '<button type="button" class="knopf klein zweit" data-a="zurueck" title="' + escHtml(t('schlagZurueck')) + '" aria-label="' + escHtml(t('schlagZurueck')) + '">⏮</button>' +
      '<button type="button" class="knopf klein" data-a="spiel" aria-label="' + escHtml(t('abspielenAria')) + '">' + escHtml(t('abspielen')) + '</button>' +
      '<button type="button" class="knopf klein zweit" data-a="vor" title="' + escHtml(t('naechster')) + '" aria-label="' + escHtml(t('naechster')) + '">⏭</button>' +
      '<label class="anim-tempo">' + escHtml(t('tempo')) + ' <select data-a="tempo">' +
      '<option value="langsam">' + escHtml(t('langsam')) + '</option><option value="normal" selected>' + escHtml(t('normal')) + '</option>' +
      '<option value="schnell">' + escHtml(t('spieltempo')) + '</option></select></label>';
    o.ziel.appendChild(leiste);
    var text = document.createElement('p');
    text.className = 'anim-text';
    o.ziel.appendChild(text);

    var spielKnopf = leiste.querySelector('[data-a="spiel"]');
    var tempo = TEMPO.normal;
    var z = 0;               // Zeit in Einheiten
    var laeuft = false;
    var stoppBei = null;     // Schrittmodus: bis zu dieser Zeit spielen
    var letzteZeit = null;
    var rafId = null;

    function zeichne() { o.zeichne(mod(z, T)); }

    function schleife(jetzt) {
      rafId = null;
      // Ansicht verlassen oder ausgeblendet: anhalten statt im Hintergrund weiterzurechnen
      if (!o.svg.isConnected || !o.svg.getClientRects().length) { pause(); return; }
      if (!laeuft) return;
      var dt = letzteZeit === null ? 0 : Math.min(0.1, (jetzt - letzteZeit) / 1000);
      letzteZeit = jetzt;
      z += dt / tempo;
      if (stoppBei !== null && z >= stoppBei) {
        z = stoppBei;
        zeichne();
        pause();
        return;
      }
      zeichne();
      rafId = requestAnimationFrame(schleife);
    }

    function spiele() {
      if (laeuft) return;
      laeuft = true;
      letzteZeit = null;
      spielKnopf.textContent = t('pause');
      spielKnopf.setAttribute('aria-label', t('pauseAria'));
      if (!rafId) rafId = requestAnimationFrame(schleife);
    }

    function pause() {
      laeuft = false;
      stoppBei = null;
      spielKnopf.textContent = t('abspielen');
      spielKnopf.setAttribute('aria-label', t('abspielenAria'));
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    }

    function naechsterStart() {
      var basis = z - mod(z, T), zm = mod(z, T);
      for (var i = 0; i < starts.length; i++) if (starts[i] > zm + 1e-6) return basis + starts[i];
      return basis + T;
    }
    function vorigerStart() {
      var basis = z - mod(z, T), zm = mod(z, T);
      for (var i = starts.length - 1; i >= 0; i--) if (starts[i] < zm - 1e-6) return basis + starts[i];
      return basis - T + starts[starts.length - 1];
    }

    leiste.addEventListener('click', function (e) {
      var k = e.target.closest('[data-a]');
      if (!k || k.tagName === 'SELECT') return;
      var a = k.dataset.a;
      if (a === 'spiel') {
        if (laeuft) pause(); else spiele();
      } else if (a === 'vor') {
        // Bis zum nächsten Schritt abspielen und dann anhalten
        var ziel2 = naechsterStart();
        pause();
        stoppBei = ziel2;
        spiele();
      } else if (a === 'zurueck') {
        pause();
        z = vorigerStart();
        if (z < 0) z = mod(z, T);
        if (o.zurueckgesetzt) o.zurueckgesetzt();
        zeichne();
      }
    });
    leiste.querySelector('[data-a="tempo"]').addEventListener('change', function (e) {
      tempo = TEMPO[e.target.value] || TEMPO.normal;
    });

    // Erst nach dem Aufbau zeichnen (der Aufrufer braucht `text`)
    setTimeout(function () {
      zeichne();
      var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!ruhig && o.autostart !== false) spiele();
    }, 0);

    /** Springt an eine Zeit (Einheiten) und spielt von dort weiter. */
    function gehe(zeit) {
      pause();
      z = mod(zeit, T);
      if (o.zurueckgesetzt) o.zurueckgesetzt();
      zeichne();
      spiele();
    }

    return { pause: pause, spiele: spiele, gehe: gehe, text: text };
  }

  // ───────── Darstellung Ballwechsel ─────────

  /**
   * Baut die Animation in `ziel` auf.
   * @param {HTMLElement} ziel
   * @param {object} u  Übung mit animation.ablauf oder animation.schatten
   * @param {object} [opt] { onSchlag(legendenIndex), autostart }
   */
  function starte(ziel, u, opt) {
    opt = opt || {};
    var L = window.TTI18n;
    var t = L ? L.t : function (k) { return k; };
    var plan = berechne(u);
    var schlaege = plan.schlaege;
    var T = plan.gesamt;
    var rolleB = L ? L.rolleB(u) : ((u.skizze && u.skizze.rollen && u.skizze.rollen.B) || 'Partner');
    var roboter = ((u.skizze && u.skizze.rollen && u.skizze.rollen.B) || '') === 'Roboter';
    var titel = L ? L.feld(u, 'titel') : u.titel;

    function schlagText(s) {
      if (s.schatten) return t('schatten') + ' ' + t('lage_' + s.vonBahn);
      if (s.legende < 0) return t('spieltZurueck');
      return L ? L.weg(u, s.legende) : s.text;
    }

    // Platz für Spieler, die weiter hinten stehen
    var oben = -26, unten = G.HOEHE;
    schlaege.forEach(function (s) {
      if (s.spieler === 'B') oben = Math.min(oben, s.koerperY - 36);
      else unten = Math.max(unten, s.koerperY + 34);
    });

    ziel.innerHTML = '';
    var svg = el('svg', { 'class': 'skizze anim', viewBox: '0 ' + oben + ' 200 ' + (unten - oben), role: 'img',
      'aria-label': t('animAria', { t: titel }) });
    svg.innerHTML = '<rect y="' + oben + '" width="200" height="' + (unten - oben) + '" rx="10" fill="#2a3138"/>' + G.tisch();

    // Ruhige Hintergrundlinien aller Schläge
    var linien = schlaege.map(function (s) {
      if (s.schatten) return null;
      var pkt = [s.segs[0].von].concat(s.segs.filter(function (g) { return !g.ausblenden; }).map(function (g) { return g.nach; }));
      return el('polyline', { points: pkt.map(function (p) { return r(p.x) + ',' + r(p.y); }).join(' '),
        fill: 'none', stroke: FARBE[s.spieler], 'stroke-width': 1.2, opacity: 0.15 }, svg);
    });
    var punkte = schlaege.map(function (s) {
      if (s.schatten) return null;
      return el('circle', { cx: r(s.aufsprung.x), cy: r(s.aufsprung.y), r: 2.5, fill: FARBE[s.spieler], opacity: 0.3 }, svg);
    });

    var laufweg = el('line', { stroke: '#ffd43b', 'stroke-width': 2.2, 'stroke-dasharray': '1 4',
      'stroke-linecap': 'round', opacity: 0 }, svg);
    var welle = el('circle', { r: 3, fill: 'none', stroke: '#fff', 'stroke-width': 1.5, opacity: 0 }, svg);

    function figur(spieler) {
      var g = el('g', {}, svg);
      var ohneSchlaeger = spieler === 'B' && roboter;
      var arm = el('line', { stroke: FARBE[spieler], 'stroke-width': 2.5, 'stroke-linecap': 'round',
        opacity: ohneSchlaeger ? 0 : 1 }, g);
      var koerper = ohneSchlaeger
        ? el('rect', { width: 22, height: 16, rx: 4, fill: FARBE[spieler] }, g)
        : el('circle', { r: 10, fill: FARBE[spieler] }, g);
      var buchst = el('text', { 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: '#1b1f24' }, g);
      buchst.textContent = spieler;
      var schlaeger = el('circle', { r: 4.5, fill: '#c92a2a', stroke: '#1b1f24', 'stroke-width': 1.2,
        opacity: ohneSchlaeger ? 0 : 1 }, g);
      var ring = el('circle', { r: 6, fill: 'none', stroke: '#fff', 'stroke-width': 1.5, opacity: 0 }, g);
      var blase = el('g', { opacity: 0 }, g);
      el('rect', { x: -12, y: -9, width: 24, height: 14, rx: 7, fill: '#1b1f24', stroke: FARBE[spieler], 'stroke-width': 1.2 }, blase);
      var blaseText = el('text', { x: 0, y: 2, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 700, fill: '#fff' }, blase);
      return { g: g, koerper: koerper, rechteck: ohneSchlaeger, buchst: buchst, arm: arm, schlaeger: schlaeger,
        ring: ring, blase: blase, blaseText: blaseText, ohneSchlaeger: ohneSchlaeger };
    }
    var figuren = {};
    ['A', 'B'].forEach(function (sp) {
      if (schlaege.some(function (s) { return s.spieler === sp; })) figuren[sp] = figur(sp);
    });

    var schatten = el('ellipse', { rx: 3.4, ry: 2.4, fill: '#000', opacity: 0.35 }, svg);
    var ball = el('circle', { r: 3.4, fill: '#fff', stroke: '#e8590c', 'stroke-width': 0.8 }, svg);

    ziel.appendChild(svg);

    var letzterSchlag = -1;
    var spieler = abspieler({
      ziel: ziel, svg: svg, gesamt: T, autostart: opt.autostart,
      starts: schlaege.map(function (s) { return s.start; }),
      zurueckgesetzt: function () { letzterSchlag = -1; },
      zeichne: zeichne
    });
    var text = spieler.text;

    function zeichne(zm) {
      var k = schlagBei(plan, zm);
      var akt = schlaege[k];
      var lokal = zm - akt.start;

      Object.keys(figuren).forEach(function (sp) {
        var pos = spielerPos(plan, sp, zm);
        var f = figuren[sp];
        var rx = pos.x + pos.versatz;
        if (f.rechteck) {
          f.koerper.setAttribute('x', r(pos.x - 11));
          f.koerper.setAttribute('y', r(pos.y - 8));
        } else {
          f.koerper.setAttribute('cx', r(pos.x));
          f.koerper.setAttribute('cy', r(pos.y));
        }
        f.buchst.setAttribute('x', r(pos.x));
        f.buchst.setAttribute('y', r(pos.y + 4));
        f.arm.setAttribute('x1', r(pos.x));
        f.arm.setAttribute('y1', r(pos.y));
        f.arm.setAttribute('x2', r(rx));
        f.arm.setAttribute('y2', r(pos.schlaegerY));
        f.schlaeger.setAttribute('cx', r(rx));
        f.schlaeger.setAttribute('cy', r(pos.schlaegerY));
        f.ring.setAttribute('cx', r(rx));
        f.ring.setAttribute('cy', r(pos.schlaegerY));
        // Schlag-Hinweis beim Treffen
        var schlaegtJetzt = akt.spieler === sp && lokal < 0.45;
        f.ring.setAttribute('opacity', schlaegtJetzt && lokal < 0.25 ? r(1 - lokal / 0.25) : 0);
        f.ring.setAttribute('r', r(6 + lokal * 24));
        var zeigeBlase = schlaegtJetzt && !f.ohneSchlaeger;
        f.blase.setAttribute('opacity', zeigeBlase ? 1 : 0);
        f.blase.setAttribute('transform', 'translate(' + r(pos.x) + ' ' + r(pos.y + RICHTUNG[sp] * 21) + ')');
        if (zeigeBlase) f.blaseText.textContent = t(akt.seite);
        if (sp === 'A') {
          laufweg.setAttribute('opacity', pos.laeuft ? 0.9 : 0);
          laufweg.setAttribute('x1', r(pos.x));
          laufweg.setAttribute('x2', r(pos.zielX));
          laufweg.setAttribute('y1', r(pos.y + 13));
          laufweg.setAttribute('y2', r(pos.y + 13));
        }
      });

      var b = ballPos(akt, lokal);
      if (b && b.sichtbar > 0) {
        ball.setAttribute('cx', r(b.x));
        ball.setAttribute('cy', r(b.y));
        ball.setAttribute('r', r(3.2 + b.h * 0.05));
        ball.setAttribute('opacity', r(b.sichtbar));
        schatten.setAttribute('cx', r(b.x + b.h * 0.3));
        schatten.setAttribute('cy', r(b.y + b.h * 0.3));
        schatten.setAttribute('opacity', r(Math.max(0.08, 0.4 - b.h * 0.005) * b.sichtbar));
      } else {
        ball.setAttribute('opacity', 0);
        schatten.setAttribute('opacity', 0);
      }

      var w = welleBei(akt, lokal);
      if (w) {
        welle.setAttribute('cx', r(w.x));
        welle.setAttribute('cy', r(w.y));
        welle.setAttribute('r', r(3 + w.t * 9));
        welle.setAttribute('opacity', r(0.9 * (1 - w.t)));
      } else {
        welle.setAttribute('opacity', 0);
      }

      linien.forEach(function (l, i) { if (l) l.setAttribute('opacity', i === k ? 0.7 : 0.15); });
      punkte.forEach(function (pt, i) { if (pt) pt.setAttribute('opacity', i === k ? 0.9 : 0.3); });

      if (k !== letzterSchlag) {
        letzterSchlag = k;
        var wer = akt.spieler === 'A' ? t('du') : rolleB;
        var art = roboter && akt.spieler === 'B' ? '' : ' (' + (akt.aufschlag ? t('aufschlag') + ', ' : '') + t(akt.seite) + ')';
        var nr = akt.legende >= 0 ? akt.legende + 1 : '·';
        text.innerHTML = '<span class="nr" style="background:' + FARBE[akt.spieler] + '">' + nr + '</span>' +
          '<span><b>' + escHtml(wer) + escHtml(art) + ':</b> ' + escHtml(schlagText(akt)) + '</span>';
        if (opt.onSchlag) opt.onSchlag(akt.legende);
      }
    }

    return { pause: spieler.pause, spiele: spieler.spiele };
  }

  window.TTAnimation = { starte: starte, berechne: berechne, abspieler: abspieler, el: el, r: r, mod: mod, escHtml: escHtml };
})();
