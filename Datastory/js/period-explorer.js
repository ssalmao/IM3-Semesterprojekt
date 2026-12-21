/**
 * «Dein Zeitraum»: Die Lesenden wählen zwei Jahre. Die Seite fragt dann
 * unload.php?from=…&to=… ab und zeigt für diesen Zeitraum die Veränderung
 * der Kennzahlen und ein kleines Liniendiagramm.
 *
 * Antwortet der Endpunkt nicht, werden die bereits geladenen Daten im Browser
 * auf den Zeitraum gefiltert (gleicher Aufbau wie die Antwort von unload.php).
 */
import { formatNumber } from './utils.js';
import { COLORS, AXIS, TOOLTIP } from './chart-theme.js';

const ENDPOINT = 'unload.php';
const DEFAULT_FROM = 2000;

/** Lädt den Zeitraum aus der Datenbank */
async function loadPeriod(from, to, signal) {
  const response = await fetch(`${ENDPOINT}?from=${from}&to=${to}`, { signal });
  if (!response.ok) throw new Error(`Status ${response.status}`);
  const json = await response.json();
  if (json.error) throw new Error(json.error);
  return json;
}

/** Ersatz ohne Datenbank: die geladenen Daten auf den Zeitraum zuschneiden */
function slicePeriod(data, from, to) {
  const start = data.years.indexOf(from);
  const end = data.years.indexOf(to) + 1;
  const cut = (values) => values.slice(start, end);
  return {
    years: cut(data.years),
    marriages: { total: cut(data.marriages.total) },
    divorces: { total: cut(data.divorces.total) },
    age: { men: cut(data.age.men), women: cut(data.age.women) },
    duration: cut(data.duration),
  };
}

/** Veränderung in Prozent, z. B. «−10 %» */
function percentChange(first, last) {
  const change = Math.round(((last - first) / first) * 100);
  return `${change > 0 ? '+' : change < 0 ? '−' : '±'}${formatNumber(Math.abs(change))} %`;
}

/** Veränderung in Jahren, z. B. «+2,8 Jahre» */
function yearChange(first, last) {
  const change = Math.round((last - first) * 10) / 10;
  const sign = change > 0 ? '+' : change < 0 ? '−' : '±';
  return `${sign}${formatNumber(Math.abs(change))} Jahre`;
}

/** Schreibt «Wert von → Wert bis» und die Veränderung in eine Kachel */
function fillTile(name, values, format, change) {
  const tile = document.querySelector(`[data-zeitraum="${name}"]`);
  const first = values[0];
  const last = values[values.length - 1];
  const single = values.length === 1;

  tile.querySelector('.zeitraum-werte').textContent = single
    ? format(first)
    : `${format(first)} → ${format(last)}`;
  tile.querySelector('.zeitraum-veraenderung').textContent = single ? '' : change(first, last);
}

function createPeriodChart(canvas) {
  const line = (label, color) => ({
    label,
    data: [],
    borderColor: color,
    backgroundColor: color,
    borderWidth: 2.5,
    pointRadius: 0,
    pointHoverRadius: 5,
  });

  return new Chart(canvas, {
    type: 'line',
    data: { labels: [], datasets: [line('Heiraten', COLORS.red), line('Scheidungen', COLORS.coral)] },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false }, // Legende steht als HTML über dem Diagramm
        tooltip: {
          ...TOOLTIP,
          displayColors: true,
          callbacks: { label: (item) => `${item.dataset.label}: ${formatNumber(item.raw)}` },
        },
      },
      scales: {
        x: {
          ...AXIS,
          grid: { display: false },
          ticks: { ...AXIS.ticks, maxRotation: 0, autoSkipPadding: 16 },
        },
        y: {
          ...AXIS,
          beginAtZero: true,
          ticks: { ...AXIS.ticks, maxTicksLimit: 5, callback: (value) => formatNumber(value) },
        },
      },
    },
  });
}

/**
 * Baut die Auswahl auf und zeigt den ersten Zeitraum.
 * data: vollständige Daten aus loadStoryData (für Jahresliste und Ersatz).
 */
export function initPeriodExplorer(data) {
  const form = document.getElementById('zeitraum-form');
  if (!form) return;

  const fromSelect = document.getElementById('zeitraum-von');
  const toSelect = document.getElementById('zeitraum-bis');
  const status = document.getElementById('zeitraum-status');
  const canvas = document.getElementById('zeitraum-chart');
  const firstYear = data.years[0];
  const lastYear = data.years[data.years.length - 1];

  // Jahre in beide Auswahllisten schreiben
  for (const select of [fromSelect, toSelect]) {
    select.replaceChildren(...data.years.map((year) => new Option(year, year)));
  }
  fromSelect.value = data.years.includes(DEFAULT_FROM) ? DEFAULT_FROM : firstYear;
  toSelect.value = lastYear;

  let chart = null;
  let controller = null;

  async function update(changed) {
    let from = Number(fromSelect.value);
    let to = Number(toSelect.value);

    // «Von» darf nicht nach «Bis» liegen: die andere Liste nachziehen
    if (from > to) {
      if (changed === fromSelect) toSelect.value = to = from;
      else fromSelect.value = from = to;
    }

    // Eine ältere, noch laufende Abfrage abbrechen
    controller?.abort();
    controller = new AbortController();

    let period;
    let source = 'der Datenbank';
    try {
      period = await loadPeriod(from, to, controller.signal);
    } catch (error) {
      if (error.name === 'AbortError') return;
      period = slicePeriod(data, from, to);
      source = 'den bereits geladenen Daten';
    }

    fillTile('heiraten', period.marriages.total, formatNumber, percentChange);
    fillTile('scheidungen', period.divorces.total, formatNumber, percentChange);
    fillTile('alter-frauen', period.age.women, formatNumber, yearChange);
    fillTile('alter-maenner', period.age.men, formatNumber, yearChange);
    fillTile('dauer', period.duration, formatNumber, yearChange);

    const count = period.years.length;
    const span = from === to ? `${from}` : `${from} bis ${to}`;
    status.textContent = `${span} · ${count} ${count === 1 ? 'Jahr' : 'Jahre'} · Quelle: BFS, BEVNAT · aus ${source}`;

    // Diagramm erst beim ersten Mal erstellen, danach nur die Daten tauschen
    chart ??= createPeriodChart(canvas);
    chart.data.labels = period.years;
    chart.data.datasets[0].data = period.marriages.total;
    chart.data.datasets[1].data = period.divorces.total;
    chart.update();
  }

  fromSelect.addEventListener('change', () => update(fromSelect));
  toSelect.addEventListener('change', () => update(toSelect));
  form.addEventListener('submit', (event) => event.preventDefault());

  // Erst abfragen, wenn der Abschnitt in die Nähe kommt
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      update(null);
    },
    { rootMargin: '200px 0px' },
  );
  observer.observe(form.closest('section'));
}
