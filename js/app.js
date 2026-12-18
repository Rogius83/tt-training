(function () {
  'use strict';

  var UEBUNGEN = window.TT_UEBUNGEN;
  var L = window.TTI18n;
  var t = L.t;
  function W(w) { return L.wert(w); }          // Anzeige eines internen Werts
  function F(u, name) { return L.feld(u, name); } // Übungstext in der aktuellen Sprache
  var NACH_ID = {};
  UEBUNGEN.forEach(function (u) { NACH_ID[u.id] = u; });

  var GRUPPEN = [
    { dim: 'technik', titel: 'Schlag / Technik', werte: ['Aufwärmen', 'Dehnen', 'Abwärmen', 'Aufschlag', 'Rückschlag', 'Topspin', 'Eröffnung', 'Konter', 'Schupf', 'Block', 'Flip', 'Schuss', 'Abwehr', 'Ballonabwehr', 'Lange Noppen', 'Beinarbeit', 'Ballgefühl', 'Spielform', 'Spaß'] },
    { dim: 'seite', titel: 'Seite', werte: ['Vorhand', 'Rückhand'] },
    { dim: 'ziel', titel: 'Ziel', werte: ['Angriff', 'Verteidigung', 'Spieleröffnung', 'Taktik', 'Beinarbeit', 'Reaktion', 'Konstanz', 'Platzierung', 'Technik', 'Kondition', 'Wettkampf'] },
    { dim: 'niveau', titel: 'Niveau', werte: ['Anfänger', 'Fortgeschritten', 'Leistung'] },
    { dim: 'form', titel: 'Trainingsform', werte: ['Partner', 'Balleimer', 'Gruppe', 'Solo', 'Roboter'] }
  ];

  var QUELLEN = {
    myTischtennis: { url: 'https://www.mytischtennis.de/training-service/ubungsdatenbank' }
  };

  // Eine Trainingsstunde: Aufwärmen + 2–3 Übungen + Abwärmen = 60 Minuten
  var STUNDE_MIN = 60;
  var AUFWAERMPROGRAMM = ['aufwaermen-einlaufen', 'aufwaermen-lauf-abc', 'aufwaermen-mobilisation', 'aufwaermen-einspielen'];
  var ABWAERMPROGRAMM = ['abwaermen-auslaufen-dehnen'];
  var MAX_HAUPTTEIL = 3;

  /** Phase einer Übung in der Stunde: 'auf', 'haupt' oder 'ab'. */
  function phase(u) {
    var t = alsListe(u.technik)[0];
    if (t === 'Aufwärmen') return 'auf';
    if (t === 'Abwärmen') return 'ab';
    return 'haupt';
  }

  var zustand = {
    suche: '',
    filter: { technik: [], seite: [], ziel: [], niveau: [], form: [] },
    einheit: ladeEinheit()
  };

  var $ = function (id) { return document.getElementById(id); };

  // ───────── Hilfen ─────────
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function alsListe(w) { return Array.isArray(w) ? w : [w]; }

  function ladeEinheit() {
    try {
      var roh = localStorage.getItem('tt-einheit');
      var liste = roh ? JSON.parse(roh) : [];
      return Array.isArray(liste) ? liste.filter(function (id) { return typeof id === 'string'; }) : [];
    } catch (e) { return []; }
  }

  function speichereEinheit() {
    try { localStorage.setItem('tt-einheit', JSON.stringify(zustand.einheit)); } catch (e) { /* ohne Speicher weiter */ }
    zeigeEinheitZahl();
  }

  function ohneSkizze(u) {
    if (alsListe(u.technik).indexOf('Spaß') !== -1) {
      // Tannenbaum mit Stern für Spaß- und Feier-Übungen
      return '<div class="ohne-skizze" role="img" aria-label="' + esc(W('Spaß')) + '"><svg viewBox="0 0 32 32" aria-hidden="true">' +
        '<path d="M16 4 L24 14 H20 L26 22 H21 L28 29 H4 L11 22 H6 L12 14 H8 Z" fill="#2f9e44"/>' +
        '<rect x="14" y="29" width="4" height="3" fill="#8d5524"/><circle cx="16" cy="4" r="2.6" fill="#ffd43b"/>' +
        '<circle cx="13" cy="17" r="1.6" fill="#e03131"/><circle cx="19" cy="24" r="1.6" fill="#e03131"/><circle cx="11" cy="25" r="1.4" fill="#ffd43b"/></svg></div>';
    }
    if (phase(u) !== 'haupt') {
      // Laufende Figur für Auf- und Abwärmen
      return '<div class="ohne-skizze" role="img" aria-label="' + esc(t('ohneTisch')) + '"><svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="#74f0c1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="19" cy="5" r="2.6" fill="#74f0c1" stroke="none"/>' +
        '<path d="M17 10 L13 18 L18 22 L16 29"/><path d="M13 18 L8 24"/><path d="M16 11 L22 14 L25 11"/><path d="M16 11 L10 12 L8 16"/></svg></div>';
    }
    return '<div class="ohne-skizze" role="img" aria-label="' + esc(t('ohneTisch')) + '"><svg viewBox="0 0 32 32" aria-hidden="true">' +
      '<circle cx="13" cy="13" r="11" fill="#d9480f"/><rect x="19" y="19" width="5" height="12" rx="2" transform="rotate(-45 21 25)" fill="#843c0c"/>' +
      '<circle cx="26" cy="7" r="4" fill="#ffd43b"/></svg></div>';
  }

  function skizzeHtml(u, klein) {
    return u.skizze ? TTSkizze.svg(u.skizze, { klein: klein, titel: t('tischskizze') + ': ' + F(u, 'titel') }) : ohneSkizze(u);
  }

  /** Fügt eine Übung passend zur Phase ein: Aufwärmen vorn, Abwärmen hinten, Rest dazwischen. */
  function zurEinheit(id) {
    var l = zustand.einheit;
    if (l.indexOf(id) !== -1 || !NACH_ID[id]) return;
    var p = phase(NACH_ID[id]);
    var pos;
    if (p === 'ab') {
      pos = l.length;
    } else if (p === 'auf') {
      pos = 0;
      while (pos < l.length && NACH_ID[l[pos]] && phase(NACH_ID[l[pos]]) === 'auf') pos++;
    } else {
      pos = l.length;
      while (pos > 0 && NACH_ID[l[pos - 1]] && phase(NACH_ID[l[pos - 1]]) === 'ab') pos--;
    }
    l.splice(pos, 0, id);
  }

  /** Stellt eine Stunde zusammen: Aufwärmen, die besten 2–3 Treffer, Abwärmen. */
  function stundePlanen(kandidaten) {
    var fest = AUFWAERMPROGRAMM.concat(ABWAERMPROGRAMM);
    var rest = STUNDE_MIN - fest.reduce(function (s, id) { return s + NACH_ID[id].dauer; }, 0);
    var haupt = [];
    // Gleiche Trainingsform wie der beste Treffer zuerst (keine Roboter-Übung in einer Partnerstunde)
    var form = kandidaten.length ? kandidaten[0].form : null;
    var sortiert = kandidaten.filter(function (u) { return u.form === form; })
      .concat(kandidaten.filter(function (u) { return u.form !== form; }));
    sortiert.forEach(function (u) {
      if (haupt.length >= MAX_HAUPTTEIL || phase(u) !== 'haupt' || u.dauer > rest) return;
      haupt.push(u.id);
      rest -= u.dauer;
    });
    return { ids: AUFWAERMPROGRAMM.concat(haupt, ABWAERMPROGRAMM), anzahlHaupt: haupt.length };
  }

  // ───────── Filter ─────────
  function passtFilter(u, ausser) {
    return GRUPPEN.every(function (g) {
      if (g.dim === ausser) return true;
      var aktiv = zustand.filter[g.dim];
      if (!aktiv.length) return true;
      var werte = alsListe(u[g.dim]);
      return aktiv.some(function (a) { return werte.indexOf(a) !== -1; });
    });
  }

  function zeichneFilter() {
    var html = GRUPPEN.map(function (g) {
      var chips = g.werte.map(function (w) {
        return '<button type="button" class="chip" data-dim="' + g.dim + '" data-wert="' + esc(w) + '" aria-pressed="false">' +
          esc(W(w)) + ' <span class="n"></span></button>';
      }).join('');
      return '<div class="gruppe"><h3>' + esc(t('gruppe_' + g.dim)) + '</h3><div class="chips">' + chips + '</div></div>';
    }).join('');
    $('filterGruppen').innerHTML = html;
  }

  function baueFilter() {
    zeichneFilter();

    $('filterGruppen').addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      var liste = zustand.filter[b.dataset.dim];
      var i = liste.indexOf(b.dataset.wert);
      if (i === -1) liste.push(b.dataset.wert); else liste.splice(i, 1);
      zeigeListe();
    });

    $('filterLeeren').addEventListener('click', function () {
      GRUPPEN.forEach(function (g) { zustand.filter[g.dim] = []; });
      zeigeListe();
    });

    // Breiter Bildschirm: Filter als offene Seitenleiste; Handy: eingeklappt.
    var breit = window.matchMedia('(min-width: 900px)');
    $('filter').open = breit.matches;
    breit.addEventListener('change', function (e) { $('filter').open = e.matches; });
  }

  function aktualisiereFilterChips(basis) {
    var aktivGesamt = 0;
    document.querySelectorAll('#filterGruppen .chip').forEach(function (b) {
      var dim = b.dataset.dim, wert = b.dataset.wert;
      var an = zustand.filter[dim].indexOf(wert) !== -1;
      if (an) aktivGesamt++;
      b.setAttribute('aria-pressed', an ? 'true' : 'false');
      // Anzahl, die man mit diesem Chip zusätzlich erhalten würde
      var n = basis.filter(function (u) { return passtFilter(u, dim) && alsListe(u[dim]).indexOf(wert) !== -1; }).length;
      b.querySelector('.n').textContent = n;
      // 0 Treffer zusammen mit den anderen Filtern: blass, aber ein aktiver Chip bleibt abwählbar
      var leer = n === 0 && !an;
      b.classList.toggle('ohne-treffer', leer);
      b.disabled = leer;
      b.title = leer ? t('ohneTreffer') : '';
    });
    $('filterZahl').hidden = aktivGesamt === 0;
    $('filterZahl').textContent = aktivGesamt;
    $('filterLeeren').hidden = aktivGesamt === 0;
  }

  // ───────── Suche ─────────
  function baueSuche() {
    var feld = $('suchfeld');
    var timer;
    feld.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { zustand.suche = feld.value; zeigeListe(); }, 120);
    });
    $('sucheLeeren').addEventListener('click', function () {
      feld.value = ''; zustand.suche = ''; zeigeListe(); feld.focus();
    });
    zeichneBeispiele();
    $('beispiele').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      feld.value = b.textContent; zustand.suche = feld.value; zeigeListe();
    });
  }

  function zeichneBeispiele() {
    $('beispiele').innerHTML = L.beispiele().map(function (b) {
      return '<button type="button">' + esc(b) + '</button>';
    }).join('');
  }

  function zeigeErkannt(analyse) {
    var el = $('erkannt');
    if (!analyse || (!analyse.konzepte.length && !analyse.frei.length)) { el.innerHTML = ''; return; }
    el.innerHTML = '<span>' + esc(t('gesuchtNach')) + '</span>' +
      analyse.konzepte.map(function (k) { return '<span class="tag-erkannt">' + esc(W(k.name)) + '</span>'; }).join('') +
      analyse.frei.map(function (w) {
        var anzeige = { kontranoppe: t('gegenNoppen') }[w] || w; // interne Kunstwörter lesbar zeigen
        return '<span class="tag-frei">„' + esc(anzeige) + '“</span>';
      }).join('');
  }

  // ───────── Liste ─────────
  function plusKnopf(u, klasse) {
    var drin = zustand.einheit.indexOf(u.id) !== -1;
    return '<button type="button" class="' + klasse + '" data-einheit="' + esc(u.id) + '" aria-pressed="' + drin + '"' +
      ' aria-label="' + esc(t(drin ? 'entfernenAria' : 'hinzuAria')) + ': ' + esc(F(u, 'titel')) + '"' +
      ' title="' + esc(t(drin ? 'drinTitel' : 'hinzuAria')) + '">' +
      (drin ? '✓' : '+') + '</button>';
  }

  function karte(u) {
    var technik = alsListe(u.technik)[0];
    return '<div class="karte-rahmen">' + plusKnopf(u, 'plus') +
      '<a class="karte" href="#/uebung/' + encodeURIComponent(u.id) + '">' +
      '<div class="bild">' + skizzeHtml(u, true) + '</div>' +
      '<div><h2>' + esc(F(u, 'titel')) + '</h2><p>' + esc(F(u, 'kurz')) + '</p>' +
      '<div class="meta">' +
      '<span class="pill technik">' + esc(W(technik)) + '</span>' +
      (alsListe(u.seite).length ? '<span class="pill">' + esc(alsListe(u.seite).map(W).join(' / ')) + '</span>' : '') +
      '<span class="pill niveau-' + esc(u.niveau) + '">' + esc(W(u.niveau)) + '</span>' +
      '<span class="pill">' + esc(W(u.form)) + '</span>' +
      '<span class="pill">' + u.dauer + ' ' + esc(t('min')) + '</span>' +
      '</div></div></a></div>';
  }

  // ───────── Einheit umschalten (Karten-„+“ und Detail-Knöpfe) ─────────
  var toastTimer;
  function toast(text) {
    var el = $('toast');
    el.textContent = text;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2200);
  }

  function einheitUmschalten(id) {
    var i = zustand.einheit.indexOf(id);
    if (i === -1) {
      zurEinheit(id);
      toast(t('toastHinzu'));
    } else {
      zustand.einheit.splice(i, 1);
      toast(t('toastWeg'));
    }
    speichereEinheit();
    // Alle Knöpfe dieser Übung auf der Seite aktualisieren
    document.querySelectorAll('[data-einheit="' + id + '"]').forEach(function (b) {
      var neu = document.createElement('div');
      neu.innerHTML = b.classList.contains('plus') ? plusKnopf(NACH_ID[id], 'plus') : detailKnopf(NACH_ID[id], b.dataset.ort);
      b.replaceWith(neu.firstChild);
    });
  }

  function detailKnopf(u, ort) {
    var drin = zustand.einheit.indexOf(u.id) !== -1;
    return '<button type="button" class="knopf' + (drin ? ' zweit' : '') + '" data-einheit="' + esc(u.id) + '" data-ort="' + ort + '" aria-pressed="' + drin + '">' +
      esc(t(drin ? 'knopfDrin' : 'knopfHinzu')) + '</button>';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-einheit]');
    if (!b) return;
    e.preventDefault();
    einheitUmschalten(b.dataset.einheit);
  });

  function zeigeListe() {
    $('sucheLeeren').hidden = !zustand.suche;
    var ergebnis = TTSuche.suchen(UEBUNGEN, zustand.suche);
    zeigeErkannt(ergebnis.analyse);

    var basis = ergebnis.ergebnisse ? ergebnis.ergebnisse.map(function (e) { return e.uebung; }) : UEBUNGEN;
    aktualisiereFilterChips(basis);

    var html = '';
    var anzahl = 0;
    var anzahlText = null;
    var kandidaten = [];
    if (ergebnis.ergebnisse) {
      var treffer = ergebnis.ergebnisse.filter(function (e) { return passtFilter(e.uebung); });
      var voll = treffer.filter(function (e) { return e.vollstaendig; });
      var teil = treffer.filter(function (e) { return !e.vollstaendig; });
      anzahl = treffer.length;
      kandidaten = (voll.length ? voll : teil).map(function (e) { return e.uebung; });
      if (voll.length && teil.length) {
        anzahlText = L.anzahl(voll.length, true) + ' · ' + teil.length + ' ' + t('teilweise');
      }
      html += voll.map(function (e) { return karte(e.uebung); }).join('');
      if (teil.length) {
        html += '<h3 class="zwischentitel">' + esc(t(voll.length ? 'passtTeilweise' : 'keinAlle')) + '</h3>';
        html += teil.map(function (e) { return karte(e.uebung); }).join('');
      }
    } else {
      var gefiltert = UEBUNGEN.filter(function (u) { return passtFilter(u); });
      anzahl = gefiltert.length;
      html = gefiltert.map(karte).join('');
      var filterAktiv = GRUPPEN.some(function (g) { return zustand.filter[g.dim].length; });
      if (filterAktiv) kandidaten = gefiltert;
    }

    if (!anzahl) {
      html = '<div class="leer">' + esc(t('keine')) + '</div>';
    }
    $('liste').innerHTML = html;
    $('anzahl').textContent = anzahlText || L.anzahl(anzahl);

    // „Stunde planen“ nur, wenn gesucht/gefiltert wurde und Trainingsübungen dabei sind
    zustand.kandidaten = kandidaten.filter(function (u) { return phase(u) === 'haupt'; });
    $('stundePlanen').classList.toggle('wartet', zustand.kandidaten.length === 0);
  }

  function baueStundePlanen() {
    $('stundePlanen').addEventListener('click', function () {
      if (!zustand.kandidaten || !zustand.kandidaten.length) {
        toast(t('tippEingeben'));
        window.scrollTo(0, 0);
        $('suchfeld').focus();
        return;
      }
      var plan = stundePlanen(zustand.kandidaten);
      if (zustand.einheit.length &&
          !window.confirm(t('ersetzen', { n: L.anzahl(zustand.einheit.length) }))) {
        return;
      }
      zustand.einheit = plan.ids;
      speichereEinheit();
      location.hash = '#/einheit';
    });
  }

  // ───────── Detail ─────────
  function legende(u) {
    if (!u.skizze || !u.skizze.wege.length) return '';
    var rolleB = L.rolleB(u);
    var items = u.skizze.wege.map(function (w, i) {
      var spieler = w[0].charAt(0);
      var wer = spieler === 'A' ? t('du') : rolleB;
      return '<li><span class="nr" style="background:' + TTSkizze.farbe[spieler] + '">' + (i + 1) + '</span>' +
        '<span><span class="wer">' + esc(wer) + ':</span> ' + esc(L.weg(u, i)) + '</span></li>';
    }).join('');
    return '<ol class="legende">' + items + '</ol>' +
      '<p class="legende-hinweis">' + esc(t('legendeHinweis', { b: rolleB })) +
      (u.skizze.lauf && u.skizze.lauf.length ? esc(t('laufweg')) : '') + '.</p>';
  }

  function istBewegung(u) {
    return !!(u.animation && (u.animation.bewegung || u.animation.szene));
  }

  function hatAnimation(u) {
    if (!u.animation) return false;
    return istBewegung(u) ? !!window.TTBewegung : !!(u.skizze && window.TTAnimation);
  }

  function skizzeMitAnimation(u) {
    if (!hatAnimation(u)) return skizzeHtml(u, false);
    // Aufwärmen/Abwärmen: nur die Animation; beim Drucken das Symbol
    if (istBewegung(u)) return '<div class="anim-box"></div><div class="skizze-box" hidden>' + skizzeHtml(u, false) + '</div>';
    return '<div class="skizze-wahl" role="tablist" aria-label="' + esc(t('darstellung')) + '">' +
      '<button type="button" role="tab" aria-selected="true" data-wahl="anim">' + esc(t('animation')) + '</button>' +
      '<button type="button" role="tab" aria-selected="false" data-wahl="skizze">' + esc(t('skizze')) + '</button>' +
      '</div>' +
      '<div class="anim-box"></div>' +
      '<div class="skizze-box" hidden>' + skizzeHtml(u, false) + '</div>';
  }

  function animationEinrichten(el, u) {
    var box = el.querySelector('.anim-box');
    if (istBewegung(u)) {
      var zeilen = el.querySelectorAll('.abschnitt.ablauf li');
      var anim = TTBewegung.starte(box, u, {
        onZeile: function (z) { zeilen.forEach(function (li, i) { li.classList.toggle('aktiv', i === z); }); }
      });
      // Ablaufzeilen mit eigener Station anklickbar: Animation springt dorthin
      if (anim && anim.zeigeZeile && zeilen.length) {
        var hinweis = document.createElement('p');
        hinweis.className = 'ablauf-hinweis';
        hinweis.textContent = t('zeileZeigen');
        zeilen[0].parentNode.parentNode.insertBefore(hinweis, zeilen[0].parentNode);
        zeilen.forEach(function (li, i) {
          if (anim.zeilen.indexOf(i) === -1) return;
          li.classList.add('klickbar');
          li.tabIndex = 0;
          li.setAttribute('role', 'button');
          var springe = function () {
            anim.zeigeZeile(i);
            var r = box.getBoundingClientRect();
            if (r.bottom < 0 || r.top > window.innerHeight - 80) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
          };
          li.addEventListener('click', springe);
          li.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); springe(); }
          });
        });
      }
      return;
    }
    var skizzeBox = el.querySelector('.skizze-box');
    var punkte = el.querySelectorAll('.legende li');
    var anim = TTAnimation.starte(box, u, {
      onSchlag: function (k) {
        punkte.forEach(function (li, i) { li.classList.toggle('aktiv', i === k); });
      }
    });
    el.querySelector('.skizze-wahl').addEventListener('click', function (e) {
      var b = e.target.closest('[data-wahl]');
      if (!b) return;
      var animAn = b.dataset.wahl === 'anim';
      box.hidden = !animAn;
      skizzeBox.hidden = animAn;
      el.querySelectorAll('[data-wahl]').forEach(function (k) {
        k.setAttribute('aria-selected', String(k === b));
      });
      if (animAn) anim.spiele();
      else {
        anim.pause();
        punkte.forEach(function (li) { li.classList.remove('aktiv'); });
      }
    });
  }

  function abschnitt(titel, klasse, eintraege, geordnet) {
    if (!eintraege || !eintraege.length) return '';
    var tag = geordnet ? 'ol' : 'ul';
    return '<div class="abschnitt ' + klasse + '"><h2>' + esc(titel) + '</h2><' + tag + '>' +
      eintraege.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</' + tag + '></div>';
  }

  function zeigeDetail(id) {
    var u = NACH_ID[id];
    var el = $('ansichtDetail');
    if (!u) {
      el.innerHTML = '<a class="zurueck" href="#/">' + esc(t('zurUebersicht')) + '</a><div class="leer">' + esc(t('gibtsNicht')) + '</div>';
      return;
    }
    var worte = [].concat(alsListe(u.technik), alsListe(u.seite), alsListe(u.ziel), [u.niveau, u.form]).map(W)
      .concat(F(u, 'schluesselwoerter') || []);
    var einzigartig = worte.filter(function (w, i) { return worte.indexOf(w) === i; });

    el.innerHTML =
      '<a class="zurueck" href="#/">' + esc(t('zurUebersicht')) + '</a>' +
      '<article class="detail">' +
      '<h1>' + esc(F(u, 'titel')) + '</h1>' +
      '<div class="meta">' + alsListe(u.technik).map(function (x) { return '<span class="pill technik">' + esc(W(x)) + '</span>'; }).join('') + '</div>' +
      '<p class="einleitung">' + esc(F(u, 'kurz')) + '</p>' +
      '<div class="knopfzeile oben">' + detailKnopf(u, 'oben') + '</div>' +
      '<div class="detail-raster">' +
      '<div class="detail-skizze">' + skizzeMitAnimation(u) + legende(u) + '</div>' +
      '<div>' +
      '<div class="infozeile">' +
      '<div class="info"><b>' + esc(t('niveau')) + '</b>' + esc(W(u.niveau)) + '</div>' +
      '<div class="info"><b>' + esc(t('dauer')) + '</b>' + esc(t('ca')) + ' ' + u.dauer + ' ' + esc(t('min')) + '</div>' +
      '<div class="info"><b>' + esc(t('form')) + '</b>' + esc(W(u.form)) + '</div>' +
      (alsListe(u.seite).length ? '<div class="info"><b>' + esc(t('seite')) + '</b>' + esc(alsListe(u.seite).map(W).join(', ')) + '</div>' : '') +
      '<div class="info"><b>' + esc(t('ziel')) + '</b>' + esc(alsListe(u.ziel).map(W).join(', ')) + '</div>' +
      '</div>' +
      (u.material && u.material !== '–' ? '<p><b>' + esc(t('material')) + ':</b> ' + esc(F(u, 'material')) + '</p>' : '') +
      abschnitt(t('ablauf'), 'ablauf', F(u, 'ablauf'), true) +
      abschnitt(t('achten'), 'achten', F(u, 'achten')) +
      abschnitt(t('fehler'), 'fehler', F(u, 'fehler')) +
      abschnitt(t('varianten'), 'varianten', F(u, 'varianten')) +
      (QUELLEN[u.quelle] ? '<p class="quelle">' + t('quelleText', { q: '<a href="' + QUELLEN[u.quelle].url + '" target="_blank" rel="noopener">' +
        esc(t('quelleName')) + '</a>' }) + '</p>' : '') +
      '<div class="abschnitt"><h2>' + esc(t('schlagwoerter')) + '</h2><div class="chips schlagworte">' +
      einzigartig.map(function (w) { return '<button type="button" class="chip" data-suche="' + esc(w) + '">' + esc(w) + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="knopfzeile">' +
      detailKnopf(u, 'unten') +
      '<button type="button" class="knopf zweit" onclick="window.print()">' + esc(t('drucken')) + '</button>' +
      '</div>' +
      '</div></div></article>';

    if (hatAnimation(u)) animationEinrichten(el, u);

    el.querySelector('.schlagworte').addEventListener('click', function (e) {
      var b = e.target.closest('[data-suche]');
      if (!b) return;
      $('suchfeld').value = b.dataset.suche;
      zustand.suche = b.dataset.suche;
      location.hash = '#/';
    });
  }

  // ───────── Einheit ─────────
  function zeigeEinheitZahl() {
    $('einheitZahl').textContent = zustand.einheit.length;
  }

  var PHASEN = ['auf', 'haupt', 'ab'].map(function (key) {
    return { key: key, get name() { return t('phase_' + key); } };
  });

  function zeitbalken(liste, summe) {
    var minuten = { auf: 0, haupt: 0, ab: 0 };
    liste.forEach(function (u) { minuten[phase(u)] += u.dauer; });
    var skala = Math.max(STUNDE_MIN, summe);
    var balken = PHASEN.map(function (p) {
      return minuten[p.key] ? '<span class="seg seg-' + p.key + '" style="width:' + (minuten[p.key] / skala * 100) + '%" title="' + esc(p.name) + ': ' + minuten[p.key] + ' ' + esc(t('min')) + '"></span>' : '';
    }).join('');
    var marke = summe > STUNDE_MIN ? '<span class="marke-60" style="left:' + (STUNDE_MIN / skala * 100) + '%"></span>' : '';
    var legende = PHASEN.map(function (p) {
      return '<span><i class="punkt seg-' + p.key + '"></i>' + esc(p.name) + ' ' + minuten[p.key] + ' ' + esc(t('min')) + '</span>';
    }).join('');
    var status;
    if (summe === STUNDE_MIN) status = t('genauStunde');
    else if (summe < STUNDE_MIN) status = t('nochFrei', { n: STUNDE_MIN - summe });
    else status = t('laenger', { n: summe - STUNDE_MIN });
    return '<div class="zeit">' +
      '<div class="zeit-kopf"><b>' + esc(t('vonMin', { s: summe, g: STUNDE_MIN })) + '</b><span>' + esc(status) + '</span></div>' +
      '<div class="balken" role="img" aria-label="' + esc(t('zeitAria')) + '">' + balken + marke + '</div>' +
      '<div class="zeit-legende">' + legende + '</div></div>';
  }

  function vorschlaege(liste) {
    var hat = { auf: false, haupt: 0, ab: false };
    liste.forEach(function (u) { var p = phase(u); if (p === 'haupt') hat.haupt++; else hat[p] = true; });
    var k = [];
    if (!hat.auf) k.push('<button type="button" class="knopf zweit" data-plan="auf">' + esc(t('plusAuf')) + '</button>');
    if (!hat.ab) k.push('<button type="button" class="knopf zweit" data-plan="ab">' + esc(t('plusAb')) + '</button>');
    var hinweis = hat.haupt < 2
      ? '<p class="hinweis">' + esc(t('hinweisStunde')) + '</p>'
      : '';
    return hinweis + (k.length ? '<div class="knopfzeile vorschlaege">' + k.join('') + '</div>' : '');
  }

  function zeigeEinheit() {
    var el = $('ansichtEinheit');
    var liste = zustand.einheit.map(function (id) { return NACH_ID[id]; }).filter(Boolean);
    var summe = liste.reduce(function (s, u) { return s + u.dauer; }, 0);

    var inhalt;
    if (!liste.length) {
      inhalt = '<div class="leer">' + esc(t('leerEinheit')) + '</div>' +
        vorschlaege(liste);
    } else {
      var letztePhase = null;
      inhalt = zeitbalken(liste, summe) + vorschlaege(liste) + '<ol class="einheit-liste">' + liste.map(function (u, i) {
        var p = phase(u);
        var kopf = '';
        if (p !== letztePhase) {
          kopf = '<li class="phase-kopf"><i class="punkt seg-' + p + '"></i>' +
            esc(PHASEN.filter(function (x) { return x.key === p; })[0].name) + '</li>';
          letztePhase = p;
        }
        return kopf + '<li><span class="pos">' + (i + 1) + '.</span>' +
          '<span><a href="#/uebung/' + encodeURIComponent(u.id) + '">' + esc(F(u, 'titel')) + '</a><br>' +
          '<small>' + esc(W(alsListe(u.technik)[0])) + ' · ' + esc(W(u.form)) + ' · ' + u.dauer + ' ' + esc(t('min')) + '</small></span>' +
          '<span class="aktionen">' +
          '<button type="button" data-aktion="hoch" data-i="' + i + '" aria-label="' + esc(t('hoch')) + '"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
          '<button type="button" data-aktion="runter" data-i="' + i + '" aria-label="' + esc(t('runter')) + '"' + (i === liste.length - 1 ? ' disabled' : '') + '>↓</button>' +
          '<button type="button" data-aktion="weg" data-i="' + i + '" aria-label="' + esc(t('weg')) + '">×</button>' +
          '</span></li>';
      }).join('') + '</ol>' +
        '<p class="summe">' + esc(t('gesamt', { n: L.anzahl(liste.length), m: summe })) + '</p>' +
        '<div class="knopfzeile"><button type="button" class="knopf zweit" onclick="window.print()">' + esc(t('drucken')) + '</button>' +
        '<button type="button" class="knopf zweit" id="einheitLeeren">' + esc(t('listeLeeren')) + '</button></div>';
    }

    el.innerHTML = '<a class="zurueck" href="#/">' + esc(t('zurUebersicht')) + '</a><article class="detail"><h1>' + esc(t('meineTrainingseinheit')) + '</h1>' + inhalt + '</article>';

    el.querySelectorAll('button[data-plan]').forEach(function (b) {
      b.addEventListener('click', function () {
        var ids = b.dataset.plan === 'auf' ? AUFWAERMPROGRAMM : ABWAERMPROGRAMM;
        ids.forEach(zurEinheit);
        speichereEinheit();
        zeigeEinheit();
      });
    });

    var ol = el.querySelector('.einheit-liste');
    if (ol) {
      ol.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-aktion]');
        if (!b) return;
        var i = Number(b.dataset.i);
        var l = zustand.einheit;
        if (b.dataset.aktion === 'weg') l.splice(i, 1);
        if (b.dataset.aktion === 'hoch' && i > 0) l.splice(i - 1, 0, l.splice(i, 1)[0]);
        if (b.dataset.aktion === 'runter' && i < l.length - 1) l.splice(i + 1, 0, l.splice(i, 1)[0]);
        speichereEinheit();
        zeigeEinheit();
      });
      $('einheitLeeren').addEventListener('click', function () {
        zustand.einheit = [];
        speichereEinheit();
        zeigeEinheit();
      });
    }
  }

  // ───────── Navigation ─────────
  var listenScroll = 0;

  function route() {
    var h = location.hash || '#/';
    var teile = h.replace(/^#\/?/, '').split('/');
    var istListe = !teile[0];

    if (!$('ansichtListe').hidden && !istListe) listenScroll = window.scrollY;

    $('ansichtListe').hidden = !istListe;
    $('ansichtDetail').hidden = teile[0] !== 'uebung';
    $('ansichtEinheit').hidden = teile[0] !== 'einheit';

    if (teile[0] === 'uebung') {
      zeigeDetail(decodeURIComponent(teile[1] || ''));
      window.scrollTo(0, 0);
      var gewaehlt = NACH_ID[decodeURIComponent(teile[1] || '')];
      document.title = gewaehlt ? F(gewaehlt, 'titel') + ' · TT-Training' : 'TT-Training';
    } else if (teile[0] === 'einheit') {
      zeigeEinheit();
      window.scrollTo(0, 0);
      document.title = t('meineEinheit') + ' · TT-Training';
    } else {
      zeigeListe();
      window.scrollTo(0, listenScroll);
      document.title = 'TT-Training';
    }
  }

  L.baueMenue($('sprache'));
  L.uebersetzeSeite();
  L.beiWechsel(function () {
    L.uebersetzeSeite();
    zeichneFilter();
    zeichneBeispiele();
    route();
  });
  baueFilter();
  baueSuche();
  baueStundePlanen();
  zeigeEinheitZahl();
  window.addEventListener('hashchange', route);
  route();
})();
