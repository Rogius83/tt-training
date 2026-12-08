// Setzt an alle eigenen CSS- und JS-Links in index.html eine neue Versionsnummer (?v=…),
// damit Browser nach einer Veröffentlichung nicht die alten Dateien aus dem Cache nehmen.
// Aufruf vor dem Commit:  node werkzeuge/version.js
const fs = require('fs');
const path = require('path');

const datei = path.join(__dirname, '..', 'index.html');
const jetzt = new Date();
const zwei = (n) => String(n).padStart(2, '0');
const version = '' + jetzt.getFullYear() + zwei(jetzt.getMonth() + 1) + zwei(jetzt.getDate()) +
  zwei(jetzt.getHours()) + zwei(jetzt.getMinutes());

const alt = fs.readFileSync(datei, 'utf8');
const neu = alt.replace(/((?:src|href)="(?:css|js)\/[^"?]+\.(?:css|js))(?:\?v=[^"]*)?"/g, '$1?v=' + version + '"');
fs.writeFileSync(datei, neu);
console.log('Version ' + version + ' gesetzt (' + (neu.match(/\?v=/g) || []).length + ' Links).');
