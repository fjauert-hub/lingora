# Lingora

Englisch lernen ab B2, für den Alltag und zum Bibellesen (Neue-Welt-Übersetzung). Ohne KI, ohne Konto und kostenlos.
Lingora ist eine Web-App (PWA) im Apple-Look für iPhone, iPad und Mac.

## Funktionen
- **Heute**: Tagesrunde (fällige Wiederholungen, neue Wörter, Grammatik, Diktat, Übersetzung), Serie, Tagesziel, Wort des Tages
- **Vokabeln**: rund 490 Karten in fünf Stapeln (Alltag B2, Bibel lesen, Phrasal Verbs, Redewendungen, False Friends) und eigene Wörter. Wiederholt wird nach Abständen (Spaced Repetition), teils mit Eintippen.
- **Üben**: 13 Grammatik-Themen auf B2-Niveau, Hören (Diktat), Sprechen (Spracherkennung oder Diktierfunktion der Tastatur), Schreiben (Übersetzen)
- **Lesen**: Texte zu Alltag und Bibel mit Verständnisfragen. In der Lesehilfe kannst du eigenen Text einfügen (z. B. von jw.org) und jedes Wort antippen.
- **Ich**: Statistik, Einstellungen (Akzent, Stimme, Tempo, neue Wörter pro Tag) und Sync

## Sync
Wie bei Kochkompass speichert Lingora eine JSON-Datei (`lingora-daten.json`) in einem **privaten** GitHub-Repo. Du brauchst dafür einen Fine-grained Token mit „Contents: Read and write“ nur für dieses Repo. Der Lernstand wird pro Karte zusammengeführt, und frühere Stände lassen sich wiederherstellen.

## Lokal starten
```bash
python3 -m http.server 8126
```
Danach öffnest du http://localhost:8126.

## Dateien
`vocab.js` (Karten), `lessons.js` (Grammatik, Texte, Sätze), `engine.js` (Lernlogik, Sprache), `sync.js`, `app.js` (Oberfläche), `style.css`, `sw.js` (offline)
