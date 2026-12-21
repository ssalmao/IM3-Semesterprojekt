/**
 * Die sechs Diagramme der Story. Jedes wird erst erstellt, wenn es ins Bild
 * kommt, damit die Animation dann startet, wenn man sie auch sieht.
 */
import { COLORS, AXIS, TOOLTIP } from './chart-theme.js';
import {
  markersPlugin,
  valueLabelsPlugin,
  progressiveLineAnimation,
  replayAnimation,
  BAR_ANIMATION,
} from './chart-plugins.js';
import { formatNumber, everyTenYears } from './utils.js';

/* --------------------------------------------------------------------------
   Erklärungen und Markierungen
   -------------------------------------------------------------------------- */

// Erklärungen im Tooltip: Jahr → Textzeilen
const MARRIAGE_NOTES = {
  2020: ['Corona-Pandemie: Viele Hochzeiten', 'wurden verschoben.'],
  2022: [
    'Nachholeffekt: Verschobene Hochzeiten',
    'wurden gefeiert. Neu mitgezählt:',
    'gleichgeschlechtliche Ehen (Ehe für alle)',
    'und umgewandelte Partnerschaften.',
  ],
};

const DIVORCE_NOTES = {
  1999: [
    'Letztes Jahr nach altem Recht:',
    'Viele Paare liessen sich noch',
    'vor der Gesetzesänderung scheiden.',
  ],
  2000: ['Neues Scheidungsrecht ab 1. Januar:', 'Die neuen Verfahren dauerten', 'zuerst länger.'],
};

// Sichtbare Markierungen im Diagramm (Texte aus Figma)
const MARRIAGE_MARKERS = [
  { year: 2020, text: '2020: Corona, Hochzeiten verschoben', position: 'below', align: 'left' },
  { year: 2022, text: '2022: Nachholeffekt und Ehe für alle', position: 'above', align: 'left' },
];

const DIVORCE_MARKERS = [
  { year: 1999, text: '1999: letztes Jahr altes Recht', position: 'above', align: 'left' },
  { year: 2000, text: '2000: neues Recht', position: 'below' },
];

/** Höchststand als Markierung, z. B. «1991: Höchststand 47'567» */
function peakMarker(peak) {
  return {
    year: peak.year,
    text: `${peak.year}: Höchststand ${formatNumber(peak.value)}`,
    position: 'above',
  };
}

/**
 * Markierungen zusätzlich als Liste unter dem Diagramm. Sichtbar nur auf
 * Geräten ohne Hover (siehe .marker-liste in style.css), am Computer
 * erscheinen die Texte beim Hover im Diagramm.
 */
function renderMarkerList(canvas, markers) {
  const chartBox = canvas.closest('.chart-box');
  const alreadyThere = chartBox?.nextElementSibling?.classList.contains('marker-liste');
  if (!chartBox || markers.length === 0 || alreadyThere) return;

  const list = document.createElement('ul');
  list.className = 'marker-liste';
  [...markers]
    .sort((a, b) => a.year - b.year)
    .forEach(({ text }) => {
      const item = document.createElement('li');
      item.textContent = text;
      list.append(item);
    });
  chartBox.after(list);
}

/* --------------------------------------------------------------------------
   Diagrammtypen
   -------------------------------------------------------------------------- */

/**
 * Liniendiagramm über alle Jahre.
 * unit: Text für den Tooltip, notes: Erklärungen im Tooltip,
 * markers: Markierungen im Diagramm
 */
