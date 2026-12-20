import { initSlider } from './slider.js';
import { initReveal } from './reveal.js';
import { initOrientierung } from './orientierung.js';
import { initAntwort } from './antwort.js';

initReveal();
initOrientierung();
initAntwort();

/* Primäre Datenquelle auf derselben Domain und stabile Ersatzquelle für eine
lokale Demonstration oder einen vorübergehenden Datenbankausfall. */
const ENDPOINT = 'unload.php';
const FALLBACK_DATA = 'data/story-summary.json';

async function loadJson(url) {
  const response = await fetch (url);

  if (!response.ok) {
    throw new Error(`${url} antwortet mit Status ${response.status}`);
  }

  const data = await response.json();

  if (data.error){
    throw new Error(data.error);
  }

  return data;
}

async function loadData() {
  try {
    const data = await loadJson(ENDPOINT);
    return { data, source: 'Datenbank' };
  } catch (error) {
    console.warn('Endpunkt nicht erreichbar, nutze Fallback:', error.message);
    const data = await loadJson(FALLBACK_DATA);
    return { data, source: 'Fallback-Datei' };
  }
}

const statusText = document.querySelector('#status');

const { data, source } = await loadData();

console.log(data);
statusText.textContent = `Daten aus der ${source}.`;

//* Wandelt Zahlen in Schweizer Schreibweise um: 47'600 und (wie im Figma) 26,6.
// de-CH schreibt Dezimalstellen mit Punkt, darum wird der Punkt durch ein Komma ersetzt.
const swissFormat = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 1 });
const number = {
  format: (value) => swissFormat.format(value).replace('.', ','),
};

function setText(id, value) {
  const element = document.getElementById(id);
  // Fehlt ein Element (z. B. Text geändert), wird es übersprungen,
  // statt dass das ganze Script abbricht.
  if (element) element.textContent = value;
}

/** Wie setText, aber die Zahl zählt beim Einblenden hoch (siehe initCountUp) */
function setCount(id, value) {
  const element = document.getElementById(id);
  if (!element) return;
  element.dataset.count = value;
  element.textContent = number.format(value);
}

//* Rundet auf Hunderter, z. B. 47'612 → 47'600 (wie im Figma)
function roundHundreds(value) {
  return Math.round(value / 100) * 100;
}

function everyTenYears(values) {
  return values.filter((_, index) => data.years[index] % 10 === 5);
}

// Alter der beiden Figuren in der Geschichte (Kapitel 1)
const AGE_LISA = 30;
const AGE_STEPHAN = 32;

/**
 * Altersachse in 1.7: setzt zwei Punkte (damals / heute) auf eine Skala
 * von ACHSE_MIN bis ACHSE_MAX Jahren. CSS liest --von und --bis (in %).
 */
const ACHSE_MIN = 20;
const ACHSE_MAX = 35;

function renderAltersachse(id, damals, heute, jahrDamals, jahrHeute) {
  const zeile = document.getElementById(id);
  if (!zeile || damals == null || heute == null) return;
  const prozent = (alter) => ((alter - ACHSE_MIN) / (ACHSE_MAX - ACHSE_MIN)) * 100;
  const achse = zeile.querySelector('.achse');
  achse.style.setProperty('--von', `${prozent(damals)}%`);
  achse.style.setProperty('--bis', `${prozent(heute)}%`);
  zeile.querySelector('.achse-jahr-damals').textContent = jahrDamals;
  zeile.querySelector('.achse-jahr-heute').textContent = jahrHeute;
  zeile.querySelector('.achse-wert-damals').textContent = number.format(damals);
  zeile.querySelector('.achse-wert-heute').textContent = number.format(heute);
}

