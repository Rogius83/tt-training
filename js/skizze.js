/*
 * Zeichnet die Tischskizze einer Übung als SVG (Draufsicht).
 * A (Übender) steht unten, B (Partner/Trainer) oben, beide Rechtshänder.
 */
(function () {
  'use strict';

  var X0 = 25, Y0 = 45, BREITE = 150, LAENGE = 270;
  var NETZ = Y0 + LAENGE / 2;
  var HOEHE = 380; // Platz unter dem Tisch für Laufwege und Spielerfigur

  // Bahnen aus Sicht des jeweiligen Spielers (0 = links aus Sicht von A).
  var BAHN_A = { wrh: 0.08, rh: 0.25, mi: 0.5, vh: 0.75, wvh: 0.92 };
  var FAECHER = ['rh', 'mi', 'vh'];

  var FARBE = { A: '#ff8c42', B: '#74f0c1' };

  function bahnX(spieler, bahn) {
    var f = BAHN_A[bahn];
    if (f === undefined) f = 0.5;
    if (spieler === 'B') f = 1 - f; // B schaut nach unten: seine RH liegt rechts im Bild
    return X0 + BREITE * f;
  }

  // Aufsprungpunkt auf der Hälfte des Spielers, der den Ball bekommt.
  function zielY(spieler, laenge) {
    var abstand = { k: 26, h: 72, l: 112 }[laenge] || 112;
    return spieler === 'A' ? NETZ + abstand : NETZ - abstand;
  }

  function startY(spieler) {
    return spieler === 'A' ? Y0 + LAENGE + 8 : Y0 - 8;
  }

  function parseWeg(text) {
    // "A:rh>B:vh|mi:l"
    var teile = text.split('>');
    var von = teile[0].split(':');
    var nach = teile[1].split(':');
    var ziele = nach[1] === '*' ? FAECHER.slice() : nach[1].split('|');
    return {
      spieler: von[0],
      vonBahn: von[1],
      an: nach[0],
      ziele: ziele,
      laenge: nach[2] || 'l',
      frei: nach[1] === '*' || ziele.length > 1
    };
  }

  function bogen(x1, y1, x2, y2, versatz, tNummer) {
    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len, ny = dx / len;
    var cx = (x1 + x2) / 2 + nx * versatz;
    var cy = (y1 + y2) / 2 + ny * versatz;
    // Punkt auf der Kurve für die Nummer
    var t = tNummer || 0.5, u = 1 - t;
    var mx = u * u * x1 + 2 * u * t * cx + t * t * x2;
    var my = u * u * y1 + 2 * u * t * cy + t * t * y2;
    return { d: 'M' + r(x1) + ' ' + r(y1) + ' Q' + r(cx) + ' ' + r(cy) + ' ' + r(x2) + ' ' + r(y2), mx: mx, my: my };
  }

  function r(n) { return Math.round(n * 10) / 10; }

  function tisch() {
    var s = '';
    s += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + BREITE + '" height="' + LAENGE + '" rx="2" fill="#1f5fa8" stroke="#fff" stroke-width="2"/>';
    s += '<line x1="' + (X0 + BREITE / 2) + '" y1="' + Y0 + '" x2="' + (X0 + BREITE / 2) + '" y2="' + (Y0 + LAENGE) + '" stroke="#fff" stroke-width="0.8" opacity="0.8"/>';
    s += '<line x1="' + (X0 - 8) + '" y1="' + NETZ + '" x2="' + (X0 + BREITE + 8) + '" y2="' + NETZ + '" stroke="#e9eef5" stroke-width="3"/>';
    s += '<line x1="' + (X0 - 8) + '" y1="' + NETZ + '" x2="' + (X0 + BREITE + 8) + '" y2="' + NETZ + '" stroke="#2b3440" stroke-width="1" stroke-dasharray="2 2"/>';
    return s;
  }

  function marker(id, farbe) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">' +
      '<path d="M0 0 L10 5 L0 10 z" fill="' + farbe + '"/></marker>';
  }

  function figur(spieler, x, label) {
    var y = spieler === 'A' ? HOEHE - 14 : 16;
    return '<g class="figur"><circle cx="' + r(x) + '" cy="' + y + '" r="10" fill="' + FARBE[spieler] + '"/>' +
      '<text x="' + r(x) + '" y="' + (y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1b1f24">' + label + '</text></g>';
  }

  var zaehler = 0;

  /**
   * @param {object} skizze  Skizzen-Daten der Übung (darf null sein)
   * @param {object} [opt]   { klein: true } ohne Nummern-Beschriftung
   */
  function svg(skizze, opt) {
    opt = opt || {};
    zaehler++;
    var mid = 'tt' + zaehler;
    var wege = (skizze && skizze.wege) || [];
    var lauf = (skizze && skizze.lauf) || [];

    var teile = [];
    var ersteBahn = { A: null, B: null };
    var schonGezeichnet = {};

    wege.forEach(function (eintrag, i) {
      var w = parseWeg(eintrag[0]);
      if (!ersteBahn[w.spieler]) ersteBahn[w.spieler] = w.vonBahn;
      var x1 = bahnX(w.spieler, w.vonBahn);
      var y1 = startY(w.spieler);
      var farbe = FARBE[w.spieler];
      var nummerPos = null;
      // Nummern bei langen Abläufen gestaffelt, damit sie sich nicht überdecken
      var tNummer = wege.length > 2 ? 0.25 + 0.5 * i / (wege.length - 1) : 0.5;

      w.ziele.forEach(function (ziel, j) {
        var x2 = bahnX(w.an, ziel);
        var y2 = zielY(w.an, w.laenge);
        // Gleiche Strecke mehrfach? Dann weiter auseinanderbiegen.
        var schluessel = r(x1) + ',' + r(x2);
        var n = schonGezeichnet[schluessel] || 0;
        schonGezeichnet[schluessel] = n + 1;
        var b = bogen(x1, y1, x2, y2, 9 + 9 * n, tNummer);
        teile.push('<path d="' + b.d + '" fill="none" stroke="' + farbe + '" stroke-width="2.4"' +
          (w.frei ? ' stroke-dasharray="5 4"' : '') + ' marker-end="url(#' + mid + w.spieler + ')"/>');
        teile.push('<circle cx="' + r(x2) + '" cy="' + r(y2) + '" r="3" fill="' + farbe + '" stroke="#1b1f24" stroke-width="0.8"/>');
        if (j === Math.floor((w.ziele.length - 1) / 2)) nummerPos = b;
      });

      if (!opt.klein && nummerPos) {
        teile.push('<g class="nr"><circle cx="' + r(nummerPos.mx) + '" cy="' + r(nummerPos.my) + '" r="7.5" fill="#1b1f24" stroke="' + farbe + '" stroke-width="1.5"/>' +
          '<text x="' + r(nummerPos.mx) + '" y="' + r(nummerPos.my + 3.5) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">' + (i + 1) + '</text></g>');
      }
    });

    // Laufwege von A hinter dem Tisch
    var laufTeile = [];
    lauf.forEach(function (l, i) {
      var p = l.split('>');
      var xa = bahnX('A', p[0]);
      var xb = bahnX('A', p[1]);
      var y = Y0 + LAENGE + 22 + (i % 2) * 6;
      laufTeile.push('<path d="M' + r(xa) + ' ' + y + ' L' + r(xb) + ' ' + y + '" stroke="#ffd43b" stroke-width="2" stroke-dasharray="1 4" stroke-linecap="round" fill="none" marker-end="url(#' + mid + 'L)"/>');
      if (!ersteBahn.A) ersteBahn.A = p[0];
    });

    var figuren = figur('A', bahnX('A', ersteBahn.A || 'mi'), 'A');
    var hatB = wege.some(function (e) { return e[0].indexOf('B:') === 0 || e[0].indexOf('>B') !== -1; });
    if (hatB) figuren += figur('B', bahnX('B', ersteBahn.B || 'mi'), 'B');

    var titel = opt.titel ? '<title>' + opt.titel + '</title>' : '';
    return '<svg class="skizze" viewBox="0 0 200 ' + HOEHE + '" role="img" aria-label="Tischskizze" xmlns="http://www.w3.org/2000/svg">' + titel +
      '<defs>' + marker(mid + 'A', FARBE.A) + marker(mid + 'B', FARBE.B) + marker(mid + 'L', '#ffd43b') + '</defs>' +
      '<rect width="200" height="' + HOEHE + '" rx="10" fill="#2a3138"/>' +
      tisch() + laufTeile.join('') + teile.join('') + figuren +
      '</svg>';
  }

  window.TTSkizze = {
    svg: svg,
    farbe: FARBE,
    // Geometrie für die Animation, damit sie genau zur Skizze passt
    geo: {
      X0: X0, Y0: Y0, BREITE: BREITE, LAENGE: LAENGE, NETZ: NETZ, HOEHE: HOEHE,
      bahnX: bahnX, zielY: zielY, parseWeg: parseWeg, tisch: tisch
    }
  };
})();
