/**
 * Seitenweises Scrollen am Computer: Ein Scroll mit Mausrad oder Trackpad
 * (oder Pfeil-/Bildtaste) bewegt immer genau einen Abschnitt weiter. So sieht
 * man immer nur einen Abschnitt und kann nicht über die ganze Seite
 * «hinwegscrollen».
 *
 * Auf dem Handy übernimmt das CSS (scroll-snap mit scroll-snap-stop), weil dort
 * einige Abschnitte höher als der Bildschirm sind und man innerhalb des
 * Abschnitts normal scrollen können muss.
 */
import { prefersReducedMotion } from './utils.js';

const LOCK_MS = 900; // so lange dauert ein Seitenwechsel
const IDLE_MS = 200; // so lange muss das Trackpad ruhig sein, bis der nächste Wechsel geht
const FADE_MS = 250; // so lange dauert das überblenden (gleich wie in style.css)

// Herzregen: die Seite füllt sich mit Herzen, dahinter wechselt der Abschnitt.
// Danach fliegen die Herzen weg (verliebt) oder zerbrechen (gebrochen).
const HERZ_SVG =
    '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 24.23C11.85 22.08 2.15 16.69 2.15 10.77C2.15 5.92 6.46 3.23 10.23 4.31C12.38 4.85 13.46 6.46 14 8.08C14.54 6.46 15.62 4.85 17.77 4.31C21.54 3.23 25.85 5.92 25.85 10.77C25.85 16.69 16.15 22.08 14 24.23Z" fill="currentColor"/></svg>';
const HERZ_FARBEN = ['var(--red-dark)', 'var(--coral)', 'var(--rose)', 'var(--pink-light)'];
const HERZREGEN_MS = 2800; // so lange dauert der ganze Herzregen

function herzRegen(springen, gebrochen) {
  const regen = document.createElement('div');
  regen.className = 'herzregen';

  for (let i = 0; i < 120; i++) {
    const herz = document.createElement('span');
    herz.className = 'herzregen-herz';
    // zwei Hälften: links und rechts vom Riss
    herz.innerHTML = HERZ_SVG.replace('<svg', '<svg class="haelfte links"') +
        HERZ_SVG.replace('<svg', '<svg class="haelfte rechts"');
    herz.style.left = `${Math.random() * 110 - 5}%`;
    herz.style.top = `${Math.random() * 110 - 5}%`;
    herz.style.width = `${12 + Math.random() * 14}vmax`;
    herz.style.color = HERZ_FARBEN[i % HERZ_FARBEN.length];
    herz.style.setProperty('--drehung', `${Math.random() * 50 - 25}deg`);
    herz.style.animationDelay = `${Math.random() * 0.4}s`;
    regen.append(herz);
  }

  document.body.append(regen);

  setTimeout(() => {
    springen(); // hinter den Herzen zur nächsten Seite springen
    regen.classList.add('weg');
    if (gebrochen) regen.classList.add('bricht');
  }, 1100);

  setTimeout(() => regen.remove(), 2700);
}

export function initPaging() {
  const desktopOnly = window.matchMedia('(min-width: 801px) and (pointer: fine)');
  const targets = [...document.querySelectorAll('section, footer')];

  // Fläche, die beim Seitenwechsel in der Farbe der Abschnitte überblendet
  const overlay = document.createElement('div');
  overlay.className = 'seitenwechsel';
  document.body.append(overlay);

  // Hintergrundfarbe eines Abschnitts (ohne eigene Farbe: die der Seite)
  function farbe(element) {
    const bg = getComputedStyle(element).backgroundColor;
    return bg === 'rgba(0, 0, 0, 0)' ? getComputedStyle(document.body).backgroundColor : bg;
  }

  let lockedUntil = 0;
  let isIdle = true;
  let idleTimer;

  // Index des Abschnitts, der gerade oben am Bildschirm steht
  function currentIndex() {
    let index = 0;
    targets.forEach((target, i) => {
      if (target.offsetTop <= window.scrollY + 5) index = i;
    });
    return index;
  }

  function go(direction) {
    const current = currentIndex();
    const next = Math.min(Math.max(current + direction, 0), targets.length - 1);
    if (next === current) return; // schon am Anfang oder am Ende

    const target = targets[next];
    // Der Footer ist kurz: dann ganz nach unten
    const top =
        target.tagName === 'FOOTER'
            ? document.documentElement.scrollHeight - window.innerHeight
            : target.offsetTop;

    lockedUntil = performance.now() + LOCK_MS;
    isIdle = false;

    // Wer im System «Bewegung reduzieren» eingestellt hat: direkt springen
    if (prefersReducedMotion) {
      window.scrollTo({ top, behavior: 'instant' });
      return;
    }
    // Nach «Und es funkt» und «Der Alltag» (nur vorwärts): Herzregen
    const vonSeite = targets[current].id;
    if (direction > 0 && (vonSeite === 'es-funkt' || vonSeite === 'alltag')) {
      lockedUntil = performance.now() + HERZREGEN_MS;
      herzRegen(() => window.scrollTo({ top, behavior: 'instant' }), vonSeite === 'alltag');
      return;
    }
    overlay.style.backgroundColor = farbe(targets[current]); // Farbe der aktuellen Seite
    overlay.classList.add('aktiv'); // Inhalt verschwindet in der Hintergrundfarbe
    setTimeout(() => {
      window.scrollTo({ top, behavior: 'instant' }); // ohne Gleiten springen
      overlay.style.backgroundColor = farbe(target); // Farbe wechselt zur nächsten Seite
      overlay.classList.remove('aktiv'); // neuer Inhalt erscheint
    }, FADE_MS);
  }

  // Ist der aktuelle Abschnitt höher als der Bildschirm und noch nicht am Ende?
  // Dann normal scrollen lassen.
  function canScrollInside(direction) {
    const target = targets[currentIndex()];
    const scrolledIn = window.scrollY - target.offsetTop;
    const remaining = target.offsetHeight - window.innerHeight - scrolledIn;
    return direction > 0 ? remaining > 40 : scrolledIn > 40;
  }

  window.addEventListener(
    'wheel',
    (event) => {
      if (!desktopOnly.matches || event.ctrlKey) return; // Ctrl + Rad = Zoomen
      const direction = Math.sign(event.deltaY);
      if (!direction || canScrollInside(direction)) return;

      event.preventDefault();

      // Trackpads senden nach dem Wischen noch viele kleine Ereignisse.
      // Erst wenn diese aufgehört haben, zählt der nächste Wisch.
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        isIdle = true;
      }, IDLE_MS);

      if (isIdle && performance.now() > lockedUntil) go(direction);
    },
    { passive: false },
  );

  window.addEventListener('keydown', (event) => {
    if (!desktopOnly.matches) return;
    const tag = event.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const isForward =
      ['ArrowDown', 'PageDown'].includes(event.key) ||
      (event.key === ' ' && tag !== 'BUTTON' && tag !== 'A');
    const isBack = ['ArrowUp', 'PageUp'].includes(event.key);
    if (!isForward && !isBack) return;

    event.preventDefault();
    if (performance.now() > lockedUntil) go(isForward ? 1 : -1);
  });
}
