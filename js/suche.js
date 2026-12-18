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
    'nach vor vorher danach dann ' +
    // Englisch
    'i want to would like train training practice practise improve my me with the a an and or for on in of how some more please play ' +
    'playing player up down get better can do drill drills exercise exercises rally ' +
    // Russisch (nach Normalisierung, ё → е)
    'я хочу хотел хотела бы тренировать тренировка тренировки тренироваться потренировать улучшить с со и или для на в во по как ' +
    'мне меня мой моя мою мои упражнение упражнения упражнений игра играть уровень').split(' ');

  // Mehrwort-Ausdrücke, die vor dem Zerlegen ersetzt werden.
  var PHRASEN = [
    [/ohne (einen )?partner/g, 'solo'],
    [/zu hause|zuhause|daheim/g, 'solo'],
    [/zu zweit/g, 'partner'],
    [/multi ball/g, 'multiball'],
    [/\blangen? noppen?\b/g, 'langnoppe'],
    [/\blong pips?\b/g, 'langnoppe'],
    [/\bgegen (die )?(langnoppe|noppen?)\b/g, 'langnoppe kontranoppe'], // eigenes Kunstwort, damit „gegen Noppen“ die Partner-Übung findet
    // Englisch
    [/\b(on my own|by myself|without (a )?partner|at home)\b/g, 'solo'],
    [/\bagainst (the )?(long )?pips\b/g, 'langnoppe kontranoppe'],
    [/\bwarm up\b/g, 'warmup'],
    [/\bcool down\b/g, 'cooldown'],
    [/\bcounter hit\b/g, 'counter'],
    [/\bball control\b/g, 'ballcontrol'],
    [/\bmatch play\b/g, 'match'],
    // Russisch (\b greift bei Kyrillisch nicht, daher Leerzeichen als Grenze)
    [/(^| )длинн\S* шип\S*/g, '$1langnoppe'],
    [/(^| )против (длинных )?шип\S*/g, '$1langnoppe kontranoppe'],
    [/(^| )прием подач\S*/g, '$1rueckschlag'],
    [/(^| )защит\S* подрезк\S*/g, '$1abwehr'],
    [/(^| )защит\S* свеч\S*/g, '$1ballon'],
    [/(^| )работ\S* ног\S*/g, '$1beinarbeit'],
    [/(^| )начал\S* атак\S*/g, '$1eroeffnung'],
    [/(^| )начал\S* розыгрыш\S*/g, '$1eroeffnung'],
    [/(^| )чувств\S* мяч\S*/g, '$1ballgefuehl'],
    [/(^| )(без партнера|в одиночку|один|одна|дома)(?= |$)/g, '$1solo']
  ];

  var ANGRIFF_TECHNIKEN = ['Topspin', 'Flip', 'Schuss', 'Eröffnung'];
  var ABWEHR_TECHNIKEN = ['Block', 'Abwehr', 'Ballonabwehr'];

  function t(dim, wert, faktor) { return { dim: dim, wert: wert, faktor: faktor || 1 }; }

  // Reihenfolge ist wichtig: spezifische Stämme (Aufschlagannahme) vor allgemeinen (Aufschlag).
  var KONZEPTE = [
    { name: 'Aufwärmen', staemme: ['warmup', 'разминк', 'размин', 'разогрев', 'aufwaerm', 'warm', 'einlauf', 'mobilis', 'einspielen'], tags: [t('technik', 'Aufwärmen')] },
    { name: 'Abwärmen', staemme: ['заминк', 'abwaerm', 'auslauf', 'cooldown', 'cool', 'regeneration'], tags: [t('technik', 'Abwärmen')] },
    { name: 'Spaß', staemme: ['spass', 'fun', 'weihnacht', 'feier', 'party', 'christmas', 'xmas', 'bier', 'beer', 'pizza', 'dart', 'рождеств', 'новогод', 'праздн', 'вечеринк', 'весел', 'пиво', 'пива', 'пицц', 'дартс', 'grippe', 'krank', 'erkält', 'flu', 'sick', 'грипп', 'болез', 'болен', 'простуд'], tags: [t('technik', 'Spaß')] },
    { name: 'Dehnen', staemme: ['растяж', 'растягив', 'dehn', 'stretch', 'beweglich'], tags: [t('technik', 'Dehnen')] },
    { name: 'Rückschlag', staemme: ['приема', 'aufschlagannahme', 'annahme', 'rueckschlag', 'return', 'receive'], tags: [t('technik', 'Rückschlag')] },
    { name: 'Aufschlag', staemme: ['serv', 'подач', 'aufschla', 'service', 'aufgabe'], tags: [t('technik', 'Aufschlag')] },
    { name: 'Rückhand', staemme: ['слев', 'левой', 'бэкхенд', 'сл', 'rueckhand', 'rh', 'backhand', 'bh'], tags: [t('seite', 'Rückhand')] },
    { name: 'Vorhand', staemme: ['справ', 'правой', 'форхенд', 'сп', 'vorhand', 'vh', 'forehand', 'fh'], tags: [t('seite', 'Vorhand')] },
    { name: 'Eröffnung', staemme: ['opening', 'открыт', 'eroeffn', 'spieleroeffn'], tags: [t('technik', 'Eröffnung'), t('ziel', 'Spieleröffnung', 0.5)] },
    { name: 'Topspin', staemme: ['топспин', 'петл', 'topspin', 'spin', 'loop', 'ziehen'], tags: [t('technik', 'Topspin')] },
    { name: 'Konter', staemme: ['counter', 'накат', 'konter'], tags: [t('technik', 'Konter')] },
    { name: 'Schupf', staemme: ['push', 'подрез', 'schupf'], tags: [t('technik', 'Schupf')] },
    { name: 'Block', staemme: ['блок', 'block'], tags: [t('technik', 'Block')] },
    { name: 'Flip', staemme: ['флик', 'flip', 'banane', 'flick'], tags: [t('technik', 'Flip')] },
    { name: 'Schuss', staemme: ['kill', 'добив', 'смеш', 'schuss', 'smash', 'schmetter'], tags: [t('technik', 'Schuss')] },
    { name: 'Ballonabwehr', staemme: ['lobb', 'свеч', 'ballon', 'lob'], tags: [t('technik', 'Ballonabwehr')] },
    { name: 'Abwehr', staemme: ['chop', 'abwehr', 'schnittabwehr'], tags: [t('technik', 'Abwehr'), t('ziel', 'Verteidigung', 0.8)] },
    { name: 'Ballgefühl', staemme: ['ballcontrol', 'touch', 'feel', 'ballgefuehl', 'gefuehl', 'koordination', 'prellen'], tags: [t('technik', 'Ballgefühl')] },
    {
      name: 'Angriff', staemme: ['атак', 'нападен', 'angriff', 'angreif', 'offensiv', 'attack', 'attacke'],
      tags: [t('ziel', 'Angriff')].concat(ANGRIFF_TECHNIKEN.map(function (w) { return t('technik', w, 0.6); }))
    },
    {
      name: 'Verteidigung', staemme: ['defen', 'защит', 'оборон', 'verteidig', 'defensiv', 'defens'],
      tags: [t('ziel', 'Verteidigung')].concat(ABWEHR_TECHNIKEN.map(function (w) { return t('technik', w, 0.6); }))
    },
    // „laufen“ kann Aufwärmen (Joggen) oder Beinarbeit am Tisch meinen: beides finden
    {
      name: 'Laufen', staemme: ['running', 'jogging', 'jog', 'run', 'бег', 'бегать', 'пробежк', 'laufen', 'joggen', 'traben', 'rennen'],
      tags: [t('technik', 'Aufwärmen', 0.8), t('ziel', 'Beinarbeit', 0.8), t('ziel', 'Kondition', 0.6)]
    },
    { name: 'Beinarbeit', staemme: ['feet', 'передвиж', 'beinarbeit', 'lauf', 'footwork', 'bewegung', 'beine'], tags: [t('ziel', 'Beinarbeit'), t('technik', 'Beinarbeit')] },
    {
      name: 'Lange Noppen', staemme: ['шипы', 'шипов', 'шипами', 'шипам', 'шип', 'langnoppe', 'noppe', 'ln', 'pips', 'stoer', 'materialspieler'],
      tags: [t('technik', 'Lange Noppen')]
    },
    { name: 'Taktik', staemme: ['tactic', 'тактик', 'taktik', 'spielzug', 'strategie'], tags: [t('ziel', 'Taktik')] },
    { name: 'Reaktion', staemme: ['react', 'реакц', 'reaktion', 'reagier', 'wahrnehmung', 'antizip'], tags: [t('ziel', 'Reaktion')] },
    { name: 'Gruppe', staemme: ['group', 'групп', 'команд', 'gruppe', 'mannschaft', 'team', 'gruppenspiel'], tags: [t('form', 'Gruppe')] },
    { name: 'Spielform', staemme: ['game', 'игров', 'spielform'], tags: [t('technik', 'Spielform')] },
    { name: 'Konstanz', staemme: ['consisten', 'стабильн', 'надежн', 'konstan', 'sicherheit', 'fehlerfrei', 'stabil', 'gleichmaessig'], tags: [t('ziel', 'Konstanz')] },
    { name: 'Platzierung', staemme: ['accura', 'точн', 'размещ', 'platzier', 'praezis', 'ecken', 'placement', 'genauigkeit'], tags: [t('ziel', 'Platzierung')] },
    { name: 'Wettkampf', staemme: ['competition', 'соревн', 'турнир', 'матч', 'wettkampf', 'match', 'punktspiel', 'turnier', 'punkt'], tags: [t('ziel', 'Wettkampf')] },
    { name: 'Kondition', staemme: ['endurance', 'speed', 'физподг', 'физическ', 'выносл', 'скорост', 'kondition', 'ausdauer', 'fitness', 'schnelligkeit', 'tempo'], tags: [t('ziel', 'Kondition')] },
    { name: 'Technik', staemme: ['techni', 'техник', 'technik', 'bewegungsablauf'], tags: [t('ziel', 'Technik')] },
    { name: 'Anfänger', staemme: ['easy', 'kids', 'child', 'начина', 'новичк', 'дет', 'anfaenger', 'einsteiger', 'beginner', 'kinder', 'kind', 'leicht', 'einfach'], tags: [t('niveau', 'Anfänger')] },
    { name: 'Fortgeschritten', staemme: ['intermed', 'средн', 'fortgeschritten', 'mittel'], tags: [t('niveau', 'Fortgeschritten')] },
    { name: 'Leistung', staemme: ['advanc', 'expert', 'продвинут', 'профессионал', 'leistung', 'profi', 'experte', 'schwer', 'schwierig'], tags: [t('niveau', 'Leistung')] },
    { name: 'Allein', staemme: ['alone', 'myself', 'самостоят', 'одиноч', 'solo', 'allein', 'alleine', 'selbst'], tags: [t('form', 'Solo'), t('form', 'Roboter', 0.8)] },
    { name: 'Balleimer', staemme: ['bucket', 'многомяч', 'balleimer', 'multiball', 'eimer', 'balleimertraining'], tags: [t('form', 'Balleimer')] },
    { name: 'Roboter', staemme: ['робот', 'roboter', 'robo', 'maschine'], tags: [t('form', 'Roboter')] },
    { name: 'Partner', staemme: ['партнер', 'partner', 'trainingspartner'], tags: [t('form', 'Partner')] }
  ];

  function normalisieren(text) {
    return String(text || '').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/ё/g, 'е')
      .replace(/[^a-z0-9а-я]+/g, ' ')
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

  function sprache() { return (global.TTI18n && global.TTI18n.sprache) || 'de'; }

  // Text einer Übung für freie Wörter: Deutsch und die aktuelle Sprache
  function textBlob(u) {
    var sp = sprache();
    if (!u._blob || u._blobSprache !== sp) {
      var L = global.TTI18n;
      var titel = [u.titel], rest = [u.kurz, (u.schluesselwoerter || []).join(' ')];
      if (L && sp !== 'de') {
        titel.push(L.feld(u, 'titel'));
        rest.push(L.feld(u, 'kurz'), (L.feld(u, 'schluesselwoerter') || []).join(' '));
      }
      u._blobTitel = normalisieren(titel.join(' ')).split(' ');
      u._blob = normalisieren(titel.concat(rest).join(' ')).split(' ');
      u._blobSprache = sp;
    }
    return u._blob;
  }

  // Russisch beugt stark: bei längeren kyrillischen Wörtern nur den Stamm vergleichen
  function stammFrei(w) {
    return /[а-я]/.test(w) && w.length >= 6 ? w.slice(0, w.length - 2) : w;
  }

  function wortImText(woerter, gesucht) {
    gesucht = stammFrei(gesucht);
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
      return (y.treffer - x.treffer) || (y.punkte - x.punkte) || x.uebung.titel.localeCompare(y.uebung.titel, sprache());
    });
    return { analyse: a, ergebnisse: ergebnisse };
  }

  global.TTSuche = { suchen: suchen, analysieren: analysieren, normalisieren: normalisieren };
})(typeof window !== 'undefined' ? window : globalThis);
