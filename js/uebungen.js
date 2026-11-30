/*
 * Übungskatalog für TT-Training.
 *
 * Jede Übung hat feste Schlagwort-Felder (technik, seite, ziel, niveau, form),
 * nach denen gefiltert und gesucht wird. Die erste Technik und das erste Ziel
 * gelten als Schwerpunkt der Übung und zählen bei der Suche stärker.
 *
 * Skizze: Draufsicht auf den Tisch. A = Übender (unten), B = Partner/Trainer (oben),
 * beide Rechtshänder. Ein Weg "A:rh>B:vh:l" heißt: A schlägt aus seiner
 * Rückhandseite in die Vorhandseite von B, Ball landet lang.
 *   Bahnen: wrh (weite RH), rh, mi (Mitte/Ellbogen), vh, wvh (weite VH)
 *   Länge:  k (kurz, netznah), h (halblang), l (lang, grundliniennah)
 *   Ziel "*"      = frei in den ganzen Tisch (gestrichelter Fächer)
 *   Ziel "rh|vh"  = wahlweise eine der Bahnen (gestrichelt)
 * lauf: Laufwege von A hinter dem Tisch, z. B. "rh>vh".
 */
window.TT_UEBUNGEN = [
  // ───────────────────────────── Aufschlag ─────────────────────────────
  {
    id: 'aufschlag-kurz-unterschnitt',
    titel: 'Kurzer Unterschnitt-Aufschlag in Zielzonen',
    kurz: 'Kurze Unterschnitt-Aufschläge so platzieren, dass der Ball zweimal auf der Gegenseite aufspringen würde.',
    technik: ['Aufschlag'],
    seite: ['Vorhand'],
    ziel: ['Spieleröffnung', 'Platzierung'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 15,
    material: 'Balleimer (30–50 Bälle), 3 kleine Ziele (z. B. Handtuch, Hütchen, Blatt Papier)',
    schluesselwoerter: ['unterschnitt', 'kurz', 'zielzone', 'aufschlagtraining', 'service'],
    ablauf: [
      'Drei Ziele kurz hinter das Netz auf die Gegenseite legen: Vorhand, Mitte und Rückhand des Gegners.',
      'Aus der Rückhandecke einen Vorhand-Aufschlag mit Unterschnitt spielen. Der erste Aufsprung liegt auf der eigenen Seite nahe dem Netz.',
      'Je 10 Aufschläge pro Ziel. Zählen, wie viele Bälle im Ziel landen.',
      'Kontrolle: Der Ball soll ohne Gegner mindestens zweimal auf der Gegenseite aufspringen.'
    ],
    achten: [
      'Ball aus der flachen, offenen Hand mindestens 16 cm senkrecht hochwerfen (Regel).',
      'Ball unten treffen und den Schläger flach „unter dem Ball durchziehen“, das Handgelenk liefert den Schnitt.',
      'Treffpunkt tief, kurz vor dem Ball-Tisch-Kontakt, damit der Ball flach bleibt.',
      'Erster Aufsprung möglichst nah am Netz, sonst wird der Ball zu lang.'
    ],
    fehler: [
      'Ball zu hoch getroffen: Der Aufschlag springt hoch ab und lädt zum Angriff ein.',
      'Zu viel Vorwärtsbewegung statt Schnitt: Der Ball wird lang.'
    ],
    varianten: [
      'Gleiche Bewegung, aber mal mit wenig Schnitt („Leerball“) spielen.',
      'Wertung: Nur Bälle zählen, die im Ziel landen und zweimal aufspringen.'
    ],
    skizze: {
      wege: [['A:rh>B:*:k', 'VH-Aufschlag kurz mit Unterschnitt']]
    }
  },
  {
    id: 'aufschlag-lang-schnell',
    titel: 'Lange, schnelle Aufschläge in die Ecken',
    kurz: 'Schnelle, lange Aufschläge, die tief in die Ecken gehen und den Gegner unter Zeitdruck setzen.',
    technik: ['Aufschlag'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Platzierung', 'Spieleröffnung'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 10,
    material: 'Balleimer, 2 Ziele an der Grundlinie der Gegenseite',
    schluesselwoerter: ['lang', 'schnell', 'ecken', 'tempo', 'aufschlagtraining', 'service'],
    ablauf: [
      'Zwei Ziele direkt vor die Grundlinie der Gegenseite legen: weite Rückhand und weite Vorhand.',
      'Aus der Rückhandecke schnelle, lange Aufschläge abwechselnd in beide Ecken spielen.',
      'Danach dieselbe Übung mit Rückhand-Aufschlag aus der Mitte.',
      'Serien von 10 Bällen; Treffer zählen.'
    ],
    achten: [
      'Erster Aufsprung nahe der eigenen Grundlinie, damit der Ball flach und lang wird.',
      'Treffpunkt etwa auf Netzhöhe oder tiefer, Schläger leicht geschlossen nach vorn führen.',
      'Gleiche Ausholbewegung für beide Ecken, damit der Gegner die Richtung nicht früh erkennt.'
    ],
    fehler: [
      'Erster Aufsprung zu weit vorne: Der Ball wird hoch und langsam.',
      'Ball geht über die Grundlinie hinaus, weil zu flach und zu fest geschlagen.'
    ],
    varianten: [
      'Mit Seitschnitt spielen, sodass der Ball nach außen wegspringt.',
      'Partner steht bereit und versucht den langen Aufschlag sofort anzugreifen.'
    ],
    skizze: {
      wege: [['A:rh>B:wrh|wvh:l', 'Aufschlag lang in eine Ecke']]
    }
  },
  {
    id: 'aufschlag-schnittvarianten',
    titel: 'Aufschlag mit Schnittvarianten: gleiche Bewegung, anderer Schnitt',
    kurz: 'Seitschnitt-Aufschläge mit Unter- oder Oberschnitt-Anteil aus derselben Bewegung. Der Partner muss den Schnitt erkennen.',
    technik: ['Aufschlag'],
    seite: ['Vorhand'],
    ziel: ['Spieleröffnung', 'Technik'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: 'Balleimer',
    schluesselwoerter: ['seitschnitt', 'oberschnitt', 'unterschnitt', 'taeuschung', 'schnitt', 'aufschlagtraining'],
    ablauf: [
      'A spielt Vorhand-Seitschnitt-Aufschläge aus der Rückhandecke in die Rückhand von B.',
      'A wählt verdeckt: Seit-Unterschnitt, Seit-Oberschnitt oder fast ohne Schnitt.',
      'B spielt den Ball ruhig zurück (Schupf oder Schieben) und sagt an, welchen Schnitt er erkannt hat.',
      'A bekommt einen Punkt für jeden Aufschlag, den B falsch einschätzt oder nicht kontrolliert zurückbringt.'
    ],
    achten: [
      'Ausholbewegung und Körperhaltung bleiben für alle Varianten gleich.',
      'Der Unterschied entsteht erst im Treffmoment: Ball unten-seitlich (Unterschnitt) oder seitlich-oben (Oberschnitt) treffen.',
      'Nach dem Treffen den Schläger weiterführen, damit die Bewegung nichts verrät.'
    ],
    fehler: [
      'Die Bewegung wird für jede Variante anders, der Partner liest den Schnitt sofort.',
      'Zu viel Tempo: Der Ball wird lang und der Schnitt wirkt kaum.'
    ],
    varianten: [
      'Rückhand-Aufschlag aus der Mitte mit denselben Varianten.',
      'Rückwärts-Seitschnitt (Umkehraufschlag) einbauen.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:rh>B:rh:k', 'VH-Seitschnitt-Aufschlag'], ['B:rh>A:rh:h', 'Rückschlag ruhig (Schupf/Schieben)']]
    }
  },
  {
    id: 'aufschlag-dritter-ball',
    titel: 'Aufschlag und dritter Ball: kurz aufschlagen, Vorhand-Topspin eröffnen',
    kurz: 'Kurzer Unterschnitt-Aufschlag, Partner schupft lang, A eröffnet mit Vorhand-Topspin. Das ist der wichtigste Spielzug im Wettkampf.',
    technik: ['Aufschlag', 'Eröffnung', 'Topspin'],
    seite: ['Vorhand'],
    ziel: ['Spieleröffnung', 'Angriff'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: '–',
    schluesselwoerter: ['dritter ball', '3. ball', 'unterschnitt', 'aufschlagspiel', 'spielzug'],
    ablauf: [
      'A schlägt kurz mit Unterschnitt in die Mitte von B auf.',
      'B schupft lang in die Rückhand von A.',
      'A umläuft und eröffnet mit Vorhand-Topspin diagonal in die Rückhand von B.',
      'Danach frei ausspielen oder neu aufschlagen.'
    ],
    achten: [
      'Nach dem Aufschlag sofort in die Grundstellung zurück, Gewicht auf dem rechten Bein (Rechtshänder).',
      'Den Schupf nicht zu früh annehmen: Ball im höchsten Punkt oder leicht danach angreifen.',
      'Gegen Unterschnitt mehr von unten nach oben ziehen.'
    ],
    fehler: [
      'Nach dem Aufschlag zu lange am Tisch stehen bleiben, der Umlaufschritt kommt zu spät.',
      'Eröffnung zu flach, der Ball landet im Netz.'
    ],
    varianten: [
      'B schupft wahlweise in Vorhand oder Rückhand.',
      'B darf auch kurz ablegen. A muss dann flippen oder kurz zurücklegen.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['A:rh>B:mi:k', 'Aufschlag kurz, Unterschnitt'],
        ['B:mi>A:rh:l', 'Schupf lang'],
        ['A:rh>B:rh:l', 'VH-Topspin (Eröffnung)']
      ],
      lauf: ['mi>rh']
    }
  },

  // ───────────────────────────── Rückschlag ─────────────────────────────
  {
    id: 'rueckschlag-kurz-ablegen',
    titel: 'Rückschlag kurz ablegen (kurz-kurz)',
    kurz: 'Kurze Aufschläge ebenso kurz zurücklegen, damit der Aufschläger nicht angreifen kann.',
    technik: ['Rückschlag', 'Schupf'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Platzierung', 'Spieleröffnung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: '–',
    schluesselwoerter: ['ablegen', 'kurz', 'kurz-kurz', 'aufschlagannahme', 'return', 'unterschnitt'],
    ablauf: [
      'B schlägt kurz mit Unterschnitt wahlweise in die Vorhand oder Rückhand von A auf.',
      'A geht mit dem rechten Bein unter den Tisch und legt den Ball kurz hinter das Netz zurück.',
      'B legt noch einmal kurz ab, danach wird frei gespielt.',
      'Wertung: Landet der Rückschlag lang oder hoch, bekommt B einen Punkt.'
    ],
    achten: [
      'Ball früh nach dem Aufsprung treffen, bevor er hochsteigt.',
      'Schlägerblatt offen, kurze Bewegung aus dem Unterarm und Handgelenk.',
      'Nach dem Ablegen sofort zurück in die Grundstellung.'
    ],
    fehler: [
      'Zu spät getroffen: Der Ball steigt und wird lang.',
      'Aus dem Stand ohne Fußarbeit gespielt, der Ball geht ins Netz.'
    ],
    varianten: [
      'A entscheidet frei: kurz ablegen oder lang schupfen.',
      'B schlägt auch ohne Schnitt auf. A muss den Schläger dann weniger öffnen.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:rh|vh:k', 'Aufschlag kurz'], ['A:mi>B:*:k', 'Rückschlag kurz abgelegt']]
    }
  },
  {
    id: 'rueckschlag-rh-flip',
    titel: 'Rückhand-Flip („Banane“) auf kurze Aufschläge',
    kurz: 'Kurze Aufschläge mit dem Rückhand-Flip direkt angreifen und das Spiel selbst eröffnen.',
    technik: ['Flip', 'Rückschlag'],
    seite: ['Rückhand'],
    ziel: ['Angriff', 'Spieleröffnung'],
    niveau: 'Leistung',
    form: 'Partner',
    dauer: 15,
    material: 'Balleimer für B',
    schluesselwoerter: ['banane', 'bananenflip', 'kurz', 'aufschlagannahme', 'return', 'eroeffnung'],
    ablauf: [
      'B schlägt kurz in die Mitte oder Rückhand von A auf, mit Seit- oder Unterschnitt.',
      'A tritt mit dem rechten Bein unter den Tisch und flippt mit der Rückhand diagonal oder parallel.',
      'B blockt den Flip, A spielt den nächsten Ball mit Rückhand- oder Vorhand-Topspin.',
      'Serie: 10 Aufschläge, danach Wechsel.'
    ],
    achten: [
      'Ellbogen nach vorn über den Tisch, Handgelenk stark abgewinkelt (Schlägerkopf zeigt nach unten).',
      'Ball seitlich-oben treffen und über die Seite „um den Ball herum“ ziehen.',
      'Treffpunkt im höchsten Punkt oder kurz davor.'
    ],
    fehler: [
      'Zu weit vom Tisch, der Ball wird nicht erreicht.',
      'Bewegung nur aus dem Arm ohne Handgelenk: kein Spin, Ball geht ins Netz.'
    ],
    varianten: [
      'B schlägt unregelmäßig kurz oder halblang auf; halblange Bälle mit Topspin angreifen.',
      'Flip nur in die weite Vorhand von B erlaubt.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:mi|rh:k', 'Aufschlag kurz'], ['A:rh>B:rh|vh:l', 'RH-Flip'], ['B:rh>A:rh:l', 'Block']]
    }
  },
  {
    id: 'rueckschlag-vh-flip',
    titel: 'Vorhand-Flip auf kurze Aufschläge in die Vorhand',
    kurz: 'Kurze Aufschläge in die Vorhand mit einem schnellen Vorhand-Flip angreifen.',
    technik: ['Flip', 'Rückschlag'],
    seite: ['Vorhand'],
    ziel: ['Angriff', 'Spieleröffnung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: 'Balleimer für B',
    schluesselwoerter: ['kurz', 'aufschlagannahme', 'return', 'schnippen'],
    ablauf: [
      'B schlägt kurz in die Vorhand von A auf.',
      'A geht mit dem rechten Bein unter den Tisch und flippt mit der Vorhand diagonal oder parallel.',
      'B blockt, danach wird frei weitergespielt.'
    ],
    achten: [
      'Rechter Fuß weit unter den Tisch, Oberkörper über dem Ball.',
      'Kurze, schnelle Bewegung aus Unterarm und Handgelenk, Schläger leicht geschlossen.',
      'Gegen Unterschnitt den Schläger etwas öffnen und mehr nach oben spielen.'
    ],
    fehler: [
      'Zu weite Ausholbewegung, der Ball fliegt lang über den Tisch.',
      'Fuß bleibt hinten, der Arm muss zu weit greifen.'
    ],
    varianten: [
      'Kurz ablegen und flippen im Wechsel, B weiß nicht, was kommt.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:vh:k', 'Aufschlag kurz in die VH'], ['A:vh>B:rh|vh:l', 'VH-Flip']]
    }
  },
  {
    id: 'rueckschlag-lange-aufschlaege',
    titel: 'Lange Aufschläge sofort mit Topspin angreifen',
    kurz: 'Auf lange Aufschläge nicht passiv reagieren, sondern direkt mit Vorhand- oder Rückhand-Topspin angreifen.',
    technik: ['Rückschlag', 'Topspin'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Angriff', 'Spieleröffnung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: 'Balleimer für B',
    schluesselwoerter: ['lang', 'aufschlagannahme', 'return', 'eroeffnung'],
    ablauf: [
      'B schlägt lang und schnell in die Rückhand oder Vorhand von A auf, auch mit Seitschnitt.',
      'A greift sofort mit Topspin an: in der Rückhand mit Rückhand-Topspin, in der Vorhand mit Vorhand-Topspin.',
      'B blockt, danach frei.'
    ],
    achten: [
      'Grundstellung etwa einen halben Meter hinter der Grundlinie, damit für lange Bälle Zeit bleibt.',
      'Seitschnitt ausgleichen: Gegen Seitschnitt nach rechts etwas mehr nach links zielen und umgekehrt.',
      'Kurze Ausholbewegung, der Ball kommt schnell.'
    ],
    fehler: [
      'Zu nah am Tisch: Der lange Aufschlag „klemmt“.',
      'Nur geschoben statt angegriffen, B hat leichtes Spiel.'
    ],
    varianten: [
      'B mischt kurze Aufschläge darunter. A muss lesen und entscheiden.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:wrh|wvh:l', 'Aufschlag lang'], ['A:mi>B:rh|vh:l', 'Topspin-Rückschlag']]
    }
  },

  // ───────────────────────────── Konter & Grundschläge ─────────────────────────────
  {
    id: 'konter-vh-diagonal',
    titel: 'Vorhand-Konter diagonal',
    kurz: 'Gleichmäßiges Vorhand-Kontern diagonal. Klassisches Einspielen und Grundlage für alle Vorhandschläge.',
    technik: ['Konter'],
    seite: ['Vorhand'],
    ziel: ['Konstanz', 'Technik'],
    niveau: 'Anfänger',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['einspielen', 'aufwaermen', 'grundschlag', 'diagonal', 'vh-vh'],
    ablauf: [
      'A und B kontern mit der Vorhand diagonal, Vorhand auf Vorhand.',
      'Zuerst ruhiges Tempo, Ziel sind 30 Ballwechsel ohne Fehler.',
      'Danach das Tempo langsam steigern.'
    ],
    achten: [
      'Seitliche Stellung, linkes Bein leicht vor (Rechtshänder).',
      'Schlag aus der Körperdrehung, Schläger endet etwa vor der Stirn.',
      'Ball im aufsteigenden Ast oder im höchsten Punkt treffen.'
    ],
    fehler: [
      'Nur aus dem Arm geschlagen, der Oberkörper dreht nicht mit.',
      'Ellbogen klebt am Körper oder steht weit ab.'
    ],
    varianten: [
      'Parallel kontern: A spielt Vorhand auf die Rückhand von B.',
      'Zählspiel: Wer schafft die längste Serie?'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:vh>B:vh:l', 'VH-Konter'], ['B:vh>A:vh:l', 'VH-Konter']]
    }
  },
  {
    id: 'konter-rh-diagonal',
    titel: 'Rückhand-Konter diagonal',
    kurz: 'Rückhand auf Rückhand kontern, gleichmäßig und vor dem Körper.',
    technik: ['Konter'],
    seite: ['Rückhand'],
    ziel: ['Konstanz', 'Technik'],
    niveau: 'Anfänger',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['einspielen', 'aufwaermen', 'grundschlag', 'diagonal', 'rh-rh'],
    ablauf: [
      'A und B kontern mit der Rückhand diagonal.',
      'Ziel: 30 Ballwechsel ohne Fehler, danach Tempo steigern.',
      'Zum Schluss 10 Bälle bewusst kürzer und 10 bewusst länger platzieren.'
    ],
    achten: [
      'Parallele Fußstellung, Ball vor dem Körper treffen.',
      'Ellbogen vor dem Körper, Bewegung aus dem Unterarm nach vorn-oben.',
      'Schläger leicht geschlossen.'
    ],
    fehler: [
      'Ball seitlich neben dem Körper getroffen.',
      'Ausholen zu weit nach hinten, dadurch zu spät.'
    ],
    varianten: [
      'Parallel kontern: A spielt Rückhand auf die Vorhand von B.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:rh>B:rh:l', 'RH-Konter'], ['B:rh>A:rh:l', 'RH-Konter']]
    }
  },
  {
    id: 'konter-vh-rh-wechsel',
    titel: 'Vorhand-Rückhand-Wechsel (1-1)',
    kurz: 'B spielt abwechselnd in Rückhand und Vorhand von A. A schult so den Wechsel zwischen den Schlägen und die Grundstellung.',
    technik: ['Konter'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Beinarbeit', 'Konstanz'],
    niveau: 'Anfänger',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['wechsel', '1-1', 'umstellen', 'grundstellung'],
    ablauf: [
      'B spielt abwechselnd einen Ball in die Rückhand und einen in die Vorhand von A.',
      'A spielt alle Bälle mit Rückhand bzw. Vorhand zurück in die Rückhand von B.',
      'Nach 2 Minuten Rollen tauschen.'
    ],
    achten: [
      'Nach jedem Schlag kurz in die neutrale Grundstellung zurück.',
      'Kleine Seitwärtsschritte statt nur Armstrecken.',
      'Schläger vor dem Körper, damit beide Seiten schnell erreichbar sind.'
    ],
    fehler: [
      'Schläger hängt nach dem Schlag weit außen, der Wechsel kommt zu spät.'
    ],
    varianten: [
      'Schneller: mit Topspin statt Konter.',
      'Erschwert: B spielt 2 Bälle in die Rückhand, 1 in die Vorhand.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['B:rh>A:rh:l', 'Ball in die RH'],
        ['A:rh>B:rh:l', 'RH-Konter'],
        ['B:rh>A:vh:l', 'Ball in die VH'],
        ['A:vh>B:rh:l', 'VH-Konter']
      ],
      lauf: ['rh>vh', 'vh>rh']
    }
  },
  {
    id: 'ballgefuehl-prellen',
    titel: 'Ballgefühl: prellen und balancieren',
    kurz: 'Ball auf dem Schläger prellen, mit Vorhand- und Rückhandseite im Wechsel. Ideal für Kinder und zum Aufwärmen.',
    technik: ['Ballgefühl'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Technik'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 5,
    material: 'Schläger, 1 Ball',
    schluesselwoerter: ['kinder', 'aufwaermen', 'koordination', 'prellen', 'balancieren', 'ohne tisch'],
    ablauf: [
      'Ball 20-mal auf der Vorhandseite des Schlägers hochprellen.',
      'Dann 20-mal auf der Rückhandseite.',
      'Dann Vorhand und Rückhand im Wechsel (Schläger dabei drehen).',
      'Zum Schluss im Gehen prellen oder abwechselnd hoch und flach.'
    ],
    achten: [
      'Lockerer Griff, Bewegung aus dem Handgelenk.',
      'Blick auf den Ball, gleichmäßige Höhe (ca. 30 cm).'
    ],
    fehler: [
      'Zu fester Griff, der Ball springt unkontrolliert weg.'
    ],
    varianten: [
      'Ball mit Unterschnitt hochspielen, sodass er auf dem Schläger zurückrollt.',
      'Ball am Boden prellen und mit Schläger fangen.'
    ],
    skizze: null
  },

  // ───────────────────────────── Schupf ─────────────────────────────
  {
    id: 'schupf-rh-diagonal',
    titel: 'Rückhand-Schupf diagonal, Länge kontrollieren',
    kurz: 'Rückhand-Schupf mit viel Unterschnitt diagonal. Danach gezielt lang und kurz variieren.',
    technik: ['Schupf'],
    seite: ['Rückhand'],
    ziel: ['Konstanz', 'Platzierung'],
    niveau: 'Anfänger',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['unterschnitt', 'diagonal', 'rh-rh', 'schnitt'],
    ablauf: [
      'A und B schupfen Rückhand auf Rückhand diagonal.',
      'Ziel: 20 Ballwechsel ohne Fehler, mit deutlichem Unterschnitt.',
      'Danach legt A jeden dritten Ball kurz ab, B muss nachrücken.'
    ],
    achten: [
      'Schläger offen, Ball unten treffen, Bewegung nach vorn-unten.',
      'Rechtes Bein beim Schupf etwas unter den Tisch (Rechtshänder).',
      'Ball früh nehmen, dann bleibt er flach.'
    ],
    fehler: [
      'Ball zu spät getroffen, er steigt hoch und ist leicht angreifbar.',
      'Nur „Schaufel“ ohne Vorwärtsbewegung: kein Schnitt.'
    ],
    varianten: [
      'Vorhand-Schupf diagonal.',
      'Schupf parallel, damit der Gegner laufen muss.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:rh>B:rh:l', 'RH-Schupf'], ['B:rh>A:rh:l', 'RH-Schupf']]
    }
  },
  {
    id: 'schupf-eroeffnung-vh',
    titel: 'Schupf, Schupf, Vorhand-Eröffnung gegen Unterschnitt',
    kurz: 'Aus dem Schupfspiel den richtigen Ball zur Vorhand-Topspin-Eröffnung erkennen und angreifen.',
    technik: ['Eröffnung', 'Topspin', 'Schupf'],
    seite: ['Vorhand'],
    ziel: ['Angriff', 'Spieleröffnung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: '–',
    schluesselwoerter: ['unterschnitt', 'eroeffnen', 'umlaufen', 'schupfspiel'],
    ablauf: [
      'A und B schupfen Rückhand auf Rückhand.',
      'Nach 2–4 Schupfbällen spielt B den Schupf lang in die Vorhand von A.',
      'A eröffnet mit Vorhand-Topspin auf den Unterschnitt, B blockt, danach frei.'
    ],
    achten: [
      'Gewicht zuerst auf dem rechten Bein, Schläger unter Ballhöhe.',
      'Gegen Unterschnitt mehr nach oben ziehen, Schläger kaum geschlossen.',
      'Ball nicht zu früh nehmen: im höchsten Punkt oder leicht danach.'
    ],
    fehler: [
      'Zu flach gezogen: Der Ball geht ins Netz.',
      'Schupf zu kurz gespielt, dann kann B nicht lang schupfen.'
    ],
    varianten: [
      'B entscheidet frei, wann und wohin er lang schupft.',
      'Eröffnung auch aus der Rückhandecke (umlaufen).'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['A:rh>B:rh:l', 'RH-Schupf'],
        ['B:rh>A:vh:l', 'Schupf lang in die VH'],
        ['A:vh>B:*:l', 'VH-Topspin (Eröffnung)']
      ],
      lauf: ['rh>vh']
    }
  },

  // ───────────────────────────── Topspin ─────────────────────────────
  {
    id: 'eroeffnung-rh-unterschnitt',
    titel: 'Rückhand-Topspin auf Unterschnitt, dann nachspielen',
    kurz: 'Eröffnung mit Rückhand-Topspin auf einen langen Schupf, danach weiter mit Rückhand-Topspin gegen den Block.',
    technik: ['Eröffnung', 'Topspin'],
    seite: ['Rückhand'],
    ziel: ['Angriff', 'Spieleröffnung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: '–',
    schluesselwoerter: ['unterschnitt', 'schupf', 'eroeffnen', 'nachspielen', 'kickblock'],
    ablauf: [
      'B schupft lang in die Rückhand von A.',
      'A eröffnet mit Rückhand-Topspin diagonal.',
      'B blockt in die Rückhand, A spielt einen zweiten Rückhand-Topspin.',
      'Danach frei oder neu beginnen.'
    ],
    achten: [
      'Für die Eröffnung tiefer gehen: Knie beugen, Schläger unter dem Ball.',
      'Bewegung von unten nach vorn-oben, Unterarm und Handgelenk beschleunigen.',
      'Beim Nachspielen gegen den Block kürzer ausholen und den Schläger mehr schließen.'
    ],
    fehler: [
      'Für den zweiten Ball dieselbe Bewegung wie gegen Unterschnitt: Der Ball fliegt zu lang.',
      'Oberkörper zu aufrecht, der Ball wird von oben „geschoben“.'
    ],
    varianten: [
      'B spielt nach dem Block einen Kickblock (aktiver, schneller Block).',
      'B schupft wahlweise in Rückhand oder Mitte.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['B:rh>A:rh:l', 'Schupf lang'],
        ['A:rh>B:rh:l', 'RH-Topspin (Eröffnung)'],
        ['B:rh>A:rh:l', 'Block'],
        ['A:rh>B:rh:l', 'RH-Topspin']
      ]
    }
  },
  {
    id: 'topspin-vh-diagonal-block',
    titel: 'Vorhand-Topspin diagonal gegen Block',
    kurz: 'Gleichmäßiger Vorhand-Topspin diagonal, Partner blockt. Grundübung für den Vorhand-Angriff.',
    technik: ['Topspin'],
    seite: ['Vorhand'],
    ziel: ['Angriff', 'Konstanz'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['diagonal', 'vh-vh', 'block', 'loop'],
    ablauf: [
      'A spielt Vorhand-Topspin diagonal in die Vorhand von B.',
      'B blockt ruhig zurück in die Vorhand von A.',
      'Ziel: 15 Topspins am Stück, danach Wechsel.'
    ],
    achten: [
      'Ausholen mit Körperdrehung nach rechts, Gewicht auf dem rechten Bein.',
      'Gewichtsverlagerung nach links vorn während des Schlags.',
      'Ball vorn-oben treffen, Schläger endet vor der Stirn.'
    ],
    fehler: [
      'Arm zu gestreckt, Bewegung zu lang: Der Schlag kommt zu spät.',
      'Kein Beinwechsel, der Schlag kommt nur aus dem Arm.'
    ],
    varianten: [
      'Mit Platzierung: abwechselnd in Vorhand und Mitte von B.',
      'Erhöhte Schwierigkeit: B blockt wechselnd kurz und lang.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:vh>B:vh:l', 'VH-Topspin'], ['B:vh>A:vh:l', 'Block']]
    }
  },
  {
    id: 'topspin-rh-diagonal-block',
    titel: 'Rückhand-Topspin diagonal gegen Block',
    kurz: 'Rückhand-Topspin vor dem Körper diagonal in die Rückhand von B. Der Partner blockt.',
    technik: ['Topspin'],
    seite: ['Rückhand'],
    ziel: ['Angriff', 'Konstanz'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['diagonal', 'rh-rh', 'block', 'loop'],
    ablauf: [
      'B blockt in die Rückhand von A.',
      'A spielt Rückhand-Topspin diagonal zurück.',
      'Zuerst nur die Technik ohne Druck, später mit mehr Tempo.'
    ],
    achten: [
      'Schläger vor dem Bauch, Ellbogen vor dem Körper als „Drehpunkt“.',
      'Beschleunigung aus Unterarm und Handgelenk nach vorn-oben.',
      'Knie leicht gebeugt, Gewicht auf den Fußballen.'
    ],
    fehler: [
      'Ellbogen geht beim Schlag nach hinten weg.',
      'Ball zu weit seitlich getroffen.'
    ],
    varianten: [
      'B blockt in die Mitte, A muss sich seitlich bewegen.',
      'Erst eine Vorhand-Eröffnung, danach Rückhand-Topspin weiterspielen.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:rh>B:rh:l', 'RH-Topspin'], ['B:rh>A:rh:l', 'Block']]
    }
  },
  {
    id: 'topspin-rh-diagonal-parallel',
    titel: 'Rückhand-Topspin: diagonal und in die weite Vorhand',
    kurz: 'Rückhand-Topspin abwechselnd diagonal und parallel spielen. Für Platzierung und Richtungswechsel.',
    technik: ['Topspin'],
    seite: ['Rückhand'],
    ziel: ['Platzierung', 'Angriff'],
    niveau: 'Leistung',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['parallel', 'linie', 'richtungswechsel', 'weite rueckhand'],
    ablauf: [
      'B blockt alle Bälle in die Rückhand von A.',
      'A spielt Rückhand-Topspin im Wechsel: einmal diagonal in die Rückhand von B, einmal parallel in die Vorhand von B.',
      'B muss sich bewegen und blockt immer in die Rückhand zurück.'
    ],
    achten: [
      'Die Richtung über die Stellung des Schlägerblatts beim Treffen steuern, nicht über eine andere Ausholbewegung.',
      'Parallel: Ball etwas später, mehr seitlich vor dem Körper treffen.',
      'Diagonal: Ball etwas früher, weiter vorn treffen.'
    ],
    fehler: [
      'Der Parallelball geht seitlich ins Aus, weil der Schläger zu weit aufgedreht wird.'
    ],
    varianten: [
      'A entscheidet frei, B muss reagieren.',
      'Zusätzlich in die Mitte (Ellbogen) von B platzieren.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:rh>B:rh|wvh:l', 'RH-Topspin diagonal / parallel'], ['B:mi>A:rh:l', 'Block']]
    }
  },
  {
    id: 'topspin-gegen-topspin',
    titel: 'Topspin gegen Topspin aus der Halbdistanz',
    kurz: 'Beide Spieler spielen Vorhand-Topspin diagonal aus 1–2 m Abstand zum Tisch. Fürs moderne Wettkampfspiel.',
    technik: ['Topspin'],
    seite: ['Vorhand'],
    ziel: ['Angriff', 'Kondition'],
    niveau: 'Leistung',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['halbdistanz', 'gegenspin', 'loop', 'diagonal', 'vh-vh'],
    ablauf: [
      'A eröffnet mit Vorhand-Topspin, B spielt einen Gegentopspin.',
      'Beide bleiben 1–2 m hinter dem Tisch und spielen Vorhand-Topspin diagonal.',
      'Serie so lange wie möglich, danach Pause.'
    ],
    achten: [
      'Hoher Bogen über das Netz, viel Spin statt Tempo.',
      'Nach jedem Schlag kleine Schritte zurück in die Ausgangsposition.',
      'Gegen den ankommenden Spin den Schläger mehr schließen.'
    ],
    fehler: [
      'Zu nah am Tisch, die Zeit zum Ausholen fehlt.',
      'Zu flache Flugkurve, viele Netzbälle.'
    ],
    varianten: [
      'Rückhand-Topspin gegen Rückhand-Topspin.',
      'Freies Spiel aus der Halbdistanz.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:vh>B:vh:l', 'VH-Topspin'], ['B:vh>A:vh:l', 'VH-Gegentopspin']]
    }
  },

  // ───────────────────────────── Block & Abwehr ─────────────────────────────
  {
    id: 'block-rh-gegen-topspin',
    titel: 'Rückhand-Block gegen Topspin',
    kurz: 'Ruhig und sicher gegen Topspin blocken. Erst passiv, dann aktiv (Kickblock) und kurz (Stoppblock).',
    technik: ['Block'],
    seite: ['Rückhand'],
    ziel: ['Verteidigung', 'Konstanz'],
    niveau: 'Anfänger',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['blocken', 'kickblock', 'stoppblock', 'defensiv'],
    ablauf: [
      'B spielt Rückhand- oder Vorhand-Topspin in die Rückhand von A.',
      'A blockt mit der Rückhand ruhig zurück in die Rückhand von B.',
      'Nach 2 Minuten: jeden 4. Ball als Stoppblock kurz hinter das Netz.'
    ],
    achten: [
      'Nah am Tisch stehen, Ball direkt nach dem Aufsprung nehmen.',
      'Schläger geschlossen, kurze Bewegung nach vorn, das Tempo des Gegners nutzen.',
      'Stoppblock: Griff lockern und den Schläger im Treffen leicht zurücknehmen.'
    ],
    fehler: [
      'Schläger zu offen: Der Ball fliegt hoch oder lang.',
      'Zu weit vom Tisch, der Ball wird erst im Fallen getroffen.'
    ],
    varianten: [
      'Kickblock: aktiv nach vorn blocken und den Ball beschleunigen.',
      'Vorhand-Block mit gleichem Ablauf.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:rh:l', 'Topspin'], ['A:rh>B:rh:l', 'RH-Block']]
    }
  },
  {
    id: 'block-platzieren',
    titel: 'Block platzieren: Gegner laufen lassen',
    kurz: 'Gegen einen Topspin-Spieler abwechselnd in zwei Ecken blocken, damit er laufen muss.',
    technik: ['Block'],
    seite: ['Rückhand', 'Vorhand'],
    ziel: ['Verteidigung', 'Platzierung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['blocken', 'ecken', 'laufen lassen', 'defensiv'],
    ablauf: [
      'B spielt Topspin aus allen Positionen in die Rückhand von A.',
      'A blockt abwechselnd in die weite Rückhand und in die weite Vorhand von B.',
      'B muss mit Beinarbeit beide Ecken abdecken: Gewinn für beide.'
    ],
    achten: [
      'Richtung durch Drehen des Handgelenks steuern, Bewegung klein halten.',
      'Bälle wirklich in die Ecken platzieren, nicht in die Mitte.'
    ],
    fehler: [
      'Beim Platzieren wird der Block zu weich oder zu hart.'
    ],
    varianten: [
      'Frei platzieren, auch in den Ellbogen.',
      'Wechsel zwischen passivem und aktivem Block (Tempowechsel).'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:mi>A:rh:l', 'Topspin'], ['A:rh>B:wrh|wvh:l', 'Block in die Ecken']]
    }
  },
  {
    id: 'abwehr-unterschnitt',
    titel: 'Unterschnitt-Abwehr gegen Topspin',
    kurz: 'Aus der Distanz mit Unterschnitt (Schnittabwehr) gegen Topspin verteidigen, mit Vorhand und Rückhand.',
    technik: ['Abwehr'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Verteidigung', 'Konstanz'],
    niveau: 'Leistung',
    form: 'Partner',
    dauer: 15,
    material: '–',
    schluesselwoerter: ['schnittabwehr', 'unterschnitt', 'abwehrspieler', 'defensiv', 'distanz'],
    ablauf: [
      'B spielt Topspin abwechselnd in Rückhand und Vorhand von A.',
      'A steht 2–3 m hinter dem Tisch und spielt Unterschnitt-Abwehr zurück in die Mitte von B.',
      'Später spielt B unregelmäßig.'
    ],
    achten: [
      'Ausholen hoch (etwa Schulterhöhe), Schlag von oben nach vorn-unten.',
      'Ball im Fallen, etwa auf Hüfthöhe, treffen.',
      'Nach jedem Schlag mit Seitwärtsschritten in die Mitte zurück.'
    ],
    fehler: [
      'Zu nah am Tisch, für die lange Bewegung fehlt die Zeit.',
      'Ball zu hoch getroffen: Die Abwehr wird zu lang.'
    ],
    varianten: [
      'Abwehr mit Schnittvariation: mal viel, mal wenig Unterschnitt.',
      'Abwehrspieler greift einen zu hohen Ball selbst an.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:mi>A:rh|vh:l', 'Topspin'], ['A:mi>B:mi:l', 'Unterschnitt-Abwehr']],
      lauf: ['rh>vh', 'vh>rh']
    }
  },
  {
    id: 'ballonabwehr',
    titel: 'Ballonabwehr gegen Schüsse',
    kurz: 'Weit hinter dem Tisch hohe Ballonbälle mit Topspin gegen Schüsse spielen und den Punkt retten.',
    technik: ['Ballonabwehr'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Verteidigung', 'Kondition'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: 'Viel Platz hinter dem Tisch',
    schluesselwoerter: ['ballon', 'lob', 'hoch', 'defensiv', 'retten'],
    ablauf: [
      'B spielt einen hohen Ball und schießt dann in die Rückhand oder Vorhand von A.',
      'A läuft weit zurück und spielt den Ball hoch (2–4 m) und lang mit Topspin zurück.',
      'B schießt weiter, bis A einen Fehler macht oder B verschießt.'
    ],
    achten: [
      'Ball sehr hoch und lang spielen, Aufsprung nahe der gegnerischen Grundlinie.',
      'Mit Topspin oder Seitschnitt spielen, damit der Ball nach dem Aufsprung wegspringt.',
      'Nach jedem Ballon sofort in die Mitte des Laufbereichs zurück.'
    ],
    fehler: [
      'Ballon zu kurz: Der Gegner kann leicht schießen.',
      'Zu nah am Tisch bleiben.'
    ],
    varianten: [
      'A darf bei einem schwachen Schuss selbst kontern.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:mi>A:rh|vh:l', 'Schuss'], ['A:mi>B:*:l', 'Ballon']],
      lauf: ['rh>vh', 'vh>rh']
    }
  },

  // ───────────────────────────── Beinarbeit ─────────────────────────────
  {
    id: 'falkenberg',
    titel: 'Falkenberg: Rückhand, Vorhand aus der Rückhandecke, Vorhand',
    kurz: 'Die klassische Beinarbeits-Übung: Rückhand, Umlaufen mit Vorhand aus der Rückhandecke, dann Vorhand aus der Vorhandseite.',
    technik: ['Topspin', 'Konter'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Beinarbeit', 'Kondition'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['falkenberg', 'umlaufen', 'umlaufschritt', 'laufen', 'footwork'],
    ablauf: [
      'B blockt im festen Rhythmus: Rückhand, Rückhand, Vorhand (von A aus gesehen).',
      'A spielt: 1. Rückhand aus der Rückhandecke, 2. Vorhand aus der Rückhandecke (umlaufen), 3. Vorhand aus der Vorhandseite.',
      'A spielt alle Bälle in die Rückhand von B.',
      'Serien von 1–2 Minuten, danach Pause oder Wechsel.'
    ],
    achten: [
      'Umlaufen mit Seitwärts-Kreuzschritt: erst rechter Fuß hinter den linken, dann seitlich.',
      'Für die Vorhand in der Vorhandseite ein großer Seitwärtsschritt nach rechts.',
      'Nach jedem Schlag sofort zur nächsten Position; der Ball wartet nicht.'
    ],
    fehler: [
      'Beim Umlaufen zu nah am Ball, der Schlag wird verkrampft.',
      'Mit dem Oberkörper statt mit den Beinen zum Ball gelehnt.'
    ],
    varianten: [
      'Mit Topspin statt Konter (deutlich anstrengender).',
      'Mit Balleimer: Trainer spielt das Muster mit hohem Tempo.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['A:rh>B:rh:l', 'RH aus der RH-Ecke'],
        ['B:rh>A:rh:l', 'Block in die RH'],
        ['A:wrh>B:rh:l', 'VH aus der RH-Ecke (umlaufen)'],
        ['B:rh>A:vh:l', 'Block in die VH'],
        ['A:vh>B:rh:l', 'VH aus der VH-Seite'],
        ['B:rh>A:rh:l', 'Block in die RH (von vorn)']
      ],
      lauf: ['rh>wrh', 'wrh>vh', 'vh>rh']
    }
  },
  {
    id: 'beinarbeit-vh-mitte-vhseite',
    titel: 'Vorhand aus Mitte und Vorhandseite (Seitwärtsschritte)',
    kurz: 'Alle Bälle mit der Vorhand spielen, abwechselnd aus der Mitte und aus der Vorhandseite.',
    technik: ['Topspin', 'Konter'],
    seite: ['Vorhand'],
    ziel: ['Beinarbeit', 'Konstanz'],
    niveau: 'Anfänger',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['seitwaertsschritt', 'laufen', 'footwork', '1-1'],
    ablauf: [
      'B spielt abwechselnd in die Mitte und in die Vorhand von A.',
      'A spielt jeden Ball mit der Vorhand (Konter oder Topspin) zurück in die Rückhand von B.',
      'Serien von 1 Minute.'
    ],
    achten: [
      'Seitwärtsschritte (Nachstellschritt), Füße überkreuzen nicht.',
      'Vor jedem Schlag stehen: erst laufen, dann schlagen.',
      'Gleiche Schlagbewegung an beiden Positionen.'
    ],
    fehler: [
      'Im Laufen schlagen, die Technik bricht weg.',
      'Zu kleine Schritte, dann wird der Arm lang.'
    ],
    varianten: [
      'Rückhandecke statt Mitte: noch größere Wege.',
      'B spielt unregelmäßig zwischen Mitte und Vorhand.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['B:rh>A:mi:l', 'Ball in die Mitte'],
        ['A:mi>B:rh:l', 'VH aus der Mitte'],
        ['B:rh>A:vh:l', 'Ball in die VH'],
        ['A:vh>B:rh:l', 'VH aus der VH-Seite']
      ],
      lauf: ['mi>vh', 'vh>mi']
    }
  },
  {
    id: 'beinarbeit-unregelmaessig',
    titel: 'Unregelmäßig: freie Platzierung im ganzen Tisch',
    kurz: 'Der Partner spielt unvorhersehbar in den ganzen Tisch. Das schult Reaktion, Entscheidung und Beinarbeit unter Wettkampfbedingungen.',
    technik: ['Topspin', 'Konter'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Beinarbeit', 'Wettkampf'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: '–',
    schluesselwoerter: ['unregelmaessig', 'reaktion', 'frei', 'laufen', 'footwork'],
    ablauf: [
      'A spielt alle Bälle in die Rückhand von B.',
      'B blockt frei in Rückhand, Mitte oder Vorhand von A.',
      'A entscheidet selbst: Vorhand oder Rückhand. Ziel ist, so oft wie möglich mit der Vorhand zu spielen.'
    ],
    achten: [
      'Grundstellung leicht zur Rückhandseite, Gewicht auf den Fußballen.',
      'Den Ball von B früh lesen (Schlägerstellung) und den ersten Schritt sofort machen.',
      'Ellbogenbälle mit kleinem Schritt nach links oder rechts auflösen.'
    ],
    fehler: [
      'Stehen bleiben und nur mit dem Arm reagieren.'
    ],
    varianten: [
      'A spielt auch unregelmäßig: freies Spiel mit Angriff gegen Block.',
      'Halbe Platte: B spielt nur in zwei Drittel des Tisches.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:mi>B:rh:l', 'Topspin/Konter in die RH'], ['B:rh>A:*:l', 'Block frei']],
      lauf: ['rh>vh', 'vh>rh']
    }
  },

  // ───────────────────────────── Balleimer ─────────────────────────────
  {
    id: 'balleimer-vh-topspin-unterschnitt',
    titel: 'Balleimer: Vorhand-Topspin gegen Unterschnitt',
    kurz: 'Trainer spielt Unterschnittbälle in schneller Folge, A übt die Vorhand-Topspin-Eröffnung in hoher Wiederholungszahl.',
    technik: ['Topspin', 'Eröffnung'],
    seite: ['Vorhand'],
    ziel: ['Angriff', 'Technik'],
    niveau: 'Anfänger',
    form: 'Balleimer',
    dauer: 10,
    material: 'Balleimer mit 50–100 Bällen, Auffangnetz hilfreich',
    schluesselwoerter: ['multiball', 'unterschnitt', 'eroeffnung', 'wiederholung', 'loop'],
    ablauf: [
      'Trainer steht an der Seite oder hinter dem Tisch und spielt Unterschnittbälle lang in die Vorhand von A.',
      'A zieht jeden Ball mit Vorhand-Topspin diagonal.',
      'Serien von 15–20 Bällen, Pause, dann nächste Serie.'
    ],
    achten: [
      'Bei jeder Wiederholung die gleiche saubere Bewegung, Qualität vor Tempo.',
      'Trainer passt Tempo und Schnitt an: Anfänger langsam und mit wenig Schnitt.',
      'Zwischen den Bällen in die Grundstellung zurück.'
    ],
    fehler: [
      'Zu schnell zugespielt, dann wird die Technik unsauber.'
    ],
    varianten: [
      'Abwechselnd Unterschnitt und Oberschnitt zuspielen: A muss den Schläger anpassen.',
      'Rückhand-Topspin mit demselben Ablauf.'
    ],
    skizze: {
      rollen: { B: 'Trainer' },
      wege: [['B:mi>A:vh:l', 'Unterschnitt (Balleimer)'], ['A:vh>B:vh:l', 'VH-Topspin']]
    }
  },
  {
    id: 'balleimer-rh-vh-tempo',
    titel: 'Balleimer: Rückhand-Vorhand-Wechsel im hohen Tempo',
    kurz: 'Trainer spielt schnell abwechselnd in Rückhand und Vorhand. A trainiert schnellen Wechsel und Ausdauer.',
    technik: ['Topspin', 'Konter'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Kondition', 'Beinarbeit'],
    niveau: 'Fortgeschritten',
    form: 'Balleimer',
    dauer: 10,
    material: 'Balleimer mit 100 Bällen',
    schluesselwoerter: ['multiball', 'tempo', 'ausdauer', 'schnelligkeit', 'wechsel'],
    ablauf: [
      'Trainer spielt abwechselnd in die Rückhand und Vorhand von A, ca. 1 Ball pro Sekunde.',
      'A spielt Rückhand bzw. Vorhand (Konter oder Topspin) zurück.',
      '30 Sekunden Belastung, 30 Sekunden Pause, 6–8 Durchgänge.'
    ],
    achten: [
      'Kleine, schnelle Schritte, Schläger nach jedem Schlag zurück vor den Körper.',
      'Auch unter Ermüdung saubere Technik.'
    ],
    fehler: [
      'Nur mit dem Arm „hinterherhängen“, ohne Fußarbeit.'
    ],
    varianten: [
      'Unregelmäßig zuspielen.',
      'Falkenberg-Muster mit Balleimer.'
    ],
    skizze: {
      rollen: { B: 'Trainer' },
      wege: [['B:mi>A:rh|vh:l', 'Abwechselnd RH / VH'], ['A:mi>B:*:l', 'Rückschlag']],
      lauf: ['rh>vh', 'vh>rh']
    }
  },
  {
    id: 'balleimer-schuss',
    titel: 'Balleimer: Schuss auf hohe Bälle',
    kurz: 'Hohe Bälle konsequent mit dem Schuss (Schmetterball) verwerten. Treffsicher und platziert.',
    technik: ['Schuss'],
    seite: ['Vorhand'],
    ziel: ['Angriff', 'Platzierung'],
    niveau: 'Anfänger',
    form: 'Balleimer',
    dauer: 10,
    material: 'Balleimer, Ziele in den Ecken',
    schluesselwoerter: ['smash', 'schmetterball', 'hoher ball', 'multiball', 'punkt machen'],
    ablauf: [
      'Trainer spielt hohe, halblange Bälle in die Vorhand und Mitte von A.',
      'A schießt mit der Vorhand flach in die Ecken.',
      'Serien von 10 Bällen, Treffer in den Zielen zählen.'
    ],
    achten: [
      'Ball im höchsten Punkt oder kurz davor treffen.',
      'Schläger geschlossen, Bewegung nach vorn (nicht nach oben).',
      'Ganzer Körper dreht mit, Gewicht von hinten nach vorn.'
    ],
    fehler: [
      'Zu spät getroffen: Der Ball geht lang ins Aus.',
      'Zu fest statt platziert.'
    ],
    varianten: [
      'Rückhand-Schuss auf hohe Bälle in die Rückhand.',
      'Erst einen Ballon abwarten, dann schießen.'
    ],
    skizze: {
      rollen: { B: 'Trainer' },
      wege: [['B:mi>A:vh|mi:h', 'Hoher Ball'], ['A:vh>B:wrh|wvh:l', 'Schuss in die Ecken']]
    }
  },

  // ───────────────────────────── Solo / Roboter ─────────────────────────────
  {
    id: 'schattentraining',
    titel: 'Schattentraining: Schläge und Beinarbeit ohne Ball',
    kurz: 'Schlagbewegungen und Laufwege ohne Ball nachahmen. Geht überall, auch zu Hause vor dem Spiegel.',
    technik: ['Beinarbeit', 'Topspin'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Technik', 'Beinarbeit', 'Kondition'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 10,
    material: 'Schläger, evtl. Spiegel',
    schluesselwoerter: ['imitation', 'ohne ball', 'zu hause', 'spiegel', 'aufwaermen', 'falkenberg'],
    ablauf: [
      '1 Minute: Vorhand-Topspin in der Grundstellung imitieren, langsam und sauber.',
      '1 Minute: Rückhand-Topspin imitieren.',
      '1 Minute: Falkenberg-Laufweg mit Schlägen (RH, VH aus der RH-Ecke, VH aus der VH-Seite).',
      '30 Sekunden Pause, 3 Durchgänge.'
    ],
    achten: [
      'Lieber langsam und korrekt als schnell und unsauber.',
      'Auf Beinwechsel und Körperdrehung achten, nicht nur auf den Arm.',
      'Vor dem Spiegel: Schlägerhaltung am Ende der Bewegung kontrollieren.'
    ],
    fehler: [
      'Zu verkrampft: Schultern locker lassen.'
    ],
    varianten: [
      'Mit Gewichtsmanschette am Handgelenk (leicht!) für Kraftausdauer.',
      'Partner ruft „Vorhand“ / „Rückhand“ als Reaktionstraining.'
    ],
    skizze: {
      wege: [],
      lauf: ['rh>wrh', 'wrh>vh', 'vh>rh']
    }
  },
  {
    id: 'roboter-topspin-serie',
    titel: 'Roboter: Topspin-Serien mit wechselnder Platzierung',
    kurz: 'Mit dem Tischtennisroboter Topspin in hoher Wiederholung trainieren, ohne Partner.',
    technik: ['Topspin'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Technik', 'Konstanz'],
    niveau: 'Fortgeschritten',
    form: 'Roboter',
    dauer: 15,
    material: 'Tischtennisroboter, Auffangnetz',
    schluesselwoerter: ['roboter', 'allein', 'ohne partner', 'wiederholung', 'loop'],
    ablauf: [
      'Roboter auf leichten Oberschnitt, mittleres Tempo und eine feste Position (Vorhand) einstellen.',
      '3 × 30 Bälle Vorhand-Topspin diagonal.',
      'Dann Roboter auf zwei Positionen (Rückhand/Vorhand) stellen und im Wechsel spielen.',
      'Zum Schluss Zufallsmodus, falls vorhanden.'
    ],
    achten: [
      'Mit langsamen Einstellungen beginnen und erst steigern, wenn die Technik sitzt.',
      'Auf Zielzonen spielen (Handtuch auf der Gegenseite).'
    ],
    fehler: [
      'Zu hohes Tempo eingestellt, nur Hinterherrennen.'
    ],
    varianten: [
      'Unterschnitt-Einstellung für Eröffnungstraining.',
      'Falkenberg-Programm, wenn der Roboter Muster beherrscht.'
    ],
    skizze: {
      rollen: { B: 'Roboter' },
      wege: [['B:mi>A:rh|vh:l', 'Roboter-Ball'], ['A:mi>B:vh:l', 'Topspin']]
    }
  },

  // ───────────────────────────── Wettkampfspiele ─────────────────────────────
  {
    id: 'spiel-aufschlag-rueckschlag',
    titel: 'Punktspiel: Aufschlag und Rückschlag (bis 11)',
    kurz: 'A hat 5 Aufschläge, danach B. Ziel: Punkte direkt nach Aufschlag oder Rückschlag gewinnen. Spielt sich wie im Wettkampf.',
    technik: ['Aufschlag', 'Rückschlag'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Wettkampf', 'Spieleröffnung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: '–',
    schluesselwoerter: ['punktspiel', 'match', 'zaehlen', 'wettkampfnah', 'dritter ball'],
    ablauf: [
      'Gespielt wird bis 11 Punkte, Aufschlagwechsel nach je 5 Aufschlägen.',
      'Der Ballwechsel endet spätestens nach dem 4. Ball. Wer den 4. Ball sicher auf den Tisch bringt, gewinnt den Punkt.',
      'Direkter Punkt mit dem Aufschlag oder dem 3. Ball zählt doppelt.'
    ],
    achten: [
      'Aufschläge bewusst variieren (kurz, lang, Schnitt).',
      'Rückschläger beobachtet den Schläger des Aufschlägers im Treffmoment.'
    ],
    fehler: [
      'Immer denselben Aufschlag spielen.'
    ],
    varianten: [
      'Nur kurze Aufschläge erlaubt.',
      'Rückschläger muss angreifen (Flip oder Topspin).'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:rh>B:*:k', 'Aufschlag'], ['B:mi>A:*:h', 'Rückschlag']]
    }
  },
  {
    id: 'spiel-eroeffnung',
    titel: 'Punktspiel: Wer zuerst eröffnet',
    kurz: 'Ballwechsel startet mit Schupf. Wer zuerst sinnvoll mit Topspin eröffnet, bekommt einen Bonuspunkt.',
    technik: ['Eröffnung', 'Schupf', 'Topspin'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Wettkampf', 'Angriff'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: '–',
    schluesselwoerter: ['punktspiel', 'match', 'unterschnitt', 'initiative', 'wettkampfnah'],
    ablauf: [
      'B beginnt mit einem Schupf in die Rückhand von A, danach wird frei gespielt.',
      'Es darf nur geschupft werden, bis ein Spieler einen langen Ball mit Topspin eröffnet.',
      'Punkt normal ausspielen. Wer zuerst eröffnet hat und den Punkt gewinnt, bekommt 2 Punkte.',
      'Satz bis 11, danach Seitenwechsel.'
    ],
    achten: [
      'Den richtigen Ball für die Eröffnung abwarten (lang, nicht zu tief).',
      'Eigene Schupfbälle kurz oder scharf lang, damit der Gegner nicht eröffnen kann.'
    ],
    fehler: [
      'Unkontrolliert jeden Ball eröffnen wollen.'
    ],
    varianten: [
      'Eröffnung nur mit der Rückhand erlaubt.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:rh:l', 'Schupf'], ['A:rh>B:*:l', 'Schupf oder Eröffnung']]
    }
  },

  // ───────────────────────────── Aufwärmen & Abwärmen ─────────────────────────────
  // Standard-Aufwärmprogramm (15 min): Einlaufen, Lauf-ABC, Mobilisation, Einspielen.
  {
    id: 'aufwaermen-einlaufen',
    titel: 'Einlaufen: locker durch die Halle',
    kurz: 'Ruhiges Traben, um Puls und Körpertemperatur langsam zu erhöhen. Der Start jeder Trainingsstunde.',
    technik: ['Aufwärmen'],
    seite: [],
    ziel: ['Kondition'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 3,
    material: 'Freie Laufbahn um die Tische',
    schluesselwoerter: ['laufen', 'joggen', 'traben', 'warmup', 'puls', 'stundenbeginn'],
    ablauf: [
      '1 Minute locker vorwärts um die Tische traben.',
      '30 Sekunden rückwärts laufen (Blick über die Schulter).',
      '30 Sekunden seitlich im Nachstellschritt, je Richtung einmal.',
      '1 Minute wieder vorwärts, dabei die Arme locker vor- und rückwärts kreisen.'
    ],
    achten: [
      'Tempo so wählen, dass man sich noch unterhalten kann.',
      'Auf dem Vorfuß laufen, nicht schwer auf die Ferse aufsetzen.',
      'Genug Abstand zu Tischen und Netzen halten.'
    ],
    fehler: [
      'Zu schnell starten: Das Aufwärmen soll vorbereiten, nicht ermüden.'
    ],
    varianten: [
      'In der Gruppe: Wer vorn läuft, gibt die Laufart vor (rückwärts, seitlich, Hopserlauf).',
      'Kinder: als Fangspiel gestalten.'
    ],
    skizze: null
  },
  {
    id: 'aufwaermen-lauf-abc',
    titel: 'Lauf-ABC: Kniehebelauf, Anfersen, Seitgalopp',
    kurz: 'Klassische Lauf-Übungen, die Beine, Fußgelenke und Koordination auf schnelle Schritte am Tisch vorbereiten.',
    technik: ['Aufwärmen'],
    seite: [],
    ziel: ['Beinarbeit', 'Kondition'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 4,
    material: 'Strecke von ca. 15 m',
    schluesselwoerter: ['laufen', 'lauf abc', 'kniehebelauf', 'anfersen', 'seitgalopp', 'koordination', 'warmup'],
    ablauf: [
      'Jede Übung eine Bahn (ca. 15 m) hin, locker zurückgehen.',
      'Fußgelenksarbeit: kleine, schnelle Schritte, nur aus dem Fußgelenk abrollen.',
      'Kniehebelauf: Knie bis etwa Hüfthöhe anheben, Arme schwingen mit.',
      'Anfersen: Fersen Richtung Gesäß führen.',
      'Seitgalopp: seitlich springen, einmal links-, einmal rechtsherum.',
      'Überkreuzlauf: seitwärts, das hintere Bein kreuzt abwechselnd vor und hinter dem vorderen.',
      'Zum Schluss: 2 kurze Steigerungsläufe bis ca. 80 % Tempo.'
    ],
    achten: [
      'Aufrechter Oberkörper, Blick nach vorn.',
      'Kurzer, aktiver Bodenkontakt auf dem Vorfuß.',
      'Lieber sauber als schnell.'
    ],
    fehler: [
      'Beim Kniehebelauf nach hinten lehnen.',
      'Seitgalopp mit Blick nach unten, die Schritte werden unrund.'
    ],
    varianten: [
      'Hopserlauf (Skipping) mit Armeinsatz.',
      'Seitgalopp mit TT-Grundstellung und Schläger in der Hand.'
    ],
    skizze: null
  },
  {
    id: 'aufwaermen-mobilisation',
    titel: 'Mobilisation von Kopf bis Fuß',
    kurz: 'Gelenke von oben nach unten durchbewegen. Schulter, Rumpf, Hüfte und Handgelenk werden im Tischtennis besonders beansprucht.',
    technik: ['Aufwärmen'],
    seite: [],
    ziel: ['Technik'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 3,
    material: '–',
    schluesselwoerter: ['gelenke', 'kreisen', 'beweglichkeit', 'schulter', 'handgelenk', 'warmup'],
    ablauf: [
      'Kopf: langsam nach links und rechts drehen, je 5-mal.',
      'Schultern: 10-mal vorwärts und 10-mal rückwärts kreisen.',
      'Arme: große Armkreise, 10-mal vorwärts, 10-mal rückwärts.',
      'Rumpf: im hüftbreiten Stand den Oberkörper 10-mal nach links und rechts drehen (wie beim Ausholen).',
      'Hüfte: 10-mal in jede Richtung kreisen.',
      'Knie und Fußgelenke: je 10-mal kreisen.',
      'Handgelenke: Hände falten und 20 Sekunden locker kreisen.'
    ],
    achten: [
      'Bewegungen fließend und kontrolliert, ohne Schwung zu reißen.',
      'Bewegungsumfang langsam steigern.'
    ],
    fehler: [
      'Hektisch kreisen: Die Gelenke werden nicht richtig mobilisiert.'
    ],
    varianten: [
      'Mit Schläger: Schlagbewegungen langsam und groß ausführen (Vorhand, Rückhand).'
    ],
    skizze: null
  },
  {
    id: 'aufwaermen-dynamisch-dehnen',
    titel: 'Dynamisches Dehnen vor dem Training',
    kurz: 'Dehnen in Bewegung statt langes Halten. Das macht Beine, Hüfte und Schultern beweglich, ohne die Spannung für schnelle Schläge zu verlieren.',
    technik: ['Aufwärmen', 'Dehnen'],
    seite: [],
    ziel: ['Technik'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 4,
    material: '–',
    schluesselwoerter: ['dehnen', 'stretching', 'ausfallschritt', 'beinschwingen', 'beweglichkeit', 'warmup'],
    ablauf: [
      'Ausfallschritt mit Rumpfdrehung: großer Schritt nach vorn, Oberkörper zum vorderen Bein drehen. 5-mal pro Seite.',
      'Beinschwingen vor und zurück: an Wand oder Tisch festhalten, Bein locker schwingen. 10-mal pro Bein.',
      'Beinschwingen seitlich: vor dem Körper hin und her, 10-mal pro Bein.',
      'Tiefe Hocke: Füße schulterbreit, langsam tief gehen, Arme nach vorn strecken. 5-mal.',
      'Arme öffnen und schließen: wie eine große Umarmung, 10-mal.'
    ],
    achten: [
      'Jede Position nur kurz (1–2 Sekunden) erreichen, dann zurück.',
      'Langes, statisches Halten erst nach dem Training (siehe „Abwärmen“).',
      'Nicht in den Schmerz dehnen.'
    ],
    fehler: [
      'Ruckartig wippen: Das erhöht die Verletzungsgefahr.'
    ],
    varianten: [
      'Ausfallschritt seitlich (Seitausfall) für die Innenseite der Oberschenkel.'
    ],
    skizze: null
  },
  {
    id: 'aufwaermen-seilspringen',
    titel: 'Seilspringen',
    kurz: 'Kurze Intervalle Seilspringen. Das trainiert schnelle, leichte Füße und bringt den Kreislauf in Schwung.',
    technik: ['Aufwärmen'],
    seite: [],
    ziel: ['Kondition', 'Beinarbeit'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 3,
    material: 'Springseil',
    schluesselwoerter: ['springseil', 'seil', 'springen', 'fussarbeit', 'warmup'],
    ablauf: [
      '45 Sekunden beidbeinig springen, 15 Sekunden Pause.',
      '45 Sekunden im Laufschritt springen, 15 Sekunden Pause.',
      '45 Sekunden seitlich hin und her springen, 15 Sekunden Pause.'
    ],
    achten: [
      'Nur wenige Zentimeter hoch springen, auf dem Vorfuß landen.',
      'Seil aus den Handgelenken drehen, Ellbogen nah am Körper.'
    ],
    fehler: [
      'Zu hoch springen: kostet Kraft und bringt nichts für die Beinarbeit.'
    ],
    varianten: [
      'Ohne Seil: Hampelmann oder Skippings auf der Stelle.',
      'Für Fortgeschrittene: Doppelsprünge.'
    ],
    skizze: null
  },
  {
    id: 'aufwaermen-reaktion-sidesteps',
    titel: 'Reaktions-Sidesteps in der Grundstellung',
    kurz: 'In TT-Grundstellung auf Zeichen seitlich verschieben. Das weckt Reaktion und Beinarbeit vor dem Spiel.',
    technik: ['Aufwärmen', 'Beinarbeit'],
    seite: [],
    ziel: ['Beinarbeit', 'Kondition'],
    niveau: 'Anfänger',
    form: 'Partner',
    dauer: 3,
    material: '2 Hütchen im Abstand von ca. 3 m',
    schluesselwoerter: ['reaktion', 'sidesteps', 'nachstellschritt', 'grundstellung', 'warmup'],
    ablauf: [
      'A steht in Grundstellung zwischen zwei Hütchen, B steht davor.',
      'B zeigt mit der Hand nach links oder rechts. A verschiebt mit Nachstellschritten und tippt das Hütchen an.',
      'Sofort zurück in die Mitte. 20 Sekunden Belastung, 20 Sekunden Pause, 4 Durchgänge, dann Rollen tauschen.'
    ],
    achten: [
      'Knie gebeugt, Gewicht auf den Fußballen, Füße kreuzen nicht.',
      'Oberkörper bleibt ruhig und nach vorn gerichtet.'
    ],
    fehler: [
      'Aufrichten zwischen den Schritten: Der Start wird langsamer.'
    ],
    varianten: [
      'B zeigt zusätzlich nach vorn (Ausfallschritt zum Netz) oder hinten.',
      'Mit Schläger: am Hütchen eine Vorhand oder Rückhand imitieren.'
    ],
    skizze: null
  },
  {
    id: 'aufwaermen-einspielen',
    titel: 'Einspielen am Tisch: 5 Minuten Grundschläge',
    kurz: 'Ruhiges Einspielen mit Vorhand, Rückhand und Schupf. Der Übergang vom Aufwärmen zu den Trainingsübungen.',
    technik: ['Aufwärmen', 'Konter', 'Schupf'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Konstanz', 'Technik'],
    niveau: 'Anfänger',
    form: 'Partner',
    dauer: 5,
    material: '–',
    schluesselwoerter: ['einspielen', 'warmup', 'grundschlag', 'diagonal', 'ballgefuehl'],
    ablauf: [
      'Minute 1: Vorhand-Konter diagonal, ruhiges Tempo.',
      'Minute 2: Rückhand-Konter diagonal.',
      'Minute 3: Schupf Rückhand auf Rückhand.',
      'Minute 4: Vorhand und Rückhand im Wechsel (B spielt abwechselnd in beide Seiten).',
      'Minute 5: leichter Topspin gegen Block, Tempo langsam steigern.'
    ],
    achten: [
      'Nicht sofort mit vollem Tempo spielen. Erst Gefühl für Ball und Belag finden.',
      'Wenig Fehler, viele Ballkontakte.'
    ],
    fehler: [
      'Das Einspielen wird zum Wettkampf: zu viel Risiko, zu wenig Ballkontakte.'
    ],
    varianten: [
      'Mit Balleimer: Trainer spielt ruhig abwechselnd in Vorhand und Rückhand.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:vh>B:vh:l', 'VH-Konter (Minute 1)'], ['A:rh>B:rh:l', 'RH-Konter / Schupf (Minute 2–3)']]
    }
  },
  {
    id: 'abwaermen-auslaufen-dehnen',
    titel: 'Abwärmen: Auslaufen und Dehnen nach dem Training',
    kurz: 'Locker auslaufen und danach die beanspruchten Muskeln ruhig dehnen. Der Abschluss jeder Trainingsstunde.',
    technik: ['Abwärmen', 'Dehnen'],
    seite: [],
    ziel: ['Kondition'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 5,
    material: 'evtl. Matte',
    schluesselwoerter: ['cooldown', 'auslaufen', 'dehnen', 'stretching', 'regeneration', 'stundenende'],
    ablauf: [
      '1–2 Minuten locker gehen oder traben, Puls beruhigen.',
      'Waden: Ausfallschritt an der Wand, hintere Ferse am Boden. 20–30 Sekunden pro Seite.',
      'Oberschenkel vorn: im Stand Ferse zum Gesäß ziehen. 20–30 Sekunden pro Seite.',
      'Oberschenkel hinten: Bein auf einer niedrigen Erhöhung, Oberkörper gerade nach vorn neigen.',
      'Hüftbeuger: tiefer Ausfallschritt, hinteres Knie am Boden, Hüfte nach vorn schieben.',
      'Schulter und Brust: Arm am Türrahmen oder Tischrand ablegen und den Oberkörper wegdrehen.',
      'Unterarm: Arm gestreckt, Finger mit der anderen Hand sanft nach hinten ziehen, dann nach unten.'
    ],
    achten: [
      'Ruhig atmen und jede Dehnung 20–30 Sekunden halten.',
      'Spannung soll spürbar, aber nicht schmerzhaft sein.',
      'Schlagarm und Schulter des Schlagarms nicht vergessen.'
    ],
    fehler: [
      'Wippen statt Halten.',
      'Abwärmen ganz weglassen. Gerade nach harten Einheiten hilft es der Erholung.'
    ],
    varianten: [
      'Mit Faszienrolle Waden und Oberschenkel ausrollen.'
    ],
    skizze: null
  }
];
