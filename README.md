# Bis dass der Tod uns scheidet?

Eine Data Story über Ehe und Scheidung in der Schweiz für das Modul
Interaktive Medien 3 (IM3, HS26).

- **Website:** <https://im3-datastory.umugosit.myhostpoint.ch/Datastory/index.php>
- **Datenquelle (API):** BFS STAT-TAB, PxWeb-Schnittstelle
  - Heiraten: <https://www.pxweb.bfs.admin.ch/api/v1/de/px-x-0102020202_110/px-x-0102020202_110.px>
  - Scheidungen: <https://www.pxweb.bfs.admin.ch/api/v1/de/px-x-0102020203_110/px-x-0102020203_110.px>

```text
BFS-API → Extract → Transform → Load → MySQL → Unload/JSON → Chart.js
```

## Kurzbeschreibung

«Bis dass der Tod uns scheidet?» ist eine scrollbare Data Story über Ehe und
Scheidung in der Schweiz. Sie fragt: Heiraten wir heute seltener und halten
unsere Ehen dafür länger? Lisa und Stephan führen durch Kennenlernen, Antrag,
Hochzeit, Krise und Trennung. Diagramme zeigen Heiratsalter, Heiraten,
Scheidungen und Ehedauer von 1975 bis 2025. Ein PHP-ETL holt die Daten live
über die Schnittstelle des BFS, speichert sie in MySQL und liefert sie über
`unload.php` als JSON an Chart.js.

## Screenshots

### Desktop

![Startseite mit Umschlag (Desktop)](Datastory/img/readme/desktop-titel.png)

![Kapitel Heiratsalter mit Diagramm (Desktop)](Datastory/img/readme/desktop-heiratsalter.png)

![Dein Zeitraum: zwei Jahre vergleichen (Desktop)](Datastory/img/readme/desktop-zeitraum.png)

### Mobile

<p>
  <img src="Datastory/img/readme/mobile-funkt.png" alt="Szene «Und es funkt» (Mobile)" width="260">
  <img src="Datastory/img/readme/mobile-heiratsalter.png" alt="Kapitel Heiratsalter (Mobile)" width="260">
  <img src="Datastory/img/readme/mobile-zeitraum.png" alt="Dein Zeitraum (Mobile)" width="260">
</p>

## Marktstand

![Unser Marktstand](Datastory/img/readme/marktstand.jpeg)

![Plakat am Marktstand](Datastory/img/readme/marktstand-plakat.jpeg)

## Story

Die Geschichte beantwortet eine Frage: **Heiraten wir heute seltener und
halten unsere Ehen dafür länger?** Durch die Story führen die Figuren Lisa und
Stephan. Sie sind so alt, wie Frauen und Männer in der Schweiz heute im
Schnitt bei der ersten Heirat sind.

1. **Kennenlernen:** Wir heiraten heute rund sechs Jahre später als 1975.
2. **Die Frage:** «Willst du mich heiraten?» Ja, Nein oder Vielleicht. Jede
   Antwort führt zu einer Zahl: Heiraten seit 1975, Scheidungsziffer, Heiraten
   pro 1000 Einwohnende.
3. **Hochzeit:** Seit dem Höchststand Anfang der 1990er-Jahre heiraten pro
   Jahr weniger Paare, obwohl die Bevölkerung gewachsen ist.
4. **Krise:** Scheidungen erreichten ihren Höchststand und gehen seither
   leicht zurück.
5. **Wie lange?** Ehen, die geschieden werden, dauern heute länger als 1975.
6. **Ende:** Das Fazit beantwortet die Leitfrage. Danach können Lesende unter
   «Dein Zeitraum» zwei Jahre wählen und die Veränderung selbst vergleichen.

### Interaktion

- Am Computer bewegt jeder Scroll (Mausrad, Trackpad, Pfeiltasten) genau
  einen Abschnitt weiter. Der Wechsel wird in den Farben der Abschnitte
  übergeblendet.
- Nach «Und es funkt» füllt sich der Bildschirm mit Herzen, nach dem Streit
  im «Alltag» zerbrechen sie.
- Die Herzen oben rechts zeigen das aktuelle Kapitel und springen per Klick
  dorthin.
- Ja, Nein oder Vielleicht ankreuzen: Die Antwort erscheint später im Brief
  wieder.
- Diagramme mit Legenden-Knöpfen, Slider und Markierungen.
- «Dein Zeitraum» fragt `unload.php?from=2000&to=2025` neu an. Der Filter
  wird im Endpunkt zu einer `WHERE`-Bedingung.
- Auf dem Handy rastet die Seite beim Wischen bei jedem Abschnitt ein.

## Learnings

- **ETL in PHP:** Wir haben gelernt, Daten in klar getrennten Schritten zu
  verarbeiten: Extract holt nur, Transform prüft und bereinigt, Load
  speichert. So lässt sich jeder Schritt einzeln testen.
