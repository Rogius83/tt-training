/*
 * Freitext-Suche über den Übungskatalog.
 *
 * Aus einer Eingabe wie „Ich möchte Angriff mit der Rückhand trainieren“ werden
 * Begriffe (Konzepte) erkannt, z. B. Ziel „Angriff“ und Seite „Rückhand“.
 * Übungen, die alle Begriffe treffen, stehen vorn; innerhalb davon zählt,
 * ob der Begriff Schwerpunkt der Übung ist (erste Technik / erstes Ziel).
 */
(function (global) {
  'use strict';

  var STOPPWOERTER = ('ich moechte will wuerde gern gerne trainieren training trainiere ueben uebe uebung uebungen ' +
    'mit der die das den dem des ein eine einen einer und oder fuer mein meine meinen meiner verbessern besser ' +
    'lernen auf im in zu von wie mal bitte etwas mehr spielen spiele bei beim am an was wir uns mir mich ' +
    'nach vor vorher danach dann').split(' ');

  // Mehrwort-Ausdrücke, die vor dem Zerlegen ersetzt werden.
  var PHRASEN = [
    [/ohne (einen )?partner/g, 'solo'],
    [/zu hause|zuhause|daheim/g, 'solo'],
    [/zu zweit/g, 'partner'],
    [/multi ball/g, 'multiball'],
    [/\blangen? noppen?\b/g, 'langnoppe'],
    [/\blong pips?\b/g, 'langnoppe'],
    [/\bgegen (die )?(langnoppe|noppen?)\b/g, 'langnoppe kontranoppe'] // eigenes Kunstwort, damit „gegen Noppen“ die Partner-Übung findet
  ];

  var ANGRIFF_TECHNIKEN = ['Topspin', 'Flip', 'Schuss', 'Eröffnung'];
  var ABWEHR_TECHNIKEN = ['Block', 'Abwehr', 'Ballonabwehr'];

  function t(dim, wert, faktor) { return { dim: dim, wert: wert, faktor: faktor || 1 }; }

  // Reihenfolge ist wichtig: spezifische Stämme (Aufschlagannahme) vor allgemeinen (Aufschlag).
  var KONZEPTE = [
    { name: 'Aufwärmen', staemme: ['aufwaerm', 'warm', 'einlauf', 'mobilis', 'einspielen'], tags: [t('technik', 'Aufwärmen')] },
    { name: 'Abwärmen', staemme: ['abwaerm', 'auslauf', 'cooldown', 'cool', 'regeneration'], tags: [t('technik', 'Abwärmen')] },
    { name: 'Dehnen', staemme: ['dehn', 'stretch', 'beweglich'], tags: [t('technik', 'Dehnen')] },
    { name: 'Rückschlag', staemme: ['aufschlagannahme', 'annahme', 'rueckschlag', 'return', 'receive'], tags: [t('technik', 'Rückschlag')] },
    { name: 'Aufschlag', staemme: ['aufschla', 'service', 'aufgabe'], tags: [t('technik', 'Aufschlag')] },
    { name: 'Rückhand', staemme: ['rueckhand', 'rh', 'backhand', 'bh'], tags: [t('seite', 'Rückhand')] },
    { name: 'Vorhand', staemme: ['vorhand', 'vh', 'forehand', 'fh'], tags: [t('seite', 'Vorhand')] },
    { name: 'Eröffnung', staemme: ['eroeffn', 'spieleroeffn'], tags: [t('technik', 'Eröffnung'), t('ziel', 'Spieleröffnung', 0.5)] },
    { name: 'Topspin', staemme: ['topspin', 'spin', 'loop', 'ziehen'], tags: [t('technik', 'Topspin')] },
    { name: 'Konter', staemme: ['konter'], tags: [t('technik', 'Konter')] },
    { name: 'Schupf', staemme: ['schupf'], tags: [t('technik', 'Schupf')] },
    { name: 'Block', staemme: ['block'], tags: [t('technik', 'Block')] },
    { name: 'Flip', staemme: ['flip', 'banane', 'flick'], tags: [t('technik', 'Flip')] },
    { name: 'Schuss', staemme: ['schuss', 'smash', 'schmetter'], tags: [t('technik', 'Schuss')] },
    { name: 'Ballonabwehr', staemme: ['ballon', 'lob'], tags: [t('technik', 'Ballonabwehr')] },
    { name: 'Abwehr', staemme: ['abwehr', 'schnittabwehr'], tags: [t('technik', 'Abwehr'), t('ziel', 'Verteidigung', 0.8)] },
    { name: 'Ballgefühl', staemme: ['ballgefuehl', 'gefuehl', 'koordination', 'prellen'], tags: [t('technik', 'Ballgefühl')] },
    {
      name: 'Angriff', staemme: ['angriff', 'angreif', 'offensiv', 'attack', 'attacke'],
      tags: [t('ziel', 'Angriff')].concat(ANGRIFF_TECHNIKEN.map(function (w) { return t('technik', w, 0.6); }))
    },
    {
      name: 'Verteidigung', staemme: ['verteidig', 'defensiv', 'defens'],
      tags: [t('ziel', 'Verteidigung')].concat(ABWEHR_TECHNIKEN.map(function (w) { return t('technik', w, 0.6); }))
    },
    // „laufen“ kann Aufwärmen (Joggen) oder Beinarbeit am Tisch meinen: beides finden
    {
      name: 'Laufen', staemme: ['laufen', 'joggen', 'traben', 'rennen'],
      tags: [t('technik', 'Aufwärmen', 0.8), t('ziel', 'Beinarbeit', 0.8), t('ziel', 'Kondition', 0.6)]
    },
    { name: 'Beinarbeit', staemme: ['beinarbeit', 'lauf', 'footwork', 'bewegung', 'beine'], tags: [t('ziel', 'Beinarbeit'), t('technik', 'Beinarbeit')] },
    {
      name: 'Lange Noppen', staemme: ['langnoppe', 'noppe', 'ln', 'pips', 'stoer', 'materialspieler'],
      tags: [t('technik', 'Lange Noppen')]
    },
    { name: 'Taktik', staemme: ['taktik', 'spielzug', 'strategie'], tags: [t('ziel', 'Taktik')] },
    { name: 'Reaktion', staemme: ['reaktion', 'reagier', 'wahrnehmung', 'antizip'], tags: [t('ziel', 'Reaktion')] },
    { name: 'Gruppe', staemme: ['gruppe', 'mannschaft', 'team', 'gruppenspiel'], tags: [t('form', 'Gruppe')] },
    { name: 'Spielform', staemme: ['spielform'], tags: [t('technik', 'Spielform')] },
    { name: 'Konstanz', staemme: ['konstan', 'sicherheit', 'fehlerfrei', 'stabil', 'gleichmaessig'], tags: [t('ziel', 'Konstanz')] },
    { name: 'Platzierung', staemme: ['platzier', 'praezis', 'ecken', 'placement', 'genauigkeit'], tags: [t('ziel', 'Platzierung')] },
    { name: 'Wettkampf', staemme: ['wettkampf', 'match', 'punktspiel', 'turnier', 'punkt'], tags: [t('ziel', 'Wettkampf')] },
    { name: 'Kondition', staemme: ['kondition', 'ausdauer', 'fitness', 'schnelligkeit', 'tempo'], tags: [t('ziel', 'Kondition')] },
    { name: 'Technik', staemme: ['technik', 'bewegungsablauf'], tags: [t('ziel', 'Technik')] },
    { name: 'Anfänger', staemme: ['anfaenger', 'einsteiger', 'beginner', 'kinder', 'kind', 'leicht', 'einfach'], tags: [t('niveau', 'Anfänger')] },
    { name: 'Fortgeschritten', staemme: ['fortgeschritten', 'mittel'], tags: [t('niveau', 'Fortgeschritten')] },
    { name: 'Leistung', staemme: ['leistung', 'profi', 'experte', 'schwer', 'schwierig'], tags: [t('niveau', 'Leistung')] },
    { name: 'Allein', staemme: ['solo', 'allein', 'alleine', 'selbst'], tags: [t('form', 'Solo'), t('form', 'Roboter', 0.8)] },
    { name: 'Balleimer', staemme: ['balleimer', 'multiball', 'eimer', 'balleimertraining'], tags: [t('form', 'Balleimer')] },
    { name: 'Roboter', staemme: ['roboter', 'robo', 'maschine'], tags: [t('form', 'Roboter')] },
    { name: 'Partner', staemme: ['partner', 'trainingspartner'], tags: [t('form', 'Partner')] }
  ];

  function normalisieren(text) {
    return String(text || '').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function passtStamm(wort, stamm) {
    return stamm.length <= 3 ? wort === stamm : wort.indexOf(stamm) === 0;
  }

  function findeKonzept(wort) {
    for (var i = 0; i < KONZEPTE.length; i++) {
      var k = KONZEPTE[i];
      for (var j = 0; j < k.staemme.length; j++) {
        if (passtStamm(wort, k.staemme[j])) return k;
      }
    }
    return null;
  }

  /** Zerlegt eine Eingabe in erkannte Konzepte und freie Wörter. */
  function analysieren(eingabe) {
    var text = normalisieren(eingabe);
    PHRASEN.forEach(function (p) { text = text.replace(p[0], p[1]); });
    var woerter = text.split(' ').filter(function (w) { return w && STOPPWOERTER.indexOf(w) === -1; });

    var konzepte = [];
    var frei = [];
    woerter.forEach(function (w) {
      var k = findeKonzept(w);
      if (k) {
        if (konzepte.indexOf(k) === -1) konzepte.push(k);
      } else if (w.length >= 2 && frei.indexOf(w) === -1) {
        frei.push(w);
      }
    });
    return { konzepte: konzepte, frei: frei };
  }

  function gewicht(uebung, tag) {
    var liste = uebung[tag.dim];
    if (!Array.isArray(liste)) liste = [liste];
    var pos = liste.indexOf(tag.wert);
    if (pos === -1) return 0;
    var g;
    switch (tag.dim) {
      // Je weniger Techniken eine Übung hat, desto gezielter trainiert sie den Schwerpunkt.
      case 'technik': g = pos === 0 ? 3 + 0.5 / liste.length : 1.5; break;
      case 'ziel': g = pos === 0 ? 2.5 : 1.5; break;
      case 'seite': g = liste.length === 1 ? 3 : 1.5; break;
      case 'form': g = 2; break;
      default: g = 1.5;
    }
    return g * tag.faktor;
  }

  function textBlob(u) {
    if (!u._blob) {
      var titel = normalisieren(u.titel);
      u._blobTitel = titel.split(' ');
      u._blob = normalisieren([u.titel, u.kurz, (u.schluesselwoerter || []).join(' ')].join(' ')).split(' ');
    }
    return u._blob;
  }

  function wortImText(woerter, gesucht) {
    return woerter.some(function (w) { return passtStamm(w, gesucht) || (gesucht.length >= 5 && gesucht.indexOf(w) === 0 && w.length >= 4); });
  }

  /**
   * Bewertet alle Übungen. Ergebnis: [{ uebung, treffer, punkte, vollstaendig }]
   * Ohne Suchbegriffe wird null geliefert (= keine Sortierung nötig).
   */
  function suchen(uebungen, eingabe) {
    var a = analysieren(eingabe);
    var anzahl = a.konzepte.length + a.frei.length;
    if (anzahl === 0) return { analyse: a, ergebnisse: null };

    var ergebnisse = [];
    uebungen.forEach(function (u) {
      var woerter = textBlob(u);
      var treffer = 0, punkte = 0;

      a.konzepte.forEach(function (k) {
        var best = 0;
        k.tags.forEach(function (tag) { best = Math.max(best, gewicht(u, tag)); });
        if (best === 0 && k.staemme.some(function (s) { return wortImText(woerter, s); })) best = 0.5;
        if (best > 0) { treffer++; punkte += best; }
      });

      a.frei.forEach(function (w) {
        if (wortImText(u._blobTitel, w)) { treffer++; punkte += 2; }
        else if (wortImText(woerter, w)) { treffer++; punkte += 1; }
      });

      if (treffer > 0) {
        ergebnisse.push({ uebung: u, treffer: treffer, punkte: punkte, vollstaendig: treffer === anzahl });
      }
    });

    ergebnisse.sort(function (x, y) {
      return (y.treffer - x.treffer) || (y.punkte - x.punkte) || x.uebung.titel.localeCompare(y.uebung.titel, 'de');
    });
    return { analyse: a, ergebnisse: ergebnisse };
  }

  global.TTSuche = { suchen: suchen, analysieren: analysieren, normalisieren: normalisieren };
})(typeof window !== 'undefined' ? window : globalThis);
