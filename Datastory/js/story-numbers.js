/**
 * Schreibt die Zahlen aus den Daten in den Text der Story.
 * Jede Zahl hat im HTML ein Element mit einer id (z. B. id="wedding-count").
 */
import { formatNumber, prefersReducedMotion } from './utils.js';

// Alter der beiden Figuren in der Geschichte (Kapitel 1)
const AGE_LISA = 30;
const AGE_STEPHAN = 32;

// Skala der Altersachse in 1.7 (in Jahren)
const AGE_AXIS_MIN = 20;
const AGE_AXIS_MAX = 35;

/** Setzt den Text eines Elements. Fehlt das Element, wird es übersprungen. */
function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

/** Wie setText, aber die Zahl zählt beim Einblenden hoch (siehe initCountUp) */
function setCountUp(id, value) {
  const element = document.getElementById(id);
  if (!element) return;
  element.dataset.count = value;
  element.textContent = formatNumber(value);
}

/** Setzt Text in alle Elemente mit dieser Klasse (für Werte, die mehrfach vorkommen) */
function setTextAll(selector, value) {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
}

/**
 * Altersachse in 1.7: setzt zwei Punkte (damals / heute) auf die Skala.
 * Das CSS liest die Positionen aus --von und --bis (in Prozent).
 */
function renderAgeAxis(id, ageThen, ageNow, yearThen, yearNow) {
  const row = document.getElementById(id);
  if (!row || ageThen == null || ageNow == null) return;

  const toPercent = (age) => ((age - AGE_AXIS_MIN) / (AGE_AXIS_MAX - AGE_AXIS_MIN)) * 100;
  const axis = row.querySelector('.achse');
  axis.style.setProperty('--von', `${toPercent(ageThen)}%`);
  axis.style.setProperty('--bis', `${toPercent(ageNow)}%`);

  row.querySelector('.achse-jahr-damals').textContent = yearThen;
  row.querySelector('.achse-jahr-heute').textContent = yearNow;
  row.querySelector('.achse-wert-damals').textContent = formatNumber(ageThen);
  row.querySelector('.achse-wert-heute').textContent = formatNumber(ageNow);
}

/** Füllt alle Zahlen der Story aus dem Datenvertrag von unload.php */
export function renderStoryNumbers(data) {
  const { summary, audit, years } = data;
  const last = years.length - 1;
  const firstYear = years[0];
  const lastYear = years[last];

  // Mittelwert der Altersverschiebung von Männern und Frauen
  const ageChange = Math.round((summary.age_change_men + summary.age_change_women) / 2);

  // Erstes und letztes Jahr (mehrfach im Text)
  setTextAll('.first-year', firstYear);
  setTextAll('.last-year', lastYear);

  // 1.4 Pointe und 1.5 Zeitreise: Quellenzeilen
  setText('age-last-year', lastYear);
  setText('age-women-last', formatNumber(data.age.women[last]));
  setText('age-men-last', formatNumber(data.age.men[last]));
  setText('age-first-year', firstYear);
  setText('age-women-first', formatNumber(data.age.women[0]));
  setText('age-men-first', formatNumber(data.age.men[0]));

  // 1.7 Kernaussage und Altersachse
  setCountUp('hero-years', ageChange);
  setText('hero-from', firstYear);
  renderAgeAxis('achse-frauen', data.age.women[0], data.age.women[last], firstYear, lastYear);
  renderAgeAxis('achse-maenner', data.age.men[0], data.age.men[last], firstYear, lastYear);

  // 2.2 Antwort «Ja»: alle Heiraten seit dem ersten Jahr, in Millionen
  const totalMarriages = data.marriages.total.reduce((sum, value) => sum + value, 0);
  setText('total-marriages-mio', formatNumber(Math.round(totalMarriages / 1_000_000)));

  // Kapitel Heiraten
  setText('peak-marriages-year', summary.peak_marriages.year);
  setCountUp('peak-marriages-value', summary.peak_marriages.value);

  // 3.1 Hochzeit: Heiraten im letzten Jahr
  setText('wedding-year', lastYear);
  setCountUp('wedding-count', data.marriages.total[last]);

  // Kapitel Scheidungen
  setText('peak-divorces-year', summary.peak_divorces.year);
  setCountUp('peak-divorces-value', summary.peak_divorces.value);

  // 5.1 Trennung: Ehedauer gerundet und das Alter der beiden danach
  const splitYears = Math.round(data.duration[last]);
  setCountUp('split-years', splitYears);
  setText('split-age-lisa', AGE_LISA + splitYears);
  setText('split-age-stephan', AGE_STEPHAN + splitYears);

  // 5.2 Dauer der Ehe
  setText('duration-change', formatNumber(summary.duration_change));

  // 6.0 Fazit: Veränderung seit dem ersten Jahr
  const rateChange = Math.round(
    (data.marriages.per_1000[last] / data.marriages.per_1000[0] - 1) * 100,
  );
  setText('fazit-rate', formatNumber(rateChange).replace('-', '−')); // typografisches Minus
  setText('fazit-alter', ageChange);
  setText('fazit-dauer', formatNumber(summary.duration_change));
  setText('fazit-dauer-heute', formatNumber(data.duration[last]));

  // 7.1 Methode
  setText('audit-source', audit.source_rows);
  setText('audit-invalid', audit.invalid_rows);
  setText('audit-duplicates', audit.duplicate_rows_removed);
}

/**
 * Zahlen zählen von 0 hoch, sobald sie ins Bild kommen.
 * Betrifft alle Elemente mit data-count="Zielzahl".
 */
export function initCountUp() {
  const DURATION_MS = 1200;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);

        const element = entry.target;
        const target = Number(element.dataset.count);
        if (prefersReducedMotion) return; // Zahl steht schon im HTML

        const start = performance.now();
        function step(now) {
          const progress = Math.min((now - start) / DURATION_MS, 1);
          element.textContent = formatNumber(Math.round(target * progress));
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    },
    { threshold: 0.5 },
  );

  document.querySelectorAll('[data-count]').forEach((element) => {
    element.textContent = prefersReducedMotion ? formatNumber(Number(element.dataset.count)) : 0;
    observer.observe(element);
  });
}
