# TT-Training

Testseite zum Finden von Tischtennis-Übungen. Statische Seite ohne Build-Schritt: Sie lässt sich später direkt auf jedem Webspace hosten (z. B. Azure Static Web Apps oder GitHub Pages).

## Starten

```powershell
python -m http.server 8090 --directory Tischtennis/TT_Training
```

Danach im Browser `http://localhost:8090` öffnen.

## Veröffentlichen

GitHub Pages lässt Browser Dateien 10 Minuten zwischenspeichern. Damit nach einer Änderung niemand alte Skripte bekommt, vor jedem Commit die Versionsnummer an den CSS- und JS-Links erneuern:

```powershell
node Tischtennis/TT_Training/werkzeuge/version.js
```

## Aufbau

| Datei | Inhalt |
|---|---|
| `js/uebungen.js` | Übungskatalog (Daten). Neue Übungen hier eintragen. |
| `js/suche.js` | Freitext-Suche: erkennt Begriffe wie „Angriff“, „Rückhand“, „Aufschlag“ |
| `js/skizze.js` | Zeichnet die Tischskizzen als SVG aus den Daten |
| `js/app.js` | Oberfläche: Liste, Filter, Detailansicht, „Meine Einheit“ |

## Eine Übung anlegen

Pflichtfelder: `id`, `titel`, `kurz`, `technik`, `seite`, `ziel`, `niveau`, `form`, `dauer`, `ablauf`.
Die **erste** Technik und das **erste** Ziel sind der Schwerpunkt und zählen bei der Suche stärker.

Skizze: `wege` ist eine Liste von `[Weg, Beschriftung]`. Ein Weg `"A:rh>B:vh:l"` heißt: A schlägt aus seiner Rückhandseite
in die Vorhandseite von B, der Ball landet lang. Bahnen: `wrh`, `rh`, `mi`, `vh`, `wvh`; Länge: `k`, `h`, `l`;
`*` = frei, `rh|vh` = wahlweise. `lauf` zeigt die Laufwege von A, z. B. `"rh>vh"`.

Animation (`js/animation.js`): `animation.ablauf` beschreibt den Ballwechsel Schlag für Schlag, z. B.
`'1VH!:rh 2RH 3VH'`. Die Zahl verweist auf den Eintrag in `wege`, dann folgt die Schlagseite (`VH`/`RH`)
und wahlweise das gewählte Ziel (`:rh`). Zeichen: `!` Aufschlag, `+` neuer Ball (Balleimer, Neustart),
`^` hoher Ball. Schläge, die nicht in der Skizze stehen: `B.VH>vh:l`. Weiter hinten stehen:
`distanz: { A: 30 }`. Ohne Ball: `schatten: 'RH:rh VH:wrh'`. Der Ablauf läuft in Schleife; nach dem
letzten Schlag muss der erste wieder passen (oder mit `!`/`+` neu beginnen).
