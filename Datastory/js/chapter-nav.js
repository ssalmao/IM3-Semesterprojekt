/**
 * Kapitelanzeige oben rechts: zeigt, in welchem Kapitel man gerade ist.
 * Jeder Abschnitt mit data-kapitel="1" bis "6" gehört zu einem Kapitel.
 * Abschnitte ohne data-kapitel (Umschlag, Brief, Methode) blenden die Leiste aus.
 */
const CHAPTERS = {
  1: 'Kennenlernen',
  2: 'Die Frage',
  3: 'Hochzeit',
  4: 'Krise',
  5: 'Wie lange?',
  6: 'Ende',
};

const HEART_IMAGES = {
  done: 'img/herz-erledigt.svg', // gelesen
  active: 'img/herz-aktiv.svg', // aktuell
  open: 'img/herz-offen.svg', // folgt
};

export function initChapterNav() {
  const bar = document.querySelector('.orientierung');
  const label = bar.querySelector('.orientierung-label');
  const hearts = bar.querySelectorAll('.orientierung-herzen img');

  function showChapter(number) {
    if (!number) {
      bar.classList.remove('ist-sichtbar');
      return;
    }
    bar.classList.add('ist-sichtbar');
    label.textContent = `${number} · ${CHAPTERS[number]}`;

    hearts.forEach((heart, index) => {
      const chapter = index + 1;
      heart.classList.toggle('ist-aktiv', chapter === number);
      if (chapter < number) heart.src = HEART_IMAGES.done;
      else if (chapter === number) heart.src = HEART_IMAGES.active;
      else heart.src = HEART_IMAGES.open;
    });
  }

  // Meldet den Abschnitt, der gerade die Bildschirmmitte überdeckt
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) showChapter(Number(entry.target.dataset.kapitel) || 0);
      });
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );

  document.querySelectorAll('section').forEach((section) => observer.observe(section));

  // Klick auf ein Herz: zum ersten Abschnitt dieses Kapitels springen
  bar.querySelectorAll('.herz-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = document.querySelector(`[data-kapitel="${link.dataset.kapitelZiel}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
