(function () {
  'use strict';

  var UEBUNGEN = window.TT_UEBUNGEN;
  var NACH_ID = {};
  UEBUNGEN.forEach(function (u) { NACH_ID[u.id] = u; });

  var GRUPPEN = [
    { dim: 'technik', titel: 'Schlag / Technik', werte: ['Aufwärmen', 'Dehnen', 'Abwärmen', 'Aufschlag', 'Rückschlag', 'Topspin', 'Eröffnung', 'Konter', 'Schupf', 'Block', 'Flip', 'Schuss', 'Abwehr', 'Ballonabwehr', 'Lange Noppen', 'Beinarbeit', 'Ballgefühl', 'Spielform'] },
    { dim: 'seite', titel: 'Seite', werte: ['Vorhand', 'Rückhand'] },
    { dim: 'ziel', titel: 'Ziel', werte: ['Angriff', 'Verteidigung', 'Spieleröffnung', 'Taktik', 'Beinarbeit', 'Reaktion', 'Konstanz', 'Platzierung', 'Technik', 'Kondition', 'Wettkampf'] },
    { dim: 'niveau', titel: 'Niveau', werte: ['Anfänger', 'Fortgeschritten', 'Leistung'] },
    { dim: 'form', titel: 'Trainingsform', werte: ['Partner', 'Balleimer', 'Gruppe', 'Solo', 'Roboter'] }
  ];

  var BEISPIELE = ['Angriff mit der Rückhand', 'Aufschlag', 'Beinarbeit für Anfänger', 'Rückschlag kurz', 'Aufwärmen', 'Allein üben', 'Verteidigung'];

  var QUELLEN = {
    myTischtennis: { name: 'myTischtennis-Übungsdatenbank', url: 'https://www.mytischtennis.de/training-service/ubungsdatenbank' }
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
    if (phase(u) !== 'haupt') {
      // Laufende Figur für Auf- und Abwärmen
      return '<div class="ohne-skizze" role="img" aria-label="Übung ohne Tisch"><svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="#74f0c1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="19" cy="5" r="2.6" fill="#74f0c1" stroke="none"/>' +
        '<path d="M17 10 L13 18 L18 22 L16 29"/><path d="M13 18 L8 24"/><path d="M16 11 L22 14 L25 11"/><path d="M16 11 L10 12 L8 16"/></svg></div>';
    }
    return '<div class="ohne-skizze" role="img" aria-label="Übung ohne Tisch"><svg viewBox="0 0 32 32" aria-hidden="true">' +
      '<circle cx="13" cy="13" r="11" fill="#d9480f"/><rect x="19" y="19" width="5" height="12" rx="2" transform="rotate(-45 21 25)" fill="#843c0c"/>' +
      '<circle cx="26" cy="7" r="4" fill="#ffd43b"/></svg></div>';
  }

  function skizzeHtml(u, klein) {
    return u.skizze ? TTSkizze.svg(u.skizze, { klein: klein, titel: 'Tischskizze: ' + u.titel }) : ohneSkizze(u);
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

  function baueFilter() {
    var html = GRUPPEN.map(function (g) {
      var chips = g.werte.map(function (w) {
        return '<button type="button" class="chip" data-dim="' + g.dim + '" data-wert="' + esc(w) + '" aria-pressed="false">' +
          esc(w) + ' <span class="n"></span></button>';
      }).join('');
      return '<div class="gruppe"><h3>' + esc(g.titel) + '</h3><div class="chips">' + chips + '</div></div>';
    }).join('');
    $('filterGruppen').innerHTML = html;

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
      b.title = leer ? 'Zusammen mit den gewählten Filtern gibt es hier keine Übung' : '';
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
    $('beispiele').innerHTML = BEISPIELE.map(function (b) {
      return '<button type="button">' + esc(b) + '</button>';
    }).join('');
    $('beispiele').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      feld.value = b.textContent; zustand.suche = feld.value; zeigeListe();
    });
  }

  function zeigeErkannt(analyse) {
    var el = $('erkannt');
    if (!analyse || (!analyse.konzepte.length && !analyse.frei.length)) { el.innerHTML = ''; return; }
    el.innerHTML = '<span>Gesucht nach:</span>' +
      analyse.konzepte.map(function (k) { return '<span class="tag-erkannt">' + esc(k.name) + '</span>'; }).join('') +
      analyse.frei.map(function (w) {
        var anzeige = { kontranoppe: 'gegen Noppen' }[w] || w; // interne Kunstwörter lesbar zeigen
        return '<span class="tag-frei">„' + esc(anzeige) + '“</span>';
      }).join('');
  }

  // ───────── Liste ─────────
  function plusKnopf(u, klasse) {
    var drin = zustand.einheit.indexOf(u.id) !== -1;
    return '<button type="button" class="' + klasse + '" data-einheit="' + esc(u.id) + '" aria-pressed="' + drin + '"' +
      ' aria-label="' + (drin ? 'Aus meiner Einheit entfernen' : 'Zu meiner Einheit hinzufügen') + ': ' + esc(u.titel) + '"' +
      ' title="' + (drin ? 'In meiner Einheit – tippen zum Entfernen' : 'Zu meiner Einheit hinzufügen') + '">' +
      (drin ? '✓' : '+') + '</button>';
  }

  function karte(u) {
    var technik = alsListe(u.technik)[0];
    return '<div class="karte-rahmen">' + plusKnopf(u, 'plus') +
      '<a class="karte" href="#/uebung/' + encodeURIComponent(u.id) + '">' +
      '<div class="bild">' + skizzeHtml(u, true) + '</div>' +
      '<div><h2>' + esc(u.titel) + '</h2><p>' + esc(u.kurz) + '</p>' +
      '<div class="meta">' +
      '<span class="pill technik">' + esc(technik) + '</span>' +
      (alsListe(u.seite).length ? '<span class="pill">' + esc(alsListe(u.seite).join(' / ')) + '</span>' : '') +
      '<span class="pill niveau-' + esc(u.niveau) + '">' + esc(u.niveau) + '</span>' +
      '<span class="pill">' + esc(u.form) + '</span>' +
      '<span class="pill">' + u.dauer + ' min</span>' +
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
      toast('Zu „Meine Einheit“ hinzugefügt');
    } else {
      zustand.einheit.splice(i, 1);
      toast('Aus „Meine Einheit“ entfernt');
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
      (drin ? '✓ In meiner Einheit · entfernen' : '+ Zur Einheit hinzufügen') + '</button>';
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
        anzahlText = voll.length + (voll.length === 1 ? ' passende Übung' : ' passende Übungen') + ' · ' + teil.length + ' teilweise';
      }
      html += voll.map(function (e) { return karte(e.uebung); }).join('');
      if (teil.length) {
        html += '<h3 class="zwischentitel">' + (voll.length ? 'Passt teilweise' : 'Keine Übung passt zu allen Begriffen. Teilweise passend:') + '</h3>';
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
      html = '<div class="leer">Keine passende Übung gefunden. Versuch andere Begriffe oder setze Filter zurück.</div>';
    }
    $('liste').innerHTML = html;
    $('anzahl').textContent = anzahlText || (anzahl === 1 ? '1 Übung' : anzahl + ' Übungen');

    // „Stunde planen“ nur, wenn gesucht/gefiltert wurde und Trainingsübungen dabei sind
    zustand.kandidaten = kandidaten.filter(function (u) { return phase(u) === 'haupt'; });
    $('stundePlanen').classList.toggle('wartet', zustand.kandidaten.length === 0);
  }

  function baueStundePlanen() {
    $('stundePlanen').addEventListener('click', function () {
      if (!zustand.kandidaten || !zustand.kandidaten.length) {
        toast('Gib zuerst ein, was du trainieren willst – z. B. „Rückhand Topspin“ – oder wähle einen Filter.');
        window.scrollTo(0, 0);
        $('suchfeld').focus();
        return;
      }
      var plan = stundePlanen(zustand.kandidaten);
      if (zustand.einheit.length &&
          !window.confirm('Deine aktuelle Einheit (' + zustand.einheit.length + ' Übungen) wird durch den Vorschlag ersetzt. Fortfahren?')) {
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
    var rolleB = (u.skizze.rollen && u.skizze.rollen.B) || 'Partner';
    var items = u.skizze.wege.map(function (w, i) {
      var spieler = w[0].charAt(0);
      var wer = spieler === 'A' ? 'Du' : rolleB;
      return '<li><span class="nr" style="background:' + TTSkizze.farbe[spieler] + '">' + (i + 1) + '</span>' +
        '<span><span class="wer">' + esc(wer) + ':</span> ' + esc(w[1]) + '</span></li>';
    }).join('');
    return '<ol class="legende">' + items + '</ol>' +
      '<p class="legende-hinweis">A = du (unten), B = ' + esc(rolleB) + ' (oben). Gestrichelt = wahlweise/frei platziert' +
      (u.skizze.lauf && u.skizze.lauf.length ? ', gelb gepunktet = Laufweg' : '') + '.</p>';
  }

  function hatAnimation(u) {
    return !!(u.animation && u.skizze && window.TTAnimation);
  }

  function skizzeMitAnimation(u) {
    if (!hatAnimation(u)) return skizzeHtml(u, false);
    return '<div class="skizze-wahl" role="tablist" aria-label="Darstellung">' +
      '<button type="button" role="tab" aria-selected="true" data-wahl="anim">▶ Animation</button>' +
      '<button type="button" role="tab" aria-selected="false" data-wahl="skizze">Skizze</button>' +
      '</div>' +
      '<div class="anim-box"></div>' +
      '<div class="skizze-box" hidden>' + skizzeHtml(u, false) + '</div>';
  }

  function animationEinrichten(el, u) {
    var box = el.querySelector('.anim-box');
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
      el.innerHTML = '<a class="zurueck" href="#/">← Zur Übersicht</a><div class="leer">Diese Übung gibt es nicht.</div>';
      return;
    }
    var worte = [].concat(alsListe(u.technik), alsListe(u.seite), alsListe(u.ziel), [u.niveau, u.form], u.schluesselwoerter || []);
    var einzigartig = worte.filter(function (w, i) { return worte.indexOf(w) === i; });

    el.innerHTML =
      '<a class="zurueck" href="#/">← Zur Übersicht</a>' +
      '<article class="detail">' +
      '<h1>' + esc(u.titel) + '</h1>' +
      '<div class="meta">' + alsListe(u.technik).map(function (t) { return '<span class="pill technik">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<p class="einleitung">' + esc(u.kurz) + '</p>' +
      '<div class="knopfzeile oben">' + detailKnopf(u, 'oben') + '</div>' +
      '<div class="detail-raster">' +
      '<div class="detail-skizze">' + skizzeMitAnimation(u) + legende(u) + '</div>' +
      '<div>' +
      '<div class="infozeile">' +
      '<div class="info"><b>Niveau</b>' + esc(u.niveau) + '</div>' +
      '<div class="info"><b>Dauer</b>ca. ' + u.dauer + ' min</div>' +
      '<div class="info"><b>Form</b>' + esc(u.form) + '</div>' +
      (alsListe(u.seite).length ? '<div class="info"><b>Seite</b>' + esc(alsListe(u.seite).join(', ')) + '</div>' : '') +
      '<div class="info"><b>Ziel</b>' + esc(alsListe(u.ziel).join(', ')) + '</div>' +
      '</div>' +
      (u.material && u.material !== '–' ? '<p><b>Material:</b> ' + esc(u.material) + '</p>' : '') +
      abschnitt('Ablauf', 'ablauf', u.ablauf, true) +
      abschnitt('Worauf achten', 'achten', u.achten) +
      abschnitt('Typische Fehler', 'fehler', u.fehler) +
      abschnitt('Varianten', 'varianten', u.varianten) +
      (QUELLEN[u.quelle] ? '<p class="quelle">Idee nach <a href="' + QUELLEN[u.quelle].url + '" target="_blank" rel="noopener">' +
        esc(QUELLEN[u.quelle].name) + '</a>; Beschreibung und Skizze eigene Fassung.</p>' : '') +
      '<div class="abschnitt"><h2>Schlagwörter</h2><div class="chips schlagworte">' +
      einzigartig.map(function (w) { return '<button type="button" class="chip" data-suche="' + esc(w) + '">' + esc(w) + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="knopfzeile">' +
      detailKnopf(u, 'unten') +
      '<button type="button" class="knopf zweit" onclick="window.print()">Drucken</button>' +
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

  var PHASEN = [
    { key: 'auf', name: 'Aufwärmen' },
    { key: 'haupt', name: 'Training' },
    { key: 'ab', name: 'Abwärmen' }
  ];

  function zeitbalken(liste, summe) {
    var minuten = { auf: 0, haupt: 0, ab: 0 };
    liste.forEach(function (u) { minuten[phase(u)] += u.dauer; });
    var skala = Math.max(STUNDE_MIN, summe);
    var balken = PHASEN.map(function (p) {
      return minuten[p.key] ? '<span class="seg seg-' + p.key + '" style="width:' + (minuten[p.key] / skala * 100) + '%" title="' + p.name + ': ' + minuten[p.key] + ' min"></span>' : '';
    }).join('');
    var marke = summe > STUNDE_MIN ? '<span class="marke-60" style="left:' + (STUNDE_MIN / skala * 100) + '%"></span>' : '';
    var legende = PHASEN.map(function (p) {
      return '<span><i class="punkt seg-' + p.key + '"></i>' + p.name + ' ' + minuten[p.key] + ' min</span>';
    }).join('');
    var status;
    if (summe === STUNDE_MIN) status = 'Genau eine Stunde.';
    else if (summe < STUNDE_MIN) status = 'Noch ' + (STUNDE_MIN - summe) + ' min frei bis zur Stunde.';
    else status = (summe - STUNDE_MIN) + ' min länger als eine Stunde.';
    return '<div class="zeit">' +
      '<div class="zeit-kopf"><b>' + summe + ' von ' + STUNDE_MIN + ' min</b><span>' + status + '</span></div>' +
      '<div class="balken" role="img" aria-label="Zeitaufteilung der Einheit">' + balken + marke + '</div>' +
      '<div class="zeit-legende">' + legende + '</div></div>';
  }

  function vorschlaege(liste) {
    var hat = { auf: false, haupt: 0, ab: false };
    liste.forEach(function (u) { var p = phase(u); if (p === 'haupt') hat.haupt++; else hat[p] = true; });
    var k = [];
    if (!hat.auf) k.push('<button type="button" class="knopf zweit" data-plan="auf">+ Aufwärmprogramm einfügen (15 min)</button>');
    if (!hat.ab) k.push('<button type="button" class="knopf zweit" data-plan="ab">+ Abwärmen anhängen (5 min)</button>');
    var hinweis = hat.haupt < 2
      ? '<p class="hinweis">Für eine Stunde: 15 min Aufwärmen, dann 2–3 Trainingsübungen à 10–15 min, zum Schluss 5 min Abwärmen. ' +
        'Tipp: Suche z. B. „Rückhand Topspin“ und tippe auf „Stunde daraus planen“.</p>'
      : '';
    return hinweis + (k.length ? '<div class="knopfzeile vorschlaege">' + k.join('') + '</div>' : '');
  }

  function zeigeEinheit() {
    var el = $('ansichtEinheit');
    var liste = zustand.einheit.map(function (id) { return NACH_ID[id]; }).filter(Boolean);
    var summe = liste.reduce(function (s, u) { return s + u.dauer; }, 0);

    var inhalt;
    if (!liste.length) {
      inhalt = '<div class="leer">Noch keine Übungen ausgewählt. Öffne eine Übung und tippe auf „Zur Einheit hinzufügen“.</div>' +
        vorschlaege(liste);
    } else {
      var letztePhase = null;
      inhalt = zeitbalken(liste, summe) + vorschlaege(liste) + '<ol class="einheit-liste">' + liste.map(function (u, i) {
        var p = phase(u);
        var kopf = '';
        if (p !== letztePhase) {
          kopf = '<li class="phase-kopf"><i class="punkt seg-' + p + '"></i>' +
            PHASEN.filter(function (x) { return x.key === p; })[0].name + '</li>';
          letztePhase = p;
        }
        return kopf + '<li><span class="pos">' + (i + 1) + '.</span>' +
          '<span><a href="#/uebung/' + encodeURIComponent(u.id) + '">' + esc(u.titel) + '</a><br>' +
          '<small>' + esc(alsListe(u.technik)[0]) + ' · ' + esc(u.form) + ' · ' + u.dauer + ' min</small></span>' +
          '<span class="aktionen">' +
          '<button type="button" data-aktion="hoch" data-i="' + i + '" aria-label="Nach oben"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
          '<button type="button" data-aktion="runter" data-i="' + i + '" aria-label="Nach unten"' + (i === liste.length - 1 ? ' disabled' : '') + '>↓</button>' +
          '<button type="button" data-aktion="weg" data-i="' + i + '" aria-label="Entfernen">×</button>' +
          '</span></li>';
      }).join('') + '</ol>' +
        '<p class="summe">Gesamt: ' + liste.length + (liste.length === 1 ? ' Übung' : ' Übungen') + ' · ca. ' + summe + ' Minuten</p>' +
        '<div class="knopfzeile"><button type="button" class="knopf zweit" onclick="window.print()">Drucken</button>' +
        '<button type="button" class="knopf zweit" id="einheitLeeren">Liste leeren</button></div>';
    }

    el.innerHTML = '<a class="zurueck" href="#/">← Zur Übersicht</a><article class="detail"><h1>Meine Trainingseinheit</h1>' + inhalt + '</article>';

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
      document.title = gewaehlt ? gewaehlt.titel + ' · TT-Training' : 'TT-Training';
    } else if (teile[0] === 'einheit') {
      zeigeEinheit();
      window.scrollTo(0, 0);
      document.title = 'Meine Einheit · TT-Training';
    } else {
      zeigeListe();
      window.scrollTo(0, listenScroll);
      document.title = 'TT-Training';
    }
  }

  baueFilter();
  baueSuche();
  baueStundePlanen();
  zeigeEinheitZahl();
  window.addEventListener('hashchange', route);
  route();
})();
