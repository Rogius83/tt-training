/*
 * Animationen für Aufwärmen und Abwärmen: Strichfigur von der Seite oder von vorn,
 * dazu zwei Szenen von oben für Gruppenspiele (Riesen-Rundlauf, Ballwanderung).
 *
 * Daten: u.animation.bewegung = [[Bewegung, Zeile], …]
 *   Bewegung: Name aus BEWEGUNGEN unten; Zeile: Index in u.ablauf (Beschriftung = diese Zeile).
 *   Optional als drittes Element die Dauer der Station in Zeiteinheiten (Standard 4).
 * Für Gruppenspiele: u.animation.szene = 'rundlauf' | 'wanderung'.
 */
(function () {
  'use strict';

  var A = window.TTAnimation;
  var el = A.el, r = A.r;
  var FARBE = { nah: '#ff8c42', fern: '#b8642c', partner: '#74f0c1', boden: '#5a6472' };
  var BODEN = 152;
  var LAENGE = { rumpf: 34, oa: 15, ua: 14, ob: 21, ub: 21, kopf: 8 };

  function rad(d) { return d * Math.PI / 180; }
  function sin(d) { return Math.sin(rad(d)); }
  function cos(d) { return Math.cos(rad(d)); }
  function welle(p) { return Math.sin(2 * Math.PI * p); }
  function weich(f) { return (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, f)))) / 2; }

  // ───────── Posen ─────────
  // Seitansicht, Blick nach rechts. Winkel in Grad, 0 = senkrecht nach unten, + = nach vorn.
  //   rumpf: Vorlage, a1/e1: Oberarm/Unterarm-Beugung nah, a2/e2 fern, t1/k1: Oberschenkel/Kniebeugung nah, t2/k2 fern
  var STEHEN = { rumpf: 0, kopf: 0, a1: 6, e1: 14, a2: -6, e2: 14, t1: 2, k1: 4, t2: -2, k2: 4, y: 0, x: 0 };
  // Vorderansicht. aL/aR: Arm vom Körper weg (Grad), eL/eR: Unterarm dazu (+ = weiter nach außen/oben),
  //   bL/bR: Bein nach außen, kL/kR: Unterschenkel dazu, beuge: Knie gebeugt (0–1), huefte: seitlich, dreh: Rumpfdrehung (−1…1)
  var VORN = { rumpf: 0, kopf: 0, aL: 12, eL: -6, aR: 12, eR: -6, bL: 6, kL: -3, bR: 6, kR: -3, beuge: 0, huefte: 0, schulter: 0, dreh: 0, y: 0, x: 0 };

  function mit(basis, werte) {
    var o = {};
    for (var k in basis) o[k] = basis[k];
    for (var j in werte) o[j] = werte[j];
    return o;
  }

  /** Zwischen Schlüsselbildern weich überblenden (zyklisch). */
  function bilder(basis, liste) {
    var voll = liste.map(function (b) { return mit(basis, b); });
    return function (p) {
      var n = voll.length, f = p * n, i = Math.floor(f) % n, j = (i + 1) % n, w = weich(f - Math.floor(f));
      var o = {};
      for (var k in voll[i]) o[k] = voll[i][k] + (voll[j][k] - voll[i][k]) * w;
      return o;
    };
  }

  /** Lauf- und Gehbewegung von der Seite. */
  function lauf(o) {
    return function (p) {
      var ph = 2 * Math.PI * (o.rueckwaerts ? 1 - p : p);
      var s = Math.sin(ph), c = Math.cos(ph);
      var pose = mit(STEHEN, {
        rumpf: o.rumpf,
        t1: o.schritt * s, k1: o.kmin + o.knie * Math.max(0, c),
        t2: -o.schritt * s, k2: o.kmin + o.knie * Math.max(0, -c),
        a1: -o.arm * s, e1: o.ellbogen, a2: o.arm * s, e2: o.ellbogen,
        y: o.sprung * Math.abs(s)
      });
      if (o.armkreis) { pose.a1 = 360 * p; pose.e1 = 0; pose.a2 = 360 * p - 12; pose.e2 = 0; }
      return pose;
    };
  }

  /** Seitwärts hin und her (Vorderansicht): x-Verschiebung über mehrere Zyklen. */
  function pendel(weite, zyklen) {
    return function (p, n) { return weite * Math.sin(2 * Math.PI * ((n % zyklen) + p) / zyklen); };
  }

  // ───────── Bewegungen ─────────
  // ansicht: 'seite' | 'vorn'; zyklus: Dauer eines Bewegungszyklus (Zeiteinheiten); wandern: Bodenbewegung je Zyklus
  var GEHEN = { schritt: 22, knie: 35, kmin: 5, arm: 18, ellbogen: 15, sprung: 0, rumpf: 2 };
  var JOGGEN = { schritt: 28, knie: 75, kmin: 15, arm: 30, ellbogen: 85, sprung: 4, rumpf: 8 };

  var BEWEGUNGEN = {
    gehen: { ansicht: 'seite', zyklus: 0.9, wandern: 36, pose: lauf(GEHEN) },
    joggen: { ansicht: 'seite', zyklus: 0.6, wandern: 52, pose: lauf(JOGGEN) },
    rueckwaerts: { ansicht: 'seite', zyklus: 0.7, wandern: -36, pose: lauf(mit(JOGGEN, { schritt: 20, rueckwaerts: true, rumpf: 2 })) },
    joggenArme: { ansicht: 'seite', zyklus: 0.8, wandern: 46, pose: lauf(mit(JOGGEN, { armkreis: true })) },
    sprint: { ansicht: 'seite', zyklus: 0.45, wandern: 90, pose: lauf({ schritt: 40, knie: 100, kmin: 15, arm: 45, ellbogen: 85, sprung: 6, rumpf: 12 }) },
    fussgelenk: { ansicht: 'seite', zyklus: 0.32, wandern: 14, pose: lauf({ schritt: 7, knie: 25, kmin: 8, arm: 18, ellbogen: 85, sprung: 2, rumpf: 3 }) },
    kniehebe: {
      ansicht: 'seite', zyklus: 0.6, wandern: 16, pose: function (p) {
        var s = welle(p);
        var t1 = 40 + 45 * s, t2 = 40 - 45 * s;
        return mit(STEHEN, { rumpf: 2, t1: t1, k1: Math.max(4, t1), t2: t2, k2: Math.max(4, t2), a1: -35 * s, e1: 90, a2: 35 * s, e2: 90, y: 3 * Math.abs(s) });
      }
    },
    anfersen: {
      ansicht: 'seite', zyklus: 0.5, wandern: 18, pose: function (p) {
        var s = welle(p);
        return mit(STEHEN, { rumpf: 4, t1: -4 * s, k1: 10 + 125 * Math.max(0, s), t2: 4 * s, k2: 10 + 125 * Math.max(0, -s), a1: -25 * s, e1: 90, a2: 25 * s, e2: 90, y: 3 * Math.abs(s) });
      }
    },
    nachstell: {
      ansicht: 'vorn', zyklus: 0.5, x: pendel(42, 8), pose: function (p) {
        var s = weich(p < 0.5 ? p * 2 : 2 - p * 2);
        return mit(VORN, { bL: 4 + 14 * s, bR: 4 + 14 * s, kL: -4 * s, kR: -4 * s, aL: 22, aR: 22, eL: 20, eR: 20, beuge: 0.3, y: 2 * Math.sin(Math.PI * p) });
      }
    },
    seitgalopp: {
      ansicht: 'vorn', zyklus: 0.45, x: pendel(48, 8), pose: function (p) {
        var s = weich(p < 0.5 ? p * 2 : 2 - p * 2);
        return mit(VORN, { bL: 3 + 22 * s, bR: 3 + 22 * s, kL: -6 * s, kR: -6 * s, aL: 40 + 30 * s, aR: 40 + 30 * s, eL: 10, eR: 10, y: 9 * Math.sin(Math.PI * p) });
      }
    },
    ueberkreuz: {
      ansicht: 'vorn', zyklus: 0.6, x: pendel(40, 8), pose: function (p) {
        var s = welle(p);
        return mit(VORN, { bL: 4 - 16 * s, bR: 4 + 16 * s, kL: 4 * s, kR: -4 * s, huefte: 3 * s, dreh: 0.25 * s, aL: 45, aR: 45, eL: 10, eR: 10, y: 2 * Math.abs(s) });
      }
    },
    kopf: { ansicht: 'vorn', zyklus: 2, pose: function (p) { return mit(VORN, { kopf: welle(p) }); } },
    schultern: {
      ansicht: 'vorn', zyklus: 1.4, pose: function (p) {
        return mit(VORN, { schulter: -3 - 3 * welle(p), aL: 10 + 4 * Math.cos(2 * Math.PI * p), aR: 10 + 4 * Math.cos(2 * Math.PI * p) });
      }
    },
    armkreise: {
      ansicht: 'seite', zyklus: 1.1, pose: function (p, n) {
        var w = (n % 6 < 3 ? 1 : -1) * 360 * p;
        return mit(STEHEN, { a1: w, e1: 0, a2: w - 10, e2: 0, t1: 6, t2: -6 });
      }
    },
    rumpf: {
      ansicht: 'vorn', zyklus: 1.8, pose: function (p) {
        var d = welle(p);
        return mit(VORN, { dreh: d, aL: 75 - 35 * d, aR: 75 + 35 * d, eL: -70, eR: -70, bL: 12, bR: 12 });
      }
    },
    huefte: {
      ansicht: 'vorn', zyklus: 1.8, pose: function (p) {
        return mit(VORN, { huefte: 7 * welle(p), rumpf: -4 * welle(p), aL: 30, aR: 30, eL: -115, eR: -115, bL: 11, bR: 11 });
      }
    },
    knie: {
      ansicht: 'seite', zyklus: 1.6, pose: function (p) {
        var s = welle(p), c = Math.cos(2 * Math.PI * p);
        return mit(STEHEN, { rumpf: 38, t1: 30 + 8 * s, k1: 55 + 10 * c, t2: 30 + 8 * s, k2: 55 + 10 * c, a1: 38, e1: 0, a2: 34, e2: 0 });
      }
    },
    handgelenke: {
      ansicht: 'vorn', zyklus: 1, pose: function (p) {
        var s = welle(p), c = Math.cos(2 * Math.PI * p);
        return mit(VORN, { aL: 22 + 6 * s, aR: 22 - 6 * s, eL: -132 + 8 * c, eR: -132 - 8 * c });
      }
    },
    ausfall: {
      ansicht: 'seite', zyklus: 3.2, pose: bilder(STEHEN, [
        {},
        { t1: 55, k1: 55, t2: -32, k2: 70 },
        { t1: 55, k1: 55, t2: -32, k2: 70, a1: 70, e1: 60, a2: -40, e2: 60 },
        {},
        { t2: 55, k2: 55, t1: -32, k1: 70 },
        { t2: 55, k2: 55, t1: -32, k1: 70, a2: 70, e2: 60, a1: -40, e1: 60 }
      ])
    },
    beinschwung: {
      ansicht: 'seite', zyklus: 1.2, wand: 128, pose: function (p) {
        var s = welle(p);
        return mit(STEHEN, { t1: 42 * s, k1: 8 + 12 * Math.max(0, -s), t2: 0, k2: 4, a2: 72, e2: 0, a1: -20 * s, e1: 20 });
      }
    },
    beinschwungSeit: {
      ansicht: 'vorn', zyklus: 1.2, pose: function (p) {
        var s = welle(p);
        return mit(VORN, { bR: 4 + 30 * s, kR: -2, bL: 3, aL: 30, aR: 30, eL: 60, eR: 60 });
      }
    },
    hocke: {
      ansicht: 'seite', zyklus: 2.2, pose: function (p) {
        var s = weich(p < 0.5 ? p * 2 : 2 - p * 2);
        return mit(STEHEN, { t1: 2 + 78 * s, k1: 4 + 128 * s, t2: 78 * s, k2: 4 + 128 * s, rumpf: 32 * s, a1: 6 + 80 * s, e1: 10, a2: 80 * s, e2: 10 });
      }
    },
    arme: {
      ansicht: 'vorn', zyklus: 1.6, pose: function (p) {
        var s = weich(p < 0.5 ? p * 2 : 2 - p * 2);
        return mit(VORN, { aL: 88 - 8 * s, aR: 88 - 8 * s, eL: -150 * s, eR: -150 * s, bL: 9, bR: 9 });
      }
    },
    seil: {
      ansicht: 'seite', zyklus: 0.55, seil: 1, pose: function (p) {
        var h = Math.sin(Math.PI * p);
        return mit(STEHEN, { t1: 8 * h, k1: 6 + 16 * h, t2: 6 * h, k2: 6 + 16 * h, a1: 14, e1: 45, a2: 10, e2: 45, y: 9 * h });
      }
    },
    seilLauf: {
      ansicht: 'seite', zyklus: 0.8, seil: 2, pose: function (p) {
        var s = welle(p);
        return mit(STEHEN, { t1: 22 * Math.max(0, s), k1: 10 + 40 * Math.max(0, s), t2: 22 * Math.max(0, -s), k2: 10 + 40 * Math.max(0, -s), a1: 14, e1: 45, a2: 10, e2: 45, y: 6 * Math.abs(s) });
      }
    },
    seilSeit: {
      ansicht: 'vorn', zyklus: 1, seil: 2, x: function (p) { return 12 * Math.cos(2 * Math.PI * p); }, pose: function (p) {
        return mit(VORN, { aL: 30, aR: 30, eL: 30, eR: 30, bL: 3, bR: 3, y: 8 * Math.abs(Math.sin(2 * Math.PI * p)) });
      }
    },
    sidesteps: { ansicht: 'vorn', zyklus: 4, huetchen: true, partnerZeigt: true, x: sidestepX, pose: sidestepPose },
    grundstellung: {
      ansicht: 'vorn', zyklus: 2, huetchen: true, pose: function () { return bereit(0); }
    },
    wade: { ansicht: 'seite', zyklus: 3, wand: 146, pose: halten({ rumpf: 24, a1: 78, e1: 0, a2: 74, e2: 0, t1: 26, k1: 34, t2: -28, k2: 0 }) },
    oberschenkelVorn: { ansicht: 'seite', zyklus: 3, pose: halten({ t1: -14, k1: 150, t2: 0, k2: 4, a1: -32, e1: -6, a2: 30, e2: 20 }) },
    oberschenkelHinten: { ansicht: 'seite', zyklus: 3, kasten: true, pose: halten({ t1: 82, k1: 0, t2: 0, k2: 2, rumpf: 34, a1: 55, e1: 0, a2: 50, e2: 0, x: -14 }) },
    hueftbeuger: { ansicht: 'seite', zyklus: 3, pose: halten({ t1: 88, k1: 88, t2: -24, k2: 66, rumpf: -8, a1: 50, e1: 10, a2: 46, e2: 10 }) },
    schulter: { ansicht: 'vorn', zyklus: 3, pose: halten({ aL: -84, eL: 0, aR: 28, eR: -118 }, 'vorn') },
    unterarm: { ansicht: 'seite', zyklus: 3, pose: halten({ a1: 88, e1: 0, a2: 74, e2: 26 }) }
  };

  /** Dehnposition halten, ruhig atmen. */
  function halten(werte, ansicht) {
    var basis = mit(ansicht === 'vorn' ? VORN : STEHEN, werte);
    return function (p) {
      var o = mit(basis, {});
      o.rumpf = basis.rumpf + 1.5 * welle(p);
      return o;
    };
  }

  // TT-Grundstellung von vorn, lehnen: −1 links … 1 rechts (antippen)
  function bereit(lehnen) {
    var tippL = Math.max(0, -lehnen), tippR = Math.max(0, lehnen);
    return mit(VORN, {
      bL: 15, bR: 15, kL: -9, kR: -9, beuge: 0.45,
      aL: 28 - 18 * tippL, aR: 28 - 18 * tippR, eL: -52 + 52 * tippL, eR: -52 + 52 * tippR,
      rumpf: -14 * tippL + 14 * tippR
    });
  }
  // Ablauf je Zyklus: Zeichen links → hin, tippen, zurück; Zeichen rechts → hin, tippen, zurück
  var SIDE = [[0, 0.1, 0, 0], [0.1, 0.25, 0, -1], [0.25, 0.33, -1, -1], [0.33, 0.47, -1, 0], [0.47, 0.57, 0, 0],
    [0.57, 0.72, 0, 1], [0.72, 0.8, 1, 1], [0.8, 0.94, 1, 0], [0.94, 1, 0, 0]];
  function sidestepPhase(p) {
    for (var i = 0; i < SIDE.length; i++) {
      var s = SIDE[i];
      if (p < s[1] || i === SIDE.length - 1) return { wert: s[2] + (s[3] - s[2]) * weich((p - s[0]) / (s[1] - s[0])), tippen: s[2] === s[3] && s[2] !== 0 };
    }
  }
  function sidestepX(p) { return 40 * sidestepPhase(p).wert; }
  function sidestepPose(p) {
    var ph = sidestepPhase(p);
    var pose = bereit(ph.tippen ? (ph.wert < 0 ? -1 : 1) : 0);
    pose.y = 2 * Math.abs(Math.sin(Math.PI * 6 * p)) * (ph.tippen ? 0 : 1);
    return pose;
  }
  function sidestepZeichen(p) {
    if (p < 0.33) return -1;
    if (p >= 0.47 && p < 0.8) return 1;
    return 0;
  }

  // ───────── Weihnachtsfeier: Bewegungen mit Requisiten ─────────
  // deko: Name aus DEKO unten; wird in jedem Bild neu gezeichnet (D.hinten hinter, D.vorn vor der Figur).

  function dreieck(p) { return weich(p < 0.5 ? p * 2 : 2 - p * 2); }
  function heben(p, auf, ab) {
    // 0 → 1 bis auf, halten bis ab, zurück bis 1
    if (p < auf) return weich(p / auf);
    if (p < ab) return 1;
    return weich((1 - p) / (1 - ab));
  }
  function stueck(p, von, bis) { return Math.max(0, Math.min(1, (p - von) / (bis - von))); }

  BEWEGUNGEN.bierCurls = {
    ansicht: 'seite', zyklus: 1.4, deko: 'curls', pose: function (p) {
      var s1 = dreieck(p), s2 = dreieck((p + 0.5) % 1);
      return mit(STEHEN, { t1: 6, t2: -6, a1: 8 + 6 * s1, e1: 10 + 130 * s1, a2: -2 + 6 * s2, e2: 10 + 130 * s2 });
    }
  };
  BEWEGUNGEN.flascheOeffnen = {
    ansicht: 'seite', zyklus: 1.6, deko: 'oeffnen', pose: function (p) {
      var hebel = Math.sin(Math.PI * stueck(p, 0.3, 0.6));
      return mit(STEHEN, { a1: 30, e1: 75, a2: 46, e2: 62 + 30 * hebel, rumpf: 4 + 3 * hebel });
    }
  };
  BEWEGUNGEN.trinken = {
    ansicht: 'seite', zyklus: 2.4, deko: 'trinken', pose: function (p) {
      var h = heben(p, 0.3, 0.72);
      return mit(STEHEN, { a1: 20 + 80 * h, e1: 50 + 50 * h, a2: -4, e2: 20, kopf: -16 * h, rumpf: -3 * h });
    }
  };
  BEWEGUNGEN.bierHolen = { ansicht: 'seite', zyklus: 0.9, wandern: 36, deko: 'holen', pose: lauf(GEHEN) };
  BEWEGUNGEN.konzentration = {
    ansicht: 'seite', zyklus: 2, deko: 'tafel', pose: function (p) {
      return mit(STEHEN, { x: -34, a1: 25, e1: 160, a2: 14, e2: 70, rumpf: 3 + 2 * welle(p), kopf: 6 + 4 * welle(p) });
    }
  };
  BEWEGUNGEN.klo = {
    ansicht: 'vorn', zyklus: 0.6, deko: 'klo', pose: function (p) {
      var s = welle(p);
      return mit(VORN, { x: -22, bL: -2, bR: -2, kL: 3, kR: 3, beuge: 0.25, aL: 8, aR: 8, eL: -40, eR: -40,
        huefte: 2.5 * s, rumpf: -3 * s, y: 3 * Math.abs(s) });
    }
  };
  BEWEGUNGEN.weihnachtsmann = {
    ansicht: 'vorn', zyklus: 0.7, deko: 'santa', pose: function (p) {
      var s = Math.sin(Math.PI * p);
      return mit(VORN, { x: -38, aL: 150 + 15 * s, aR: 150 + 15 * s, eL: 10, eR: 10, bL: 6 + 6 * s, bR: 6 + 6 * s, y: 7 * s });
    }
  };
  BEWEGUNGEN.bauch = {
    ansicht: 'seite', zyklus: 1.6, deko: 'bauch', pose: function (p) {
      var s = welle(p);
      return mit(STEHEN, { x: -6, a1: 30 + 4 * s, e1: 62, a2: 26 + 4 * s, e2: 66, rumpf: -3 * s });
    }
  };
  BEWEGUNGEN.pizza = {
    ansicht: 'seite', zyklus: 2.2, deko: 'pizza', pose: function (p) {
      var h = heben(p, 0.3, 0.7);
      return mit(STEHEN, { x: -26, a1: 22 + 58 * h, e1: 40 + 70 * h, a2: -4, e2: 20, rumpf: 4 + 6 * (1 - h) });
    }
  };
  BEWEGUNGEN.kastenHeben = {
    ansicht: 'vorn', zyklus: 1.8, deko: 'kasten', pose: function (p) {
      var s = dreieck(p);
      return mit(VORN, { aL: 18 + 150 * s, aR: 18 + 150 * s, eL: -28 * (1 - s), eR: -28 * (1 - s), bL: 10, bR: 10, beuge: 0.2 * (1 - s) });
    }
  };
  BEWEGUNGEN.dart = {
    ansicht: 'seite', zyklus: 1.6, deko: 'dart', pose: function (p) {
      var wurf = weich(stueck(p, 0.4, 0.5));
      return mit(STEHEN, { x: -44, t1: 14, k1: 6, t2: -10, k2: 4, a1: 95, e1: 105 - 90 * wurf, a2: 20, e2: 30, rumpf: 4 + 6 * wurf });
    }
  };
  BEWEGUNGEN.bierpong = {
    ansicht: 'seite', zyklus: 2, deko: 'pong', pose: function (p) {
      var wurf = weich(stueck(p, 0.25, 0.42));
      return mit(STEHEN, { x: -50, a1: 25 + 70 * wurf, e1: 70 - 40 * wurf, a2: 10, e2: 30, rumpf: 6 });
    }
  };
  var tragLauf = lauf({ schritt: 15, knie: 30, kmin: 8, arm: 0, ellbogen: 0, sprung: 0, rumpf: 12 });
  BEWEGUNGEN.tragen = {
    ansicht: 'seite', zyklus: 1.1, wandern: 26, deko: 'tragen', pose: function (p) {
      return mit(tragLauf(p), { a1: 70, e1: 100, a2: 64, e2: 104, kopf: 30 });
    }
  };
  // Kiste aus der Hocke heben, vorgehen, oben auf den Stapel setzen, zurück
  BEWEGUNGEN.kistenStapeln = {
    ansicht: 'seite', zyklus: 2.6, deko: 'stapel', pose: bilder(STEHEN, [
      { x: -54, t1: 72, k1: 112, t2: 66, k2: 112, rumpf: 34, a1: 62, e1: 8, a2: 58, e2: 8 },
      { x: -22, t1: 14, k1: 10, t2: -12, k2: 8, a1: 36, e1: 84, a2: 32, e2: 84 },
      { x: 0, t1: 4, k1: 4, t2: -6, k2: 4, rumpf: -4, a1: 122, e1: 10, a2: 118, e2: 10 },
      { x: -22, t1: -12, k1: 8, t2: 14, k2: 10, a1: 20, e1: 30, a2: 16, e2: 30 }
    ])
  };
  // Aufregen: stampfen, Fäuste schütteln
  BEWEGUNGEN.aufregen = {
    ansicht: 'vorn', zyklus: 0.8, deko: 'lipper', pose: function (p) {
      var s = welle(p), st = Math.abs(Math.sin(Math.PI * p));
      return mit(VORN, { x: -36, aL: 125 + 22 * s, aR: 125 - 22 * s, eL: 55, eR: 55, bL: 8 + 6 * Math.max(0, s), bR: 8 + 6 * Math.max(0, -s),
        kL: -4, kR: -4, beuge: 0.2, rumpf: 3 * s, y: 3 * st });
    }
  };
  // Nach Mitternacht
  BEWEGUNGEN.mitternacht = {
    ansicht: 'vorn', zyklus: 1.2, deko: 'feuerwerk', pose: function (p) {
      var s = welle(p), h = Math.abs(Math.sin(Math.PI * p));
      return mit(VORN, { aR: 158 + 8 * s, eR: 8, aL: 60 + 30 * h, eL: 40, bL: 8, bR: 8, y: 3 * h });
    }
  };
  var wackelLauf = lauf({ schritt: 18, knie: 32, kmin: 6, arm: 0, ellbogen: 0, sprung: 0, rumpf: 0 });
  BEWEGUNGEN.linieGehen = {
    ansicht: 'seite', zyklus: 1, wandern: 26, deko: 'linie', pose: function (p, n) {
      var w = Math.sin(2 * Math.PI * (n + p) / 3);
      return mit(wackelLauf(p), { rumpf: 9 * w, kopf: -6 * w, a1: 80 + 15 * w, e1: 5, a2: -70 + 15 * w, e2: 5, x: 6 * w });
    }
  };
  BEWEGUNGEN.tischeRollen = {
    ansicht: 'seite', zyklus: 1, wandern: 30, deko: 'tischRollen', pose: function (p) {
      return mit(lauf(mit(GEHEN, { arm: 0, rumpf: 14 }))(p), { x: -26, a1: 78, e1: 4, a2: 74, e2: 6 });
    }
  };
  BEWEGUNGEN.heimweg = { ansicht: 'seite', zyklus: 0.9, wandern: 36, deko: 'nacht', pose: lauf(GEHEN) };
  BEWEGUNGEN.buchse = { ansicht: 'seite', zyklus: 2.5, deko: 'buchse', pose: BEWEGUNGEN.konzentration.pose };

  // ───────── Grippe-Abend: alles im Bett ─────────
  // kipp: ganze Figur um die Hüfte drehen (−90 = liegt, Kopf links); huefteY: Hüfthöhe statt Stand auf dem Boden
  var LIEGEN = mit(STEHEN, { kipp: -90, huefteY: 112, x: 2, t1: 0, k1: 0, t2: 0, k2: 0, a1: 4, e1: 0, a2: 2, e2: 0 });
  var SITZEN = mit(STEHEN, { huefteY: 114, x: -30, rumpf: -8, t1: 88, k1: 0, t2: 88, k2: 0, a1: 40, e1: 30, a2: 36, e2: 30 });
  BEWEGUNGEN.bettLiegen = {
    ansicht: 'seite', zyklus: 2.5, deko: 'krankLiegen', pose: function (p, n) {
      var nies = n % 2 ? Math.sin(Math.PI * stueck(p, 0.6, 0.8)) : 0;
      return mit(LIEGEN, { kopf: 28 * nies });
    }
  };
  BEWEGUNGEN.wasserTrinken = {
    ansicht: 'seite', zyklus: 2.4, deko: 'krankWasser', pose: function (p) {
      var h = heben(p, 0.3, 0.72);
      return mit(SITZEN, { a1: 30 + 70 * h, e1: 50 + 50 * h, kopf: -16 * h, rumpf: -8 - 3 * h });
    }
  };
  // erst die Tablette zum Mund, dann das Glas hinterher
  BEWEGUNGEN.tablettenNehmen = {
    ansicht: 'seite', zyklus: 3, deko: 'krankTablette', pose: function (p) {
      var hA = Math.sin(Math.PI * stueck(p, 0.05, 0.4)), hB = heben(stueck(p, 0.45, 1), 0.3, 0.7);
      var h = Math.max(hA, hB);
      return mit(SITZEN, { a1: 30 + 70 * h, e1: 50 + 50 * h, kopf: -16 * hB, rumpf: -8 - 3 * hB });
    }
  };
  // ganz langsam zur Toilette, Arm über der Schulter des Partners
  var tippelLauf = lauf({ schritt: 11, knie: 22, kmin: 6, arm: 0, ellbogen: 0, sprung: 0, rumpf: 14 });
  var stuetzLauf = lauf({ schritt: 12, knie: 24, kmin: 5, arm: 0, ellbogen: 0, sprung: 0, rumpf: 3 });
  BEWEGUNGEN.toiletteGestuetzt = {
    ansicht: 'seite', zyklus: 1.5, wandern: 12, deko: 'stuetzen', pose: function (p) {
      return mit(tippelLauf(p), { x: -20, a1: 18, e1: 40, a2: 88, e2: 22, kopf: 12 });
    }
  };
  // über den Eimer gebeugt, würgen
  BEWEGUNGEN.erbrechen = {
    ansicht: 'seite', zyklus: 2.4, deko: 'eimer', pose: function (p) {
      var w = Math.sin(Math.PI * stueck(p, 0.35, 0.6));
      return mit(STEHEN, { x: -26, t1: 34, k1: 50, t2: 26, k2: 48, rumpf: 52 + 12 * w, kopf: 18 - 12 * w,
        a1: 30, e1: -20, a2: 24, e2: -20, y: -2 * w });
    }
  };
  BEWEGUNGEN.traum = {
    ansicht: 'seite', zyklus: 3, deko: 'traum', pose: function () { return mit(LIEGEN, {}); }
  };
  // Hände als Trichter vor dem Mund, dreimal rufen; danach Hände runter, bis die Ehefrau telefoniert hat
  BEWEGUNGEN.ehefrauRufen = {
    ansicht: 'seite', zyklus: 3.2, deko: 'krankRufen', pose: function (p) {
      var m = Math.max(1 - weich(stueck(p, 0.45, 0.55)), weich(stueck(p, 0.9, 1)));
      var ruf = p < 0.45 ? Math.abs(Math.sin(Math.PI * p / 0.15)) : 0;
      return mit(SITZEN, { a1: 40 + 55 * m, e1: 30 + 80 * m, a2: 36 + 56 * m, e2: 30 + 82 * m, rumpf: -8 + 8 * ruf, kopf: -8 * ruf });
    }
  };

  // Flasche, Hand in der Mitte; winkel 0 = Hals nach oben (Grad, im Uhrzeigersinn)
  function flasche(g, pkt, winkel, o) {
    o = o || {};
    var f = el('g', { transform: 'translate(' + r(pkt.x) + ' ' + r(pkt.y) + ') rotate(' + r(winkel || 0) + ')' }, g);
    el('path', { d: 'M-3.2 7 L-3.2 -4 Q-3.2 -7 -1.4 -9 L-1.4 -14 L1.4 -14 L1.4 -9 Q3.2 -7 3.2 -4 L3.2 7 Z',
      fill: o.leer ? 'rgba(180,140,80,.35)' : '#8a5a19', stroke: '#c79a4a', 'stroke-width': 0.6 }, f);
    el('rect', { x: -3.2, y: -2, width: 6.4, height: 4.5, fill: '#f1f3f5' }, f);
    if (o.deckel !== false) el('rect', { x: -1.8, y: -15.6, width: 3.6, height: 1.8, rx: 0.5, fill: '#ffd43b' }, f);
    return f;
  }

  function schrift(g, x, y, s, o) {
    o = o || {};
    var e = el('text', { x: r(x), y: r(y), 'text-anchor': o.anker || 'middle', 'font-size': o.groesse || 11, 'font-weight': 700,
      fill: o.farbe || '#fff', opacity: o.opacity == null ? 1 : o.opacity }, g);
    e.textContent = s;
    return e;
  }

  function blase(g, x, y, s, o) {
    o = o || {};
    var b = s.length * (o.groesse || 10) * 0.55 + 12;
    var gg = el('g', { opacity: o.opacity == null ? 1 : o.opacity }, g);
    el('rect', { x: r(x - b / 2), y: r(y - 12), width: r(b), height: 17, rx: 8, fill: '#fff' }, gg);
    el('path', { d: 'M' + r(x + (o.spitze || -8)) + ' ' + r(y + 5) + ' l-4 7 l9 -7 Z', fill: '#fff' }, gg);
    schrift(gg, x, y + 1, s, { farbe: '#1b1f24', groesse: o.groesse || 10 });
  }

  function bierkasten(g, x, y, b, leer) {
    b = b || 30;
    if (!leer) for (var i = 0; i < 5; i++) el('rect', { x: r(x + 3 + i * (b - 6) / 4 - 1.2), y: y - 5, width: 2.4, height: 6, fill: '#8a5a19' }, g);
    el('rect', { x: x, y: y, width: b, height: 16, rx: 2, fill: '#c92a2a' }, g);
    el('rect', { x: x + b / 2 - 5, y: y + 3, width: 10, height: 3.5, rx: 1.7, fill: '#7a1c1c' }, g);
  }

  function tischSeite(g, x1, x2, y) {
    el('rect', { x: x1, y: y, width: x2 - x1, height: 4, fill: '#1f5fa8' }, g);
    el('line', { x1: x1 + 6, y1: y + 4, x2: x1 + 6, y2: BODEN, stroke: '#46505c', 'stroke-width': 3 }, g);
    el('line', { x1: x2 - 6, y1: y + 4, x2: x2 - 6, y2: BODEN, stroke: '#46505c', 'stroke-width': 3 }, g);
  }

  // Wasserglas, Hand in der Mitte; fuell 0…1
  function glas(g, pkt, winkel, fuell) {
    var f = el('g', { transform: 'translate(' + r(pkt.x) + ' ' + r(pkt.y) + ') rotate(' + r(winkel || 0) + ')' }, g);
    var o = 6 - 12 * (fuell == null ? 0.8 : fuell);
    if (o < 5.5) el('path', { d: 'M' + r(-3 + (o + 7) * 0.05) + ' ' + r(o) + ' L' + r(3 - (o + 7) * 0.05) + ' ' + r(o) + ' L2.7 6 L-2.7 6 Z', fill: '#74c0fc' }, f);
    el('path', { d: 'M-3.6 -7 L3.6 -7 L2.8 6.5 L-2.8 6.5 Z', fill: 'rgba(255,255,255,.18)', stroke: '#e9ecef', 'stroke-width': 0.8 }, f);
    return f;
  }

  function bett(D, sitzt) {
    var g = D.hinten, holz = '#9c6b3f';
    el('rect', { x: 20, y: 88, width: 8, height: BODEN - 88, rx: 2, fill: holz }, g);
    el('rect', { x: 166, y: 108, width: 7, height: BODEN - 108, rx: 2, fill: holz }, g);
    el('rect', { x: 26, y: 126, width: 142, height: 9, fill: holz }, g);
    el('rect', { x: 26, y: 117, width: 142, height: 10, rx: 3, fill: '#e9ecef' }, g);
    // Nachttisch mit Wasserflasche
    el('rect', { x: 177, y: 120, width: 19, height: BODEN - 120, rx: 1, fill: '#7f5539' }, g);
    el('rect', { x: 182, y: 100, width: 8, height: 20, rx: 2, fill: 'rgba(116,192,252,.55)', stroke: '#a5d8ff', 'stroke-width': 0.8 }, g);
    el('rect', { x: 184, y: 96, width: 4, height: 4, rx: 1, fill: '#1c7ed6' }, g);
    if (sitzt) el('ellipse', { cx: 46, cy: 98, rx: 7, ry: 16, fill: '#f8f9fa', transform: 'rotate(-14 46 98)' }, g);
    else el('ellipse', { cx: 46, cy: 112, rx: 17, ry: 6, fill: '#f8f9fa' }, g);
  }

  // Bettdecke von x bis zum Fußende, Höcker über den Füßen
  function decke(D, von, oben, fussX, atem) {
    var o = oben - 3 * (atem || 0);
    el('path', { d: 'M' + von + ' 124 L' + von + ' ' + r(o + 2) + ' Q' + r((von + fussX) / 2) + ' ' + r(o - 3) + ' ' + (fussX - 7) + ' ' + oben +
      ' Q' + fussX + ' ' + (oben - 9) + ' ' + (fussX + 7) + ' ' + oben + ' L166 ' + (oben + 5) + ' L166 124 Z', fill: '#4c6ef5' }, D.vorn);
    el('path', { d: 'M' + (von + 8) + ' ' + r(o + 8) + ' Q' + r((von + fussX) / 2) + ' ' + r(o + 4) + ' ' + (fussX - 4) + ' ' + (oben + 8),
      fill: 'none', stroke: '#748ffc', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, D.vorn);
  }

  // rote Schnupfnase vorn am Kopf (dreht beim Liegen mit)
  function nase(D, f) {
    var k = f.kipp || 0;
    el('circle', { cx: r(f.kopf.x + 7 * cos(k) - 1.5 * sin(k)), cy: r(f.kopf.y + 7 * sin(k) + 1.5 * cos(k)), r: 2.6, fill: '#ff6b6b' }, D.vorn);
  }

  // zweite Figur (Partner), hinter der Hauptfigur
  function nebenFigur(g, t, farbe, fern) {
    var stil = function (c, b) { return { d: '', fill: 'none', stroke: c, 'stroke-width': b, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }; };
    [['arm2', fern, 5], ['bein2', fern, 6], ['rumpf', farbe, 8], ['bein1', farbe, 6], ['arm1', farbe, 5]].forEach(function (s) {
      var o = stil(s[1], s[2]);
      o.d = pfad(t[s[0]]);
      el('path', o, g);
    });
    el('circle', { cx: r(t.kopf.x), cy: r(t.kopf.y), r: LAENGE.kopf, fill: farbe }, g);
    el('circle', { cx: r(t.kopf.x + 4.5), cy: r(t.kopf.y - 1), r: 2, fill: '#1b1f24' }, g);
  }

  function eimer(g, x) {
    el('path', { d: 'M' + (x + 3) + ' ' + (BODEN - 22) + ' Q' + (x + 13) + ' ' + (BODEN - 36) + ' ' + (x + 23) + ' ' + (BODEN - 22),
      fill: 'none', stroke: '#868e96', 'stroke-width': 1.5 }, g);
    el('path', { d: 'M' + x + ' ' + (BODEN - 22) + ' L' + (x + 26) + ' ' + (BODEN - 22) + ' L' + (x + 22) + ' ' + BODEN + ' L' + (x + 4) + ' ' + BODEN + ' Z',
      fill: '#adb5bd', stroke: '#868e96', 'stroke-width': 1 }, g);
    el('ellipse', { cx: x + 13, cy: BODEN - 22, rx: 13, ry: 2.5, fill: '#495057' }, g);
  }

  var DEKO = {
    stuetzen: function (D, f, p, n, lokal) {
      // WC-Tür kommt langsam näher
      var tx = Math.max(150, 214 - lokal * 13), g = D.hinten;
      el('rect', { x: r(tx), y: 62, width: 34, height: BODEN - 62, rx: 2, fill: '#6b4f3a', stroke: '#3d2c1f', 'stroke-width': 2 }, g);
      el('rect', { x: r(tx + 6), y: 70, width: 22, height: 14, rx: 3, fill: '#f8f9fa' }, g);
      schrift(g, tx + 17, 81, D.t('feierWC'), { farbe: '#1b1f24', groesse: 10 });
      el('circle', { cx: r(tx + 7), cy: 110, r: 2.2, fill: '#ced4da' }, g);
      // Partner läuft mit und hält von hinten
      var pt = seitPunkte(mit(stuetzLauf(A.mod(p + 0.5, 1)), { x: 14, a1: -50, e1: -30, a2: -20, e2: -30 }), 92);
      nebenFigur(g, pt, FARBE.partner, '#3fae86');
      nase(D, f);
      if (A.mod(lokal, 3) < 1.8) blase(D.vorn, 118, 40, D.t('grippeLangsam'), { groesse: 9, spitze: -14 });
    },
    eimer: function (D, f, p) {
      eimer(D.hinten, 98);
      nase(D, f);
      if (p > 0.42 && p < 0.68) {
        var q = stueck(p, 0.42, 0.68), k = f.kopf, mx = k.x + 4, my = k.y + 6;
        el('path', { d: 'M' + r(mx) + ' ' + r(my) + ' Q' + r(mx + 4) + ' ' + r(my + 14) + ' 111 ' + (BODEN - 22),
          fill: 'none', stroke: '#94d82d', 'stroke-width': r(3.5 - 2 * q), 'stroke-linecap': 'round', opacity: r(1 - 0.5 * q) }, D.vorn);
        schrift(D.vorn, 150, 72, D.t('grippeWuerg'), { groesse: 12, farbe: '#94d82d' });
      }
    },
    traum: function (D, f, p, n, lokal) {
      bett(D, false);
      decke(D, 64, 106, 136, welle(p));
      nase(D, f);
      var k = f.kopf, g = D.vorn;
      // Zz steigt auf
      for (var i = 0; i < 2; i++) {
        var q = A.mod(lokal / 2 + i / 2, 1);
        schrift(g, k.x - 6 - 4 * q, k.y - 12 - 22 * q, 'z', { groesse: 8 + 6 * q, farbe: '#a5d8ff', opacity: r(1 - q) });
      }
      // Gedankenblasen zur Traumwolke
      [[60, 96, 2.5], [68, 88, 3.5], [78, 79, 4.5]].forEach(function (c) { el('circle', { cx: c[0], cy: c[1], r: c[2], fill: '#f8f9fa' }, g); });
      var w = el('g', { opacity: 0.96 }, g);
      [[98, 60, 16], [122, 48, 18], [150, 48, 18], [174, 60, 15], [118, 70, 15], [148, 72, 16], [170, 74, 11], [96, 72, 10]].forEach(function (c) {
        el('circle', { cx: c[0], cy: c[1], r: c[2], fill: '#f8f9fa' }, w);
      });
      schrift(w, 136, 48, D.t('grippeErste'), { farbe: '#495057', groesse: 9 });
      el('line', { x1: 104, y1: 52, x2: 168, y2: 52, stroke: '#ced4da', 'stroke-width': 1 }, w);
      var z = stueck(p, 0.1, 0.4), name = D.t('grippeIch');
      schrift(w, 108, 68, '1.', { farbe: '#1b1f24', groesse: 12 });
      schrift(w, 120, 68, name.slice(0, Math.ceil(name.length * z)), { anker: 'start', farbe: '#c92a2a', groesse: 13 });
      if (p > 0.45) {
        var s = 1 + 0.15 * welle(lokal * 1.5);
        el('path', { d: 'M0 -6 L1.8 -1.9 L6 -1.9 L2.6 0.8 L3.8 5 L0 2.4 L-3.8 5 L-2.6 0.8 L-6 -1.9 L-1.8 -1.9 Z', fill: '#fab005',
          transform: 'translate(162 64) scale(' + r(s) + ')' }, w);
      }
    },
    krankLiegen: function (D, f, p, n) {
      bett(D, false);
      decke(D, 64, 106, 136, welle(p));
      nase(D, f);
      // Fieberthermometer im Mund
      var k = f.kopf;
      el('line', { x1: r(k.x + 2), y1: r(k.y - 6), x2: r(k.x + 11), y2: r(k.y - 17), stroke: '#f1f3f5', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, D.vorn);
      el('circle', { cx: r(k.x + 11), cy: r(k.y - 17), r: 1.8, fill: '#ff6b6b' }, D.vorn);
      schrift(D.vorn, k.x + 30, k.y - 20, '39,2°', { groesse: 9, farbe: '#ff8787' });
      if (n % 2 && p > 0.6 && p < 0.98) blase(D.vorn, 112, 66, D.t('grippeHatschi'), { groesse: 10, spitze: -52 });
    },
    krankWasser: function (D, f, p) {
      bett(D, true);
      decke(D, 58, 108, 104, 0);
      nase(D, f);
      var h = heben(p, 0.3, 0.72);
      glas(D.vorn, f.arm1[2], -100 * h, 1 - 0.9 * stueck(p, 0.35, 0.72));
      if (p > 0.76) schrift(D.vorn, f.kopf.x + 26, f.kopf.y - 12, D.t('grippeAhh'), { groesse: 10, farbe: '#74c0fc' });
    },
    krankTablette: function (D, f, p) {
      bett(D, true);
      decke(D, 58, 108, 104, 0);
      nase(D, f);
      // Tablettenschachtel auf der Decke
      el('rect', { x: 112, y: 99, width: 16, height: 9, rx: 1.5, fill: '#f8f9fa', stroke: '#ced4da', 'stroke-width': 0.8 }, D.vorn);
      el('rect', { x: 118, y: 100.5, width: 4, height: 6, fill: '#ff6b6b' }, D.vorn);
      el('rect', { x: 116, y: 102, width: 8, height: 3, fill: '#ff6b6b' }, D.vorn);
      var h = f.arm1[2];
      if (p < 0.22) el('circle', { cx: r(h.x + 1), cy: r(h.y - 3), r: 2.2, fill: '#fff' }, D.vorn);
      if (p < 0.42) glas(D.hinten, { x: 186, y: 113 }, 0, 0.9);
      else {
        var hB = heben(stueck(p, 0.45, 1), 0.3, 0.7);
        glas(D.vorn, h, -100 * hB, 0.9 - 0.6 * stueck(p, 0.6, 0.85));
      }
      if (p > 0.86) blase(D.vorn, 112, 50, D.t('grippeSchluck'), { groesse: 9, spitze: -40 });
    },
    krankRufen: function (D, f, p, n, lokal) {
      // Tür an der Rückwand: geht auf, die Ehefrau ruft Mutti an
      var g = D.hinten, auf = p > 0.45 || p < 0.02 && n > 0 ? 1 : 0;
      el('rect', { x: 134, y: 52, width: 28, height: 66, fill: auf ? '#1b1f24' : '#8d5b3a', stroke: '#5c3b22', 'stroke-width': 1.5 }, g);
      if (auf) {
        el('path', { d: 'M134 52 L144 58 L144 118 L134 118 Z', fill: '#8d5b3a' }, g);
        el('path', { d: 'M146 118 L162 118 L162 64 Z', fill: '#ffe066', opacity: 0.18 }, g);
      } else el('circle', { cx: 157, cy: 88, r: 1.8, fill: '#ffd43b' }, g);
      bett(D, true);
      decke(D, 58, 108, 104, 0);
      nase(D, f);
      if (p < 0.45) {
        var s = A.mod(p / 0.15, 1), h = f.arm1[2];
        [0, 1, 2].forEach(function (i) {
          var rr = 6 + i * 5 + 4 * s;
          el('path', { d: 'M' + r(h.x + rr * 0.7) + ' ' + r(h.y - rr * 0.7) + ' Q' + r(h.x + rr * 1.05) + ' ' + r(h.y) + ' ' + r(h.x + rr * 0.7) + ' ' + r(h.y + rr * 0.7),
            fill: 'none', stroke: '#ffd43b', 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: r(1 - (i + s) / 3.2) }, D.vorn);
        });
        blase(D.vorn, 96, 44, D.t('grippeSchatz'), { groesse: 11, spitze: -34 });
      } else if (p < 0.72) {
        blase(D.vorn, 140, 40, D.t('grippeAnruf'), { groesse: 9, spitze: 4 });
      } else {
        // Telefon klingelt bei Mutti
        var w = 1.5 * welle(lokal * 3);
        el('rect', { x: r(143 + w), y: 72, width: 10, height: 18, rx: 2.5, fill: '#343a40', stroke: '#adb5bd', 'stroke-width': 1 }, D.vorn);
        el('rect', { x: r(145 + w), y: 75, width: 6, height: 9, fill: '#74c0fc' }, D.vorn);
        [-1, 1].forEach(function (sd) {
          el('path', { d: 'M' + (148 + sd * 9) + ' 74 Q' + (148 + sd * 12) + ' 81 ' + (148 + sd * 9) + ' 88', fill: 'none', stroke: '#ffd43b', 'stroke-width': 1.5, 'stroke-linecap': 'round' }, D.vorn);
        });
        schrift(D.vorn, 148, 102, D.t('grippeMutti'), { groesse: 9 });
        blase(D.vorn, 120, 40, D.t('grippeSuppe'), { groesse: 9, spitze: -44 });
      }
    },
    curls: function (D, f) {
      flasche(D.hinten, f.arm2[2], 0);
      flasche(D.vorn, f.arm1[2], 0);
    },
    oeffnen: function (D, f, p) {
      var h = f.arm1[2];
      var auf = p > 0.6;
      flasche(D.vorn, h, 0, { deckel: !auf });
      var hebel = Math.sin(Math.PI * stueck(p, 0.3, 0.6));
      el('rect', { x: r(h.x - 1), y: r(h.y - 17), width: 12, height: 3, rx: 1.5, fill: '#adb5bd',
        transform: 'rotate(' + r(-25 * hebel) + ' ' + r(h.x) + ' ' + r(h.y - 15.5) + ')' }, D.vorn);
      if (auf) {
        var q = stueck(p, 0.6, 0.95);
        el('rect', { x: r(h.x - 1.8 + 30 * q), y: r(h.y - 16 - 50 * q + 55 * q * q), width: 3.6, height: 1.8, fill: '#ffd43b',
          transform: 'rotate(' + r(720 * q) + ' ' + r(h.x + 30 * q) + ' ' + r(h.y - 15 - 50 * q + 55 * q * q) + ')' }, D.vorn);
        schrift(D.vorn, h.x + 26, h.y - 34, D.t('feierPlopp'), { groesse: 12, farbe: '#ffd43b', opacity: 1 - q * 0.6 });
      }
    },
    trinken: function (D, f, p) {
      var h = heben(p, 0.3, 0.72);
      flasche(D.vorn, f.arm1[2], -130 * h, { deckel: false });
      if (p < 0.3) blase(D.vorn, f.kopf.x + 30, f.kopf.y - 16, D.t('feierProst'), { opacity: 1 - p / 0.3 * 0.3 });
    },
    holen: function (D, f, p, n, lokal, st) {
      var kx = 214 - lokal * 44;
      var neu = kx < f.arm1[2].x - 10;
      flasche(D.vorn, f.arm1[2], 0, { leer: !neu, deckel: neu });
      bierkasten(D.hinten, kx, BODEN - 16, 30);
      if (neu && kx > -40) blase(D.vorn, f.kopf.x + 22, f.kopf.y - 18, D.t('feierNachschub'));
    },
    tafel: function (D, f, p, n) {
      var g = D.hinten;
      el('line', { x1: 120, y1: 100, x2: 112, y2: BODEN, stroke: '#868e96', 'stroke-width': 2.5 }, g);
      el('line', { x1: 170, y1: 100, x2: 178, y2: BODEN, stroke: '#868e96', 'stroke-width': 2.5 }, g);
      el('rect', { x: 104, y: 26, width: 82, height: 78, rx: 3, fill: '#f8f9fa', stroke: '#868e96', 'stroke-width': 2 }, g);
      schrift(g, 145, 40, D.t('feierAufstellung'), { farbe: '#1b1f24', groesse: 10 });
      var folgen = [['A', 'B', 'C', 'D', 'E'], ['B', 'A', 'C', 'D', 'E'], ['C', 'A', 'B', 'E', 'D'], ['B', 'C', 'A', 'E', 'D']];
      var reihe = folgen[n % folgen.length];
      var farben = { A: '#e8590c', B: '#1c7ed6', C: '#2f9e44', D: '#ae3ec9', E: '#f59f00' };
      reihe.forEach(function (name, i) {
        var y = 53 + i * 11;
        schrift(g, 116, y, (i + 1) + '.', { farbe: '#495057', groesse: 9 });
        el('circle', { cx: 130, cy: y - 3, r: 4, fill: farben[name] }, g);
        el('line', { x1: 138, y1: y - 3, x2: 138 + 30 + 8 * ((name.charCodeAt(0) * 7) % 3), y2: y - 3, stroke: '#adb5bd', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
      });
      var zeichen = n % folgen.length === folgen.length - 1 && p > 0.5 ? '!' : '?';
      el('circle', { cx: r(f.kopf.x + 14), cy: r(f.kopf.y - 22), r: 9, fill: '#fff', opacity: 0.9 }, D.vorn);
      el('circle', { cx: r(f.kopf.x + 7), cy: r(f.kopf.y - 11), r: 2.5, fill: '#fff', opacity: 0.9 }, D.vorn);
      schrift(D.vorn, f.kopf.x + 14, f.kopf.y - 18, zeichen, { farbe: '#1b1f24', groesse: 12 });
    },
    klo: function (D, f, p, n, lokal, st) {
      var g = D.hinten, frei = lokal > st.dauer - 1.3;
      el('rect', { x: 134, y: 50, width: 46, height: BODEN - 50, rx: 2, fill: '#6b4f3a', stroke: '#3d2c1f', 'stroke-width': 2 }, g);
      el('circle', { cx: 141, cy: 104, r: 2.4, fill: '#ced4da' }, g);
      el('rect', { x: 145, y: 60, width: 24, height: 16, rx: 3, fill: '#f8f9fa' }, g);
      schrift(g, 157, 72, D.t('feierWC'), { farbe: '#1b1f24', groesse: 11 });
      el('rect', { x: 140, y: 84, width: 34, height: 11, rx: 5.5, fill: frei ? '#2f9e44' : '#e03131' }, g);
      schrift(g, 157, 92.5, D.t(frei ? 'feierFrei' : 'feierBesetzt'), { groesse: 7 });
    },
    santa: function (D, f, p, n, lokal) {
      var ein = Math.min(1, lokal / 1.6);
      var sx = 236 - 86 * weich(ein);
      var geht = ein < 1;
      var bob = geht ? Math.abs(Math.sin(lokal * 7)) * 2 : 0;
      var g = el('g', { transform: 'translate(' + r(sx) + ' ' + r(-bob) + ')' }, D.hinten);
      el('circle', { cx: 15, cy: BODEN - 46, r: 15, fill: '#8d6e63' }, g);                   // Sack
      el('rect', { x: -10, y: BODEN - 14, width: 8, height: 14, rx: 2, fill: '#212529' }, g); // Stiefel
      el('rect', { x: 2, y: BODEN - 14, width: 8, height: 14, rx: 2, fill: '#212529' }, g);
      el('ellipse', { cx: 0, cy: BODEN - 34, rx: 15, ry: 22, fill: '#e03131' }, g);           // Mantel
      el('rect', { x: -15, y: BODEN - 32, width: 30, height: 4, fill: '#212529' }, g);         // Gürtel
      el('rect', { x: -3, y: BODEN - 33, width: 6, height: 6, fill: '#ffd43b' }, g);
      el('circle', { cx: 0, cy: BODEN - 64, r: 8, fill: '#f1c27d' }, g);                       // Gesicht
      el('path', { d: 'M-9 ' + (BODEN - 62) + ' Q0 ' + (BODEN - 38) + ' 9 ' + (BODEN - 62) + ' Q0 ' + (BODEN - 55) + ' -9 ' + (BODEN - 62) + ' Z', fill: '#f8f9fa' }, g); // Bart
      el('circle', { cx: -3, cy: BODEN - 66, r: 1.2, fill: '#212529' }, g);
      el('circle', { cx: 3, cy: BODEN - 66, r: 1.2, fill: '#212529' }, g);
      el('path', { d: 'M-9 ' + (BODEN - 70) + ' L12 ' + (BODEN - 86) + ' L9 ' + (BODEN - 70) + ' Z', fill: '#e03131' }, g); // Mütze
      el('rect', { x: -10, y: BODEN - 72, width: 20, height: 4, rx: 2, fill: '#f8f9fa' }, g);
      el('circle', { cx: 12, cy: BODEN - 86, r: 3, fill: '#f8f9fa' }, g);
      if (!geht) blase(D.vorn, sx - 6, BODEN - 98, D.t('feierHoho'), { opacity: p < 0.6 ? 1 : 0.55, spitze: 6 });
    },
    bauch: function (D, f, p, n, lokal, st) {
      var huefte = f.rumpf[0], schulter = f.rumpf[1];
      var mx = huefte.x + 0.38 * (schulter.x - huefte.x), my = huefte.y + 0.38 * (schulter.y - huefte.y);
      var wachs = Math.min(1, lokal / st.dauer);
      var rb = 4 + 5 * wachs + 1.2 * welle(p);
      el('ellipse', { cx: r(mx + rb * 0.7), cy: r(my), rx: r(rb), ry: r(rb * 1.25), fill: FARBE.nah }, D.hinten);
      var g = D.vorn;
      schrift(g, 100, 36, D.t('feierPizzaPlatz'), { groesse: 9 });
      el('rect', { x: 50, y: 40, width: 100, height: 7, rx: 3.5, fill: '#46505c' }, g);
      el('rect', { x: 50, y: 40, width: r(100 * wachs), height: 7, rx: 3.5, fill: '#ffd43b' }, g);
      schrift(g, 155, 46.5, Math.round(100 * wachs) + '%', { anker: 'start', groesse: 9 });
    },
    pizza: function (D, f, p, n) {
      var g = D.hinten;
      tischSeite(g, 112, 190, 104);
      var cx = 152, cy = 100, rx = 26, ry = 6.5;
      var genommen = n % 8 + (p > 0.12 ? 1 : 0);
      var rest = 8 - genommen;
      el('ellipse', { cx: cx, cy: cy + 1.5, rx: rx + 3, ry: ry + 1.5, fill: '#dee2e6' }, g); // Teller
      for (var k = 0; k < rest; k++) {
        var a1 = rad(k * 45), a2 = rad((k + 1) * 45);
        el('path', { d: 'M' + cx + ' ' + cy + ' L' + r(cx + rx * Math.cos(a1)) + ' ' + r(cy + ry * Math.sin(a1)) +
          ' A' + rx + ' ' + ry + ' 0 0 1 ' + r(cx + rx * Math.cos(a2)) + ' ' + r(cy + ry * Math.sin(a2)) + ' Z',
          fill: '#ffd166', stroke: '#e09f3e', 'stroke-width': 1 }, g);
      }
      if (p > 0.12 && p < 0.92) {
        var h = f.arm1[2];
        var s = el('g', { transform: 'translate(' + r(h.x) + ' ' + r(h.y) + ') rotate(' + r(-30 * heben(p, 0.3, 0.7)) + ')' }, D.vorn);
        el('path', { d: 'M-2 -4 L-14 -1 L-2 4 Z', fill: '#ffd166', stroke: '#e09f3e', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, s);
        el('circle', { cx: -6, cy: 0, r: 1.3, fill: '#c92a2a' }, s);
      }
      if (p > 0.45 && p < 0.75) blase(D.vorn, f.kopf.x + 4, f.kopf.y - 22, D.t('feierLecker'), { spitze: -6 });
    },
    kasten: function (D, f) {
      var h1 = f.arm1[2], h2 = f.arm2[2];
      var mx = (h1.x + h2.x) / 2, y = Math.min(h1.y, h2.y);
      bierkasten(D.vorn, mx - 20, y - 6, 40);
    },
    dart: function (D, f, p, n) {
      var g = D.hinten, bx = 176, by = 66;
      el('rect', { x: 192, y: 10, width: 8, height: BODEN - 10, fill: '#46505c' }, g);
      [[15, '#212529'], [12, '#f1f3f5'], [9, '#2f9e44'], [6, '#e03131'], [2.5, '#2f9e44']].forEach(function (k) {
        el('ellipse', { cx: bx + 12, cy: by, rx: k[0] * 0.35, ry: k[0], fill: k[1] }, g);
      });
      var ziele = [[0, 0], [0, -6], [0, 5]];
      function pfeil(x, y, w) {
        var e = el('g', { transform: 'translate(' + r(x) + ' ' + r(y) + ') rotate(' + r(w) + ')' }, D.vorn);
        el('line', { x1: -12, y1: 0, x2: 0, y2: 0, stroke: '#ced4da', 'stroke-width': 1.6 }, e);
        el('path', { d: 'M-12 0 l-3 -3 l0 6 Z', fill: '#e8590c' }, e);
      }
      var anzahl = n % 3; // schon steckende Pfeile
      for (var i = 0; i < anzahl; i++) pfeil(bx + 10, by + ziele[i][1], 0);
      var h = f.arm1[2], z = ziele[anzahl];
      if (p < 0.47) pfeil(h.x + 8, h.y - 2, -10);
      else {
        var q = stueck(p, 0.47, 0.62);
        var x = h.x + 8 + (bx + 10 - h.x - 8) * q, y = (h.y - 2) + (by + z[1] - h.y + 2) * q - 14 * Math.sin(Math.PI * q);
        pfeil(x, y, (q < 1 ? -10 + 20 * q : 0));
      }
      if (anzahl === 2 && p > 0.65) blase(D.vorn, 140, 22, '180!', { groesse: 12, spitze: 10 });
    },
    pong: function (D, f, p, n) {
      var g = D.hinten, ty = 106;
      tischSeite(g, 84, 192, ty);
      el('line', { x1: 138, y1: ty - 8, x2: 138, y2: ty, stroke: '#e9eef5', 'stroke-width': 2 }, g);
      var becher = [156, 168, 180];
      var ziel = n % 3;
      becher.forEach(function (x, i) {
        var weg = i < ziel || (i === ziel && p > 0.85);
        el('path', { d: 'M' + (x - 5) + ' ' + (ty - 13) + ' L' + (x + 5) + ' ' + (ty - 13) + ' L' + (x + 3.5) + ' ' + ty + ' L' + (x - 3.5) + ' ' + ty + ' Z',
          fill: '#e03131', opacity: weg ? 0.25 : 1 }, g);
        el('rect', { x: x - 5.5, y: ty - 14, width: 11, height: 2, fill: '#f8f9fa', opacity: weg ? 0.25 : 1 }, g);
      });
      var h = f.arm1[2], zx = becher[ziel], zy = ty - 15;
      var ball;
      if (p < 0.4) ball = { x: h.x + 2, y: h.y - 3 };
      else if (p < 0.82) {
        var q = stueck(p, 0.4, 0.82);
        ball = { x: h.x + (zx - h.x) * q, y: h.y - 3 + (zy - h.y + 3) * q - 70 * Math.sin(Math.PI * q) * (1 - 0.15 * q) };
      }
      if (ball) el('circle', { cx: r(ball.x), cy: r(ball.y), r: 2.4, fill: '#fff' }, D.vorn);
      if (p > 0.82) blase(D.vorn, zx - 10, zy - 20, D.t('feierTreffer'), { spitze: 6 });
    },
    tragen: function (D, f, p, n, lokal) {
      // Taxi-Schild kommt näher
      var tx = 214 - lokal * 30;
      if (tx > -30) {
        el('line', { x1: tx + 12, y1: 62, x2: tx + 12, y2: BODEN, stroke: '#868e96', 'stroke-width': 2.5 }, D.hinten);
        el('rect', { x: tx, y: 50, width: 26, height: 13, rx: 2, fill: '#ffd43b' }, D.hinten);
        schrift(D.hinten, tx + 13, 60, 'TAXI', { farbe: '#1b1f24', groesse: 8 });
      }
      // Getragener über der Schulter: Oberkörper und Kopf hängen hinten herunter, Beine vorn (vom Arm gehalten)
      var sh = f.rumpf[1], wipp = 1.5 * welle(p * 2);
      var gh = el('g', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', stroke: FARBE.partner }, D.hinten);
      var hx = sh.x - 3, hy = sh.y - 7;
      var bx = sh.x - 22, by = sh.y + 9 + wipp;           // Schultern des Getragenen
      el('path', { d: 'M' + r(hx) + ' ' + r(hy) + ' L' + r(bx) + ' ' + r(by), 'stroke-width': 7 }, gh);
      el('path', { d: 'M' + r(bx + 1) + ' ' + r(by - 1) + ' L' + r(bx - 1 + wipp) + ' ' + r(by + 18), 'stroke-width': 4.5 }, gh);
      el('path', { d: 'M' + r(bx + 3) + ' ' + r(by - 2) + ' L' + r(bx + 4 - wipp) + ' ' + r(by + 16), 'stroke-width': 4.5 }, gh);
      el('circle', { cx: r(bx - 5), cy: r(by + 8), r: 7, fill: FARBE.partner, stroke: 'none' }, D.hinten);
      var gv = el('g', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', stroke: FARBE.partner }, D.vorn);
      el('path', { d: 'M' + r(hx) + ' ' + r(hy) + ' L' + r(sh.x + 18) + ' ' + r(sh.y - 5 - wipp) + ' L' + r(sh.x + 21) + ' ' + r(sh.y + 12 - wipp), 'stroke-width': 5.5 }, gv);
      el('path', { d: 'M' + r(hx) + ' ' + r(hy) + ' L' + r(sh.x + 15) + ' ' + r(sh.y - 8 + wipp) + ' L' + r(sh.x + 16) + ' ' + r(sh.y + 9 + wipp), 'stroke-width': 5.5 }, gv);
      var hoch = A.mod(lokal * 0.8, 1), hoch2 = A.mod(hoch + 0.5, 1);
      schrift(D.vorn, bx - 14 - 4 * hoch, by - 8 - 16 * hoch, 'Z', { groesse: 9 + 4 * hoch, farbe: '#a5d8ff', opacity: 1 - hoch * 0.7 });
      schrift(D.vorn, bx - 14 - 4 * hoch2, by - 8 - 16 * hoch2, 'z', { groesse: 8, farbe: '#a5d8ff', opacity: 1 - hoch2 * 0.7 });
    },
    stapel: function (D, f, p, n) {
      var SX = 99, anzahl = 1 + (n % 5) + (p >= 0.5 ? 1 : 0);
      for (var i = 0; i < anzahl; i++) bierkasten(D.hinten, SX, BODEN - 16 - i * 17, 28, true);
      if (p < 0.5) {
        var h = f.arm1[2];
        bierkasten(D.vorn, h.x - 14, h.y - 8, 28, true);
      }
    },
    lipper: function (D, f, p, n, lokal) {
      var g = D.hinten;
      // Schild „Lippe“
      el('line', { x1: 152, y1: 58, x2: 152, y2: BODEN, stroke: '#868e96', 'stroke-width': 3 }, g);
      el('rect', { x: 124, y: 44, width: 56, height: 18, rx: 3, fill: '#2b8a3e', stroke: '#f8f9fa', 'stroke-width': 1.5 }, g);
      schrift(g, 152, 57, 'Lippe', { groesse: 11 });
      // leerer Bierkasten, rot durchgestrichen
      bierkasten(g, 134, BODEN - 16, 36, true);
      el('path', { d: 'M130 ' + (BODEN - 22) + ' L174 ' + (BODEN + 2) + ' M174 ' + (BODEN - 22) + ' L130 ' + (BODEN + 2), stroke: '#ff6b6b', 'stroke-width': 3, 'stroke-linecap': 'round' }, D.vorn);
      // Ärger über dem Kopf
      var k = f.kopf, w = 2 * welle(p * 2);
      el('path', { d: 'M' + r(k.x - 16) + ' ' + r(k.y - 12 + w) + ' l4 -4 l2 5 l4 -4 M' + r(k.x + 8) + ' ' + r(k.y - 15 - w) + ' l4 -4 l2 5 l4 -4',
        stroke: '#ff6b6b', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, D.vorn);
      blase(D.vorn, 112, 38, D.t('feierKeinBier'), { groesse: 8, spitze: -40, opacity: A.mod(lokal, 2) < 1.4 ? 1 : 0.6 });
    },
    feuerwerk: function (D, f, p, n, lokal) {
      [[46, 44, '#ffd43b', 0], [152, 38, '#ff6b6b', 0.45], [104, 26, '#74c0fc', 0.75]].forEach(function (b) {
        var q = A.mod(lokal / 1.6 + b[3], 1), rr = 4 + 18 * q;
        for (var i = 0; i < 10; i++) {
          var w = i * Math.PI / 5;
          el('line', { x1: r(b[0] + Math.cos(w) * rr * 0.5), y1: r(b[1] + Math.sin(w) * rr * 0.5), x2: r(b[0] + Math.cos(w) * rr), y2: r(b[1] + Math.sin(w) * rr),
            stroke: b[2], 'stroke-width': 1.8, 'stroke-linecap': 'round', opacity: r(1 - q) }, D.hinten);
        }
      });
      flasche(D.vorn, f.arm2[2], 15 * welle(p), { deckel: false });
      blase(D.vorn, 64, 36, D.t('feierMitternacht'), { groesse: 9, spitze: 20, opacity: p < 0.7 ? 1 : 0.7 });
    },
    linie: function (D, f, p, n) {
      el('line', { x1: 8, y1: BODEN - 1, x2: 192, y2: BODEN - 1, stroke: '#f8f9fa', 'stroke-width': 2.5 }, D.hinten);
      if (A.mod(n, 3) < 1.5) blase(D.vorn, f.kopf.x + 26, f.kopf.y - 18, D.t('feierGerade'), { groesse: 9 });
    },
    tischRollen: function (D, f) {
      var h = f.arm1[2], x = h.x + 2, oben = BODEN - 80;
      var g = D.vorn;
      el('rect', { x: r(x), y: oben, width: 5, height: 66, rx: 1, fill: '#1f5fa8', stroke: '#e9eef5', 'stroke-width': 1 }, g);
      el('rect', { x: r(x + 7), y: oben, width: 5, height: 66, rx: 1, fill: '#1f5fa8', stroke: '#e9eef5', 'stroke-width': 1 }, g);
      el('line', { x1: r(x - 4), y1: BODEN - 10, x2: r(x + 16), y2: BODEN - 10, stroke: '#868e96', 'stroke-width': 3 }, g);
      el('line', { x1: r(x + 6), y1: oben + 66, x2: r(x + 6), y2: BODEN - 10, stroke: '#868e96', 'stroke-width': 3 }, g);
      el('circle', { cx: r(x - 3), cy: BODEN - 4, r: 4, fill: '#212529', stroke: '#868e96', 'stroke-width': 1.5 }, g);
      el('circle', { cx: r(x + 15), cy: BODEN - 4, r: 4, fill: '#212529', stroke: '#868e96', 'stroke-width': 1.5 }, g);
    },
    nacht: function (D, f, p, n, lokal) {
      var g = D.hinten;
      el('circle', { cx: 168, cy: 44, r: 11, fill: '#ffe066' }, g);
      el('circle', { cx: 174, cy: 40, r: 10, fill: '#2a3138' }, g);
      [[30, 40], [70, 30], [118, 46], [140, 24], [98, 58], [46, 64]].forEach(function (st, i) {
        el('circle', { cx: st[0], cy: st[1], r: 1.4, fill: '#fff', opacity: r(0.4 + 0.6 * Math.abs(Math.sin(lokal * 2 + i))) }, g);
      });
      // Halle bleibt zurück, Licht aus
      var hx = 30 - lokal * 30;
      if (hx > -80) {
        el('path', { d: 'M' + r(hx) + ' ' + BODEN + ' L' + r(hx) + ' 96 L' + r(hx + 30) + ' 80 L' + r(hx + 60) + ' 96 L' + r(hx + 60) + ' ' + BODEN + ' Z', fill: '#495057' }, g);
        el('rect', { x: r(hx + 22), y: 122, width: 16, height: 30, fill: '#343a40' }, g);
        el('rect', { x: r(hx + 8), y: 102, width: 10, height: 9, fill: lokal < 1 ? '#ffe066' : '#212529' }, g);
        el('rect', { x: r(hx + 42), y: 102, width: 10, height: 9, fill: lokal < 1 ? '#ffe066' : '#212529' }, g);
      }
      if (lokal > 1 && lokal < 3.5) blase(D.vorn, f.kopf.x + 24, f.kopf.y - 18, D.t('feierGuteNacht'), { groesse: 9 });
    },
    buchse: function (D, f, p, n) {
      var g = D.hinten, oben = 52;
      el('line', { x1: 120, y1: oben + 84, x2: 112, y2: BODEN, stroke: '#868e96', 'stroke-width': 2.5 }, g);
      el('line', { x1: 170, y1: oben + 84, x2: 178, y2: BODEN, stroke: '#868e96', 'stroke-width': 2.5 }, g);
      el('rect', { x: 104, y: oben, width: 82, height: 88, rx: 3, fill: '#f8f9fa', stroke: '#868e96', 'stroke-width': 2 }, g);
      schrift(g, 145, oben + 12, D.t('feierAufstellung'), { farbe: '#1b1f24', groesse: 9 });
      var farben = ['#e8590c', '#1c7ed6', '#2f9e44', '#ae3ec9', '#f59f00'];
      farben.forEach(function (fa, i) {
        var y = oben + 24 + i * 10.5;
        schrift(g, 115, y, (i + 1) + '.', { farbe: '#495057', groesse: 8 });
        el('circle', { cx: 127, cy: y - 3, r: 3.5, fill: fa }, g);
        el('line', { x1: 134, y1: y - 3, x2: 160 + 6 * (i % 2), y2: y - 3, stroke: '#adb5bd', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
      });
      // Zeile 6: „Buchse“ wird eingetragen, durchgestrichen, wieder eingetragen …
      var y5 = oben + 79, name = D.t('feierBuchse');
      var zeichen = Math.round(name.length * stueck(p, 0.05, 0.4));
      schrift(g, 115, y5, '6.', { farbe: '#495057', groesse: 8 });
      schrift(g, 124, y5, name.slice(0, zeichen), { anker: 'start', farbe: '#c92a2a', groesse: 9 });
      if (p > 0.6) {
        var q = stueck(p, 0.6, 0.75);
        el('line', { x1: 122, y1: y5 - 3, x2: r(122 + 38 * q), y2: y5 - 3, stroke: '#1b1f24', 'stroke-width': 1.6 }, g);
      }
      if (p > 0.8) schrift(g, 168, y5 + 1, '?', { farbe: '#c92a2a', groesse: 11 });
      blase(D.vorn, 118, 40, D.t('feierBuchseSagt'), { groesse: 8, spitze: 66, opacity: p < 0.55 ? 1 : 0.5 });
      schrift(D.vorn, f.kopf.x + 2, f.kopf.y - 14, p > 0.8 ? '?' : (p > 0.6 ? '!' : ''), { groesse: 12, farbe: '#ffd43b' });
    }
  };

  // ───────── Figur zeichnen ─────────

  function seitPunkte(pose, mitteX) {
    var hueftY = 0; // vorläufig, Boden wird unten angepasst
    var hx = mitteX + (pose.x || 0);
    var sh = { x: hx + sin(pose.rumpf) * LAENGE.rumpf, y: hueftY - cos(pose.rumpf) * LAENGE.rumpf };
    var kopf = { x: sh.x + sin(pose.rumpf + pose.kopf) * 12, y: sh.y - cos(pose.rumpf + pose.kopf) * 12 };
    function arm(a, e) {
      var ell = { x: sh.x + sin(a) * LAENGE.oa, y: sh.y + cos(a) * LAENGE.oa };
      var hand = { x: ell.x + sin(a + e) * LAENGE.ua, y: ell.y + cos(a + e) * LAENGE.ua };
      return [sh, ell, hand];
    }
    function bein(tt, k) {
      var h = { x: hx, y: hueftY };
      var knie = { x: hx + sin(tt) * LAENGE.ob, y: hueftY + cos(tt) * LAENGE.ob };
      var fuss = { x: knie.x + sin(tt - k) * LAENGE.ub, y: knie.y + cos(tt - k) * LAENGE.ub };
      var spitze = { x: fuss.x + 7 * cos(tt - k), y: fuss.y - 7 * sin(tt - k) * 0.25 };
      return [h, knie, fuss, spitze];
    }
    var b1 = bein(pose.t1, pose.k1), b2 = bein(pose.t2, pose.k2);
    var teile = { arm1: arm(pose.a1, pose.e1), arm2: arm(pose.a2, pose.e2), bein1: b1, bein2: b2,
      rumpf: [{ x: hx, y: hueftY }, sh], kopf: kopf };
    if (pose.kipp) dreheTeile(teile, hx, hueftY, pose.kipp);
    // Tiefster Punkt (Fuß oder Knie) steht auf dem Boden – oder die Hüfte liegt auf huefteY (Bett)
    var tief = Math.max(b1[1].y, b1[2].y, b2[1].y, b2[2].y);
    var dy = (pose.huefteY != null ? pose.huefteY - hueftY : BODEN - 3 - tief) - (pose.y || 0);
    verschiebe(teile, dy);
    teile.kipp = pose.kipp || 0;
    return teile;
  }

  function vornPunkte(pose, mitteX) {
    var hx = mitteX + (pose.x || 0) + (pose.huefte || 0);
    var hueftY = 0;
    var dreh = Math.abs(pose.dreh || 0);
    var schulterBreite = 12 * (1 - 0.35 * dreh);
    var sm = { x: hx + sin(pose.rumpf) * LAENGE.rumpf + 3 * (pose.dreh || 0) - (pose.huefte || 0) * 0.6, y: hueftY - cos(pose.rumpf) * LAENGE.rumpf + (pose.schulter || 0) };
    var shL = { x: sm.x - schulterBreite, y: sm.y }, shR = { x: sm.x + schulterBreite, y: sm.y };
    var kopf = { x: sm.x + sin(pose.rumpf) * 12, y: sm.y - 12 - (pose.schulter || 0) * 0.5 };
    function arm(sh, a, e, seite) {
      // seite −1 = links im Bild (nach außen = −x)
      var ell = { x: sh.x + seite * sin(a) * LAENGE.oa, y: sh.y + cos(a) * LAENGE.oa };
      var hand = { x: ell.x + seite * sin(a + e) * LAENGE.ua, y: ell.y + cos(a + e) * LAENGE.ua };
      return [sh, ell, hand];
    }
    var faktor = 1 - 0.22 * (pose.beuge || 0);
    function bein(b, k, seite) {
      var h = { x: hx + seite * 6, y: hueftY };
      var knie = { x: h.x + seite * sin(b) * LAENGE.ob * faktor, y: h.y + cos(b) * LAENGE.ob * faktor };
      var fuss = { x: knie.x + seite * sin(b + k) * LAENGE.ub * faktor, y: knie.y + cos(b + k) * LAENGE.ub * faktor };
      var spitze = { x: fuss.x + seite * 5, y: fuss.y };
      return [h, knie, fuss, spitze];
    }
    var bL = bein(pose.bL, pose.kL, -1), bR = bein(pose.bR, pose.kR, 1);
    var tief = Math.max(bL[2].y, bR[2].y);
    var dy = BODEN - 3 - tief - (pose.y || 0);
    var teile = {
      arm1: arm(shL, pose.aL, pose.eL, -1), arm2: arm(shR, pose.aR, pose.eR, 1), bein1: bL, bein2: bR,
      rumpf: [{ x: hx, y: hueftY }, sm], schultern: [shL, shR], huefte: [bL[0], bR[0]], kopf: kopf, blick: pose.kopf || 0
    };
    verschiebe(teile, dy);
    return teile;
  }

  function dreheTeile(teile, cx, cy, grad) {
    var c = cos(grad), s = sin(grad), erledigt = [];
    Object.keys(teile).forEach(function (k) {
      [].concat(teile[k]).forEach(function (p) {
        if (!p || typeof p !== 'object' || erledigt.indexOf(p) >= 0) return;
        erledigt.push(p);
        var dx = p.x - cx, dy = p.y - cy;
        p.x = cx + dx * c - dy * s;
        p.y = cy + dx * s + dy * c;
      });
    });
  }

  // Gemeinsame Punkte (Schulter, Hüfte) stecken in mehreren Teilen – jeden Punkt nur einmal verschieben.
  function verschiebe(teile, dy) {
    var erledigt = [];
    function schiebe(p) {
      if (!p || typeof p !== 'object' || erledigt.indexOf(p) >= 0) return;
      erledigt.push(p);
      p.y += dy;
    }
    Object.keys(teile).forEach(function (k) {
      var v = teile[k];
      if (Array.isArray(v)) v.forEach(schiebe);
      else schiebe(v);
    });
  }

  function pfad(punkte) {
    return 'M' + punkte.map(function (p) { return r(p.x) + ' ' + r(p.y); }).join(' L');
  }

  function baueFigur(svg) {
    var g = el('g', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, svg);
    var stil = function (farbe, breite) { return { stroke: farbe, 'stroke-width': breite }; };
    var f = {
      arm2: el('path', stil(FARBE.fern, 5), g),
      bein2: el('path', stil(FARBE.fern, 6), g),
      huefte: el('path', stil(FARBE.nah, 6), g),
      rumpf: el('path', stil(FARBE.nah, 8), g),
      schultern: el('path', stil(FARBE.nah, 6), g),
      kopf: el('circle', { r: LAENGE.kopf, fill: FARBE.nah }, g),
      gesicht: el('circle', { r: 2, fill: '#1b1f24' }, g),
      bein1: el('path', stil(FARBE.nah, 6), g),
      arm1: el('path', stil(FARBE.nah, 5), g)
    };
    return f;
  }

  function zeichneFigur(f, teile, ansicht) {
    f.arm1.setAttribute('d', pfad(teile.arm1));
    f.arm2.setAttribute('d', pfad(teile.arm2));
    f.bein1.setAttribute('d', pfad(teile.bein1));
    f.bein2.setAttribute('d', pfad(teile.bein2));
    f.rumpf.setAttribute('d', pfad(teile.rumpf));
    f.kopf.setAttribute('cx', r(teile.kopf.x));
    f.kopf.setAttribute('cy', r(teile.kopf.y));
    if (ansicht === 'vorn') {
      f.bein2.setAttribute('stroke', FARBE.nah);
      f.arm2.setAttribute('stroke', FARBE.nah);
      f.schultern.setAttribute('d', pfad(teile.schultern));
      f.huefte.setAttribute('d', pfad(teile.huefte));
      // Blickrichtung als kleiner Punkt
      f.gesicht.setAttribute('cx', r(teile.kopf.x + teile.blick * 5));
      f.gesicht.setAttribute('cy', r(teile.kopf.y + 1));
      f.gesicht.setAttribute('opacity', Math.abs(teile.blick) > 0.05 ? 1 : 0);
    } else {
      f.bein2.setAttribute('stroke', FARBE.fern);
      f.arm2.setAttribute('stroke', FARBE.fern);
      f.schultern.setAttribute('d', '');
      f.huefte.setAttribute('d', '');
      var kp = teile.kipp || 0;
      f.gesicht.setAttribute('cx', r(teile.kopf.x + 4.5 * cos(kp) + sin(kp)));
      f.gesicht.setAttribute('cy', r(teile.kopf.y + 4.5 * sin(kp) - cos(kp)));
      f.gesicht.setAttribute('opacity', 1);
    }
  }

  // ───────── Figuren-Animation ─────────

  function starteFigur(ziel, u, opt, stationen) {
    var L = window.TTI18n;
    var t = L ? L.t : function (k) { return k; };
    var ablauf = L ? L.feld(u, 'ablauf') : u.ablauf;

    ziel.innerHTML = '';
    var svg = el('svg', { 'class': 'skizze anim bewegung', viewBox: '0 0 200 170', role: 'img',
      'aria-label': t('animAria', { t: L ? L.feld(u, 'titel') : u.titel }) });
    el('rect', { width: 200, height: 170, rx: 10, fill: '#2a3138' }, svg);
    var striche = el('g', {}, svg);
    el('line', { x1: 8, y1: BODEN, x2: 192, y2: BODEN, stroke: FARBE.boden, 'stroke-width': 2 }, svg);
    var strichListe = [];
    for (var i = 0; i < 12; i++) strichListe.push(el('line', { y1: BODEN + 4, y2: BODEN + 9, stroke: FARBE.boden, 'stroke-width': 2, 'stroke-linecap': 'round' }, striche));

    // Hilfsmittel
    var wand = el('rect', { y: 40, width: 6, height: BODEN - 40, fill: '#46505c', opacity: 0 }, svg);
    var kasten = el('rect', { x: 128, y: BODEN - 30, width: 34, height: 30, rx: 3, fill: '#46505c', opacity: 0 }, svg);
    var huetchen = [-1, 1].map(function (s) {
      return el('path', { d: 'M' + (100 + s * 52 - 6) + ' ' + BODEN + ' L' + (100 + s * 52) + ' ' + (BODEN - 14) + ' L' + (100 + s * 52 + 6) + ' ' + BODEN + ' Z', fill: '#fab005', opacity: 0 }, svg);
    });
    var zeichen = el('g', { opacity: 0 }, svg);
    el('circle', { cx: 100, cy: 20, r: 11, fill: FARBE.partner }, zeichen);
    var zeichenText = el('text', { x: 100, y: 25, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#1b1f24' }, zeichen);
    var bText = el('text', { x: 116, y: 24, 'font-size': 10, 'font-weight': 700, fill: FARBE.partner }, zeichen);
    bText.textContent = 'B';

    var seil = el('path', { fill: 'none', stroke: '#e9ecef', 'stroke-width': 1.6, opacity: 0 }, svg);
    var D = { hinten: el('g', {}, svg), vorn: null, t: t };
    var figur = baueFigur(svg);
    D.vorn = el('g', {}, svg);

    // Uhrzeit der Station (optional, 4. Element) und Bierzähler
    var mitUhr = stationen.some(function (s) { return s[3]; });
    var an = u.animation || {};
    var zaehler = an.bier ? { start: an.bier, alle: 10, art: 'bier' } : (an.wasser ? { start: an.wasser, alle: 15, art: 'wasser' } : null);
    var uhrText = null, bierText = null;
    if (mitUhr) {
      var uhr = el('g', {}, svg);
      el('rect', { x: 6, y: 6, width: 56, height: 18, rx: 9, fill: '#1b1f24', opacity: 0.85 }, uhr);
      el('circle', { cx: 16, cy: 15, r: 5.5, fill: 'none', stroke: '#ffd43b', 'stroke-width': 1.4 }, uhr);
      el('path', { d: 'M16 11.5 L16 15 L18.5 16.5', fill: 'none', stroke: '#ffd43b', 'stroke-width': 1.3, 'stroke-linecap': 'round' }, uhr);
      uhrText = schrift(uhr, 25, 19.5, '', { anker: 'start', groesse: 11 });
      if (zaehler) {
        var bz = el('g', {}, svg);
        el('rect', { x: 150, y: 6, width: 44, height: 18, rx: 9, fill: '#1b1f24', opacity: 0.85 }, bz);
        if (zaehler.art === 'wasser') glas(bz, { x: 161, y: 15 }, 0, 0.8).setAttribute('transform', 'translate(161 15) scale(.8)');
        else flasche(bz, { x: 161, y: 15 }, 0, { deckel: false }).setAttribute('transform', 'translate(161 15.5) scale(.62)');
        bierText = schrift(bz, 169, 19.5, '', { anker: 'start', groesse: 11 });
      }
    }
    function minuten(hhmm) { var m = /^(\d+):(\d+)$/.exec(hhmm || ''); return m ? +m[1] * 60 + +m[2] : null; }
    ziel.appendChild(svg);

    // Zeitplan
    var zeit = 0;
    var plan = stationen.map(function (s) {
      var b = BEWEGUNGEN[s[0]];
      if (!b) throw new Error(u.id + ': unbekannte Bewegung ' + s[0]);
      var st = { bew: b, zeile: s[1], start: zeit, dauer: s[2] || 4, uhr: s[3] || '' };
      zeit += st.dauer;
      return st;
    });

    var letzte = -1;
    var spieler = A.abspieler({
      ziel: ziel, svg: svg, gesamt: zeit, autostart: opt.autostart,
      starts: plan.map(function (s) { return s.start; }),
      zurueckgesetzt: function () { letzte = -1; },
      zeichne: zeichne
    });
    var text = spieler.text;

    function zeichne(zm) {
      var k = 0;
      for (var i = plan.length - 1; i >= 0; i--) if (plan[i].start <= zm + 1e-9) { k = i; break; }
      var st = plan[k], b = st.bew;
      var lokal = Math.max(0, zm - st.start);
      var n = Math.floor(lokal / b.zyklus);
      var p = lokal / b.zyklus - n;
      var pose = b.pose(p, n);
      if (b.x) pose.x = (pose.x || 0) + b.x(p, n);
      var teile = b.ansicht === 'vorn' ? vornPunkte(pose, 100) : seitPunkte(pose, 92);
      zeichneFigur(figur, teile, b.ansicht);

      D.hinten.textContent = '';
      D.vorn.textContent = '';
      if (b.deko) DEKO[b.deko](D, teile, p, n, lokal, st);

      // Boden bewegt sich beim Laufen
      var versatz = b.wandern ? A.mod(-(lokal / b.zyklus) * b.wandern, 18) : 0;
      strichListe.forEach(function (s, j) {
        var x = 8 + j * 18 + versatz;
        s.setAttribute('x1', r(x));
        s.setAttribute('x2', r(x - 4));
        s.setAttribute('opacity', x > 10 && x < 190 ? 1 : 0);
      });

      wand.setAttribute('opacity', b.wand ? 1 : 0);
      if (b.wand) wand.setAttribute('x', b.wand);
      kasten.setAttribute('opacity', b.kasten ? 1 : 0);
      huetchen.forEach(function (h) { h.setAttribute('opacity', b.huetchen ? 1 : 0); });
      if (b.partnerZeigt) {
        var z = sidestepZeichen(p);
        zeichen.setAttribute('opacity', z ? 1 : 0.35);
        zeichenText.textContent = z < 0 ? '←' : (z > 0 ? '→' : '·');
      } else {
        zeichen.setAttribute('opacity', 0);
      }

      // Springseil: Bogen von Hand zu Hand, dreht um die Hüfte
      if (b.seil) {
        var th = 2 * Math.PI * ((p * b.seil) % 1);
        var h1 = teile.arm1[2], h2 = teile.arm2[2];
        var mx = (h1.x + h2.x) / 2, my = (h1.y + h2.y) / 2;
        var oben = Math.cos(th);
        var scheitelY = oben > 0 ? my - oben * (my - teile.kopf.y + 16) : my - oben * (BODEN + 2 - my);
        var scheitelX = b.ansicht === 'vorn' ? mx : mx + Math.sin(th) * 34;
        var cx = 2 * scheitelX - mx, cy = 2 * scheitelY - my;
        seil.setAttribute('d', 'M' + r(h1.x) + ' ' + r(h1.y) + ' Q' + r(cx) + ' ' + r(cy) + ' ' + r(h2.x) + ' ' + r(h2.y));
        seil.setAttribute('opacity', b.ansicht === 'vorn' && Math.abs(Math.sin(th)) > 0.7 ? 0.35 : 1);
      } else {
        seil.setAttribute('opacity', 0);
      }

      if (k !== letzte) {
        letzte = k;
        if (uhrText) uhrText.textContent = st.uhr;
        if (bierText) {
          // erstes Bier/Glas zur Startzeit, danach alle 10 bzw. 15 Minuten eins
          var m = minuten(st.uhr), start = minuten(zaehler.start);
          if (m != null && m < 12 * 60 && start >= 12 * 60) m += 24 * 60; // nach Mitternacht
          bierText.textContent = '×' + (m == null || m < start ? 0 : Math.floor((m - start) / zaehler.alle) + 1);
        }
        text.innerHTML = '<span class="nr" style="background:' + FARBE.nah + '">' + (st.zeile + 1) + '</span>' +
          '<span>' + A.escHtml(ablauf[st.zeile] || '') + '</span>';
        if (opt.onZeile) opt.onZeile(st.zeile);
      }
    }

    /** Springt zur ersten Station, die zur Ablaufzeile gehört; false, wenn es keine gibt. */
    function zeigeZeile(zeile) {
      for (var i = 0; i < plan.length; i++) {
        if (plan[i].zeile === zeile) { spieler.gehe(plan[i].start + 1e-6); return true; }
      }
      return false;
    }

    return { pause: spieler.pause, spiele: spieler.spiele, zeigeZeile: zeigeZeile,
      zeilen: plan.map(function (s) { return s.zeile; }) };
  }

  // ───────── Szenen von oben (Gruppenspiele) ─────────

  function tischOben(svg, x, y, b, h) {
    el('rect', { x: x, y: y, width: b, height: h, rx: 1.5, fill: '#1f5fa8', stroke: '#fff', 'stroke-width': 1.2 }, svg);
    el('line', { x1: x - 3, y1: y + h / 2, x2: x + b + 3, y2: y + h / 2, stroke: '#e9eef5', 'stroke-width': 2 }, svg);
  }

  function punktAufWeg(punkte, s) {
    // s ∈ [0,1) entlang eines geschlossenen Polygons
    var laengen = [], gesamt = 0;
    for (var i = 0; i < punkte.length; i++) {
      var a = punkte[i], b = punkte[(i + 1) % punkte.length];
      var l = Math.hypot(b.x - a.x, b.y - a.y);
      laengen.push(l); gesamt += l;
    }
    var rest = A.mod(s, 1) * gesamt;
    for (var j = 0; j < punkte.length; j++) {
      if (rest <= laengen[j]) {
        var p = punkte[j], q = punkte[(j + 1) % punkte.length], f = rest / laengen[j];
        return { x: p.x + (q.x - p.x) * f, y: p.y + (q.y - p.y) * f };
      }
      rest -= laengen[j];
    }
    return punkte[0];
  }

  function spielerPunkt(svg, farbe, label) {
    var g = el('g', {}, svg);
    el('circle', { r: 7, fill: farbe }, g);
    var tx = el('text', { y: 3.5, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 700, fill: '#1b1f24' }, g);
    tx.textContent = label;
    return g;
  }

  function setzePunkt(g, p) { g.setAttribute('transform', 'translate(' + r(p.x) + ' ' + r(p.y) + ')'); }

  function ballFlug(von, auf, nach, f) {
    // erst bis zum Aufsprung, dann weiter
    if (f < 0.65) {
      var a = f / 0.65;
      return { x: von.x + (auf.x - von.x) * a, y: von.y + (auf.y - von.y) * a, h: 4 * 10 * a * (1 - a) };
    }
    var c = (f - 0.65) / 0.35;
    return { x: auf.x + (nach.x - auf.x) * c, y: auf.y + (nach.y - auf.y) * c, h: 5 * c };
  }

  function starteSzene(ziel, u, opt, art) {
    var L = window.TTI18n;
    var t = L ? L.t : function (k) { return k; };
    var ablauf = L ? L.feld(u, 'ablauf') : u.ablauf;
    var B = 240, H = 200;

    ziel.innerHTML = '';
    var svg = el('svg', { 'class': 'skizze anim szene', viewBox: '0 0 ' + B + ' ' + H, role: 'img',
      'aria-label': t('animAria', { t: L ? L.feld(u, 'titel') : u.titel }) });
    el('rect', { width: B, height: H, rx: 10, fill: '#2a3138' }, svg);

    var szene = art === 'rundlauf' ? rundlauf(svg) : wanderung(svg);
    ziel.appendChild(svg);

    var letzte = -1;
    var spieler = A.abspieler({
      ziel: ziel, svg: svg, gesamt: szene.gesamt, autostart: opt.autostart,
      starts: szene.stationen.map(function (s) { return s.start; }),
      zurueckgesetzt: function () { letzte = -1; },
      zeichne: function (zm) {
        szene.zeichne(zm);
        var k = 0;
        szene.stationen.forEach(function (s, i) { if (s.start <= zm + 1e-9) k = i; });
        if (k !== letzte) {
          letzte = k;
          var zeile = szene.stationen[k].zeile;
          spieler.text.innerHTML = '<span class="nr" style="background:' + FARBE.nah + '">' + (zeile + 1) + '</span>' +
            '<span>' + A.escHtml(ablauf[zeile] || '') + '</span>';
          if (opt.onZeile) opt.onZeile(zeile);
        }
      }
    });
    return { pause: spieler.pause, spiele: spieler.spiele };
  }

  /** Riesen-Rundlauf: Trainer am äußeren Tisch, Spieler spielen einen Ball und laufen um alle Tische. */
  function rundlauf(svg) {
    var TB = 36, TH = 64, Y = 66;
    var xs = [34, 96, 158];
    xs.forEach(function (x) { tischOben(svg, x, Y, TB, TH); });
    var trainerPos = { x: xs[0] + TB / 2, y: Y - 14 };
    var spot = { x: xs[0] + TB / 2, y: Y + TH + 14 };
    var weg = [spot, { x: 214, y: spot.y + 12 }, { x: 214, y: 26 }, { x: 14, y: 26 }, { x: 14, y: spot.y + 12 }];
    el('polyline', { points: weg.concat([spot]).map(function (p) { return p.x + ',' + p.y; }).join(' '), fill: 'none', stroke: '#ffd43b', 'stroke-width': 1.5, 'stroke-dasharray': '1 4', 'stroke-linecap': 'round', opacity: 0.6 }, svg);
    var trainer = spielerPunkt(svg, FARBE.partner, 'T');
    setzePunkt(trainer, trainerPos);
    var N = 5;
    var spielerListe = [];
    for (var i = 0; i < N; i++) spielerListe.push(spielerPunkt(svg, FARBE.nah, String(i + 1)));
    var ball = el('circle', { r: 2.8, fill: '#fff', stroke: '#e8590c', 'stroke-width': 0.8 }, svg);
    var aufT = { x: trainerPos.x + 6, y: Y + TH * 0.78 }, aufS = { x: trainerPos.x - 6, y: Y + TH * 0.22 };

    var runde = N; // eine Runde dauert N Einheiten
    return {
      gesamt: 4 * runde,
      stationen: [0, 1, 2, 3].map(function (z) { return { zeile: z, start: z * runde }; }),
      zeichne: function (zm) {
        var zr = A.mod(zm, runde);
        spielerListe.forEach(function (g, k) {
          // Spieler k ist zur Zeit k am Schlagpunkt
          var s = A.mod((zr - k) / runde, 1);
          setzePunkt(g, punktAufWeg(weg, s));
        });
        var f = zr - Math.floor(zr);
        var b = f < 0.5 ? ballFlug(trainerPos, aufT, spot, f * 2) : ballFlug(spot, aufS, trainerPos, (f - 0.5) * 2);
        ball.setAttribute('cx', r(b.x));
        ball.setAttribute('cy', r(b.y));
        ball.setAttribute('r', r(2.6 + b.h * 0.12));
      }
    };
  }

  /** Ballwanderung: Ein Spieler spielt auf denselben Tisch zurück, der andere auf den nächsten. */
  function wanderung(svg) {
    var TB = 34, TH = 64, Y = 64, n = 4;
    var xs = [];
    for (var i = 0; i < n; i++) { xs.push(16 + i * 56); tischOben(svg, xs[i], Y, TB, TH); }
    function oben(i) { return { x: xs[i] + TB / 2, y: Y - 12 }; }
    function unten(i) { return { x: xs[i] + TB / 2, y: Y + TH + 12 }; }
    function aufOben(i) { return { x: xs[i] + TB / 2, y: Y + TH * 0.25 }; }
    function aufUnten(i) { return { x: xs[i] + TB / 2, y: Y + TH * 0.75 }; }
    var p1 = spielerPunkt(svg, FARBE.nah, '1');
    var p2 = spielerPunkt(svg, FARBE.partner, '2');
    var ball = el('circle', { r: 2.8, fill: '#fff', stroke: '#e8590c', 'stroke-width': 0.8 }, svg);

    // Schläge: 0: 1 → unten Tisch 0; dann 2 → oben Tisch i+1, 1 → unten Tisch i+1 …
    var schlaege = [{ von: oben(0), auf: aufUnten(0), nach: unten(0) }];
    for (var j = 0; j < n - 1; j++) {
      schlaege.push({ von: unten(j), auf: aufOben(j + 1), nach: oben(j + 1) });
      schlaege.push({ von: oben(j + 1), auf: aufUnten(j + 1), nach: unten(j + 1) });
    }
    var S = schlaege.length;          // 7 Schläge
    var zurueck = 4;                  // Rückweg außen herum
    var gesamt = S + zurueck;
    // Position von Spieler 1 (oben) und 2 (unten) je Schlag-Ende
    function pos1(z) {
      if (z >= S) return rueckweg(oben(n - 1), oben(0), (z - S) / zurueck, -1);
      var k = Math.floor(z), f = z - k;
      var tisch = Math.ceil(k / 2);                     // Tisch, an dem 1 nach Schlag k steht
      var vorher = Math.ceil((k - 1) / 2);
      if (k % 2 === 1) return lerpP(oben(Math.max(0, vorher)), oben(tisch), weich(f)); // 1 wandert, während 2 spielt
      return oben(tisch);
    }
    function pos2(z) {
      if (z >= S) return rueckweg(unten(n - 1), unten(0), (z - S) / zurueck, 1);
      var k = Math.floor(z), f = z - k;
      var tisch = Math.floor(k / 2);
      if (k % 2 === 0 && k > 0) return lerpP(unten(tisch - 1 < 0 ? 0 : Math.floor((k - 1) / 2)), unten(tisch), weich(f));
      return unten(tisch);
    }
    function rueckweg(a, b, f, seite) {
      var aussenY = seite < 0 ? 22 : H0 - 22;
      var pkte = [a, { x: a.x, y: aussenY }, { x: b.x, y: aussenY }, b];
      var lg = [Math.abs(aussenY - a.y), Math.abs(a.x - b.x), Math.abs(aussenY - b.y)];
      var ges = lg[0] + lg[1] + lg[2], rest = weich(f) * ges;
      for (var i = 0; i < 3; i++) {
        if (rest <= lg[i] || i === 2) return lerpP(pkte[i], pkte[i + 1], Math.min(1, rest / lg[i]));
        rest -= lg[i];
      }
    }
    var H0 = 200;
    function lerpP(a, b, f) { return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }; }

    return {
      gesamt: gesamt,
      stationen: [{ zeile: 0, start: 0 }, { zeile: 1, start: 1 }, { zeile: 2, start: S }],
      zeichne: function (zm) {
        setzePunkt(p1, pos1(zm));
        setzePunkt(p2, pos2(zm));
        if (zm < S) {
          var k = Math.floor(zm), s = schlaege[k];
          var b = ballFlug(s.von, s.auf, s.nach, zm - k);
          ball.setAttribute('cx', r(b.x));
          ball.setAttribute('cy', r(b.y));
          ball.setAttribute('r', r(2.6 + b.h * 0.12));
          ball.setAttribute('opacity', 1);
        } else {
          ball.setAttribute('opacity', 0);
        }
      }
    };
  }

  // ───────── Einstieg ─────────

  function starte(ziel, u, opt) {
    opt = opt || {};
    var a = u.animation || {};
    if (a.szene) return starteSzene(ziel, u, opt, a.szene);
    return starteFigur(ziel, u, opt, a.bewegung || []);
  }

  function pruefe(u) {
    var a = u.animation || {};
    if (a.szene) {
      if (a.szene !== 'rundlauf' && a.szene !== 'wanderung') throw new Error(u.id + ': unbekannte Szene ' + a.szene);
      return true;
    }
    (a.bewegung || []).forEach(function (s) {
      if (!BEWEGUNGEN[s[0]]) throw new Error(u.id + ': unbekannte Bewegung ' + s[0]);
      if (!u.ablauf[s[1]]) throw new Error(u.id + ': Zeile ' + s[1] + ' gibt es nicht');
    });
    if (!(a.bewegung || []).length) throw new Error(u.id + ': keine Bewegung');
    return true;
  }

  window.TTBewegung = { starte: starte, pruefe: pruefe, bewegungen: Object.keys(BEWEGUNGEN) };
})();
