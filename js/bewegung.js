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
    // Tiefster Punkt (Fuß oder Knie) steht auf dem Boden
    var tief = Math.max(b1[1].y, b1[2].y, b2[1].y, b2[2].y);
    var dy = BODEN - 3 - tief - (pose.y || 0);
    var teile = { arm1: arm(pose.a1, pose.e1), arm2: arm(pose.a2, pose.e2), bein1: b1, bein2: b2,
      rumpf: [{ x: hx, y: hueftY }, sh], kopf: kopf };
    verschiebe(teile, dy);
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
      f.gesicht.setAttribute('cx', r(teile.kopf.x + 4.5));
      f.gesicht.setAttribute('cy', r(teile.kopf.y - 1));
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
    var figur = baueFigur(svg);
    ziel.appendChild(svg);

    // Zeitplan
    var zeit = 0;
    var plan = stationen.map(function (s) {
      var b = BEWEGUNGEN[s[0]];
      if (!b) throw new Error(u.id + ': unbekannte Bewegung ' + s[0]);
      var st = { bew: b, zeile: s[1], start: zeit, dauer: s[2] || 4 };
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
      var lokal = zm - st.start;
      var n = Math.floor(lokal / b.zyklus);
      var p = lokal / b.zyklus - n;
      var pose = b.pose(p, n);
      if (b.x) pose.x = (pose.x || 0) + b.x(p, n);
      var teile = b.ansicht === 'vorn' ? vornPunkte(pose, 100) : seitPunkte(pose, 92);
      zeichneFigur(figur, teile, b.ansicht);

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
        text.innerHTML = '<span class="nr" style="background:' + FARBE.nah + '">' + (st.zeile + 1) + '</span>' +
          '<span>' + A.escHtml(ablauf[st.zeile] || '') + '</span>';
        if (opt.onZeile) opt.onZeile(st.zeile);
      }
    }

    return { pause: spieler.pause, spiele: spieler.spiele };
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
