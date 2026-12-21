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

export function initPaging() {
  const desktopOnly = window.matchMedia('(min-width: 801px) and (pointer: fine)');
  const targets = [...document.querySelectorAll('section, footer')];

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
    const next = Math.min(Math.max(currentIndex() + direction, 0), targets.length - 1);
    const target = targets[next];
    // Der Footer ist kurz: dann ganz nach unten scrollen
    const top =
      target.tagName === 'FOOTER'
        ? document.documentElement.scrollHeight - window.innerHeight
        : target.offsetTop;
    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    lockedUntil = performance.now() + LOCK_MS;
    isIdle = false;
  }

  // Ist der aktuelle Abschnitt höher als der Bildschirm und noch nicht am Ende?
  // Dann normal scrollen lassen.
  function canScrollInside(direction) {
    const target = targets[currentIndex()];
    const scrolledIn = window.scrollY - target.offsetTop;
    const remaining = target.offsetHeight - window.innerHeight - scrolledIn;
    return direction > 0 ? remaining > 5 : scrolledIn > 5;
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