function renderNumbers() {
  const { summary, audit } = data;
  const last = data.years.length - 1;

  // Hero: Mittelwert der Altersverschiebung von Männern und Frauen
  const ageChange = (summary.age_change_men + summary.age_change_women) / 2;
  setCount('hero-years', Math.round(ageChange));
  setText('hero-from', data.years[0]);
  renderAltersachse('achse-frauen', data.age.women[0], data.age.women[last], data.years[0], data.years[last]);
  renderAltersachse('achse-maenner', data.age.men[0], data.age.men[last], data.years[0], data.years[last]);


  // Kapitel Heiraten
  setText('peak-marriages-year', summary.peak_marriages.year);
  setCount('peak-marriages-value', roundHundreds(summary.peak_marriages.value));

  // Kapitel Dauer der Ehe
  setText('duration-change', number.format(summary.duration_change));

  // 1.4 Pointe und 1.5 Zeitreise: Quellenzeilen mit dem ersten und letzten Jahr
  setText('age-last-year', data.years[last]);
  setText('age-women-last', number.format(data.age.women[last]));
  setText('age-men-last', number.format(data.age.men[last]));
  setText('age-first-year', data.years[0]);
  setText('age-women-first', number.format(data.age.women[0]));
  setText('age-men-first', number.format(data.age.men[0]));

  // 3.1 Hochzeit: Heiraten im letzten Jahr, auf Hunderter gerundet
  setText('wedding-year', data.years[last]);
  setCount('wedding-count', roundHundreds(data.marriages.total[last]));

  // Erstes und letztes Jahr (mehrfach im Text, darum per Klasse)
  document.querySelectorAll('.first-year').forEach((element) => {
    element.textContent = data.years[0];
  });
  document.querySelectorAll('.last-year').forEach((element) => {
    element.textContent = data.years[last];
  });

  // «Ja»: alle Heiraten seit dem ersten Jahr zusammengezählt, in Millionen
  const totalMarriages = data.marriages.total.reduce((summe, wert) => summe + wert, 0);
  setText('total-marriages-mio', number.format(Math.round(totalMarriages / 1000000)));

  // «Nein»: Scheidungen pro 100 Hochzeiten im letzten und im ersten Jahr
  const ratio = (index) => Math.round((data.divorces.total[index] / data.marriages.total[index]) * 100);
  setText('ratio-last-year', data.years[last]);
  setText('ratio-last', ratio(last));
  setText('ratio-first', ratio(0));

  // 5.1 Trennung: Ehedauer gerundet und das Alter der beiden danach
  const splitYears = Math.round(data.duration[last]);
  setCount('split-years', splitYears);
  setText('split-age-lisa', AGE_LISA + splitYears);
  setText('split-age-stephan', AGE_STEPHAN + splitYears);

  // Kapitel Scheidungen
  setText('peak-divorces-year', summary.peak_divorces.year);
  setCount('peak-divorces-value', roundHundreds(summary.peak_divorces.value));

  // Methode
  setText('audit-source', audit.source_rows);
  setText('audit-invalid', audit.invalid_rows);
  setText('audit-duplicates', audit.duplicate_rows_removed);
}


/* ==========================================================================
   Diagramme im Look von Figma «Storyline v2»
   ========================================================================== */

//* Farben aus CSS holen und in die Grafiken übernehmen
const styles = getComputedStyle(document.documentElement);

const COLORS = {
  red: styles.getPropertyValue('--red-dark').trim(),
  coral: styles.getPropertyValue('--coral').trim(),
  brown: styles.getPropertyValue('--brown').trim(),
  rose: styles.getPropertyValue('--rose').trim(),
  grid: 'rgba(128, 14, 19, 0.15)', // Hilfslinien: Dunkelrot mit 15 % Deckkraft
};

Chart.defaults.font.family = styles.getPropertyValue('--font-text').trim();
Chart.defaults.font.size = 14; // gleich wie --size-meta im CSS
Chart.defaults.color = COLORS.red;

// Wer im System «Bewegung reduzieren» eingestellt hat, sieht die Grafiken ohne Animation
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion) Chart.defaults.animation = false;

//* Achsen im Figma-Stil: keine Achsenlinie, feine rote Hilfslinien
const AXIS = {
  border: { display: false },
  grid: { color: COLORS.grid },
  ticks: { color: COLORS.red },
};

// Tooltip als kleine weisse Infobox (für alle Diagramme gleich)
const TOOLTIP = {
  backgroundColor: '#ffffff',
  titleColor: COLORS.red,
  bodyColor: COLORS.brown,
  footerColor: COLORS.brown,
  footerFont: { weight: 'normal' },
  borderColor: COLORS.coral,
  borderWidth: 1,
  cornerRadius: 8,
  padding: 12,
  displayColors: false,
};

