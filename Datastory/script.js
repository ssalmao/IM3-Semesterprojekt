/**
 * Einstiegspunkt der Datastory.
 *
 * Ablauf: Seite vorbereiten (Einblenden, Kapitelanzeige, Brief, Seiten-Scrollen),
 * dann die Daten von unload.php laden, Zahlen in den Text schreiben und die
 * Diagramme erstellen. Die Logik steht in den Modulen im Ordner js/.
 */
import { initReveal } from './js/reveal.js'; // Abschnitte beim Scrollen einblenden
import { initChapterNav } from './js/chapter-nav.js'; // Kapitelanzeige mit Herzen oben rechts
import { initAnswer } from './js/answer.js'; // Umschlag öffnen, Ja/Nein/Vielleicht speichern
import { initZettel } from './js/zettel.js'; // Zettel-Grössen an die Zettelbreite anpassen
import { initPaging } from './js/paging.js'; // Am Computer immer einen Abschnitt weiter scrollen
import { initSlider } from './js/slider.js'; // Pfeile ‹ › zwischen zwei Diagrammen
import { loadStoryData } from './js/data.js'; // Daten aus unload.php laden (sonst Ersatzdatei)
import { renderStoryNumbers, initCountUp } from './js/story-numbers.js'; // Zahlen in den Text, Hochzählen
import { applyChartDefaults } from './js/chart-theme.js'; // Farben, Schrift und Achsen der Diagramme
import { initCharts } from './js/charts.js'; // Alle sechs Diagramme erstellen
import { initPeriodExplorer } from './js/period-explorer.js'; // «Dein Zeitraum»: zwei Jahre wählen, unload.php?from=&to=

// Beim Neuladen immer beim Umschlag starten. Sonst springt der Browser an die
// letzte Position zurück, und mit dem Einrasten (scroll-snap) wirkt es auf dem
// Handy, als fehlten die ersten Abschnitte.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (!location.hash) window.scrollTo(0, 0);

initReveal();
initChapterNav();
initAnswer();
initZettel();
initPaging();

const { data, source } = await loadStoryData();
document.querySelector('#status').textContent = `Daten aus der ${source}.`;

renderStoryNumbers(data);
initCountUp();

// Diagramme erst zeichnen, wenn die Schrift geladen ist (sonst falsche Textbreiten)
await document.fonts.ready;
applyChartDefaults();
document.querySelectorAll('.slider').forEach(initSlider);
initCharts(data);
initPeriodExplorer(data);
