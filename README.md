# Lingora

Englisch lernen ab B2, für den Alltag und zum Bibellesen (Neue-Welt-Übersetzung). Ohne KI, ohne Konto und kostenlos.
Lingora ist eine Web-App (PWA) im Apple-Look für iPhone, iPad und Mac.

## Funktionen
- **Heute**: Tagesrunde (fällige Wiederholungen, neue Wörter, Grammatik, Diktat, Übersetzung), Serie, Tagesziel, Wort des Tages
- **Vokabeln**: rund 1.670 Karten in sechs Stapeln (Alltag B2, Bibel lesen, Namen & Orte der Bibel, Phrasal Verbs, Redewendungen, False Friends) und eigene Wörter. Wiederholt wird nach Abständen (Spaced Repetition), teils mit Eintippen.
- **Üben**: 13 Grammatik-Themen auf B2-Niveau, Hören (Diktat), Sprechen (Spracherkennung oder Diktierfunktion der Tastatur), Schreiben (Übersetzen)
- **Lesen**: Texte zu Alltag und Bibel mit Verständnisfragen. In der Lesehilfe kannst du eigenen Text einfügen (z. B. von jw.org) und jedes Wort antippen.
- **Ich**: Statistik, Einstellungen (Akzent, Stimme, Tempo, neue Wörter pro Tag) und Sync

## Sync
Der Lernstand liegt im **privaten** GitHub-Repo, eine Datei pro Profil unter `profile/<Name>.json`. Auf dem Gerät bleibt nur ein Zwischenspeicher für unterwegs.
Beim ersten Start trägst du Repo (`name/repo`) und einen Fine-grained Token mit „Contents: Read and write“ nur für dieses Repo ein. Danach wählst du dein Profil oder legst ein neues an. Eine alte `lingora-daten.json` im Hauptordner kann als Profil übernommen werden.
Der Lernstand wird pro Karte zusammengeführt, und frühere Stände lassen sich wiederherstellen (jeder Sync ist ein Commit).

## Lokal starten
```bash
python3 -m http.server 8126
```
Danach öffnest du http://localhost:8126.

## Dateien
`vocab.js` (Karten), `lessons.js` (Grammatik, Texte, Sätze), `engine.js` (Lernlogik, Sprache), `sync.js`, `app.js` (Oberfläche), `style.css`, `sw.js` (offline)
