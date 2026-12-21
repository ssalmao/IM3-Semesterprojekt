<?php
/**
 * Vorlage für config.php (Datenbankzugang).
 *
 * 1. Diese Datei kopieren und die Kopie config.php nennen
 *    (im selben Ordner wie unload.php).
 * 2. Die Platzhalter durch die echten Zugangsdaten ersetzen.
 *
 * config.php steht in .gitignore und kommt nie ins Repository.
 * Diese Vorlage enthält bewusst keine echten Daten.
 */

declare(strict_types=1);

$host = 'localhost';          // Datenbank-Server (bei Hostpoint meist localhost)
$dbname = 'DATENBANKNAME';    // Name der Datenbank
$username = 'BENUTZERNAME';   // Datenbank-User
$password = 'PASSWORT';       // Passwort des Datenbank-Users

$dsn = "mysql:host={$host};dbname={$dbname};charset=utf8mb4";

$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,            // Fehler als Exception
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,       // Zeilen als Arrays mit Spaltennamen
    PDO::ATTR_EMULATE_PREPARES => false,                    // echte Prepared Statements
];

// Optional: Schlüssel für etl/load.php. Ist er gesetzt, lässt sich der Load
// im Browser nur mit load.php?key=... starten. Der Cronjob braucht ihn nicht.
// $etlKey = 'EIN-LANGER-ZUFAELLIGER-TEXT';
