(function () {
  'use strict';

  var UEBUNGEN = window.TT_UEBUNGEN;
  var NACH_ID = {};
  UEBUNGEN.forEach(function (u) { NACH_ID[u.id] = u; });

  var GRUPPEN = [
    { dim: 'technik', titel: 'Schlag / Technik', werte: ['Aufschlag', 'Rückschlag', 'Topspin', 'Eröffnung', 'Konter', 'Schupf', 'Block', 'Flip', 'Schuss', 'Abwehr', 'Ballonabwehr', 'Beinarbeit', 'Ballgefühl'] },
    { dim: 'seite', titel: 'Seite', werte: ['Vorhand', 'Rückhand'] },
    { dim: 'ziel', titel: 'Ziel', werte: ['Angriff', 'Verteidigung', 'Spieleröffnung', 'Beinarbeit', 'Konstanz', 'Platzierung', 'Technik', 'Kondition', 'Wettkampf'] },
    { dim: 'niveau', titel: 'Niveau', werte: ['Anfänger', 'Fortgeschritten', 'Leistung'] },
    { dim: 'form', titel: 'Trainingsform', werte: ['Partner', 'Balleimer', 'Solo', 'Roboter'] }
  ];

  var BEISPIELE = ['Angriff mit der Rückhand', 'Aufschlag', 'Beinarbeit für Anfänger', 'Rückschlag kurz', 'Allein üben', 'Verteidigung'];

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

  function ohneSkizze() {
    return '<div class="ohne-skizze" role="img" aria-label="Übung ohne Tisch"><svg viewBox="0 0 32 32" aria-hidden="true">' +
      '<circle cx="13" cy="13" r="11" fill="#d9480f"/><rect x="19" y="19" width="5" height="12" rx="2" transform="rotate(-45 21 25)" fill="#843c0c"/>' +
      '<circle cx="26" cy="7" r="4" fill="#ffd43b"/></svg></div>';
  }

  function skizzeHtml(u, klein) {
    return u.skizze ? TTSkizze.svg(u.skizze, { klein: klein, titel: 'Tischskizze: ' + u.titel }) : ohneSkizze();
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
      b.disabled = false;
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
      analyse.frei.map(function (w) { return '<span class="tag-frei">„' + esc(w) + '“</span>'; }).join('');
  }

  // ───────── Liste ─────────
  function karte(u) {
    var technik = alsListe(u.technik)[0];
    return '<a class="karte" href="#/uebung/' + encodeURIComponent(u.id) + '">' +
      '<div class="bild">' + skizzeHtml(u, true) + '</div>' +
      '<div><h2>' + esc(u.titel) + '</h2><p>' + esc(u.kurz) + '</p>' +
      '<div class="meta">' +
      '<span class="pill technik">' + esc(technik) + '</span>' +
      '<span class="pill">' + esc(alsListe(u.seite).join(' / ')) + '</span>' +
      '<span class="pill niveau-' + esc(u.niveau) + '">' + esc(u.niveau) + '</span>' +
      '<span class="pill">' + esc(u.form) + '</span>' +
      '<span class="pill">' + u.dauer + ' min</span>' +
      '</div></div></a>';
  }

  function zeigeListe() {
    $('sucheLeeren').hidden = !zustand.suche;
    var ergebnis = TTSuche.suchen(UEBUNGEN, zustand.suche);
    zeigeErkannt(ergebnis.analyse);

    var basis = ergebnis.ergebnisse ? ergebnis.ergebnisse.map(function (e) { return e.uebung; }) : UEBUNGEN;
    aktualisiereFilterChips(basis);

    var html = '';
    var anzahl = 0;
    var anzahlText = null;
    if (ergebnis.ergebnisse) {
      var treffer = ergebnis.ergebnisse.filter(function (e) { return passtFilter(e.uebung); });
      var voll = treffer.filter(function (e) { return e.vollstaendig; });
      var teil = treffer.filter(function (e) { return !e.vollstaendig; });
      anzahl = treffer.length;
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
    }

    if (!anzahl) {
      html = '<div class="leer">Keine passende Übung gefunden. Versuch andere Begriffe oder setze Filter zurück.</div>';
    }
    $('liste').innerHTML = html;
    $('anzahl').textContent = anzahlText || (anzahl === 1 ? '1 Übung' : anzahl + ' Übungen');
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
    var inEinheit = zustand.einheit.indexOf(u.id) !== -1;
    var worte = [].concat(alsListe(u.technik), alsListe(u.seite), alsListe(u.ziel), [u.niveau, u.form], u.schluesselwoerter || []);
    var einzigartig = worte.filter(function (w, i) { return worte.indexOf(w) === i; });

    el.innerHTML =
      '<a class="zurueck" href="#/">← Zur Übersicht</a>' +
      '<article class="detail">' +
      '<h1>' + esc(u.titel) + '</h1>' +
      '<div class="meta">' + alsListe(u.technik).map(function (t) { return '<span class="pill technik">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<p class="einleitung">' + esc(u.kurz) + '</p>' +
      '<div class="detail-raster">' +
      '<div class="detail-skizze">' + skizzeHtml(u, false) + legende(u) + '</div>' +
      '<div>' +
      '<div class="infozeile">' +
      '<div class="info"><b>Niveau</b>' + esc(u.niveau) + '</div>' +
      '<div class="info"><b>Dauer</b>ca. ' + u.dauer + ' min</div>' +
      '<div class="info"><b>Form</b>' + esc(u.form) + '</div>' +
      '<div class="info"><b>Seite</b>' + esc(alsListe(u.seite).join(', ')) + '</div>' +
      '<div class="info"><b>Ziel</b>' + esc(alsListe(u.ziel).join(', ')) + '</div>' +
      '</div>' +
      (u.material && u.material !== '–' ? '<p><b>Material:</b> ' + esc(u.material) + '</p>' : '') +
      abschnitt('Ablauf', 'ablauf', u.ablauf, true) +
      abschnitt('Worauf achten', 'achten', u.achten) +
      abschnitt('Typische Fehler', 'fehler', u.fehler) +
      abschnitt('Varianten', 'varianten', u.varianten) +
      '<div class="abschnitt"><h2>Schlagwörter</h2><div class="chips schlagworte">' +
      einzigartig.map(function (w) { return '<button type="button" class="chip" data-suche="' + esc(w) + '">' + esc(w) + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="knopfzeile">' +
      '<button type="button" class="knopf" id="zurEinheit"' + (inEinheit ? ' disabled' : '') + '>' +
      (inEinheit ? '✓ In meiner Einheit' : '+ Zur Einheit hinzufügen') + '</button>' +
      '<button type="button" class="knopf zweit" onclick="window.print()">Drucken</button>' +
      '</div>' +
      '</div></div></article>';

    $('zurEinheit').addEventListener('click', function () {
      if (zustand.einheit.indexOf(u.id) === -1) zustand.einheit.push(u.id);
      speichereEinheit();
      zeigeDetail(id);
    });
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

  function zeigeEinheit() {
    var el = $('ansichtEinheit');
    var liste = zustand.einheit.map(function (id) { return NACH_ID[id]; }).filter(Boolean);
    var summe = liste.reduce(function (s, u) { return s + u.dauer; }, 0);

    var inhalt;
    if (!liste.length) {
      inhalt = '<div class="leer">Noch keine Übungen ausgewählt. Öffne eine Übung und tippe auf „Zur Einheit hinzufügen“.</div>';
    } else {
      inhalt = '<ol class="einheit-liste">' + liste.map(function (u, i) {
        return '<li><span class="pos">' + (i + 1) + '.</span>' +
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
  zeigeEinheitZahl();
  window.addEventListener('hashchange', route);
  route();
})();