function createLineChart({ canvasId, years, values, unit, notes = {}, markers = [] }) {
  const canvas = document.getElementById(canvasId);
  const isMarkerYear = (index) => markers.some((marker) => marker.year === years[index]);

  const chart = new Chart(canvas, {
    type: 'line',
    plugins: [markersPlugin],
    data: {
      labels: years,
      datasets: [
        {
          label: unit,
          data: values,
          borderColor: COLORS.red,
          borderWidth: 2.5,
          tension: 0,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointBackgroundColor: COLORS.red,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: progressiveLineAnimation(values.length),
      interaction: { mode: 'index', intersect: false },
      layout: { padding: { top: 40 } }, // Platz für Labels über dem höchsten Punkt
      plugins: {
        legend: { display: false },
        tooltip: {
          ...TOOLTIP,
          // Bei markierten Jahren zeigt das Label die Erklärung, darum dort kein Tooltip
          filter: (item) => !isMarkerYear(item.dataIndex),
          callbacks: {
            label: (item) => `${formatNumber(item.raw)} ${unit}`,
            footer: (items) => (items.length ? notes[years[items[0].dataIndex]] : null) ?? [],
          },
        },
      },
      scales: {
        x: {
          ...AXIS,
          grid: { display: false },
          ticks: {
            ...AXIS.ticks,
            autoSkip: false,
            maxRotation: 0,
            // Breit: alle zehn Jahre ab dem ersten Jahr, schmal: alle zwanzig.
            // «function» statt Pfeil, weil this.chart das Diagramm liefert.
            callback(value, index) {
              const step = this.chart.width < 500 ? 20 : 10;
              return (years[index] - years[0]) % step === 0 ? years[index] : '';
            },
          },
        },
        y: {
          ...AXIS,
          beginAtZero: true,
          ticks: { ...AXIS.ticks, maxTicksLimit: 6, callback: (value) => formatNumber(value) },
        },
      },
    },
  });

  chart.$markers = markers;
  renderMarkerList(canvas, markers);
  chart.draw(); // neu zeichnen, damit die Markierungen sicher dabei sind
  return chart;
}

/**
 * Legenden-Knöpfe blenden Datenreihen ein und aus.
 * Auf dem Handy ist immer genau eine Reihe sichtbar (sonst werden die Balken
 * zu schmal und die Werte überlappen), am Computer können beide sichtbar sein.
 */
function initSeriesToggle(chart, legend) {
  if (!legend) return;
  const buttons = legend.querySelectorAll('.legend-button');
  const isNarrow = window.matchMedia('(max-width: 800px)');

  function show(visibleIndexes) {
    chart.data.datasets.forEach((_, index) => {
      chart.setDatasetVisibility(index, visibleIndexes.includes(index));
    });
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', visibleIndexes.includes(Number(button.dataset.series)));
    });
    chart.update();
  }

  const initialIndexes = () => (isNarrow.matches ? [0] : [0, 1]);
  const visibleIndexes = () =>
    [...buttons]
      .filter((button) => button.getAttribute('aria-pressed') === 'true')
      .map((button) => Number(button.dataset.series));

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.series);
      if (isNarrow.matches) {
        show([index]);
        return;
      }
      // Computer: umschalten, aber mindestens eine Reihe bleibt sichtbar
      const current = visibleIndexes();
      const next = current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index];
      if (next.length > 0) show(next);
    });
  });

  isNarrow.addEventListener('change', () => show(initialIndexes()));
  show(initialIndexes());
}

