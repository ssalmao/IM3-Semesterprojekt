/**
 * Daten laden: zuerst aus der Datenbank (unload.php), bei einem Fehler aus der
 * Ersatzdatei. Die Ersatzdatei dient der lokalen Vorführung oder einem
 * vorübergehenden Datenbankausfall und hat denselben Aufbau.
 */
const ENDPOINT = 'unload.php';
const FALLBACK_URL = 'data/story-summary.json';

/** Lädt JSON und wirft einen Fehler bei HTTP-Fehler oder Fehlermeldung im JSON */
async function loadJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`${url} antwortet mit Status ${response.status}`);
  }

  const json = await response.json();

  if (json.error) {
    throw new Error(json.error);
  }

  return json;
}

/**
 * Liefert { data, source }. source sagt, woher die Daten stammen
 * (wird im Footer angezeigt).
 */
export async function loadStoryData() {
  try {
    return { data: await loadJson(ENDPOINT), source: 'Datenbank' };
  } catch (error) {
    console.warn('Endpunkt nicht erreichbar, nutze Ersatzdatei:', error.message);
    return { data: await loadJson(FALLBACK_URL), source: 'Fallback-Datei' };
  }
}
