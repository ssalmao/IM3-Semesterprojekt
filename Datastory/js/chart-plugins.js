/**
 * Eigene Chart.js-Plugins und Animationen.
 *
 * Ein Plugin ist ein Objekt mit Funktionen, die Chart.js beim Zeichnen
 * aufruft. Beide Plugins zeichnen erst, wenn die Animation fertig ist
 * (chart.$isAnimationDone wird in onAnimationComplete gesetzt) oder wenn es
 * keine Animation gibt.
 */
import { COLORS, FONT_SIZE } from './chart-theme.js';
import { formatNumber, prefersReducedMotion } from './utils.js';

/** Darf ein Plugin schon zeichnen? Erst nach der Animation (oder ohne Animation) */
function isAnimationDone(chart) {
  return chart.$isAnimationDone || prefersReducedMotion;
}

/** Wird am Ende jeder Animation aufgerufen: jetzt Labels und Werte zeigen */
export function onAnimationComplete({ chart }) {
  if (!chart.$isAnimationDone) {
    chart.$isAnimationDone = true;
    chart.draw();
  }
}

/** Spielt die Einblend-Animation eines Diagramms von vorne ab */
export function replayAnimation(chart) {
  if (!chart || prefersReducedMotion) return;
  chart.$isAnimationDone = false; // Labels und Werte erst nach der Animation zeigen
  chart.reset();
  chart.update();
}

/**
 * Markierungen: Punkt plus weisses Label, z. B. «2020: Corona …».
 * Die Liste steht in chart.$markers = [{ year, text, position, align }]
 *   position: 'above' oder 'below' (Label über/unter dem Punkt)
 *   align: 'center' oder 'left' (Label endet beim Punkt)
 * Das Label erscheint nur, wenn die Maus auf diesem Jahr ist (Hover).
 */
export const markersPlugin = {
  id: 'markers',
  afterDatasetsDraw(chart) {
    if (!isAnimationDone(chart)) return;

    const markers = chart.$markers ?? [];
    const { ctx, chartArea } = chart;
    const points = chart.getDatasetMeta(0).data;
    const years = chart.data.labels;
    const active = chart.getActiveElements();
    const activeIndex = active.length ? active[0].index : -1;

    ctx.save();
    ctx.font = `700 ${FONT_SIZE}px ${Chart.defaults.font.family}`;
    ctx.textBaseline = 'middle';

    markers.forEach(({ year, text, position = 'above', align = 'center' }) => {
      const index = years.indexOf(year);
      const point = points[index];
      if (!point) return;

      // Punkt: Koralle mit weissem Rand
      ctx.beginPath();
      ctx.arc(point.x, point.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.coral;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      if (activeIndex !== index) return;

      // Label-Box: Grösse aus der Textbreite, im Diagramm halten
      const width = ctx.measureText(text).width + 20;
      const height = 30;
      let x = align === 'left' ? point.x + 30 - width : point.x - width / 2;
      x = Math.min(Math.max(x, chartArea.left), chartArea.right - width);
      const y = position === 'above' ? point.y - 14 - height : point.y + 14;

      ctx.beginPath();
      ctx.roundRect(x, y, width, height, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = COLORS.coral;
      ctx.stroke();

      ctx.fillStyle = COLORS.red;
      ctx.textAlign = 'left';
      ctx.fillText(text, x + 10, y + height / 2);
    });

    ctx.restore();
  },
};

/**
 * Wertbeschriftung: schreibt den Wert über (bzw. rechts neben) jeden Balken.
 * Optional: chart.$unit = ' J.' (Text hinter der Zahl)
 */
export const valueLabelsPlugin = {
  id: 'valueLabels',
  afterDatasetsDraw(chart) {
    if (!isAnimationDone(chart)) return;

    const { ctx } = chart;
    const isHorizontal = chart.options.indexAxis === 'y';
    const unit = chart.$unit ?? '';

    ctx.save();
    ctx.font = `700 ${FONT_SIZE}px ${Chart.defaults.font.family}`;
    ctx.fillStyle = COLORS.red;

    chart.data.datasets.forEach((dataset, datasetIndex) => {
      if (!chart.isDatasetVisible(datasetIndex)) return; // ausgeblendete Reihe: keine Werte
      chart.getDatasetMeta(datasetIndex).data.forEach((bar, index) => {
        const text = formatNumber(dataset.data[index]) + unit;
        if (isHorizontal) {
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, bar.x + 10, bar.y);
        } else {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(text, bar.x, bar.y - 6);
        }
      });
    });

    ctx.restore();
  },
};

/**
 * Animation «Linie zeichnet sich von links nach rechts»: Jeder Punkt startet
 * etwas später als der vorherige (nach dem Beispiel «Progressive Line» aus der
 * Chart.js-Dokumentation).
 */
export function progressiveLineAnimation(pointCount, durationMs = 1500) {
  const perPoint = durationMs / pointCount;
  const delay = (ctx) => (ctx.type === 'data' ? ctx.index * perPoint : 0);

  // Jeder Punkt startet auf der Höhe des vorherigen
  const previousY = (ctx) =>
    ctx.index === 0
      ? ctx.chart.scales.y.getPixelForValue(0)
      : ctx.chart.getDatasetMeta(ctx.datasetIndex).data[ctx.index - 1].getProps(['y'], true).y;

  return {
    onComplete: onAnimationComplete,
    x: { type: 'number', easing: 'linear', duration: perPoint, from: NaN, delay },
    y: { type: 'number', easing: 'linear', duration: perPoint, from: previousY, delay },
  };
}

/** Balken wachsen nacheinander: jeder Balken startet 150 ms später */
export const BAR_ANIMATION = {
  onComplete: onAnimationComplete,
  delay: (ctx) => (ctx.type === 'data' ? ctx.dataIndex * 150 : 0),
};
