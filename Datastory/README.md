# Bis dass der Tod uns scheidet?

Eine Data Story über Ehe und Scheidung in der Schweiz für das Modul IM3.
Jahreswerte des Bundesamts für Statistik (BFS) von 1975 bis 2025 durchlaufen
die vollständige Kurskette:

```text
CSV → Extract → Transform → Load → MySQL → Unload/JSON → Chart.js
```

Die Geschichte beantwortet eine Frage: **Heiraten wir heute seltener und
halten unsere Ehen dafür länger?** Durch die Story führen die Figuren Lisa und
Stephan. Sie sind so alt, wie Frauen und Männer in der Schweiz heute im
Schnitt bei der ersten Heirat sind.

## Kurzbeschreibung

«Bis dass der Tod uns scheidet?» ist eine scrollbare Data Story über Ehe und
Scheidung in der Schweiz. Sie geht der Frage nach: Heiraten wir heute seltener
und halten unsere Ehen dafür länger? Die Figuren Lisa und Stephan führen durch
Kennenlernen, Antrag, Hochzeit, Krise und Trennung. Diagramme zeigen
Heiratsalter, Heiraten, Scheidungen und Ehedauer von 1975 bis 2025. Die Daten
stammen vom BFS (BEVNAT), werden per ETL in eine MySQL-Datenbank geladen und
über `unload.php` als JSON an Chart.js geliefert.

## Story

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

Der Zeitraumvergleich fragt JavaScript `unload.php?from=2000&to=2025` neu an.
Der Filter wird im Endpunkt zu einer `WHERE`-Bedingung.

### 1. Datenbankzugang

Im Ordner `Datastory` eine `config.php` anlegen. Sie stellt `$dsn`,
`$username`, `$password` und `$options` für PDO bereit.

### 2. Tabellen anlegen

Den Inhalt von `etl/ehen_scheidungen.sql` in phpMyAdmin im Reiter «SQL»
ausführen.

### 3. Daten laden

Auf dem Webserver einmal von Hand aufrufen:

```text
https://im3-datastory.umugosit.myhostpoint.ch/Datastory/etl/load.php
```

Die Ausgabe meldet die geschriebenen Jahre und Prüfwerte und zeigt zur
Kontrolle die Werte direkt aus der Datenbank.

### 4. Story öffnen

```text
https://im3-datastory.umugosit.myhostpoint.ch/Datastory/index.php
```

`index.php` lädt über `script.js` den JSON-Endpunkt `unload.php`.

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

`etl/extract.php` liest `data/raw/ehen-scheidungen.csv` mit `fgetcsv()`. Es
prüft die Kopfzeile, entfernt ein allfälliges BOM von Excel und gibt die
Rohzeilen als PHP-Array zurück.

### Transform

`etl/transform.php` übernimmt das Array aus Extract und:

- prüft jeden Wert auf einen plausiblen Bereich (z. B. Alter 15 bis 70),
- verwirft Zeilen ohne Zahlwert (leer, «...», «X»),
- wandelt Werte in Ganz- oder Dezimalzahlen um,
- entfernt doppelte Jahre,
- sortiert nach Jahr.

Ergebnis: eine bereinigte Zeile pro Jahr von 1975 bis 2025.

### Load

`etl/load.php` ruft den Transform auf, verbindet sich mit PDO und schreibt:

- eine Zeile pro Jahr nach `yearly_stats`,
- fünf Prüfwerte nach `etl_audit`.

Der Load läuft in einer Transaktion. Bei einem Fehler wird nichts teilweise
gespeichert.

### Unload

`unload.php` liest die Jahreswerte mit `SELECT`, berechnet Kennzahlen wie
Höchststände und Veränderungen seit 1975 und liefert JSON. Optional filtern
`?from=` und `?to=` bereits in der Datenbank.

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
Tod halten, fehlen darin. Seit dem 1. Juli 2022 zählen auch gleichgeschlechtliche
Ehen und umgewandelte eingetragene Partnerschaften mit. Die Jahreswerte gelten
für die ganze Schweiz und sagen nichts über einzelne Paare, Regionen oder
Gründe einer Scheidung.

## Dateien

| Datei                        | Rolle |
|------------------------------| --- |
| `data/raw/ehen-scheidungen.csv` | Quelldatei mit BFS-Jahreswerten |
| `etl/extract.php`            | CSV lesen und Roharray zurückgeben |
| `etl/transform.php`          | prüfen, umwandeln und bereinigen |
| `etl/ehen_scheidungen.sql`   | zwei MySQL-Tabellen anlegen |
| `etl/load.php`               | Transform aufrufen und mit PDO laden |
| `unload.php`                 | Datenbank auslesen und JSON liefern |
| `data/story-summary.json`    | gleicher Datenvertrag als Fallback |
| `index.php`                  | Story, Figuren und Canvas-Elemente |
| `script.js`                  | Einstieg, lädt die Module in `js/` |
| `js/*.js`                    | Daten, Zahlen, Diagramme, Navigation, Antwort |
| `style.css`                  | responsives Erscheinungsbild |

Quelle: BFS, STAT-TAB px-x-0102020202_110 (Heiraten) und
px-x-0102020203_110 (Scheidungen). Die Seite verwendet Chart.js 4.5.1 über
jsDelivr.
