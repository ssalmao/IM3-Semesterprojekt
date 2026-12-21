/**
 * Kleine Hilfsfunktionen, die mehrere Module brauchen.
 */

// Schweizer Schreibweise: 47'567 und (wie im Figma) 26,6.
// de-CH schreibt Dezimalstellen mit Punkt, darum wird der Punkt durch ein Komma ersetzt.
const swissFormat = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 1 });

export function formatNumber(value) {
  return swissFormat.format(value).replace('.', ',');
}

/**
 * Nimmt aus einer Jahresreihe nur jedes zehnte Jahr, beginnend beim ersten
 * Jahr der Daten (z. B. 1975, 1985 … 2025).
 */
export function everyTenYears(values, years) {
  return values.filter((_, index) => (years[index] - years[0]) % 10 === 0);
}

/** Hat die Person im System «Bewegung reduzieren» eingestellt? */
export const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