/** Gruppierte Balken: Alter bei der ersten Heirat, Männer und Frauen alle zehn Jahre */
function createAgeChart(data) {
  const bar = (label, values, color) => ({
    label,
    data: everyTenYears(values, data.years),
    backgroundColor: color,
    borderRadius: { topLeft: 4, topRight: 4 },
    categoryPercentage: 0.8,
    barPercentage: 0.95,
  });

  const chart = new Chart(document.getElementById('age-chart'), {
    type: 'bar',
    plugins: [valueLabelsPlugin],
    data: {
      labels: everyTenYears(data.years, data.years),
      datasets: [
        bar(data.meta.series_labels.men, data.age.men, COLORS.brown),
        bar(data.meta.series_labels.women, data.age.women, COLORS.coral),
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: BAR_ANIMATION,
      layout: { padding: { top: 24 } }, // Platz für die Werte über den Balken
      plugins: {
        legend: { display: false }, // Legende steht im HTML (wie im Figma)
        tooltip: {
          ...TOOLTIP,
          callbacks: {
            label: (item) => `${item.dataset.label}: ${formatNumber(item.raw)} Jahre`,
          },
        },
      },
      scales: {
        x: { ...AXIS, grid: { display: false }, ticks: { ...AXIS.ticks, font: { weight: 700 } } },
        y: { ...AXIS, beginAtZero: true, ticks: { ...AXIS.ticks, stepSize: 10 } },
      },
    },
  });

  initSeriesToggle(chart, document.getElementById('age-legend'));
  return chart;
}

/**
 * Horizontale Balken: durchschnittliche Ehedauer bis zur Scheidung, alle zehn
 * Jahre. Das letzte Jahr ist farblich hervorgehoben.
 */
function createDurationChart(data) {
  const values = everyTenYears(data.duration, data.years);
  const lastIndex = values.length - 1;

  const chart = new Chart(document.getElementById('duration-chart'), {
    type: 'bar',
    plugins: [valueLabelsPlugin],
    data: {
      labels: everyTenYears(data.years, data.years),
      datasets: [
        {
          label: 'Ehedauer bis zur Scheidung',
          data: values,
          backgroundColor: values.map((_, index) =>
            index === lastIndex ? COLORS.coral : COLORS.brown,
          ),
          borderRadius: 4,
          barPercentage: 0.55,
          categoryPercentage: 1,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: BAR_ANIMATION,
      layout: { padding: { right: 50 } }, // Platz für «15,8 J.»
      plugins: {
        legend: { display: false },
        tooltip: {
          ...TOOLTIP,
          callbacks: { label: (item) => `${formatNumber(item.raw)} Jahre` },
        },
      },
      scales: {
        x: { ...AXIS, beginAtZero: true, max: 20, ticks: { ...AXIS.ticks, stepSize: 5 } },
        y: { ...AXIS, grid: { display: false }, ticks: { ...AXIS.ticks, font: { weight: 700 } } },
      },
    },
  });

  chart.$unit = ' J.';
  chart.draw();
  return chart;
}

/* --------------------------------------------------------------------------
   Start
   -------------------------------------------------------------------------- */

/**
 * Erstellt ein Diagramm erst, wenn sein Canvas ins Bild kommt.
 * Chart.js passt die Grösse kurz nach dem Erstellen nochmals an und springt
 * dabei ans Ende der Animation. Darum: kurz unsichtbar erstellen, dann die
 * Animation von vorne abspielen.
 */
function createWhenVisible(canvasId, createChart) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();

      canvas.style.visibility = 'hidden';
      const chart = createChart();
      setTimeout(() => {
        canvas.style.visibility = '';
        replayAnimation(chart);
      }, 120);
    },
    { threshold: 0.3 },
  );

  observer.observe(canvas);
}

/** Beim Wechsel der Slide baut sich das Diagramm neu auf (Ereignis aus slider.js) */
function replayOnSlideChange() {
  document.querySelectorAll('.slider').forEach((slider) => {
    slider.addEventListener('slidechange', (event) => {
      const canvas = event.detail.slide.querySelector('canvas');
      replayAnimation(canvas && Chart.getChart(canvas));
    });
  });
}

/** Erstellt alle Diagramme der Story */
export function initCharts(data) {
  const { years, summary } = data;

  replayOnSlideChange();

  createWhenVisible('age-chart', () => createAgeChart(data));
  createWhenVisible('duration-chart', () => createDurationChart(data));

  createWhenVisible('marriages-chart', () =>
    createLineChart({
      canvasId: 'marriages-chart',
      years,
      values: data.marriages.total,
      unit: 'Heiraten',
      notes: MARRIAGE_NOTES,
      markers: [peakMarker(summary.peak_marriages), ...MARRIAGE_MARKERS],
    }),
  );

  createWhenVisible('marriages-rate-chart', () =>
    createLineChart({
      canvasId: 'marriages-rate-chart',
      years,
      values: data.marriages.per_1000,
      unit: 'Heiraten pro 1000 Einwohner',
      notes: MARRIAGE_NOTES,
      markers: MARRIAGE_MARKERS,
    }),
  );

  createWhenVisible('divorces-chart', () =>
    createLineChart({
      canvasId: 'divorces-chart',
      years,
      values: data.divorces.total,
      unit: 'Scheidungen',
      notes: DIVORCE_NOTES,
      markers: [...DIVORCE_MARKERS, peakMarker(summary.peak_divorces)],
    }),
  );

  createWhenVisible('divorces-rate-chart', () =>
    createLineChart({
      canvasId: 'divorces-rate-chart',
      years,
      values: data.divorces.per_1000,
      unit: 'Scheidungen pro 1000 Einwohner',
      notes: DIVORCE_NOTES,
      markers: DIVORCE_MARKERS,
    }),
  );
}
