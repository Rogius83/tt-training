/*
 * Sprachen: Deutsch (Standard), Englisch, Russisch.
 * Die Daten bleiben intern deutsch (technik, ziel, … und die Abläufe); übersetzt wird nur die Anzeige.
 * Übungstexte kommen aus js/uebungen.en.js / js/uebungen.ru.js (window.TT_UEBERSETZUNG), sonst Deutsch.
 */
(function () {
  'use strict';

  var SPRACHEN = [
    { code: 'de', name: 'Deutsch' },
    { code: 'en', name: 'English' },
    { code: 'ru', name: 'Русский' }
  ];

  // ───────── Oberfläche ─────────
  var TEXT = {
    de: {
      marke: 'Zur Übersicht', meineEinheit: 'Meine Einheit', sprache: 'Sprache',
      frage: 'Was möchtest du trainieren?',
      platzhalter: 'z. B. „Angriff mit der Rückhand“ oder „Aufschlag“',
      sucheLeeren: 'Suche leeren', beispieleAria: 'Beispielsuchen',
      filter: 'Filter', filterLeeren: 'Alle Filter zurücksetzen',
      stundePlanen: '⏱ Stunde daraus planen',
      stundeTitel: 'Aufwärmen + die besten 2–3 Treffer + Abwärmen = 60 Minuten',
      fuss1: 'Testversion · Übungen nach gängigen Trainingsformen zusammengestellt, einige nach Ideen der',
      fuss2: 'Skizzen: A = du, B = Partner/Trainer (Rechtshänder)',
      quelleName: 'myTischtennis-Übungsdatenbank',
      gruppe_technik: 'Schlag / Technik', gruppe_seite: 'Seite', gruppe_ziel: 'Ziel', gruppe_niveau: 'Niveau', gruppe_form: 'Trainingsform',
      ohneTreffer: 'Zusammen mit den gewählten Filtern gibt es hier keine Übung',
      gesuchtNach: 'Gesucht nach:', gegenNoppen: 'gegen Noppen',
      entfernenAria: 'Aus meiner Einheit entfernen', hinzuAria: 'Zu meiner Einheit hinzufügen',
      drinTitel: 'In meiner Einheit – tippen zum Entfernen',
      toastHinzu: 'Zu „Meine Einheit“ hinzugefügt', toastWeg: 'Aus „Meine Einheit“ entfernt',
      knopfDrin: '✓ In meiner Einheit · entfernen', knopfHinzu: '+ Zur Einheit hinzufügen',
      teilweise: 'teilweise', passtTeilweise: 'Passt teilweise',
      keinAlle: 'Keine Übung passt zu allen Begriffen. Teilweise passend:',
      keine: 'Keine passende Übung gefunden. Versuch andere Begriffe oder setze Filter zurück.',
      tippEingeben: 'Gib zuerst ein, was du trainieren willst – z. B. „Rückhand Topspin“ – oder wähle einen Filter.',
      ersetzen: 'Deine aktuelle Einheit ({n}) wird durch den Vorschlag ersetzt. Fortfahren?',
      legendeHinweis: 'A = du (unten), B = {b} (oben). Gestrichelt = wahlweise/frei platziert',
      laufweg: ', gelb gepunktet = Laufweg',
      du: 'Du', darstellung: 'Darstellung', animation: '▶ Animation', skizze: 'Skizze', tischskizze: 'Tischskizze',
      ohneTisch: 'Übung ohne Tisch',
      zurUebersicht: '← Zur Übersicht', gibtsNicht: 'Diese Übung gibt es nicht.',
      niveau: 'Niveau', dauer: 'Dauer', ca: 'ca.', form: 'Form', seite: 'Seite', ziel: 'Ziel', material: 'Material',
      ablauf: 'Ablauf', achten: 'Worauf achten', fehler: 'Typische Fehler', varianten: 'Varianten', schlagwoerter: 'Schlagwörter',
      quelleText: 'Idee nach {q}; Beschreibung und Skizze eigene Fassung.',
      drucken: 'Drucken',
      phase_auf: 'Aufwärmen', phase_haupt: 'Training', phase_ab: 'Abwärmen',
      genauStunde: 'Genau eine Stunde.', nochFrei: 'Noch {n} min frei bis zur Stunde.', laenger: '{n} min länger als eine Stunde.',
      vonMin: '{s} von {g} min', zeitAria: 'Zeitaufteilung der Einheit',
      plusAuf: '+ Aufwärmprogramm einfügen (15 min)', plusAb: '+ Abwärmen anhängen (5 min)',
      hinweisStunde: 'Für eine Stunde: 15 min Aufwärmen, dann 2–3 Trainingsübungen à 10–15 min, zum Schluss 5 min Abwärmen. Tipp: Suche z. B. „Rückhand Topspin“ und tippe auf „Stunde daraus planen“.',
      leerEinheit: 'Noch keine Übungen ausgewählt. Öffne eine Übung und tippe auf „Zur Einheit hinzufügen“.',
      hoch: 'Nach oben', runter: 'Nach unten', weg: 'Entfernen',
      gesamt: 'Gesamt: {n} · ca. {m} Minuten', listeLeeren: 'Liste leeren', meineTrainingseinheit: 'Meine Trainingseinheit',
      min: 'min',
      // Animation
      schlagZurueck: 'Schlag zurück', naechster: 'Nächster Schritt', abspielen: '▶ Abspielen', pause: '❚❚ Pause',
      abspielenAria: 'Abspielen', pauseAria: 'Pause',
      tempo: 'Tempo', langsam: 'langsam', normal: 'normal', spieltempo: 'Spieltempo',
      animAria: 'Animation: {t}', spieltZurueck: 'spielt zurück', schatten: 'Schattenschlag', aufschlag: 'Aufschlag',
      lage_wrh: 'weit in der RH-Ecke', lage_rh: 'auf der RH-Seite', lage_mi: 'in der Mitte', lage_vh: 'auf der VH-Seite', lage_wvh: 'weit auf der VH-Seite',
      feierPlopp: 'Plopp!', feierProst: 'Prost!', feierNachschub: 'Nachschub!', feierAufstellung: 'Rückrunde', feierWC: 'WC', feierBesetzt: 'besetzt', feierFrei: 'frei', feierHoho: 'Ho ho ho!', feierPizzaPlatz: 'Platz für Pizza', feierTreffer: 'Treffer!', feierLecker: 'Lecker!', feierBuchse: 'Buchse', feierBuchseSagt: 'Ich komm wieder zum Training!', feierKeinBier: 'Kein Bier nach dem Spiel?!', zeileZeigen: 'Tipp: Auf einen Punkt tippen, um ihn in der Animation zu sehen.', feierMitternacht: 'Auf die Rückrunde!', feierGerade: 'Ganz gerade!', feierGuteNacht: 'Gute Nacht!', grippeHatschi: 'Hatschi!', grippeAhh: 'Ahh!', grippeSchluck: 'Runter damit!', grippeSchatz: 'Schaaatz!', grippeAnruf: 'Ich ruf Mutti an!', grippeMutti: 'Mutti', grippeSuppe: 'Mutti bringt Suppe!', grippeLangsam: 'Ganz langsam …', grippeWuerg: 'Bööärgh!', grippeErste: '1. Mannschaft', grippeIch: 'Ich',
      VH: 'VH', RH: 'RH'
    },
    en: {
      marke: 'Back to overview', meineEinheit: 'My session', sprache: 'Language',
      frage: 'What do you want to practise?',
      platzhalter: 'e.g. “backhand attack” or “serve”',
      sucheLeeren: 'Clear search', beispieleAria: 'Example searches',
      filter: 'Filters', filterLeeren: 'Reset all filters',
      stundePlanen: '⏱ Plan a session from this',
      stundeTitel: 'Warm-up + the best 2–3 results + cool-down = 60 minutes',
      fuss1: 'Test version · Exercises based on common training drills, some based on ideas from the',
      fuss2: 'Diagrams: A = you, B = partner/coach (right-handed)',
      quelleName: 'myTischtennis exercise database',
      gruppe_technik: 'Stroke / technique', gruppe_seite: 'Side', gruppe_ziel: 'Goal', gruppe_niveau: 'Level', gruppe_form: 'Format',
      ohneTreffer: 'No exercise matches this together with the selected filters',
      gesuchtNach: 'Searching for:', gegenNoppen: 'against pips',
      entfernenAria: 'Remove from my session', hinzuAria: 'Add to my session',
      drinTitel: 'In my session – tap to remove',
      toastHinzu: 'Added to “My session”', toastWeg: 'Removed from “My session”',
      knopfDrin: '✓ In my session · remove', knopfHinzu: '+ Add to session',
      teilweise: 'partial', passtTeilweise: 'Partial matches',
      keinAlle: 'No exercise matches all terms. Partial matches:',
      keine: 'No matching exercise found. Try other words or reset the filters.',
      tippEingeben: 'First enter what you want to practise – e.g. “backhand topspin” – or choose a filter.',
      ersetzen: 'Your current session ({n}) will be replaced by the suggestion. Continue?',
      legendeHinweis: 'A = you (bottom), B = {b} (top). Dashed = optional/free placement',
      laufweg: ', yellow dotted = footwork path',
      du: 'You', darstellung: 'View', animation: '▶ Animation', skizze: 'Diagram', tischskizze: 'Table diagram',
      ohneTisch: 'Exercise without a table',
      zurUebersicht: '← Back to overview', gibtsNicht: 'This exercise does not exist.',
      niveau: 'Level', dauer: 'Duration', ca: 'approx.', form: 'Format', seite: 'Side', ziel: 'Goal', material: 'Equipment',
      ablauf: 'Procedure', achten: 'Key points', fehler: 'Common mistakes', varianten: 'Variations', schlagwoerter: 'Keywords',
      quelleText: 'Idea based on the {q}; description and diagram are our own.',
      drucken: 'Print',
      phase_auf: 'Warm-up', phase_haupt: 'Training', phase_ab: 'Cool-down',
      genauStunde: 'Exactly one hour.', nochFrei: '{n} min left until one hour.', laenger: '{n} min longer than one hour.',
      vonMin: '{s} of {g} min', zeitAria: 'Time split of the session',
      plusAuf: '+ Add warm-up programme (15 min)', plusAb: '+ Add cool-down (5 min)',
      hinweisStunde: 'For one hour: 15 min warm-up, then 2–3 training exercises of 10–15 min each, finally 5 min cool-down. Tip: search e.g. “backhand topspin” and tap “Plan a session from this”.',
      leerEinheit: 'No exercises selected yet. Open an exercise and tap “Add to session”.',
      hoch: 'Move up', runter: 'Move down', weg: 'Remove',
      gesamt: 'Total: {n} · approx. {m} minutes', listeLeeren: 'Clear list', meineTrainingseinheit: 'My training session',
      min: 'min',
      schlagZurueck: 'Previous step', naechster: 'Next step', abspielen: '▶ Play', pause: '❚❚ Pause',
      abspielenAria: 'Play', pauseAria: 'Pause',
      tempo: 'Speed', langsam: 'slow', normal: 'normal', spieltempo: 'match speed',
      animAria: 'Animation: {t}', spieltZurueck: 'plays the ball back', schatten: 'Shadow stroke', aufschlag: 'serve',
      lage_wrh: 'wide in the BH corner', lage_rh: 'on the BH side', lage_mi: 'in the middle', lage_vh: 'on the FH side', lage_wvh: 'wide on the FH side',
      feierPlopp: 'Pop!', feierProst: 'Cheers!', feierNachschub: 'Refill!', feierAufstellung: '2nd half', feierWC: 'WC', feierBesetzt: 'occupied', feierFrei: 'free', feierHoho: 'Ho ho ho!', feierPizzaPlatz: 'Room for pizza', feierTreffer: 'Hit!', feierLecker: 'Yummy!', feierBuchse: 'Buchse', feierBuchseSagt: 'I\'m coming back to training!', feierKeinBier: 'No beer after the match?!', zeileZeigen: 'Tip: tap a step to see it in the animation.', feierMitternacht: 'To the second half!', feierGerade: 'Dead straight!', feierGuteNacht: 'Good night!', grippeHatschi: 'Atchoo!', grippeAhh: 'Ahh!', grippeSchluck: 'Down it goes!', grippeSchatz: 'Daaarling!', grippeAnruf: 'I\'ll ring Mum!', grippeMutti: 'Mum', grippeSuppe: 'Mum\'s bringing soup!', grippeLangsam: 'Nice and slow …', grippeWuerg: 'Bleurgh!', grippeErste: '1st team', grippeIch: 'Me',
      VH: 'FH', RH: 'BH'
    },
    ru: {
      marke: 'К списку', meineEinheit: 'Моя тренировка', sprache: 'Язык',
      frage: 'Что ты хочешь тренировать?',
      platzhalter: 'например, «атака слева» или «подача»',
      sucheLeeren: 'Очистить поиск', beispieleAria: 'Примеры запросов',
      filter: 'Фильтры', filterLeeren: 'Сбросить все фильтры',
      stundePlanen: '⏱ Составить тренировку',
      stundeTitel: 'Разминка + 2–3 лучших упражнения + заминка = 60 минут',
      fuss1: 'Тестовая версия · Упражнения составлены по распространённым тренировочным формам, некоторые — по идеям из',
      fuss2: 'Схемы: A = ты, B = партнёр/тренер (правши)',
      quelleName: 'базы упражнений myTischtennis',
      gruppe_technik: 'Удар / техника', gruppe_seite: 'Сторона', gruppe_ziel: 'Цель', gruppe_niveau: 'Уровень', gruppe_form: 'Форма тренировки',
      ohneTreffer: 'Вместе с выбранными фильтрами упражнений нет',
      gesuchtNach: 'Поиск:', gegenNoppen: 'против шипов',
      entfernenAria: 'Убрать из моей тренировки', hinzuAria: 'Добавить в мою тренировку',
      drinTitel: 'В моей тренировке — нажми, чтобы убрать',
      toastHinzu: 'Добавлено в «Мою тренировку»', toastWeg: 'Убрано из «Моей тренировки»',
      knopfDrin: '✓ В тренировке · убрать', knopfHinzu: '+ Добавить в тренировку',
      teilweise: 'частично', passtTeilweise: 'Подходят частично',
      keinAlle: 'Нет упражнений сразу по всем словам. Подходят частично:',
      keine: 'Ничего не найдено. Попробуй другие слова или сбрось фильтры.',
      tippEingeben: 'Сначала введи, что хочешь тренировать, — например, «топспин слева» — или выбери фильтр.',
      ersetzen: 'Текущая тренировка ({n}) будет заменена предложением. Продолжить?',
      legendeHinweis: 'A = ты (внизу), B = {b} (вверху). Пунктир = на выбор/свободно',
      laufweg: ', жёлтые точки = перемещение',
      du: 'Ты', darstellung: 'Вид', animation: '▶ Анимация', skizze: 'Схема', tischskizze: 'Схема стола',
      ohneTisch: 'Упражнение без стола',
      zurUebersicht: '← К списку', gibtsNicht: 'Такого упражнения нет.',
      niveau: 'Уровень', dauer: 'Время', ca: 'ок.', form: 'Форма', seite: 'Сторона', ziel: 'Цель', material: 'Инвентарь',
      ablauf: 'Ход упражнения', achten: 'На что обратить внимание', fehler: 'Типичные ошибки', varianten: 'Варианты', schlagwoerter: 'Ключевые слова',
      quelleText: 'Идея по материалам {q}; описание и схема — собственные.',
      drucken: 'Печать',
      phase_auf: 'Разминка', phase_haupt: 'Основная часть', phase_ab: 'Заминка',
      genauStunde: 'Ровно час.', nochFrei: 'До часа осталось {n} мин.', laenger: 'На {n} мин дольше часа.',
      vonMin: '{s} из {g} мин', zeitAria: 'Распределение времени',
      plusAuf: '+ Добавить разминку (15 мин)', plusAb: '+ Добавить заминку (5 мин)',
      hinweisStunde: 'На час: 15 мин разминки, затем 2–3 упражнения по 10–15 мин, в конце 5 мин заминки. Совет: найди, например, «топспин слева» и нажми «Составить тренировку».',
      leerEinheit: 'Упражнения ещё не выбраны. Открой упражнение и нажми «Добавить в тренировку».',
      hoch: 'Выше', runter: 'Ниже', weg: 'Убрать',
      gesamt: 'Всего: {n} · ок. {m} мин', listeLeeren: 'Очистить список', meineTrainingseinheit: 'Моя тренировка',
      min: 'мин',
      schlagZurueck: 'Назад', naechster: 'Дальше', abspielen: '▶ Пуск', pause: '❚❚ Пауза',
      abspielenAria: 'Пуск', pauseAria: 'Пауза',
      tempo: 'Темп', langsam: 'медленно', normal: 'обычно', spieltempo: 'игровой',
      animAria: 'Анимация: {t}', spieltZurueck: 'возвращает мяч', schatten: 'Имитация удара', aufschlag: 'подача',
      lage_wrh: 'далеко в левом углу', lage_rh: 'слева', lage_mi: 'в центре', lage_vh: 'справа', lage_wvh: 'далеко справа',
      feierPlopp: 'Чпок!', feierProst: 'За нас!', feierNachschub: 'Ещё одну!', feierAufstellung: '2-й круг', feierWC: 'WC', feierBesetzt: 'занято', feierFrei: 'свободно', feierHoho: 'Хо-хо-хо!', feierPizzaPlatz: 'Место для пиццы', feierTreffer: 'Попал!', feierLecker: 'Вкусно!', feierBuchse: 'Buchse', feierBuchseSagt: 'Я снова приду на тренировку!', feierKeinBier: 'После игры без пива?!', zeileZeigen: 'Совет: нажмите на пункт, чтобы увидеть его в анимации.', feierMitternacht: 'За второй круг!', feierGerade: 'Ровно иду!', feierGuteNacht: 'Спокойной ночи!', grippeHatschi: 'Апчхи!', grippeAhh: 'А-ах!', grippeSchluck: 'Проглотил!', grippeSchatz: 'Доро-огая!', grippeAnruf: 'Звоню маме!', grippeMutti: 'Мама', grippeSuppe: 'Мама несёт суп!', grippeLangsam: 'Потихоньку …', grippeWuerg: 'Буэ-э!', grippeErste: '1-я команда', grippeIch: 'Я',
      VH: 'Сп', RH: 'Сл'
    }
  };

  // ───────── Werte (technik, ziel, seite, niveau, form, Rollen) ─────────
  var WERTE = {
    en: {
      'Aufwärmen': 'Warm-up', 'Dehnen': 'Stretching', 'Abwärmen': 'Cool-down', 'Aufschlag': 'Serve', 'Rückschlag': 'Receive',
      'Topspin': 'Topspin', 'Eröffnung': 'Opening', 'Konter': 'Counter-hit', 'Schupf': 'Push', 'Block': 'Block', 'Flip': 'Flick',
      'Schuss': 'Smash', 'Abwehr': 'Chop', 'Ballonabwehr': 'Lobbing', 'Lange Noppen': 'Long pips', 'Beinarbeit': 'Footwork',
      'Ballgefühl': 'Ball control', 'Spielform': 'Game', 'Vorhand': 'Forehand', 'Rückhand': 'Backhand',
      'Angriff': 'Attack', 'Verteidigung': 'Defence', 'Spieleröffnung': 'Opening the rally', 'Taktik': 'Tactics', 'Reaktion': 'Reaction',
      'Konstanz': 'Consistency', 'Platzierung': 'Placement', 'Technik': 'Technique', 'Kondition': 'Fitness', 'Wettkampf': 'Match play',
      'Anfänger': 'Beginner', 'Fortgeschritten': 'Intermediate', 'Leistung': 'Advanced',
      'Partner': 'Partner', 'Balleimer': 'Multiball', 'Gruppe': 'Group', 'Solo': 'Solo', 'Roboter': 'Robot',
      'Spaß': 'Fun', 'Trainer': 'Coach', 'Noppenspieler': 'Long-pips player', 'Laufen': 'Running', 'Allein': 'Alone'
    },
    ru: {
      'Aufwärmen': 'Разминка', 'Dehnen': 'Растяжка', 'Abwärmen': 'Заминка', 'Aufschlag': 'Подача', 'Rückschlag': 'Приём подачи',
      'Topspin': 'Топспин', 'Eröffnung': 'Начало атаки', 'Konter': 'Накат', 'Schupf': 'Подрезка', 'Block': 'Блок', 'Flip': 'Флик',
      'Schuss': 'Добивание', 'Abwehr': 'Защита подрезкой', 'Ballonabwehr': 'Защита свечой', 'Lange Noppen': 'Длинные шипы',
      'Beinarbeit': 'Работа ног', 'Ballgefühl': 'Чувство мяча', 'Spielform': 'Игровое упражнение', 'Vorhand': 'Справа', 'Rückhand': 'Слева',
      'Angriff': 'Атака', 'Verteidigung': 'Защита', 'Spieleröffnung': 'Начало розыгрыша', 'Taktik': 'Тактика', 'Reaktion': 'Реакция',
      'Konstanz': 'Стабильность', 'Platzierung': 'Точность', 'Technik': 'Техника', 'Kondition': 'Физподготовка', 'Wettkampf': 'Соревнование',
      'Anfänger': 'Начинающие', 'Fortgeschritten': 'Средний уровень', 'Leistung': 'Продвинутые',
      'Partner': 'Партнёр', 'Balleimer': 'Многомячовка', 'Gruppe': 'Группа', 'Solo': 'Самостоятельно', 'Roboter': 'Робот',
      'Spaß': 'Веселье', 'Trainer': 'Тренер', 'Noppenspieler': 'Игрок с длинными шипами', 'Laufen': 'Бег', 'Allein': 'В одиночку'
    }
  };

  var BEISPIELE = {
    de: ['Angriff mit der Rückhand', 'Aufschlag', 'Beinarbeit für Anfänger', 'Rückschlag kurz', 'Aufwärmen', 'Allein üben', 'Verteidigung'],
    en: ['Backhand attack', 'Serve', 'Footwork for beginners', 'Short receive', 'Warm-up', 'Practise alone', 'Defence'],
    ru: ['Атака слева', 'Подача', 'Работа ног для начинающих', 'Короткий приём', 'Разминка', 'Тренировка в одиночку', 'Защита']
  };

  // ───────── Sprache wählen ─────────
  var sprache = 'de';
  try {
    var gespeichert = localStorage.getItem('tt-sprache');
    if (TEXT[gespeichert]) sprache = gespeichert;
  } catch (e) { /* ohne Speicher: Deutsch */ }

  var beobachter = [];

  function setze(code) {
    if (!TEXT[code] || code === sprache) return;
    sprache = code;
    try { localStorage.setItem('tt-sprache', code); } catch (e) { /* egal */ }
    document.documentElement.lang = code;
    beobachter.forEach(function (f) { f(code); });
  }

  /** Text der Oberfläche, mit {platzhalter}. */
  function t(schluessel, werte) {
    var s = TEXT[sprache][schluessel];
    if (s == null) s = TEXT.de[schluessel];
    if (s == null) s = schluessel;
    if (werte) s = s.replace(/\{(\w+)\}/g, function (m, k) { return werte[k] != null ? werte[k] : m; });
    return s;
  }

  /** Anzeige eines internen (deutschen) Werts wie „Aufschlag“ oder „Partner“. */
  function wert(w) {
    var tab = WERTE[sprache];
    return (tab && tab[w]) || w;
  }

  /** „3 Übungen“ mit richtiger Mehrzahl. passend = „passende Übungen“. */
  function anzahl(n, passend) {
    if (sprache === 'en') return n + (passend ? ' matching' : '') + (n === 1 ? ' exercise' : ' exercises');
    if (sprache === 'ru') {
      var m10 = n % 10, m100 = n % 100;
      var form = m10 === 1 && m100 !== 11 ? 0 : (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 1 : 2);
      var wort = ['упражнение', 'упражнения', 'упражнений'][form];
      return n + (passend ? [' подходящее ', ' подходящих ', ' подходящих '][form] : ' ') + wort;
    }
    return n + (passend ? (n === 1 ? ' passende Übung' : ' passende Übungen') : (n === 1 ? ' Übung' : ' Übungen'));
  }

  // ───────── Übungstexte ─────────
  function uebersetzung(u) {
    var alle = window.TT_UEBERSETZUNG && window.TT_UEBERSETZUNG[sprache];
    return (sprache !== 'de' && alle && alle.uebungen && alle.uebungen[u.id]) || null;
  }

  /** Feld einer Übung in der aktuellen Sprache (titel, kurz, material, ablauf, achten, fehler, varianten, schluesselwoerter). */
  function feld(u, name) {
    var o = uebersetzung(u);
    var w = o && o[name];
    if (w == null || w === '') return u[name];
    // Listen nur übernehmen, wenn sie zur deutschen Fassung passen
    if (Array.isArray(u[name]) && name !== 'schluesselwoerter' && (!Array.isArray(w) || w.length !== u[name].length)) return u[name];
    return w;
  }

  /** Beschriftung des i-ten Wegs der Skizze. */
  function weg(u, i) {
    var o = uebersetzung(u);
    if (o && o.wege && o.wege[i] && o.wege.length === u.skizze.wege.length) return o.wege[i];
    return u.skizze.wege[i][1];
  }

  function rolleB(u) {
    var o = uebersetzung(u);
    if (o && o.rolleB) return o.rolleB;
    return wert((u.skizze && u.skizze.rollen && u.skizze.rollen.B) || 'Partner');
  }

  // ───────── Flaggen (SVG, gezeichnet) ─────────
  var flaggenNr = 0;
  function flagge(code) {
    flaggenNr++;
    var id = 'fl' + flaggenNr;
    if (code === 'de') {
      return '<svg class="flagge" viewBox="0 0 5 3" aria-hidden="true"><rect width="5" height="1" fill="#000"/><rect y="1" width="5" height="1" fill="#dd0000"/><rect y="2" width="5" height="1" fill="#ffce00"/></svg>';
    }
    if (code === 'en') {
      // Union Jack
      return '<svg class="flagge" viewBox="0 0 60 30" aria-hidden="true">' +
        '<clipPath id="' + id + 's"><path d="M0,0 v30 h60 v-30 z"/></clipPath>' +
        '<clipPath id="' + id + 't"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath>' +
        '<g clip-path="url(#' + id + 's)">' +
        '<path d="M0,0 v30 h60 v-30 z" fill="#012169"/>' +
        '<path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/>' +
        '<path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#' + id + 't)" stroke="#C8102E" stroke-width="4"/>' +
        '<path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/>' +
        '<path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/>' +
        '</g></svg>';
    }
    // Flagge der Sowjetunion: rot, goldener Stern (Umriss), Hammer und Sichel
    return '<svg class="flagge" viewBox="0 0 60 30" aria-hidden="true">' +
      '<rect width="60" height="30" fill="#cc0000"/>' +
      '<g fill="none" stroke="#ffd700">' +
      '<path stroke-width="0.6" d="M10,2.2 L10.9,4.6 L13.4,4.6 L11.4,6.1 L12.1,8.5 L10,7.1 L7.9,8.5 L8.6,6.1 L6.6,4.6 L9.1,4.6 Z"/>' +
      '<path stroke-width="1.6" stroke-linecap="round" d="M12.6,11.2 A4.6,4.6 0 1 1 7.2,16.6"/>' +
      '<path stroke-width="1.6" stroke-linecap="round" d="M6.8,17.2 L8.4,15.6"/>' +
      '<path stroke-width="1.5" stroke-linecap="round" d="M7.4,11.8 L13.2,17.6"/>' +
      '<path stroke-width="2.2" stroke-linecap="square" d="M6.6,12.6 L8.6,10.6"/>' +
      '</g></svg>';
  }

  /** Baut das Sprachmenü in `ziel`. */
  function baueMenue(ziel) {
    function zeichne() {
      var akt = SPRACHEN.filter(function (s) { return s.code === sprache; })[0];
      ziel.innerHTML =
        '<button type="button" class="sprache-knopf" aria-haspopup="true" aria-expanded="false" aria-label="' + t('sprache') + ': ' + akt.name + '">' +
        flagge(akt.code) + '<span class="sprache-kuerzel">' + akt.code.toUpperCase() + '</span></button>' +
        '<ul class="sprache-menue" role="menu" hidden>' +
        SPRACHEN.map(function (s) {
          return '<li role="none"><button type="button" role="menuitemradio" aria-checked="' + (s.code === sprache) + '" lang="' + s.code + '" data-sprache="' + s.code + '">' +
            flagge(s.code) + '<span>' + s.name + '</span></button></li>';
        }).join('') + '</ul>';
    }
    zeichne();
    function schliessen() {
      var m = ziel.querySelector('.sprache-menue');
      if (m) m.hidden = true;
      var k = ziel.querySelector('.sprache-knopf');
      if (k) k.setAttribute('aria-expanded', 'false');
    }
    ziel.addEventListener('click', function (e) {
      var wahl = e.target.closest('[data-sprache]');
      if (wahl) {
        schliessen();
        setze(wahl.dataset.sprache);
        zeichne();
        ziel.querySelector('.sprache-knopf').focus();
        return;
      }
      if (e.target.closest('.sprache-knopf')) {
        var m = ziel.querySelector('.sprache-menue');
        var auf = m.hidden;
        m.hidden = !auf;
        ziel.querySelector('.sprache-knopf').setAttribute('aria-expanded', String(auf));
        if (auf) m.querySelector('[aria-checked="true"]').focus();
      }
    });
    document.addEventListener('click', function (e) { if (!ziel.contains(e.target)) schliessen(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') schliessen(); });
  }

  /** Feste Texte in index.html: data-i18n="schluessel", data-i18n-attr="placeholder:schluessel;title:schluessel". */
  function uebersetzeSeite() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.dataset.i18nAttr.split(';').forEach(function (paar) {
        var p = paar.split(':');
        el.setAttribute(p[0], t(p[1]));
      });
    });
  }

  document.documentElement.lang = sprache;

  window.TTI18n = {
    get sprache() { return sprache; },
    sprachen: SPRACHEN,
    setze: setze,
    t: t,
    wert: wert,
    anzahl: anzahl,
    feld: feld,
    weg: weg,
    rolleB: rolleB,
    beispiele: function () { return BEISPIELE[sprache]; },
    baueMenue: baueMenue,
    uebersetzeSeite: uebersetzeSeite,
    beiWechsel: function (f) { beobachter.push(f); }
  };
})();
