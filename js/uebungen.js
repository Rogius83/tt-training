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
    },
    animation: { ablauf: '1VH!:rh 1VH!:mi 1VH!:vh' }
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
    },
    animation: { ablauf: '1VH!:wrh 1VH!:wvh' }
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
    },
    animation: { ablauf: '1VH! 2RH' }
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
    },
    animation: { ablauf: '1VH! 2RH 3VH' }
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
    },
    animation: { ablauf: '1VH!:rh 2RH:mi 1VH!:vh 2VH:rh' }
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
    },
    animation: { ablauf: '1VH!:mi 2RH:rh 3RH 1VH!:rh 2RH:vh 3VH' }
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
    },
    animation: { ablauf: '1VH! 2VH:rh 1VH! 2VH:vh' }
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
    },
    animation: { ablauf: '1VH!:wrh 2RH:rh 1VH!:wvh 2VH:vh' }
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
    },
    animation: { ablauf: '1VH 2VH' }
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
    },
    animation: { ablauf: '1RH 2RH' }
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
    },
    animation: { ablauf: '1RH 2RH 3RH 4VH' }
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
    },
    animation: { ablauf: '1RH 2RH' }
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
    },
    animation: { ablauf: '1RH+ 2RH 3VH:rh 1RH+ 2RH 3VH:vh' }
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
    },
    animation: { ablauf: '1RH+ 2RH 3RH 4RH' }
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
    },
    animation: { ablauf: '1VH 2VH', distanz: { A: 12 } }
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
    },
    animation: { ablauf: '1RH 2RH' }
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
    },
    animation: { ablauf: '1RH:rh 2RH 1RH:wvh 2VH' }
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
    },
    animation: { ablauf: '1VH 2VH', distanz: { A: 28, B: 28 } }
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
    },
    animation: { ablauf: '1RH 2RH' }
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
    },
    animation: { ablauf: '1VH 2RH:wrh 1RH 2RH:wvh' }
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
    },
    animation: { ablauf: '1VH:rh 2RH 1VH:vh 2VH', distanz: { A: 34 } }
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
    },
    animation: { ablauf: '1VH:rh 2RH:mi^ 1VH:vh 2VH:rh^', distanz: { A: 40 } }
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
    },
    animation: { ablauf: '1RH 2RH 3VH 4RH 5VH 6RH' }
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
    },
    animation: { ablauf: '1RH 2VH 3RH 4VH' }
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
    },
    animation: { ablauf: '1VH 2RH:rh 1RH 2RH:vh 1VH 2RH:mi' }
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
    },
    animation: { ablauf: '1VH+ 2VH' }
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
    },
    animation: { ablauf: '1VH+:rh 2RH:rh 1VH+:vh 2VH:vh' }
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
    },
    animation: { ablauf: '1VH+:vh^ 2VH:wrh 1VH+:mi^ 2VH:wvh' }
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
    },
    animation: { schatten: 'RH:rh VH:wrh VH:vh' }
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
    },
    animation: { ablauf: '1VH+:rh 2RH 1VH+:vh 2VH' }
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
    },
    animation: { ablauf: '1VH!:mi 2RH:rh 1VH!:vh 2VH:mi' }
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
    },
    animation: { ablauf: '1RH+ 2RH:rh 1RH 2RH:vh' }
  },

  // ───────────────────────────── Lange Noppen ─────────────────────────────
  // Grundregel: Lange Noppen kehren den ankommenden Schnitt weitgehend um.
  // Topspin kommt als Unterschnitt zurück, Unterschnitt als Leerball oder leichter Oberschnitt.
  // A ist hier der Noppenspieler (Noppe auf der Rückhand), B der Partner.
  {
    id: 'noppen-spin-test',
    titel: 'Lange Noppen kennenlernen: Wie reagiert der Ball?',
    kurz: 'Der Trainer spielt Serien mit Topspin, Unterschnitt, Leerball und Seitenschnitt. A blockt immer gleich mit der Noppe und beobachtet, wie unterschiedlich der Ball zurückkommt.',
    technik: ['Lange Noppen', 'Block'],
    seite: ['Rückhand'],
    ziel: ['Technik'],
    niveau: 'Anfänger',
    form: 'Balleimer',
    dauer: 10,
    material: 'Balleimer, Schläger mit langen Noppen',
    schluesselwoerter: ['noppen', 'langnoppe', 'schnittumkehr', 'materialspieler', 'stoerspiel', 'spin lesen', 'multiball'],
    ablauf: [
      'Trainer spielt je 5 Bälle in die Rückhand von A: Topspin, Unterschnitt, Leerball (ohne Schnitt), Seitenschnitt.',
      'A hält den Schläger jedes Mal gleich, etwa senkrecht, und blockt ruhig zurück.',
      'A und Trainer beobachten den Rückball: Höhe, Länge, Schnitt. Was passiert bei Topspin, was bei Unterschnitt?',
      'Zum Schluss mischt der Trainer die Schnittarten. A sagt vor dem Treffen an, welcher Schnitt kommt, und passt den Schlägerwinkel an.'
    ],
    achten: [
      'Topspin kommt mit Unterschnitt zurück: Der Ball fliegt flach und „sackt“ ab.',
      'Unterschnitt kommt als Leerball oder leichter Oberschnitt zurück: Hier den Schläger eher etwas schließen, sonst wird der Ball hoch.',
      'Je mehr Schnitt ankommt, desto stärker ist der Effekt. Gegen Leerbälle bewirkt die Noppe fast nichts.'
    ],
    fehler: [
      'Mit der Noppe wie mit einem glatten Belag „ziehen“: Die Noppe greift nicht, der Ball wird unberechenbar.',
      'Schläger zu offen gegen Unterschnitt: Der Ball steigt hoch und lädt zum Schuss ein.'
    ],
    varianten: [
      'Gleiche Serie mit einem anderen Schlägerwinkel wiederholen und vergleichen.',
      'Gleiche Serie mit aktivem Schub statt passivem Block.'
    ],
    skizze: {
      rollen: { B: 'Trainer' },
      wege: [['B:mi>A:rh:l', 'Topspin / Unterschnitt / Leer / Seite'], ['A:rh>B:mi:l', 'Noppen-Block, immer gleich']]
    },
    animation: { ablauf: '1VH+ 2RH' }
  },
  {
    id: 'noppen-block-topspin',
    titel: 'Noppen-Block gegen Topspin: Schnittumkehr nutzen',
    kurz: 'Ruhiger Rückhand-Block mit langen Noppen gegen Topspin. Der Ball kommt mit Unterschnitt zurück, und der Angreifer muss jeden Ball neu anheben.',
    technik: ['Lange Noppen', 'Block'],
    seite: ['Rückhand'],
    ziel: ['Verteidigung', 'Konstanz'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: 'Schläger mit langen Noppen',
    schluesselwoerter: ['noppen', 'langnoppe', 'noppenblock', 'stoerblock', 'schnittumkehr', 'unterschnitt', 'materialspieler'],
    ablauf: [
      'B spielt Topspin aus der Rückhandecke diagonal in die Rückhand von A.',
      'A blockt mit der Noppe ruhig zurück, zuerst immer in die Rückhand von B.',
      'Nach 2 Minuten platziert A abwechselnd in Rückhand und Vorhand von B.',
      'Ziel: lange Ballwechsel. Der Topspinspieler übt nebenbei, gegen Unterschnitt aus dem Block anzuziehen.'
    ],
    achten: [
      'Nah am Tisch, Ball direkt nach dem Aufsprung nehmen. Je später, desto schwächer der Noppeneffekt.',
      'Schläger ruhig halten, kaum eigene Bewegung: Die Noppe arbeitet mit dem Schnitt des Gegners.',
      'Schlägerblatt etwa senkrecht bis leicht geschlossen; bei starkem Topspin etwas mehr schließen.'
    ],
    fehler: [
      'Aktiv nach vorn-oben „mitschlagen“: Der Ball wird hoch und lang.',
      'Vom Tisch zurückweichen: Der Ball fällt, die Noppe hat keinen Druck mehr.'
    ],
    varianten: [
      'Chop-Block: Beim Treffen den Schläger leicht nach unten ziehen, dann kommt noch mehr Unterschnitt.',
      'B wechselt zwischen schnellem und langsamem, rotationsreichem Topspin.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:rh:l', 'Topspin'], ['A:rh>B:rh|vh:l', 'Noppen-Block (kommt mit Unterschnitt)']]
    },
    animation: { ablauf: '1VH 2RH:rh 1RH 2RH:vh' }
  },
  {
    id: 'noppen-kurz-lang',
    titel: 'Noppen-Störspiel: kurz-lang den Angreifer bewegen',
    kurz: 'Mit Stoppblock kurz hinter das Netz und anschließend langem, schnellem Schub treibt A den Topspinspieler vor und zurück.',
    technik: ['Lange Noppen', 'Block'],
    seite: ['Rückhand'],
    ziel: ['Taktik', 'Platzierung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: 'Schläger mit langen Noppen',
    schluesselwoerter: ['noppen', 'langnoppe', 'stoppblock', 'stoerspiel', 'kurz lang', 'materialspieler'],
    ablauf: [
      'B spielt Topspin in die Rückhand von A.',
      'A spielt einen Stoppblock mit der Noppe kurz hinter das Netz.',
      'B muss zum Tisch und spielt den kurzen Ball zurück (Schupf oder Flip).',
      'A schiebt diesen Ball schnell und lang auf den Ellbogen oder in die weite Rückhand von B. Danach frei.'
    ],
    achten: [
      'Stoppblock: Griff locker, im Treffen den Schläger leicht zurücknehmen und den Ball „auffangen“.',
      'Der kurze Noppenball hat Unterschnitt. B muss ihn anheben und kann ihn kaum hart angreifen.',
      'Der lange Schub muss schnell und flach kommen, solange B noch vorn am Tisch steht.'
    ],
    fehler: [
      'Stoppblock zu lang: B kann direkt wieder ziehen.',
      'Immer im gleichen Rhythmus: B stellt sich darauf ein.'
    ],
    varianten: [
      'A entscheidet frei, wann kurz und wann lang kommt.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['B:mi>A:rh:l', 'Topspin'],
        ['A:rh>B:mi:k', 'Stoppblock kurz'],
        ['B:mi>A:rh:h', 'Kurzer Rückball'],
        ['A:rh>B:mi|wrh:l', 'Langer, schneller Schub']
      ]
    },
    animation: { ablauf: '1RH 2RH 3VH 4RH:mi 1VH 2RH 3VH 4RH:wrh' }
  },
  {
    id: 'noppen-aktiver-schub',
    titel: 'Aktiver Noppen-Schub: Tempo wechseln',
    kurz: 'Statt passiv zu blocken, schiebt A den Ball mit der Noppe aktiv nach vorn. Der Ball kommt schnell und flach mit wenig Schnitt – ein starker Tempowechsel zum ruhigen Block.',
    technik: ['Lange Noppen', 'Block'],
    seite: ['Rückhand'],
    ziel: ['Taktik', 'Angriff'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: 'Schläger mit langen Noppen',
    schluesselwoerter: ['noppen', 'langnoppe', 'schub', 'anschieben', 'punch', 'tempowechsel', 'stoerspiel'],
    ablauf: [
      'B spielt Topspin in die Rückhand von A.',
      'A blockt 2–3 Bälle passiv, dann folgt ein aktiver Schub: kurze, schnelle Bewegung nach vorn.',
      'B muss sich auf einen schnellen, fast schnittlosen Ball einstellen.',
      'Später entscheidet A frei, wann er schiebt.'
    ],
    achten: [
      'Kurze, kompakte Bewegung aus dem Unterarm, Schläger etwa senkrecht.',
      'Ball früh im aufsteigenden Ast treffen.',
      'Gute Ziele: Ellbogen oder weite Vorhand von B.'
    ],
    fehler: [
      'Zu große Ausholbewegung: Der Schub kommt zu spät und zu hoch.'
    ],
    varianten: [
      'Gegen Unterschnitt: Der Schub mit der Noppe kommt dann mit leichtem Oberschnitt und springt nach vorn.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:rh:l', 'Topspin'], ['A:rh>B:rh:l', 'Passiver Block (2–3×)'], ['A:rh>B:mi|wvh:l', 'Aktiver Schub']]
    },
    animation: { ablauf: '1VH 2RH 1RH 2RH 1RH 3RH:mi 1VH 2RH 1RH 2RH 1RH 3RH:wvh' }
  },
  {
    id: 'noppen-gegen-unterschnitt',
    titel: 'Lange Noppen gegen Unterschnitt: anschieben statt schupfen',
    kurz: 'Gegen Schupfbälle schiebt A mit der Noppe nach vorn. Der Ball kommt als Leerball oder leichter Oberschnitt zurück, und der Gegner schupft gern ins Netz.',
    technik: ['Lange Noppen', 'Schupf'],
    seite: ['Rückhand'],
    ziel: ['Taktik', 'Konstanz'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: 'Schläger mit langen Noppen',
    schluesselwoerter: ['noppen', 'langnoppe', 'unterschnitt', 'schupf', 'leerball', 'anschieben', 'stoerspiel'],
    ablauf: [
      'B schupft mit viel Unterschnitt in die Rückhand von A.',
      'A schiebt den Ball mit der Noppe nach vorn zurück, nicht von unten anheben.',
      'B schupft weiter und merkt: Der Ball hat kaum noch Unterschnitt.',
      'Nach 4–6 Bällen eröffnet B mit Topspin, A blockt mit der Noppe.'
    ],
    achten: [
      'Schläger fast senkrecht, Bewegung nach vorn. Gegen Unterschnitt wirkt die Noppe wie ein Oberschnitt-Verstärker.',
      'Ball nicht zu hoch werden lassen: lieber flach und lang schieben.',
      'Ab und zu kurz ablegen, um B nach vorn zu holen.'
    ],
    fehler: [
      'Wie mit glattem Belag schupfen (Schläger offen, unter den Ball): Der Ball fliegt hoch.'
    ],
    varianten: [
      'B spielt abwechselnd viel und wenig Unterschnitt. A beobachtet, wie sich sein Rückball verändert.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['B:rh>A:rh:l', 'Schupf (Unterschnitt)'],
        ['A:rh>B:rh:l', 'Noppen-Schub → Leerball'],
        ['B:rh>A:rh:l', 'Topspin-Eröffnung'],
        ['A:rh>B:*:l', 'Noppen-Block']
      ]
    },
    animation: { ablauf: '1RH+ 2RH 3RH 4RH:mi' }
  },
  {
    id: 'noppen-angriff',
    titel: 'Noppen-Angriff auf halbhohe Unterschnittbälle',
    kurz: 'Halbhohe Unterschnittbälle schlägt A mit der Noppe flach nach vorn. Der Ball kommt schnell und schnittlos, für den Gegner eine Überraschung.',
    technik: ['Lange Noppen', 'Schuss'],
    seite: ['Rückhand'],
    ziel: ['Angriff', 'Technik'],
    niveau: 'Fortgeschritten',
    form: 'Balleimer',
    dauer: 10,
    material: 'Balleimer, Schläger mit langen Noppen',
    schluesselwoerter: ['noppen', 'langnoppe', 'noppenschlag', 'attacke', 'flatter', 'multiball'],
    ablauf: [
      'Trainer spielt halbhohe, halblange Unterschnittbälle in die Rückhand von A.',
      'A schlägt flach mit der Noppe nach vorn in die Ecken.',
      'Serien von 10 Bällen, danach mit Partner im Spiel: Nach 2–3 Schupfbällen greift A überraschend an.'
    ],
    achten: [
      'Schläger senkrecht bis leicht geschlossen, Bewegung gerade nach vorn.',
      'Treffpunkt im höchsten Punkt oder kurz davor.',
      'Nicht zu fest: Der Ball soll platziert und flach sein, nicht hart.'
    ],
    fehler: [
      'Von unten nach oben ziehen wie beim Topspin: Die Noppe greift nicht.'
    ],
    varianten: [
      'Auch gegen Leerbälle und hohe Bälle üben.'
    ],
    skizze: {
      rollen: { B: 'Trainer' },
      wege: [['B:mi>A:rh:h', 'Halbhoher Unterschnittball'], ['A:rh>B:wrh|wvh:l', 'Noppen-Schlag in die Ecken']]
    },
    animation: { ablauf: '1VH+ 2RH:wrh 1VH+ 2RH:wvh' }
  },
  {
    id: 'noppen-rh-stoeren-vh-punkten',
    titel: 'RH stören, VH punkten: das Noppen-System',
    kurz: 'Mit dem Noppen-Block zwingt A den Gegner zu einem schwächeren Ball, umläuft und macht den Punkt mit der Vorhand (glatter Belag).',
    technik: ['Lange Noppen', 'Topspin'],
    seite: ['Rückhand', 'Vorhand'],
    ziel: ['Taktik', 'Angriff'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: 'Schläger mit langen Noppen auf der Rückhand',
    schluesselwoerter: ['noppen', 'langnoppe', 'stoeren', 'umlaufen', 'system', 'spielzug', 'materialspieler'],
    ablauf: [
      'B spielt Topspin in die Rückhand von A.',
      'A blockt mit der Noppe, der Ball kommt mit Unterschnitt zurück.',
      'B muss anheben, der nächste Topspin wird langsamer und höher.',
      'Auf diesen Ball umläuft A und spielt Vorhand-Topspin oder Schuss auf Punkt.'
    ],
    achten: [
      'Den richtigen Ball zum Umlaufen erkennen: langsam, halbhoch, nicht zu weit in der Rückhand.',
      'Nach dem Noppen-Block sofort Gewicht aufs rechte Bein (Rechtshänder) für den Umlaufschritt.',
      'Die Vorhand ist die Waffe. Auf langsame Bälle entschlossen angreifen.'
    ],
    fehler: [
      'Immer umlaufen, auch wenn der Ball schnell ist: Die Vorhandseite bleibt offen.'
    ],
    varianten: [
      'B darf auch in die Vorhand von A spielen. A greift dort direkt an.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['B:rh>A:rh:l', 'Topspin'],
        ['A:rh>B:rh:l', 'Noppen-Block (Unterschnitt)'],
        ['B:rh>A:rh|mi:h', 'Schwächerer Topspin'],
        ['A:wrh>B:*:l', 'VH-Topspin (umlaufen)']
      ],
      lauf: ['rh>wrh']
    },
    animation: { ablauf: '1RH+ 2RH 3RH:rh 4VH:vh' }
  },
  {
    id: 'noppen-twiddeln',
    titel: 'Twiddeln: Schläger drehen, Belag wechseln',
    kurz: 'A dreht den Schläger in der Hand und spielt die Rückhand mal mit der Noppe, mal mit dem glatten Belag. Der Gegner bekommt völlig unterschiedliche Bälle.',
    technik: ['Lange Noppen', 'Block', 'Topspin'],
    seite: ['Rückhand'],
    ziel: ['Taktik', 'Technik'],
    niveau: 'Leistung',
    form: 'Partner',
    dauer: 10,
    material: 'Schläger mit langen Noppen und glattem Belag',
    schluesselwoerter: ['noppen', 'langnoppe', 'twiddeln', 'drehen', 'belagwechsel', 'materialspieler'],
    ablauf: [
      'B spielt ruhigen Topspin in die Rückhand von A.',
      'A wechselt im festen Rhythmus: 2 Blocks mit der Noppe, dann Schläger drehen und 1 Rückhand-Topspin mit dem glatten Belag.',
      'Danach auf Zuruf des Trainers oder frei wechseln.'
    ],
    achten: [
      'Gedreht wird zwischen den Schlägen, am besten in der Rückholbewegung, mit lockerem Griff aus Daumen und Zeigefinger.',
      'Der Gegner sieht die Belagfarbe. Der Wechsel wirkt durch Tempo und Überraschung, nicht durch Verstecken.',
      'Regel: Die beiden Beläge müssen unterschiedliche Farben haben.'
    ],
    fehler: [
      'Zu spät gedreht: Der Schlag kommt aus einem verkrampften Griff.'
    ],
    varianten: [
      'Mit der Noppe auch auf der Vorhand blocken (gedreht).',
      'Beim Rückschlag drehen: kurzen Aufschlag je nach Schnitt mit Noppe oder glattem Belag annehmen.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:rh:l', 'Topspin in die RH'], ['A:rh>B:rh:l', 'Noppe (2×) / glatt (1×) im Wechsel']]
    },
    animation: { ablauf: '1RH 2RH' }
  },
  {
    id: 'noppen-rueckschlag',
    titel: 'Rückschlag mit langen Noppen',
    kurz: 'Kurze und lange Aufschläge mit der Noppe annehmen: kurz ablegen, schnell lang schieben oder blocken, je nach Schnitt.',
    technik: ['Lange Noppen', 'Rückschlag'],
    seite: ['Rückhand'],
    ziel: ['Taktik', 'Platzierung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: 'Schläger mit langen Noppen',
    schluesselwoerter: ['noppen', 'langnoppe', 'aufschlagannahme', 'return', 'kurz', 'materialspieler'],
    ablauf: [
      'B schlägt mit wechselndem Schnitt in Rückhand und Mitte von A auf: kurz mit Unterschnitt, kurz mit Seitenschnitt, lang mit Oberschnitt.',
      'A nimmt jeden Aufschlag mit der Noppe an und entscheidet: kurz ablegen, schnell lang auf den Ellbogen schieben oder blocken.',
      'Danach wird frei gespielt; 10 Aufschläge, dann Wechsel.'
    ],
    achten: [
      'Unterschnitt-Aufschlag: Mit der Noppe kommt er eher als Leerball zurück, Schläger nicht zu weit öffnen.',
      'Seitenschnitt wird ebenfalls umgekehrt: Der Ball springt anders weg als bei glattem Belag.',
      'Kurz ablegen mit der Noppe gelingt am besten mit sehr lockerem Griff und frühem Treffpunkt.'
    ],
    fehler: [
      'Jeden Aufschlag gleich annehmen: Der Gegner gewöhnt sich schnell an die Noppe.'
    ],
    varianten: [
      'Mit Twiddeln: Kurze Aufschläge je nach Schnitt mit Noppe oder glattem Belag annehmen.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:rh>A:rh|mi:k', 'Aufschlag (kurz/lang, versch. Schnitt)'], ['A:rh>B:*:k', 'Noppen-Rückschlag: kurz, lang oder Block']]
    },
    animation: { ablauf: '1VH!:rh 2RH:mi 1VH!:mi 2RH:vh' }
  },
  {
    id: 'noppen-abwehr-distanz',
    titel: 'Abwehr mit langen Noppen aus der Distanz',
    kurz: 'Für Abwehrspieler: Rückhand-Abwehr mit der Noppe, Vorhand-Abwehr mit glattem Belag. So entsteht ein ständiger Wechsel von viel und wenig Unterschnitt.',
    technik: ['Lange Noppen', 'Abwehr'],
    seite: ['Rückhand', 'Vorhand'],
    ziel: ['Verteidigung', 'Konstanz'],
    niveau: 'Leistung',
    form: 'Partner',
    dauer: 15,
    material: 'Schläger mit langen Noppen auf der Rückhand',
    schluesselwoerter: ['noppen', 'langnoppe', 'abwehrspieler', 'schnittabwehr', 'unterschnitt', 'distanz', 'materialspieler'],
    ablauf: [
      'B spielt Topspin abwechselnd in Rückhand und Vorhand von A.',
      'A steht 2–3 m hinter dem Tisch: Rückhand-Abwehr mit der Noppe, Vorhand-Abwehr mit glattem Belag.',
      'Nach 2 Minuten spielt B unregelmäßig.'
    ],
    achten: [
      'Gegen Topspin liefert die Noppe viel Unterschnitt mit wenig eigenem Aufwand: ruhige Bewegung von oben nach unten.',
      'Mit dem glatten Belag Schnitt bewusst variieren (viel/wenig), dann wird der Unterschied für B noch größer.',
      'Nach jedem Schlag mit Seitwärtsschritten zur Mitte.'
    ],
    fehler: [
      'Noppen-Abwehr zu früh getroffen: Der Ball wird lang und hoch.'
    ],
    varianten: [
      'Bei halbhohen Bällen selbst angreifen (Vorhand-Topspin).'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:mi>A:rh|vh:l', 'Topspin'], ['A:mi>B:mi:l', 'RH-Noppen- / VH-Abwehr']],
      lauf: ['rh>vh', 'vh>rh']
    },
    animation: { ablauf: '1VH:rh 2RH 1VH:vh 2VH', distanz: { A: 30 } }
  },
  {
    id: 'gegen-lange-noppen',
    titel: 'Gegen lange Noppen spielen (für Trainingspartner)',
    kurz: 'Für die Gegner von Noppenspielern: Der eigene Schnitt kommt umgekehrt zurück. Wer das versteht, macht gegen Noppen viel weniger Fehler.',
    technik: ['Lange Noppen', 'Topspin'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Taktik', 'Angriff'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: 'Partner mit langen Noppen',
    schluesselwoerter: ['gegen noppen', 'kontranoppe', 'noppen', 'langnoppe', 'materialspieler', 'stoerspiel', 'schnittumkehr'],
    ablauf: [
      'Hier ist A der Angreifer und B der Noppenspieler.',
      'A spielt Topspin in die Noppen-Rückhand von B. B blockt, der Ball kommt mit Unterschnitt zurück.',
      'A zieht den nächsten Ball wieder mit Topspin, diesmal mehr nach oben (wie gegen Unterschnitt).',
      'Zweiter Teil: A schupft in die Noppe und bekommt einen Leerball zurück, den er sofort angreift.'
    ],
    achten: [
      'Merksatz: Eigener Topspin kommt als Unterschnitt zurück, eigener Unterschnitt als Leerball oder leichter Oberschnitt.',
      'Gegen den Noppen-Block nicht schupfen, sondern geduldig mit Topspin weiterspielen; nicht zu viel Tempo.',
      'Gut ist die Vorhandseite des Noppenspielers (meist glatter Belag) und sein Ellbogen.'
    ],
    fehler: [
      'Den zweiten Topspin genauso spielen wie den ersten: Der Ball geht ins Netz.',
      'Einen Leerball von der Noppe wie Unterschnitt behandeln: Der Ball fliegt zu hoch.'
    ],
    varianten: [
      'B twiddelt: A muss vor jedem Ball auf die Belagfarbe achten.'
    ],
    skizze: {
      rollen: { B: 'Noppenspieler' },
      wege: [
        ['A:vh>B:rh:l', 'Topspin in die Noppe'],
        ['B:rh>A:vh:l', 'Noppen-Block (Unterschnitt)'],
        ['A:vh>B:rh|vh:l', 'Topspin, mehr nach oben']
      ]
    },
    animation: { ablauf: '1VH 2RH 3VH:rh 2RH' }
  },

  // ───────────────────────────── Taktik ─────────────────────────────
  // Ideen dieses und der folgenden Abschnitte nach der myTischtennis-Übungsdatenbank,
  // Beschreibungen und Skizzen selbst verfasst.
  {
    id: 'taktik-wechselpunkt',
    titel: 'Auf den Wechselpunkt spielen',
    kurz: 'Die Eröffnung genau auf den Ellbogen des Gegners setzen, wo er zwischen Vorhand und Rückhand entscheiden muss. Danach wird frei gespielt.',
    technik: ['Eröffnung', 'Topspin'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Taktik', 'Platzierung'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: '–',
    quelle: 'myTischtennis',
    schluesselwoerter: ['wechselpunkt', 'ellbogen', 'mitte', 'spielzug', 'taktisch'],
    ablauf: [
      'A schlägt kurz in die Mitte von B auf.',
      'B spielt den Rückschlag lang, wahlweise in Vorhand oder Rückhand von A.',
      'A eröffnet auf den Wechselpunkt von B, also dorthin, wo B gerade unschlüssig ist.',
      'Ab dem nächsten Ball frei ausspielen. A versucht, aus der guten Platzierung den Punkt zu machen. B versucht, sich mit schneller Fußarbeit zu befreien.'
    ],
    achten: [
      'Der Wechselpunkt liegt nicht immer in der Tischmitte. Er hängt davon ab, wo der Gegner gerade steht, meist etwa auf Höhe seines Schlagarm-Ellbogens.',
      'Getroffen ist er, wenn der Gegner sichtbar zögert oder mit dem Körper ausweichen muss.',
      'Nach der Eröffnung auf den nächsten Ball vorbereitet sein: Der Rückball kommt oft schwach und in die Mitte.'
    ],
    fehler: [
      'Ziel immer stur auf die Tischmitte, obwohl der Gegner seitlich steht.',
      'Eröffnung zu langsam: Der Gegner hat Zeit, sich umzustellen.'
    ],
    varianten: [
      'B darf ab und zu kurz zurücklegen, das ist wettkampfnäher.',
      'Wertung: Punkt nach maximal 3 eigenen Schlägen zählt doppelt.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['A:rh>B:mi:k', 'Aufschlag kurz'],
        ['B:mi>A:rh|vh:l', 'Rückschlag lang'],
        ['A:mi>B:mi:l', 'Eröffnung auf den Wechselpunkt'],
        ['B:mi>A:*:h', 'Notlösung von B, danach frei']
      ]
    },
    animation: { ablauf: '1VH! 2RH:rh 3RH 4RH:vh 1VH! 2RH:vh 3VH 4RH:rh' }
  },
  {
    id: 'taktik-gewinnkombination',
    titel: 'Gewinnkombination: Eröffnung platzieren, nächsten Ball abschließen',
    kurz: 'Spielzug mit zwei Bällen: Die Eröffnung wird so platziert, dass die Antwort vorhersehbar ist. Diesen Ball schließt A mit der Vorhand ab.',
    technik: ['Eröffnung', 'Topspin'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Taktik', 'Angriff'],
    niveau: 'Leistung',
    form: 'Partner',
    dauer: 15,
    material: '–',
    quelle: 'myTischtennis',
    schluesselwoerter: ['spielzug', 'winning combination', 'abschluss', 'punkt machen', 'umlaufen', 'taktisch'],
    ablauf: [
      'A schlägt kurz auf, B spielt lang in die Rückhand von A.',
      'Variante 1: A eröffnet auf den Wechselpunkt von B. B kann meist nur in die Vorhand von A blocken. A erwartet das und schließt mit Vorhand-Topspin ab.',
      'Variante 2: A eröffnet sehr weit über die Seite in die Rückhand von B. Von dort kommt kaum ein Ball in die weite Vorhand von A. A erwartet Mitte oder Rückhand, umläuft und schließt mit der Vorhand ab.',
      'Beide Varianten abwechselnd üben, später frei wählen.'
    ],
    achten: [
      'Die Qualität der Eröffnung entscheidet: Nur eine gut platzierte Eröffnung macht die Antwort vorhersehbar.',
      'Nach der Eröffnung früh in die erwartete Position gehen, nicht erst reagieren.',
      'Abschluss mit Tempo in die offene Seite des Gegners.'
    ],
    fehler: [
      'Zu früh festlegen: Kommt der Ball doch woanders hin, ist man zu weit gelaufen.',
      'Eröffnung zu zentral, dann bleibt dem Gegner jede Richtung offen.'
    ],
    varianten: [
      'B blockt nach seiner Einschätzung frei; A muss die Wahrscheinlichkeiten nutzen, nicht raten.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['A:rh>B:mi:k', 'Aufschlag kurz'],
        ['B:mi>A:rh:l', 'Rückschlag lang in die RH'],
        ['A:rh>B:mi|wrh:l', 'Eröffnung: Wechselpunkt oder weit über die Seite'],
        ['B:mi>A:vh|mi:l', 'Erwartete Antwort'],
        ['A:vh>B:*:l', 'VH-Abschluss auf Punkt']
      ]
    },
    animation: { ablauf: '1VH! 2RH 3RH:mi 4RH:vh 5VH:vh' }
  },
  {
    id: 'taktik-kickblock',
    titel: 'Kickblock: aus dem Block ins Angriffsspiel',
    kurz: 'Nach einigen passiven Blocks spielt A einen aktiven Kickblock, nimmt dem Gegner die Initiative ab und schließt mit Vorhand-Topspin ab.',
    technik: ['Block', 'Topspin'],
    seite: ['Rückhand', 'Vorhand'],
    ziel: ['Taktik', 'Angriff'],
    niveau: 'Leistung',
    form: 'Partner',
    dauer: 10,
    material: '–',
    quelle: 'myTischtennis',
    schluesselwoerter: ['kickblock', 'uebernahme', 'passiv aktiv', 'blocken', 'initiative'],
    ablauf: [
      'B spielt Topspin in die Rückhand von A, A blockt 2–3 Bälle ruhig zurück.',
      'Dann spielt A einen Kickblock: einen kurzen, schnellen Handgelenk-Topspin direkt über dem Tisch, bevorzugt in die weite Vorhand von B.',
      'B kommt unter Druck und kann nur noch halbhoch zurückspielen.',
      'A schließt den nächsten Ball mit Vorhand-Topspin ab.'
    ],
    achten: [
      'Der Kickblock ist kein Block mehr, sondern ein kleiner Topspin: Ball über dem Tisch im aufsteigenden Ast, Schläger geschlossen, Handgelenk aktiv.',
      'Der Moment ist wichtig: Kickblock auf einen etwas schwächeren oder höheren Topspin spielen.',
      'Direkt nach dem Kickblock auf die Vorhand vorbereiten.'
    ],
    fehler: [
      'Kickblock mit großer Ausholbewegung: zu spät, Ball geht ins Netz.',
      'Nach dem Kickblock stehen bleiben statt auf den Abschluss zu gehen.'
    ],
    varianten: [
      'Mit Vorhand-Kickblock aus der Vorhandseite.',
      'B entscheidet frei, ob er gegen den Kickblock blockt oder gegenzieht.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['B:mi>A:rh:l', 'Topspin'],
        ['A:rh>B:rh:l', 'Block (2–3×)'],
        ['B:rh>A:rh:l', 'Topspin'],
        ['A:rh>B:wvh:l', 'Kickblock in die weite VH'],
        ['B:vh>A:vh:l', 'Ball unter Druck'],
        ['A:vh>B:*:l', 'VH-Topspin Abschluss']
      ]
    },
    animation: { ablauf: '1VH+ 2RH 3RH 2RH 3RH 4RH 5VH 6VH:rh' }
  },

  // ───────────────────────────── Rückschlag (Ergänzung) ─────────────────────────────
  {
    id: 'rueckschlag-kurz-kurz-angriff',
    titel: 'Kurz-kurz mit Überraschungsangriff auf den Ellbogen',
    kurz: 'Beide legen mehrmals kurz ab, bis der Aufschläger plötzlich lang auf den Wechselpunkt spielt. A muss den Fuß rechtzeitig zurückgenommen haben.',
    technik: ['Rückschlag', 'Schupf'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Reaktion', 'Beinarbeit'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: '–',
    quelle: 'myTischtennis',
    schluesselwoerter: ['kurz', 'kurz-kurz', 'ablegen', 'ausfallschritt', 'wechselpunkt', 'aufschlagannahme'],
    ablauf: [
      'B schlägt kurz in die Mitte von A auf.',
      'A und B legen 2–4 Mal kurz ab.',
      'Dann spielt B plötzlich lang und schnell auf den Ellbogen von A, mit schnellem Schupf oder Flip.',
      'A eröffnet diesen Ball, danach frei. Ab und zu beginnt B mit einem langen Aufschlag.'
    ],
    achten: [
      'Ausfallschritt mit dem rechten Fuß unter den Tisch, nach jedem Ball sofort zurück.',
      'Kurze Bälle im aufsteigenden Ast treffen, lange im höchsten Punkt.',
      'Schläger locker halten, beim Ablegen darf der Griff etwas wandern.'
    ],
    fehler: [
      'Fuß bleibt unter dem Tisch: Der lange Ball auf den Ellbogen kann nicht mehr angegriffen werden.'
    ],
    varianten: [
      'B darf auch in die weite Vorhand lang spielen.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['B:mi>A:mi:k', 'Aufschlag kurz'],
        ['A:mi>B:mi:k', 'Kurz ablegen (2–4×)'],
        ['B:mi>A:mi:l', 'Plötzlich lang auf den Ellbogen'],
        ['A:mi>B:*:l', 'Eröffnung']
      ]
    },
    animation: { ablauf: '1VH! 2RH 1RH 2RH 3RH 4VH:vh' }
  },
  {
    id: 'rueckschlag-nur-rh-feld',
    titel: 'Rückschlag nur ins Rückhand-Feld',
    kurz: 'Der Rückschläger darf nur in die Rückhandhälfte des Aufschlägers spielen und muss dort mit Länge, Schnitt und Tempo variieren. Der Aufschläger übt das Umlaufen.',
    technik: ['Rückschlag', 'Eröffnung'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Platzierung', 'Taktik'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: 'Kreppband für die Mittellinie (optional)',
    quelle: 'myTischtennis',
    schluesselwoerter: ['rueckhandfeld', 'umlaufen', 'aufschlagannahme', 'praezision', 'laenge'],
    ablauf: [
      'B schlägt meist kurz, ab und zu lang auf.',
      'A muss jeden Rückschlag in die Rückhandhälfte von B spielen: kurz, halblang oder lang, mit unterschiedlichem Schnitt und Tempo.',
      'B versucht, möglichst oft mit der Vorhand aus der Rückhandecke zu eröffnen.',
      'Ballwechsel ausspielen; nach 10 Aufschlägen Rollen tauschen.'
    ],
    achten: [
      'A: Auch im kleinen Feld gibt es viele Möglichkeiten. Sehr weit außen ist das Umlaufen riskant, kurz ist es kaum möglich.',
      'B: Nicht um jeden Preis umlaufen. Ein Ball weit in der Rückhandecke öffnet sonst die weite Vorhand.',
      'Rückschlag mit gutem Schnitt, damit die Eröffnung nicht direkt den Punkt bringt.'
    ],
    fehler: [
      'A spielt immer gleich lang in die Mitte der Rückhandhälfte.'
    ],
    varianten: [
      'Rückschlag nur in die Mitte erlaubt, dann müssen Länge, Schnitt und Tempo entscheiden.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['B:rh>A:*:k', 'Aufschlag'],
        ['A:mi>B:rh|wrh:h', 'Rückschlag nur ins RH-Feld'],
        ['B:wrh>A:*:l', 'VH-Eröffnung aus der RH-Ecke']
      ]
    },
    animation: { ablauf: '1VH!:vh 2VH:rh 3VH:mi 1VH!:mi 2RH:rh 3VH:vh' }
  },
  {
    id: 'aufschlag-biathlon',
    titel: 'Aufschlag-Biathlon: Zielzone unter Belastung',
    kurz: 'Aufschläge in eine Zielzone, dazwischen jeweils eine Runde Sidesteps um den Tisch. Das trainiert präzise Aufschläge mit hohem Puls wie im Wettkampf.',
    technik: ['Aufschlag'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Platzierung', 'Kondition'],
    niveau: 'Fortgeschritten',
    form: 'Solo',
    dauer: 10,
    material: 'Handtuch oder Kreppband als Zielzone, Stoppuhr, Balleimer',
    quelle: 'myTischtennis',
    schluesselwoerter: ['biathlon', 'zielzone', 'stress', 'puls', 'sidesteps', 'halblang', 'aufschlagtraining'],
    ablauf: [
      'Zielzone auf der Gegenseite markieren (kurz hinter dem Netz oder lang an der Grundlinie).',
      'Aufschlag spielen, dann sofort eine Runde Sidesteps um den Tisch, dann der nächste Aufschlag.',
      '3 Minuten lang: Treffer zählen. Pause, dann zweiter Durchgang mit anderer Zielzone.',
      'Zu zweit als Wettkampf: Wer hat nach 3 Minuten mehr Treffer?'
    ],
    achten: [
      'Vor jedem Aufschlag kurz zur Ruhe kommen: Atmen, Ball in die Hand, gleicher Ablauf wie im Spiel.',
      'Regelgerechter Aufschlag auch unter Zeitdruck.'
    ],
    fehler: [
      'Aus der Bewegung heraus hektisch aufschlagen.'
    ],
    varianten: [
      'Halblange Aufschläge: Eine Bande ca. 20 cm hinter die Grundlinie stellen. Der Ball soll nach dem zweiten Aufsprung zwischen Tisch und Bande fallen.',
      'Statt Sidesteps: 5 Hampelmänner oder Ausfallschritte.'
    ],
    skizze: {
      wege: [['A:rh>B:*:k', 'Aufschlag in die Zielzone']],
      lauf: ['rh>vh', 'vh>rh']
    },
    animation: { ablauf: '1VH!:rh 1VH!:mi 1VH!:vh' }
  },

  // ───────────────────────────── Kontrolle, Beinarbeit, Reaktion (Ergänzung) ─────────────────────────────
  {
    id: 'kontrolle-schublade',
    titel: 'Schublade: vom Tisch in die Halbdistanz und zurück',
    kurz: 'Im Vorhand-Diagonalspiel arbeitet sich A in 4–6 Bällen vom Kontern am Tisch zum Topspin aus der Halbdistanz und wieder nach vorn.',
    technik: ['Konter', 'Topspin'],
    seite: ['Vorhand'],
    ziel: ['Beinarbeit', 'Konstanz'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 10,
    material: '–',
    quelle: 'myTischtennis',
    schluesselwoerter: ['schublade', 'distanz', 'halbdistanz', 'vor zurueck', 'diagonal', 'vh-vh'],
    ablauf: [
      'A und B spielen Vorhand diagonal.',
      'A beginnt mit Konter am Tisch und geht mit jedem Ball etwas zurück, bis er nach 4–6 Bällen aus der Halbdistanz Topspin spielt.',
      'Dann arbeitet sich A genauso wieder nach vorn bis zum Konter am Tisch.',
      'B hält das Tempo gleichmäßig. Danach wechseln die Rollen, später wechseln beide im selben Ballwechsel.'
    ],
    achten: [
      'Am Tisch kurz ausholen, in der Distanz länger und mit mehr Körpereinsatz.',
      'Übergänge fließend, keine großen Sprünge.',
      'B muss sich auf den wechselnden Spin einstellen: Konter flach, Topspin mit mehr Drall.'
    ],
    fehler: [
      'In der Distanz nur mit dem Arm spielen: Der Ball wird kurz.'
    ],
    varianten: [
      'Über die Rückhand-Diagonale (schwerer).',
      'Über die Parallele.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:vh>B:vh:l', 'Konter am Tisch → Topspin aus der Distanz'], ['B:vh>A:vh:l', 'Gleichmäßiger Konter/Block']]
    },
    animation: { ablauf: '1VH 2VH', distanz: { A: 20 } }
  },
  {
    id: 'kontrolle-perlenkette',
    titel: 'Perlenkette: Blockbälle Stück für Stück versetzen',
    kurz: 'Der Blockspieler setzt jeden Ball etwa 10–15 cm neben den vorigen, wie Perlen auf einer Kette. Höchste Block-Präzision.',
    technik: ['Block'],
    seite: ['Vorhand'],
    ziel: ['Platzierung', 'Konstanz'],
    niveau: 'Leistung',
    form: 'Partner',
    dauer: 10,
    material: '–',
    quelle: 'myTischtennis',
    schluesselwoerter: ['perlenkette', 'blocken', 'praezision', 'streuung', 'zuspieler'],
    ablauf: [
      'B spielt Vorhand-Topspin diagonal, A blockt mit der Vorhand.',
      'A setzt den ersten Block an den äußeren Rand des Vorhandbereichs von B.',
      'Jeder weitere Block landet 10–15 cm weiter Richtung Tischmitte, bis die Mitte erreicht ist, dann zurück.',
      'Ziel ist, möglichst viele Bälle sauber in einer Reihe zu setzen.'
    ],
    achten: [
      'Richtung nur über den Schlägerwinkel steuern, die Bewegung bleibt klein.',
      'Gleichmäßiges Tempo im Block, damit B Topspin spielen kann.'
    ],
    fehler: [
      'Die Abstände werden zu groß, die Kette ist nach drei Bällen in der Mitte.'
    ],
    varianten: [
      'In unregelmäßigen Übungen anwenden: Kommt ein Block zum zweiten Mal in denselben Bereich, soll er bewusst weiter außen oder innen landen als der erste.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['B:vh>A:vh:l', 'VH-Topspin'], ['A:vh>B:wvh|vh|mi:l', 'Block: Ball für Ball etwas weiter innen']]
    },
    animation: { ablauf: '1VH 2VH:wvh 1VH 2VH:vh 1VH 2VH:mi' }
  },
  {
    id: 'kontrolle-aus-dem-stand',
    titel: 'Spielen aus dem Stand: Hüfte, Arm und Handgelenk',
    kurz: 'A darf die Füße nicht bewegen und muss Bälle in alle Richtungen erreichen. Schult Beweglichkeit und Ballgefühl.',
    technik: ['Konter', 'Ballgefühl'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Technik', 'Reaktion'],
    niveau: 'Fortgeschritten',
    form: 'Balleimer',
    dauer: 5,
    material: 'Balleimer',
    quelle: 'myTischtennis',
    schluesselwoerter: ['aus dem stand', 'handgelenk', 'beweglichkeit', 'koerper', 'ballgefuehl', 'multiball'],
    ablauf: [
      'A stellt sich stabil in Grundstellung und darf die Füße während der Serie nicht versetzen.',
      'Trainer spielt Bälle in alle Richtungen: weite Ecken, Mitte, direkt auf den Körper.',
      'A spielt jeden Ball kontrolliert zurück. Für Bälle in die weiten Ecken ist ein Ausfallschritt erlaubt, der Fuß kommt danach zurück.',
      'Serien von 20 Bällen.'
    ],
    achten: [
      'Bälle auf den Körper: Hüfte drehen, Platz schaffen, nicht nur ausweichen.',
      'Das Handgelenk ist bei allen Schlägen das wichtigste Werkzeug.'
    ],
    fehler: [
      'Doch ein Schritt „aus Versehen“: Füße markieren hilft.'
    ],
    varianten: [
      'Mit Partner statt Balleimer: B blockt frei in alle Richtungen.'
    ],
    skizze: {
      rollen: { B: 'Trainer' },
      wege: [['B:mi>A:*:l', 'Bälle überall hin, auch auf den Körper'], ['A:mi>B:mi:l', 'Rückschlag aus dem Stand']]
    },
    animation: { ablauf: '1VH+:rh 2RH 1VH+:mi 2VH 1VH+:vh 2VH' }
  },
  {
    id: 'kontrolle-topspin-block-abwehr',
    titel: 'Rhythmus-Übung: Topspin, Block, Abwehr',
    kurz: 'Beide spielen im festen Wechsel Topspin, Block und Unterschnitt-Abwehr. Das schult Ballgefühl, Rhythmus und die Abwehr als Notlösung.',
    technik: ['Topspin', 'Block', 'Abwehr'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Technik', 'Konstanz'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 5,
    material: '–',
    quelle: 'myTischtennis',
    schluesselwoerter: ['rhythmus', 'abwehr', 'notloesung', 'ballgefuehl', 'zaehlen', 'einspielen'],
    ablauf: [
      'Nach dem Aufschlag spielt A Topspin, B blockt.',
      'A antwortet auf den Block mit einem Unterschnitt-Abwehrball, B zieht darauf Topspin.',
      'A blockt, B spielt Abwehr, A zieht Topspin – und immer so weiter.',
      'Beide spielen also abwechselnd alle drei Schläge. Laut mitzählen hilft: „Topspin – Block – Abwehr“.'
    ],
    achten: [
      'Abwehrball mit offenem Schläger von oben nach unten, nicht zu hoch.',
      'Gegen Unterschnitt beim Topspin mehr nach oben ziehen.'
    ],
    fehler: [
      'Die Reihenfolge geht verloren, deshalb laut mitzählen.'
    ],
    varianten: [
      'Nur mit der Rückhand.',
      'Tempo langsam steigern.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [
        ['A:vh>B:vh:l', 'Topspin'],
        ['B:vh>A:vh:l', 'Block'],
        ['A:vh>B:vh:l', 'Abwehr (Unterschnitt)'],
        ['B:vh>A:vh:l', 'Topspin']
      ]
    },
    animation: { ablauf: '1VH 2VH 3VH 4VH' }
  },
  {
    id: 'reaktion-zwei-farben',
    titel: 'Zwei Farben: nur den orangen Ball spielen',
    kurz: 'Der Trainer spielt zwei Bälle gleichzeitig ein, einen orangen und einen weißen. A spielt nur den orangen. Das trainiert Wahrnehmung und das Warten auf den Ball.',
    technik: ['Topspin'],
    seite: ['Vorhand'],
    ziel: ['Reaktion', 'Technik'],
    niveau: 'Fortgeschritten',
    form: 'Balleimer',
    dauer: 5,
    material: 'Balleimer mit orangen und weißen Bällen',
    quelle: 'myTischtennis',
    schluesselwoerter: ['farbe', 'wahrnehmung', 'orange', 'weiss', 'multiball', 'fallende phase'],
    ablauf: [
      'Trainer nimmt einen orangen und einen weißen Ball in eine Hand und spielt beide gleichzeitig in die Vorhand von A.',
      'A lässt den weißen Ball passieren und spielt nur den orangen mit Vorhand-Topspin.',
      'Serien von 10 Doppelbällen, dann Farben tauschen (nur weiß spielen).'
    ],
    achten: [
      'Die Bälle fliegen oft dicht nebeneinander: Warten, bis sie sich trennen. Dabei darf der Ball tiefer fallen.',
      'Geübte Spieler versuchen, trotzdem früh zu treffen.'
    ],
    fehler: [
      'Beide Bälle treffen, weil zu früh geschlagen wurde.'
    ],
    varianten: [
      'Trainer ruft die Farbe erst während des Flugs.'
    ],
    skizze: {
      rollen: { B: 'Trainer' },
      wege: [['B:mi>A:vh|mi:l', 'Zwei Bälle gleichzeitig'], ['A:vh>B:*:l', 'Nur den orangen spielen']]
    },
    animation: { ablauf: '1VH+:vh 2VH:mi 1VH+:mi 2VH:rh' }
  },

  // ───────────────────────────── Wettkampfformen (Ergänzung) ─────────────────────────────
  {
    id: 'spiel-schwimmen',
    titel: 'Wettkampfform „Schwimmen“: ein Satz, ein Aufschläger',
    kurz: 'Einen ganzen Satz lang schlägt nur A auf. Er startet bei 8 Punkten: Punkt gewonnen +1, verloren −1. Bei 11 gewinnt A, bei 5 gewinnt B.',
    technik: ['Aufschlag', 'Rückschlag'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Wettkampf', 'Taktik'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: '–',
    quelle: 'myTischtennis',
    schluesselwoerter: ['schwimmen', 'punktspiel', 'match', 'aufschlagspiel', 'wettkampfnah'],
    ablauf: [
      'A hat den ganzen Satz Aufschlag. Es zählt nur ein Punktestand, der bei 8 beginnt.',
      'Gewinnt A den Ballwechsel: +1. Verliert er: −1.',
      'Erreicht A 11, gewinnt er den Satz. Fällt er auf 5, gewinnt B.',
      'Nächster Satz: B schlägt auf. Gespielt wird auf 4 oder 5 Gewinnsätze.'
    ],
    achten: [
      'Aufschläge bewusst variieren. Der Rückschläger stellt sich sonst schnell darauf ein.',
      'Den dritten Ball planen: Welcher Aufschlag bringt welchen Rückschlag?'
    ],
    fehler: [
      'Unter Druck nur noch den sichersten Aufschlag spielen.'
    ],
    varianten: [
      'Für starke Aufschläger: B gewinnt schon, wenn A auf 6 oder 7 fällt.'
    ],
    skizze: {
      rollen: { B: 'Partner' },
      wege: [['A:rh>B:*:k', 'Nur A schlägt auf (ganzer Satz)'], ['B:mi>A:*:h', 'Rückschlag, dann frei']]
    },
    animation: { ablauf: '1VH!:mi 2RH:vh 1VH!:rh 2RH:rh' }
  },
  {
    id: 'spiel-enge-spielstaende',
    titel: 'Enge Spielstände üben: Sätze ab 6:8',
    kurz: 'Jeder Satz beginnt bei 6:8 mit eigenem Aufschlag. So entstehen ständig die engen Situationen, die im Wettkampf entscheiden.',
    technik: ['Aufschlag', 'Rückschlag'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Wettkampf', 'Taktik'],
    niveau: 'Fortgeschritten',
    form: 'Partner',
    dauer: 15,
    material: '–',
    quelle: 'myTischtennis',
    schluesselwoerter: ['spielstand', 'satzende', 'druck', 'nerven', 'konzentration', 'punktspiel', 'tennis'],
    ablauf: [
      'Satz beginnt bei 6:8 aus Sicht von A, A hat Aufschlag.',
      'Bringen beide ihr Aufschlagspiel durch, steht es 10:10.',
      'Weil die Sätze kurz sind, nach Tennis-Art zählen: Wer zuerst 6 Sätze mit 2 Vorsprung hat, gewinnt. Bei 6:6 Tiebreak bis 7.'
    ],
    achten: [
      'Vor jedem Punkt eine feste Routine: Ball holen, atmen, Plan für den Aufschlag.',
      'Ehrlich auswerten: Bringe ich mein Aufschlagspiel in engen Phasen durch?'
    ],
    fehler: [
      'Hektik: zu schnell zum nächsten Punkt.'
    ],
    varianten: [
      'Andere Startstände: 5:7, 7:7, 4:6.'
    ],
    skizze: null
  },
  {
    id: 'spiel-china-wettkampf',
    titel: 'China-Wettkampf: Wer gewinnt, bleibt am Tisch',
    kurz: 'Zwei Teams an einem Tisch. Gespielt wird je ein Satz ab 9:9. Der Sieger bleibt, der Verlierer wird ausgewechselt. Sehr hohe Konzentration.',
    technik: ['Spielform'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Wettkampf'],
    niveau: 'Anfänger',
    form: 'Gruppe',
    dauer: 15,
    material: '1 Tisch, 2 Teams',
    quelle: 'myTischtennis',
    schluesselwoerter: ['china', 'team', 'mannschaft', 'konzentration', 'satzende', 'gruppenspiel'],
    ablauf: [
      'Zwei Teams stehen an den Tischenden. Je ein Spieler beginnt.',
      'Gespielt wird ein Satz ab 9:9 (also bis 11, mit 2 Punkten Vorsprung).',
      'Der Gewinner bleibt am Tisch, der Verlierer wird durch den nächsten Spieler seines Teams ersetzt.',
      'Jeder gewonnene Satz bringt dem Team einen Punkt. Nach Zeit oder Punktzahl beenden.'
    ],
    achten: [
      'Wer lange am Tisch bleiben will, darf keine leichten Fehler machen.',
      'Wartende Spieler beobachten den Gegner und geben Tipps.'
    ],
    fehler: [
      'Zu viel Risiko beim ersten Ball.'
    ],
    varianten: [
      'Bei großen Gruppen an mehreren Tischen parallel.'
    ],
    skizze: null
  },
  {
    id: 'spiel-kaisertisch',
    titel: 'Kaisertisch: auf- und absteigen',
    kurz: 'Mehrere Tische in einer Reihe, einer ist der Kaisertisch. Nach jedem Satz steigt der Sieger einen Tisch auf, der Verlierer einen ab.',
    technik: ['Spielform'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Wettkampf'],
    niveau: 'Anfänger',
    form: 'Gruppe',
    dauer: 15,
    material: 'Mehrere Tische',
    quelle: 'myTischtennis',
    schluesselwoerter: ['kaisertisch', 'auf und ab', 'rangliste', 'gruppenspiel', 'match'],
    ablauf: [
      'Tische in einer Reihe, am einen Ende der Kaisertisch.',
      'An jedem Tisch wird ein Satz bis 11 gespielt.',
      'Der Sieger geht einen Tisch Richtung Kaisertisch, der Verlierer einen Tisch in die andere Richtung.',
      'Nach z. B. 15 Minuten oder einer festen Zahl an Runden endet das Spiel. Wer am Kaisertisch steht, hat gewonnen.'
    ],
    achten: [
      'Kurze Wege zwischen den Tischen, damit viel gespielt wird.',
      'Bei ungerader Spielerzahl pausiert der Sieger am Kaisertisch oder der Verlierer am letzten Tisch eine Runde.'
    ],
    fehler: [
      'Zu lange Sätze bei großen Leistungsunterschieden: Dann auf Zeit spielen.'
    ],
    varianten: [
      'Runde endet auf Pfiff des Trainers, der aktuell Führende gewinnt.',
      'Trainer gibt Startstände vor, z. B. 5:5.'
    ],
    skizze: null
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
    skizze: null,
    animation: { bewegung: [['joggen', 0], ['rueckwaerts', 1], ['nachstell', 2], ['joggenArme', 3]] }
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
    skizze: null,
    animation: { bewegung: [['gehen', 0, 3], ['fussgelenk', 1], ['kniehebe', 2], ['anfersen', 3], ['seitgalopp', 4], ['ueberkreuz', 5], ['sprint', 6]] }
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
    skizze: null,
    animation: { bewegung: [['kopf', 0], ['schultern', 1], ['armkreise', 2, 6.6], ['rumpf', 3], ['huefte', 4], ['knie', 5], ['handgelenke', 6]] }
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
    skizze: null,
    animation: { bewegung: [['ausfall', 0, 6.4], ['beinschwung', 1], ['beinschwungSeit', 2], ['hocke', 3, 4.4], ['arme', 4]] }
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
    skizze: null,
    animation: { bewegung: [['seil', 0], ['seilLauf', 1], ['seilSeit', 2]] }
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
    skizze: null,
    animation: { bewegung: [['grundstellung', 0, 3], ['sidesteps', 1, 8], ['sidesteps', 2, 4]] }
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
    },
    animation: { ablauf: '1VH B.VH>vh:l 1VH B.VH>rh:l 2RH B.RH>rh:l 2RH B.RH>vh:l' }
  },
  {
    id: 'aufwaermen-riesen-rundlauf',
    titel: 'Riesen-Rundlauf um alle Tische',
    kurz: 'Rundlauf als Aufwärmspiel: Nach jedem Schlag läuft man einmal um alle Tische. Bringt die ganze Gruppe schnell auf Temperatur.',
    technik: ['Aufwärmen', 'Spielform'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Kondition'],
    niveau: 'Anfänger',
    form: 'Gruppe',
    dauer: 8,
    material: 'Mehrere Tische nebeneinander',
    quelle: 'myTischtennis',
    schluesselwoerter: ['rundlauf', 'gruppenspiel', 'laufen', 'kinder', 'warmup', 'spass'],
    ablauf: [
      'Trainer steht am äußeren Tisch und spielt den Spielern die Bälle zu.',
      'Die Spieler stehen in einer Reihe. Jeder spielt einen Ball zurück und läuft dann einmal um alle Tische.',
      'Je nach Tischzahl wird das Lauftempo höher oder niedriger.',
      'Zum Schluss als Wettkampf: Wer zuerst drei direkte Punkte gegen den Trainer macht, gewinnt.'
    ],
    achten: [
      'Möglichst keine Fehler, damit der Spielfluss für alle gleich bleibt.',
      'Rücksicht beim Laufen um die Tische.'
    ],
    fehler: [
      'Zu wenige Tische: Die Spieler stehen mehr, als sie laufen.'
    ],
    varianten: [
      'Bestimmte Schläge vorgeben: nur Rückhand, nur Schupf.'
    ],
    skizze: null,
    animation: { szene: 'rundlauf' }
  },
  {
    id: 'aufwaermen-ballwanderung',
    titel: 'Ballwanderung von Tisch zu Tisch',
    kurz: 'Paarweise spielt man sich von Tisch zu Tisch die ganze Reihe entlang. Ideal, wenn die Tische schon stehen und kein Platz für ein Laufspiel ist.',
    technik: ['Aufwärmen', 'Konter'],
    seite: ['Vorhand', 'Rückhand'],
    ziel: ['Technik', 'Kondition'],
    niveau: 'Anfänger',
    form: 'Gruppe',
    dauer: 5,
    material: 'Tische in einer Reihe',
    quelle: 'myTischtennis',
    schluesselwoerter: ['ballwanderung', 'gruppenspiel', 'einspielen', 'koordination', 'warmup'],
    ablauf: [
      'Die Paare beginnen am ersten Tisch.',
      'Ein Spieler spielt den Ball immer auf denselben Tisch zurück, der andere spielt ihn auf den nächsten Tisch weiter. Beide wandern mit.',
      'Am letzten Tisch angekommen, außen herum zurück zum ersten Tisch und die Aufgaben tauschen.'
    ],
    achten: [
      'Kontrolliert spielen, das Tempo ist zweitrangig.',
      'Genug Abstand zum Paar davor halten.'
    ],
    fehler: [
      'Zu fest spielen: Der Ball fliegt über den nächsten Tisch hinaus.'
    ],
    varianten: [
      'Schlagtechnik vorgeben (nur Rückhand, nur Schupf).',
      'Immer auf den übernächsten Tisch spielen.',
      'Tischwechsel unregelmäßig: beim 2., 3. oder 4. Schlag.'
    ],
    skizze: null,
    animation: { szene: 'wanderung' }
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
    skizze: null,
    animation: { bewegung: [['gehen', 0], ['wade', 1, 3], ['oberschenkelVorn', 2, 3], ['oberschenkelHinten', 3, 3], ['hueftbeuger', 4, 3], ['schulter', 5, 3], ['unterarm', 6, 3]] }
  },
  {
    id: 'spass-weihnachtsfeier',
    titel: 'Weihnachtsfeier-Training',
    kurz: 'Spaßprogramm für die Weihnachtsfeier ab 18 Uhr: vom Bier-Aufwärmen über die Aufstellung für die Rückrunde bis zu Dart, Bierpong und dem Heimweg nach Mitternacht. Mit Uhrzeiten.',
    technik: ['Spaß'],
    seite: [],
    ziel: ['Spaß'],
    niveau: 'Anfänger',
    form: 'Gruppe',
    dauer: 450,
    material: 'Kasten Bier, Flaschenöffner, Pizza, Dartscheibe, Becher und Tischtennisbälle für Bierpong, ein Weihnachtsmann, die Nummer vom Taxi',
    schluesselwoerter: ['weihnachtsfeier', 'weihnachten', 'feier', 'party', 'spass', 'bier', 'pizza', 'dart', 'bierpong', 'weihnachtsmann', 'bierkisten', 'lipper', 'lippe', 'buchse', 'mitternacht', 'heimweg'],
    ablauf: [
      '18:00 Uhr – Aufwärmen: Armheben mit der Flasche (Bier-Curls), damit das erste Bier sicher am Mund ankommt.',
      '18:05 Uhr – Flaschenöffner-Training: Kronkorken mit Öffner, Feuerzeug oder Tischkante lösen.',
      '18:10 Uhr – Erste Trinkpause: Bier auf, anstoßen, Prost!',
      'Ab 18:20 Uhr alle 10 Minuten: neue Flasche Bier holen.',
      '18:30 Uhr – Konzentrationsübung: Mannschaftsaufstellungen für die Rückrunde besprechen.',
      'Ab 18:40 Uhr alle 30 Minuten: Toilettengang einplanen (18:40, 19:10, 19:40 … bis zum Schluss).',
      '19:00 Uhr – Der Weihnachtsmann kommt!',
      '19:50 Uhr – Bauchübungen, damit die Pizza reinpasst.',
      '20:00 Uhr – Pizza essen.',
      '20:30 Uhr – Armübungen: Bierkasten stemmen als Vorbereitung auf Dart und Bierpong.',
      '20:45 Uhr – Dart und Bierpong.',
      '22:00 Uhr – Hebeübung: Die Ersten, die zu viel getrunken haben, rückenschonend zum Taxi tragen. Aus den Beinen heben und nie allein.',
      '22:30 Uhr – Über die Lipper aufregen: Bei denen gibt es nach dem Spiel kein Bier.',
      '23:00 Uhr – Leere Bierkisten stapeln: aus der Hocke heben, Kiste nah am Körper.',
      '23:30 Uhr – „Buchse“ für die Rückrunde einplanen. Er hat ja wieder versprochen, dass er zum Training kommt.',
      '00:00 Uhr – Mitternachts-Prost: Alle stoßen auf die Rückrunde an.',
      '00:30 Uhr – Gleichgewichtsübung: auf der Linie geradeaus gehen. Wer schwankt, bekommt Wasser.',
      '01:00 Uhr – Tische zusammenklappen und wegrollen. Netze nicht vergessen!',
      '01:30 Uhr – Licht aus, Halle abschließen und gemeinsam nach Hause: Taxi oder zu Fuß, nicht mit dem Auto.'
    ],
    achten: [
      'Wer fährt, nimmt Wasser oder Malzbier. Die Übungen funktionieren genauso.',
      'Toilettengänge rechtzeitig einplanen, nicht erst kurz vor dem Dartwurf.',
      'Beim Bierpong mit Tischtennisbällen ist Spin erlaubt. Topspin wird bewundert.',
      'Wer getragen wird, bekommt Wasser und ein Taxi, kein letztes Bier.'
    ],
    fehler: [
      'Die Aufstellung nach dem fünften Bier festlegen: Am nächsten Morgen weiß es keiner mehr.',
      'Die Pizza vor den Bauchübungen essen.',
      'Bierpong vor Dart spielen: Die Wand leidet.'
    ],
    varianten: [
      'Alkoholfrei: dieselben Übungen mit Apfelschorle.',
      'Für Leistungsspieler: Bierpong nur mit der Rückhand.',
      'Wichteln statt Weihnachtsmann.'
    ],
    skizze: null,
    animation: {
      bier: '18:10',
      bewegung: [
        ['bierCurls', 0, 4.2, '18:00'], ['flascheOeffnen', 1, 4.8, '18:05'], ['trinken', 2, 4.8, '18:10'],
        ['bierHolen', 3, 4.5, '18:20'], ['konzentration', 4, 8, '18:30'], ['klo', 5, 4.2, '18:40'],
        ['weihnachtsmann', 6, 5.6, '19:00'], ['bauch', 7, 4.8, '19:50'], ['pizza', 8, 6.6, '20:00'],
        ['kastenHeben', 9, 3.6, '20:30'], ['dart', 10, 4.8, '20:45'], ['bierpong', 10, 6, '20:50'],
        ['tragen', 11, 5.5, '22:00'], ['aufregen', 12, 4.8, '22:30'], ['kistenStapeln', 13, 7.8, '23:00'], ['buchse', 14, 7.5, '23:30'],
        ['mitternacht', 15, 4.8, '00:00'], ['linieGehen', 16, 6, '00:30'], ['tischeRollen', 17, 4.5, '01:00'], ['heimweg', 18, 5, '01:30']
      ]
    }
  },
  {
    id: 'spass-grippeabend',
    titel: 'Grippe-Abend (Ersatzprogramm)',
    kurz: 'Spaßprogramm für alle, die wegen der Grippewelle absagen mussten: im Bett liegen, Wasser trinken, Tabletten nehmen, gestützt zur Toilette, nach der Ehefrau rufen, damit sie Mutti anruft, und vom Einsatz an Position 1 in der Ersten träumen. Mit Uhrzeiten.',
    technik: ['Spaß'],
    seite: [],
    ziel: ['Spaß'],
    niveau: 'Anfänger',
    form: 'Solo',
    dauer: 120,
    material: 'Bett, Decke, Kissen, Wasser und Glas, Tabletten aus der Apotheke, Fieberthermometer, Eimer, Telefon (für Mutti), ein Partner zum Stützen',
    schluesselwoerter: ['grippe', 'grippewelle', 'krank', 'erkältung', 'bett', 'wasser', 'tabletten', 'ehefrau', 'mutti', 'absage', 'gute besserung', 'spass', 'toilette', 'eimer', 'traum', 'erste mannschaft'],
    ablauf: [
      '18:00 Uhr – Ab ins Bett: Liegeübung unter der Decke, Fieberthermometer im Mund, zwischendurch niesen.',
      '18:15 Uhr – Viel Wasser trinken: aufsetzen, Glas zum Mund, austrinken. Danach alle 15 Minuten ein neues Glas.',
      '18:30 Uhr – Tabletten nehmen: Tablette in den Mund, mit einem großen Schluck Wasser runter.',
      '18:45 Uhr – Ganz langsam zur Toilette gehen, gestützt vom Partner. Kleine Schritte, Arm über die Schulter.',
      '19:00 Uhr – Nach der Ehefrau rufen, damit sie Mutti anruft. Mutti bringt Hühnersuppe.',
      '19:20 Uhr – In den Eimer erbrechen: vorbeugen, Eimer gut festhalten, zielen.',
      '19:30 Uhr – Wieder hinlegen und auskurieren, damit es zur Rückrunde wieder geht.',
      '20:00 Uhr – Träumen, dass man in der Rückrunde in der Ersten an Position 1 spielt.'
    ],
    achten: [
      'Tabletten nur nach Packungsbeilage oder nach Rat von Arztpraxis oder Apotheke nehmen.',
      'Der Eimer steht schon neben dem Bett, bevor es pressiert.',
      'Viel trinken heißt hier: Wasser oder Tee. Bier gibt es erst wieder zur Rückrunde.',
      'Bei hohem Fieber oder Atemnot nicht auf Mutti warten, sondern die Arztpraxis oder den Bereitschaftsdienst (116 117) anrufen.'
    ],
    fehler: [
      'Mit Fieber doch zur Weihnachtsfeier fahren und die halbe Mannschaft anstecken.',
      'Selbst bei Mutti anrufen: Der Dienstweg läuft über die Ehefrau.',
      'Die Tabletten mit Bier runterspülen.'
    ],
    varianten: [
      'Mit Tee statt Wasser: Kamille oder Pfefferminz.',
      'Für Ledige: direkt bei Mutti anrufen.',
      'Die Weihnachtsfeier per Videoanruf vom Bett aus verfolgen.'
    ],
    skizze: null,
    animation: {
      wasser: '18:15',
      bewegung: [
        ['bettLiegen', 0, 5, '18:00'], ['wasserTrinken', 1, 4.8, '18:15'], ['tablettenNehmen', 2, 6, '18:30'],
        ['toiletteGestuetzt', 3, 6, '18:45'], ['ehefrauRufen', 4, 6.4, '19:00'], ['erbrechen', 5, 4.8, '19:20'],
        ['bettLiegen', 6, 5, '19:30'], ['traum', 7, 6, '20:00']
      ]
    }
  }
];
