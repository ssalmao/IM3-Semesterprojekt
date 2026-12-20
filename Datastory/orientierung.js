/**
 * Orientierung: zeigt oben rechts, in welchem Kapitel man gerade ist.
 * Jeder Abschnitt mit data-kapitel="1" bis "6" zählt zu einem Kapitel.
 * Abschnitte ohne data-kapitel (Umschlag, Brief, Methode) blenden die Leiste aus.
 */
const KAPITEL = {
    1: 'Kennenlernen',
    2: 'Die Frage',
    3: 'Hochzeit',
    4: 'Krise',
    5: 'Wie lange?',
    6: 'Ende',
};

export function initOrientierung() {
    const leiste = document.querySelector('.orientierung');
    const label = leiste.querySelector('.orientierung-label');
    const herzen = leiste.querySelectorAll('.orientierung-herzen img');

    function zeigeKapitel(nummer) {
        if (!nummer) {
            leiste.classList.remove('ist-sichtbar');
            return;
        }
        leiste.classList.add('ist-sichtbar');
        label.textContent = `${nummer} · ${KAPITEL[nummer]}`;

        herzen.forEach((herz, index) => {
            const kapitel = index + 1;
            herz.classList.toggle('ist-aktiv', kapitel === nummer);
            if (kapitel < nummer) herz.src = 'img/herz-erledigt.svg';      // gelesen
            else if (kapitel === nummer) herz.src = 'img/herz-aktiv.svg';  // aktuell
            else herz.src = 'img/herz-offen.svg';                          // folgt
        });
    }

    // Meldet den Abschnitt, der gerade die Bildschirmmitte überdeckt.
    const beobachter = new IntersectionObserver((eintraege) => {
        eintraege.forEach((eintrag) => {
            if (eintrag.isIntersecting) {
                zeigeKapitel(Number(eintrag.target.dataset.kapitel) || 0);
            }
        });
    }, { rootMargin: '-50% 0px -50% 0px' });

    document.querySelectorAll('section').forEach((abschnitt) => beobachter.observe(abschnitt));

    // Klick auf ein Herz: zum ersten Abschnitt dieses Kapitels springen
    leiste.querySelectorAll('.herz-link').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const ziel = document.querySelector(`[data-kapitel="${link.dataset.kapitelZiel}"]`);
            if (ziel) ziel.scrollIntoView({ behavior: 'smooth' });
        });
    });
}
