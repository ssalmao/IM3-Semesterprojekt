/**
 * Zettel «Willst du mich heiraten?»: Alle Grössen im Zettel sind in style.css
 * in em angegeben und hängen an der Zettelbreite (1em = 1 % der Breite).
 * Dieses Modul misst die Breite jedes Zettels und setzt --zettel-breite,
 * auch wenn sich die Fenstergrösse ändert.
 * Ohne JavaScript gelten die Startwerte aus style.css.
 */
export function initZettel() {
  const observer = new ResizeObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.style.setProperty('--zettel-breite', `${entry.contentRect.width}px`);
    });
  });

  document.querySelectorAll('.zettel').forEach((zettel) => observer.observe(zettel));
}
