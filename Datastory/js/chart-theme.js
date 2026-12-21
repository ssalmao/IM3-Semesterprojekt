/**
 * Gemeinsamer Look aller Diagramme (Figma «Storyline v2»):
 * Farben aus den CSS-Variablen, Achsen und Tooltip.
 */
import { prefersReducedMotion } from './utils.js';

const styles = getComputedStyle(document.documentElement);
const cssVar = (name) => styles.getPropertyValue(name).trim();

export const COLORS = {
  red: cssVar('--red-dark'),
  coral: cssVar('--coral'),
  brown: cssVar('--brown'),
  rose: cssVar('--rose'),
  grid: 'rgba(128, 14, 19, 0.15)', // Hilfslinien: Dunkelrot mit 15 % Deckkraft
};

export const FONT_SIZE = 14; // gleich wie --size-meta im CSS

/** Achsen: keine Achsenlinie, feine rote Hilfslinien */
export const AXIS = {
  border: { display: false },
  grid: { color: COLORS.grid },
  ticks: { color: COLORS.red },
};

/** Tooltip als kleine weisse Infobox */
export const TOOLTIP = {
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

/** Setzt Schrift, Farbe und Animation für alle Diagramme */
export function applyChartDefaults() {
  Chart.defaults.font.family = cssVar('--font-text');
  Chart.defaults.font.size = FONT_SIZE;
  Chart.defaults.color = COLORS.red;
  if (prefersReducedMotion) Chart.defaults.animation = false;
}