- **Mit einer echten API arbeiten:** Die PxWeb-Schnittstelle des BFS erwartet
  eine POST-Anfrage mit JSON und liefert Werte über Codes statt Namen. Wir
  mussten die Struktur der Tabellen genau lesen, bevor die Abfrage stimmte.
- **Datenbank sicher anbinden:** PDO mit Prepared Statements, Transaktionen
  und Zugangsdaten nur in einer `config.php`, die nie ins Repository kommt.
- **Fallbacks einplanen:** Ist die API nicht erreichbar, nutzt der Extract
  die lokale CSV. Ist die Datenbank nicht erreichbar, lädt das Frontend eine
  JSON-Datei mit demselben Aufbau. Die Story funktioniert so immer.
- **Storytelling mit Daten:** Zahlen allein erzählen keine Geschichte. Mit
  Figuren, Grafiken, einer Leitfrage und einem Fazit werden die Diagramme verständlich.
- **Zusammenarbeit mit Git:** regelmässig pullen, kleine Commits machen und
  absprechen, wer gerade an welcher Datei arbeitet.
- **GitHub und Webserver sind zwei getrennte Orte:** Ein Push allein bringt nichts online.

## Schwierigkeiten

- **Merge-Konflikte:** Nach längeren Pausen hatte jemand Änderungen, die
  mit dem aktualisierten Stand auf GitHub kollidierten. Gelöst haben wir es, indem wir den
  Merge abgebrochen, die alten lokalen Änderungen verworfen und neu gepullt
  haben.
- **Verschobene Dateien:** Nach dem Umbenennen des Bilderordners zeigten
  einzelne Pfade noch auf den alten Ort. Online fiel das nicht auf, weil der
  alte Ordner auf dem Server noch lag. Lokal fehlten die Bilder.
- **Deployment:** Wenn man durch verschiedene Übungen/Dateien mehrere FTP-Verbindungen eingerichtet hat, lädt man schnell
  auf den falschen Server hoch.
- **Seitenweises Scrollen:** Abschnitte, die höher als der Bildschirm sind,
  brauchten mehrere Scrolls. Da wir aber mit einem Scroll auf der nächsten Seite sein wollen, haben wir die Texte gekürzt und die Abstände auf
  niedrigen Bildschirmen verkleinert.
- **Validierung:** Der W3C-CSS-Validator kennt Container Queries (`cqw`) noch
  nicht. Wir haben den Zettel deshalb auf `em` umgebaut, die Zettelbreite
  misst `js/zettel.js`.

## Benutzte Ressourcen

- **Daten:** Bundesamt für Statistik (BFS), STAT-TAB: Heiraten und
  Heiratshäufigkeit (px-x-0102020202_110), Scheidungen und
  Scheidungshäufigkeit (px-x-0102020203_110), Statistik der natürlichen
  Bevölkerungsbewegung (BEVNAT).