/* --------------------------------------------------------------------------
   Eigene Chart.js-Plugins
   Ein Plugin ist ein Objekt mit Funktionen, die Chart.js beim Zeichnen
   aufruft. Beide Plugins zeichnen erst, wenn die Animation fertig ist
   (chart.$fertig wird in onComplete gesetzt) oder wenn es keine gibt.
   -------------------------------------------------------------------------- */

/**
 * Markierungen: Punkt plus weisses Label mit Text, z. B. «2020: Corona …».
 * Die Liste steht in chart.$markierungen = [{ jahr, text, lage, ausrichtung }]
 * lage: 'oben' oder 'unten' (Label über/unter dem Punkt)
 * ausrichtung: 'mitte' oder 'links' (Label endet beim Punkt)
 */
const markierungenPlugin = {
  id: 'markierungen',
  afterDatasetsDraw(chart) {
    const markierungen = chart.$markierungen ?? [];
    if (!istFertig(chart)) return;

    const { ctx, chartArea } = chart;
    const punkte = chart.getDatasetMeta(0).data;
    // Welches Jahr ist gerade aktiv (Hover)? Ohne Hover: keines
    const aktiv = chart.getActiveElements();
    const aktiverIndex = aktiv.length ? aktiv[0].index : -1;

    ctx.save();
    ctx.font = `700 14px ${Chart.defaults.font.family}`;
    ctx.textBaseline = 'middle';

    markierungen.forEach(({ jahr, text, lage = 'oben', ausrichtung = 'mitte' }) => {
      const punkt = punkte[data.years.indexOf(jahr)];
      if (!punkt) return;

      // Punkt: Koralle mit weissem Rand (14 px)
      ctx.beginPath();
      ctx.arc(punkt.x, punkt.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.coral;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Label nur zeigen, wenn die Maus (oder der Finger) auf diesem Jahr ist
      if (aktiverIndex !== data.years.indexOf(jahr)) return;

      // Label-Box: Grösse aus der Textbreite
      const breite = ctx.measureText(text).width + 20;
      const hoehe = 30;
      let x = ausrichtung === 'links' ? punkt.x + 30 - breite : punkt.x - breite / 2;
      x = Math.min(Math.max(x, chartArea.left), chartArea.right - breite); // im Diagramm halten
      const y = lage === 'oben' ? punkt.y - 14 - hoehe : punkt.y + 14;

      ctx.beginPath();
      ctx.roundRect(x, y, breite, hoehe, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = COLORS.coral;
      ctx.stroke();

      ctx.fillStyle = COLORS.red;
      ctx.textAlign = 'left';
      ctx.fillText(text, x + 10, y + hoehe / 2);
    });

    ctx.restore();
  },
};

/**
 * Wertbeschriftung: schreibt den Wert über (bzw. rechts neben) jeden Balken.
 * Optional: chart.$einheit = ' J.' (Text hinter der Zahl)
 */
const wertePlugin = {
  id: 'werte',
  afterDatasetsDraw(chart) {
    if (!istFertig(chart)) return;

    const { ctx } = chart;
    const horizontal = chart.options.indexAxis === 'y';
    const einheit = chart.$einheit ?? '';

    ctx.save();
    ctx.font = `700 14px ${Chart.defaults.font.family}`;
    ctx.fillStyle = COLORS.red;

    chart.data.datasets.forEach((dataset, datasetIndex) => {
      chart.getDatasetMeta(datasetIndex).data.forEach((balken, index) => {
        const text = number.format(dataset.data[index]) + einheit;
        if (horizontal) {
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, balken.x + 10, balken.y);
        } else {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(text, balken.x, balken.y - 6);
        }
      });
    });

    ctx.restore();
  },
};

//* Darf das Plugin schon zeichnen? Erst nach der Animation (oder ohne Animation)
function istFertig(chart) {
  return chart.$fertig || reduceMotion;
}

//* Wird am Ende jeder Animation aufgerufen: jetzt Labels und Werte zeigen
function animationFertig(context) {
  const chart = context.chart;
  if (!chart.$fertig) {
    chart.$fertig = true;
    chart.draw();
  }
}

/**
 * Animation «Linie zeichnet sich von links nach rechts»:
 * Jeder Punkt startet etwas später als der vorherige.
 * (Nach dem Beispiel «Progressive Line» aus der Chart.js-Dokumentation.)
 */
function linieZeichnen(anzahlPunkte, dauer = 1500) {
  const proPunkt = dauer / anzahlPunkte;

  // Startet jeden Punkt auf der Höhe des vorherigen
  const vorherigesY = (ctx) => (ctx.index === 0
    ? ctx.chart.scales.y.getPixelForValue(0)
    : ctx.chart.getDatasetMeta(ctx.datasetIndex).data[ctx.index - 1].getProps(['y'], true).y);

  return {
    onComplete: animationFertig,
    x: {
      type: 'number',
      easing: 'linear',
      duration: proPunkt,
      from: NaN, // Punkt erst zeigen, wenn er dran ist
      delay: (ctx) => (ctx.type === 'data' ? ctx.index * proPunkt : 0),
    },
    y: {
      type: 'number',
      easing: 'linear',
      duration: proPunkt,
      from: vorherigesY,
      delay: (ctx) => (ctx.type === 'data' ? ctx.index * proPunkt : 0),
    },
  };
}

/* --------------------------------------------------------------------------
   Erklärungen und Markierungen
   -------------------------------------------------------------------------- */

// Erklärungen im Tooltip: Jahr → Textzeilen
const divorceNotes = {
  1999: ['Letztes Jahr nach altem Recht:', 'Viele Paare liessen sich noch', 'vor der Gesetzesänderung scheiden.'],
  2000: ['Neues Scheidungsrecht ab 1. Januar:', 'Die neuen Verfahren dauerten', 'zuerst länger.'],
};

const marriageNotes = {
  2020: ['Corona-Pandemie: Viele Hochzeiten', 'wurden verschoben.'],
  2022: ['Nachholeffekt: Verschobene', 'Hochzeiten wurden gefeiert.'],
};

// Sichtbare Markierungen im Diagramm (Texte aus Figma)
const marriageMarkers = [
  { jahr: 2020, text: '2020: Corona, Hochzeiten verschoben', lage: 'unten', ausrichtung: 'links' },
  { jahr: 2022, text: '2022: Nachholeffekt', lage: 'oben' },
];

const divorceMarkers = [
  { jahr: 1999, text: '1999: letztes Jahr altes Recht', lage: 'oben', ausrichtung: 'links' },
  { jahr: 2000, text: '2000: neues Recht', lage: 'unten' },
];

//* Höchststand als zusätzliche Markierung, z. B. «Höchststand 1991: 47'600»
function peakMarker(peak) {
  return {
    jahr: peak.year,
    text: `Höchststand ${peak.year}: ${number.format(roundHundreds(peak.value))}`,
    lage: 'oben',
  };
}

/* --------------------------------------------------------------------------
   Diagramme
   -------------------------------------------------------------------------- */

/**
 * Erstellt ein Liniendiagramm über alle Jahre.
 * canvasId: ID des Canvas, values: Datenreihe, unit: Text für den Tooltip,
 * notes: Erklärungen im Tooltip, markers: sichtbare Markierungen
 */
function createLineChart({ canvasId, values, unit, notes = {}, markers = [] }) {
  const chart = new Chart(document.getElementById(canvasId), {
    type: 'line',
    plugins: [markierungenPlugin], // nur dieses Diagramm bekommt Markierungen
    data: {
      labels: data.years,
      datasets: [{
        label: unit,
        data: values,
        borderColor: COLORS.red,
        borderWidth: 2.5,
        tension: 0,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointBackgroundColor: COLORS.red,
      }],
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: linieZeichnen(values.length),
      interaction: { mode: 'index', intersect: false },
      layout: { padding: { top: 40 } }, // Platz für Labels über dem höchsten Punkt
      plugins: {
        legend: { display: false },
        tooltip: {
          ...TOOLTIP,
          // Bei markierten Jahren zeigt das Label die Erklärung, darum dort kein Tooltip
          filter: (item) => !markers.some((m) => m.jahr === data.years[item.dataIndex]),
          callbacks: {
            label: (item) => `${number.format(item.raw)} ${unit}`,
            footer: (items) => (items.length ? notes[data.years[items[0].dataIndex]] : null) ?? [],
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
            // Breit: alle zehn Jahre (1975, 1985 …), schmal: alle zwanzig Jahre.
            // «function» statt Pfeil, weil this.chart das Diagramm liefert.
            callback(value, index) {
              const year = data.years[index];
              const step = this.chart.width < 500 ? 20 : 10;
              return year % step === 15 % step ? year : '';
            },
          },
        },
        y: {
          ...AXIS,
          beginAtZero: true,
          ticks: { ...AXIS.ticks, maxTicksLimit: 6, callback: (value) => number.format(value) },
        },
      },
    },
  });

  chart.$markierungen = markers;
  chart.draw(); // neu zeichnen, damit die Markierungen sicher dabei sind
  return chart;
}

/** Kapitel «Heiraten», Slide 1: Anzahl Heiraten pro Jahr */
function createMarriagesChart() {
  return createLineChart({
    canvasId: 'marriages-chart',
    values: data.marriages.total,
    unit: 'Heiraten',
    notes: marriageNotes,
    markers: [peakMarker(data.summary.peak_marriages), ...marriageMarkers],
  });
}

/** Kapitel «Heiraten», Slide 2: Heiraten pro 1000 Einwohner */
function createMarriagesRateChart() {
  return createLineChart({
    canvasId: 'marriages-rate-chart',
    values: data.marriages.per_1000,
    unit: 'Heiraten pro 1000 Einwohner',
    notes: marriageNotes,
    markers: marriageMarkers,
  });
}

/** Kapitel «Scheidungen», Slide 1: Anzahl Scheidungen pro Jahr */
function createDivorcesChart() {
  return createLineChart({
    canvasId: 'divorces-chart',
    values: data.divorces.total,
    unit: 'Scheidungen',
    notes: divorceNotes,
    markers: [...divorceMarkers, peakMarker(data.summary.peak_divorces)],
  });
}

/** Kapitel «Scheidungen», Slide 2: Scheidungen pro 1000 Einwohner */
function createDivorcesRateChart() {
  return createLineChart({
    canvasId: 'divorces-rate-chart',
    values: data.divorces.per_1000,
    unit: 'Scheidungen pro 1000 Einwohner',
    notes: divorceNotes,
    markers: divorceMarkers,
  });
}

//* Balken wachsen Jahrzehnt für Jahrzehnt: jeder Balken startet 150 ms später
const BALKEN_ANIMATION = {
  onComplete: animationFertig,
  delay: (ctx) => (ctx.type === 'data' ? ctx.dataIndex * 150 : 0),
};

/** Gruppierte Balken: Alter bei der Erstheirat, Männer und Frauen alle zehn Jahre */
function createAgeChart() {
  return new Chart(document.getElementById('age-chart'), {
    type: 'bar',
    plugins: [wertePlugin], // Werte über den Balken
    data: {
      labels: everyTenYears(data.years),
      datasets: [
        {
          label: data.meta.series_labels.men,
          data: everyTenYears(data.age.men),
          backgroundColor: COLORS.brown,
          borderRadius: { topLeft: 4, topRight: 4 },
          categoryPercentage: 0.8,
          barPercentage: 0.95,
        },
        {
          label: data.meta.series_labels.women,
          data: everyTenYears(data.age.women),
          backgroundColor: COLORS.coral,
          borderRadius: { topLeft: 4, topRight: 4 },
          categoryPercentage: 0.8,
          barPercentage: 0.95,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: BALKEN_ANIMATION,
      layout: { padding: { top: 24 } }, // Platz für die Werte über den Balken
      plugins: {
        legend: { display: false }, // Legende steht im HTML (wie im Figma)
        tooltip: {
          ...TOOLTIP,
          callbacks: {
            label: (item) => `${item.dataset.label}: ${number.format(item.raw)} Jahre`,
          },
        },
      },
      scales: {
        x: {
          ...AXIS,
          grid: { display: false },
          ticks: { ...AXIS.ticks, font: { weight: 700 } },
        },
        y: {
          ...AXIS,
          beginAtZero: true,
          ticks: { ...AXIS.ticks, stepSize: 10 },
        },
      },
    },
  });
}

/**
 * Horizontale Balken: durchschnittliche Ehedauer bis zur Scheidung,
 * alle zehn Jahre. Das letzte Jahr ist farblich hervorgehoben.
 */
function createDurationChart() {
  const values = everyTenYears(data.duration);
  const lastIndex = values.length - 1;

  const chart = new Chart(document.getElementById('duration-chart'), {
    type: 'bar',
    plugins: [wertePlugin], // Werte rechts neben den Balken
    data: {
      labels: everyTenYears(data.years),
      datasets: [{
        label: 'Ehedauer bis zur Scheidung',
        data: values,
        backgroundColor: values.map((_, index) => (index === lastIndex ? COLORS.coral : COLORS.brown)),
        borderRadius: 4,
        barPercentage: 0.55,
        categoryPercentage: 1,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: BALKEN_ANIMATION,
      layout: { padding: { right: 50 } }, // Platz für «15,8 J.»
      plugins: {
        legend: { display: false },
        tooltip: {
          ...TOOLTIP,
          callbacks: {
            label: (item) => `${number.format(item.raw)} Jahre`,
          },
        },
      },
      scales: {
        x: {
          ...AXIS,
          beginAtZero: true,
          max: 20,
          ticks: { ...AXIS.ticks, stepSize: 5 },
        },
        y: {
          ...AXIS,
          grid: { display: false },
          ticks: { ...AXIS.ticks, font: { weight: 700 } },
        },
      },
    },
  });
  chart.$einheit = ' J.';
  chart.draw();
  return chart;
}

/* --------------------------------------------------------------------------
   Start
   -------------------------------------------------------------------------- */

/**
 * Erstellt ein Diagramm erst, wenn sein Canvas ins Bild kommt.
 * So startet die Animation dann, wenn man sie auch sieht.
 * Gilt auch für die zweite Slide: sie startet beim Weiterklicken.
 */
function whenVisible(canvasId, createChart) {
  const canvas = document.getElementById(canvasId);
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      observer.disconnect();
      // Chart.js passt die Grösse kurz nach dem Erstellen nochmals an und
      // springt dabei ans Ende der Animation. Darum: kurz unsichtbar erstellen,
      // dann die Animation von vorne abspielen.
      canvas.style.visibility = 'hidden';
      const chart = createChart();
      setTimeout(() => {
        canvas.style.visibility = '';
        abspielen(chart);
      }, 120);
    }
  }, { threshold: 0.3 });

  observer.observe(canvas);
}

/** Spielt die Einblend-Animation eines Diagramms von vorne ab */
function abspielen(chart) {
  if (!chart || reduceMotion) return;
  chart.$fertig = false; // Labels und Werte erst nach der Animation zeigen
  chart.reset();
  chart.update();
}

/**
 * Slider: Beim Wechsel der Slide baut sich das Diagramm neu auf.
 * slider.js meldet den Wechsel mit dem Ereignis «slidewechsel».
 */
function initSliderAnimation() {
  document.querySelectorAll('.slider').forEach((slider) => {
    slider.addEventListener('slidewechsel', (event) => {
      const canvas = event.detail.slide.querySelector('canvas');
      abspielen(canvas && Chart.getChart(canvas));
    });
  });
}

/**
 * Zahlen zählen von 0 hoch, sobald sie ins Bild kommen (Figma 1.4 und 1.5).
 * Betrifft alle Elemente mit data-count="Zielzahl".
 */
function initCountUp() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const element = entry.target;
      const target = Number(element.dataset.count);
      if (reduceMotion) return; // Zahl steht schon im HTML

      const duration = 1200; // Millisekunden
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        element.textContent = number.format(Math.round(target * progress));
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach((element) => {
    element.textContent = reduceMotion ? number.format(Number(element.dataset.count)) : 0;
    observer.observe(element);
  });
}

renderNumbers();
initCountUp();
await document.fonts.ready;

document.querySelectorAll('.slider').forEach(initSlider);
initSliderAnimation();

whenVisible('marriages-chart', createMarriagesChart);
whenVisible('marriages-rate-chart', createMarriagesRateChart);
whenVisible('age-chart', createAgeChart);
whenVisible('duration-chart', createDurationChart);
whenVisible('divorces-chart', createDivorcesChart);
whenVisible('divorces-rate-chart', createDivorcesRateChart);
