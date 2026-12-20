/**
 * Die Frage «Willst du mich heiraten?» (Figma 0.1, 0.2, 2.1, 2.2, 6.1)
 *
 * 1. Klick auf den Umschlag: Klappe geht auf, dann scrollt die Seite zum Brief.
 * 2. Klick auf Ja / Nein / Vielleicht: Kästchen wird angekreuzt, die Antwort
 *    wird gespeichert (localStorage) und die Seite scrollt zur Antwort.
 * 3. In «Deine Antwort» (2.2) bleibt nur die gewählte Karte sichtbar.
 * 4. Am Ende (6.1) zeigt der Zettel dieselbe Antwort angekreuzt.
 */
const SPEICHER_SCHLUESSEL = 'datastory-antwort';

export function initAntwort() {
    initUmschlag();

    const buttons = document.querySelectorAll('#frage .zettel-option');
    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const antwort = button.dataset.antwort;
            localStorage.setItem(SPEICHER_SCHLUESSEL, antwort);
            zeigeAntwort(antwort);

            // Kurz warten, damit man das Häkchen sieht, dann weiter zur Antwort
            setTimeout(() => {
                document.getElementById('antwort').scrollIntoView({ behavior: 'smooth' });
            }, 600);
        });
    });

    // Wer schon einmal geantwortet hat, sieht seine Antwort wieder
    const gespeichert = localStorage.getItem(SPEICHER_SCHLUESSEL);
    if (gespeichert) zeigeAntwort(gespeichert);
}

function zeigeAntwort(antwort) {
    // Alle Zettel mit Kästchen (2.1 und 6.1): nur die gewählte Option ankreuzen
    document.querySelectorAll('#frage .zettel-option, .zettel-ende .zettel-option').forEach((option) => {
        const gewaehlt = option.dataset.antwort === antwort;
        option.querySelector('.kaestchen').classList.toggle('ist-angekreuzt', gewaehlt);
        option.setAttribute('aria-pressed', gewaehlt);
    });

    // 2.2: nur die passende Karte zeigen
    document.querySelectorAll('.answer-card').forEach((karte) => {
        karte.hidden = karte.dataset.antwort !== antwort;
    });
    document.querySelector('.answers').classList.add('hat-antwort');
}

function initUmschlag() {
    const umschlag = document.querySelector('.umschlag-zu');
    if (!umschlag) return;

    umschlag.addEventListener('click', () => {
        umschlag.classList.add('ist-offen'); // CSS klappt die Klappe hoch
        setTimeout(() => {
            document.getElementById('brief').scrollIntoView({ behavior: 'smooth' });
        }, 700);
    });
}