- **Grafiken von Lisa und Stephan:** KI-Generiert mit ChatGPT
- **Diagramme:** [Chart.js 4.5.1](https://www.chartjs.org/), eingebunden über
  jsDelivr.
- **Schriften:** MonteCarlo und Montserrat (Google Fonts, SIL Open Font
  License), lokal im Ordner `Datastory/fonts/`.
- **Studie zur Ehedauer:** Wolfinger, Institute for Family Studies (2015).
- **Werkzeuge:** PhpStorm, GitHub und GitHub Desktop, Hostpoint
  (Webhosting, MySQL, phpMyAdmin), Figma.
- **Kursunterlagen:** Unterlagen und Beispiele aus IM3 (FHGR).
- **KI-Werkzeuge:** Claude (Anthropic) Backend: Unterstützung beim Schreiben und Überarbeiten des PHP-Codes und Testen von
    Fehlerfällen. Frontend: für Fehlersuche, Git-Fragen, Aufräumen
  des CSS, Überblend- und Herzeffekte sowie Textentwürfe.

## Einrichtung

### 1. Datenbankzugang

Im Ordner `Datastory` die Vorlage `config.template.php` kopieren und die Kopie
`config.php` nennen. Darin die echten Zugangsdaten eintragen. `config.php`
steht in `.gitignore` und kommt nie ins Repository.

### 2. Tabellen anlegen

Den Inhalt von `Datastory/etl/ehen_scheidungen.sql` in phpMyAdmin im Reiter
«SQL» ausführen.

### 3. Daten laden

Von Hand im Browser:

```text
https://im3-datastory.umugosit.myhostpoint.ch/Datastory/etl/load.php
```

Ist in `config.php` ein `$etlKey` gesetzt, braucht der Aufruf den Schlüssel:
`load.php?key=...`. Die Ausgabe meldet die geschriebenen Jahre und zeigt zur
Kontrolle die Werte direkt aus der Datenbank.

### 4. Automatisch aktualisieren (Cronjob)

Im Hostpoint Control Panel unter «Cron Jobs» einen Job anlegen, der
`etl/load.php` regelmässig mit PHP ausführt, zum Beispiel einmal pro Monat.
Das BFS aktualisiert die Jahreswerte einmal jährlich. Der Cronjob läuft
direkt auf dem Server und braucht keinen Schlüssel.

### 5. Story öffnen

```text
https://im3-datastory.umugosit.myhostpoint.ch/Datastory/index.php
```

## Lokal zeigen

Zum schnellen Zeigen ohne Datenbank:

```bash
cd Datastory
php -S localhost:8000
```

Danach `http://localhost:8000` öffnen. Wenn Datenbank oder `config.php` fehlen,
lädt JavaScript automatisch `data/story-summary.json`.

## Der Datenfluss

### Extract

`etl/extract.php` fragt die zwei BFS-Tabellen live über die PxWeb-API ab
(POST-Anfrage mit cURL, Antwort als JSON). Es holt nur die benötigten
Indikatoren und führt beide Tabellen nach Jahr zusammen. Nach jedem
erfolgreichen Abruf aktualisiert es die lokale Kopie
`data/raw/ehen-scheidungen.csv`. Ist die API nicht erreichbar, liest es diese
CSV als Rückfallebene.

### Transform

`etl/transform.php` übernimmt das Array aus Extract und:

- prüft jeden Wert auf einen plausiblen Bereich (z. B. Alter 15 bis 70),
- verwirft Zeilen ohne Zahlwert (leer, «...», «X»),
- wandelt Werte in Ganz- oder Dezimalzahlen um,
- entfernt doppelte Jahre,
- sortiert nach Jahr,
- protokolliert Prüfwerte (Quelle API oder CSV, gelesene, ungültige und
  doppelte Zeilen).

Ergebnis: eine bereinigte Zeile pro Jahr von 1975 bis 2025.

### Load

`etl/load.php` ruft den Transform auf, verbindet sich mit PDO und schreibt:

- eine Zeile pro Jahr nach `yearly_stats`,
- die Prüfwerte nach `etl_audit`.

Der Load läuft in einer Transaktion. Bei einem Fehler wird nichts teilweise
gespeichert.

### Unload

`unload.php` liest die Jahreswerte mit `SELECT`, berechnet Kennzahlen wie
Höchststände und Veränderungen seit 1975 und liefert JSON. Optional filtern
`?from=` und `?to=` bereits in der Datenbank (Prepared Statement).

### Frontend

`script.js` fragt zuerst `unload.php` an. Wenn der Endpunkt nicht erreichbar
ist, lädt es die Fallback-Datei. Danach schreiben die Module im Ordner `js/`
die Zahlen in den Text und erstellen sechs Diagramme mit Chart.js.

## Datenvertrag

Endpunkt und Fallback liefern dieselbe Form:

```json
{
  "meta": {},
  "audit": {
    "source_rows": 51,
    "duplicate_rows_removed": 0
  },
  "summary": {},
  "years": [],
  "marriages": {},
  "divorces": {},
  "age": {},
  "duration": []
}
```

## Datenmodell

| Tabelle | Eine Zeile bedeutet |
| --- | --- |
| `yearly_stats` | ein Jahr, Schweiz gesamt: Heiraten, Heiratsalter, Scheidungen, Ehedauer |
| `etl_audit` | ein Prüfwert aus dem Transform |

## Was die Daten nicht sagen

Die Ehedauer zählt nur Ehen, die mit einer Scheidung enden. Ehen, die bis zum
Tod halten, fehlen darin. Seit dem 1. Juli 2022 zählen auch
gleichgeschlechtliche Ehen und umgewandelte eingetragene Partnerschaften mit.
Die Jahreswerte gelten für die ganze Schweiz und sagen nichts über einzelne
Paare, Regionen oder Gründe einer Scheidung.

## Dateien

Alle Pfade im Ordner `Datastory/`.

| Datei | Rolle |
| --- | --- |
| `etl/extract.php` | BFS-API abfragen (Rückfall: CSV) und Roharray zurückgeben |
| `etl/transform.php` | prüfen, umwandeln und bereinigen |
| `etl/ehen_scheidungen.sql` | zwei MySQL-Tabellen anlegen |
| `etl/load.php` | Transform aufrufen und mit PDO laden |
| `data/raw/ehen-scheidungen.csv` | lokale Kopie der BFS-Werte (Rückfallebene) |
| `config.template.php` | Vorlage für `config.php` ohne echte Zugangsdaten |
| `unload.php` | Datenbank auslesen und JSON liefern |
| `data/story-summary.json` | gleicher Datenvertrag als Fallback |
| `index.php` | Story, Figuren und Canvas-Elemente |
| `script.js` | Einstieg, lädt die Module in `js/` |
| `js/*.js` | Daten, Zahlen, Diagramme, Navigation, Seitenwechsel, Antwort |
| `style.css` | responsives Erscheinungsbild |
