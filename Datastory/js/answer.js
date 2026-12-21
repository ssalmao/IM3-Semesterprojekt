/**
 * Die Frage «Willst du mich heiraten?» (Figma 0.1, 0.2, 2.1, 2.2, 6.1)
 *
 * 1. Klick auf den Umschlag: Klappe geht auf, dann scrollt die Seite zum Brief.
 * 2. Klick auf Ja / Nein / Vielleicht: Kästchen wird angekreuzt, die Antwort
 *    wird gespeichert (localStorage) und die Seite scrollt zur Antwort.
 * 3. In «Deine Antwort» (2.2) bleibt nur die gewählte Karte sichtbar.
 * 4. Am Ende (6.1) zeigt der Zettel dieselbe Antwort angekreuzt.
 */
const STORAGE_KEY = 'datastory-antwort';

export function initAnswer() {
  initEnvelope();

  document.querySelectorAll('#frage .zettel-option').forEach((button) => {
    button.addEventListener('click', () => {
      const answer = button.dataset.antwort;
      localStorage.setItem(STORAGE_KEY, answer);
      showAnswer(answer);

      // Kurz warten, damit man das Häkchen sieht, dann weiter zur Antwort
      setTimeout(() => {
        document.getElementById('antwort').scrollIntoView({ behavior: 'smooth' });
      }, 600);
    });
  });

  // Wer schon einmal geantwortet hat, sieht seine Antwort wieder
  const savedAnswer = localStorage.getItem(STORAGE_KEY);
  if (savedAnswer) showAnswer(savedAnswer);
}

function showAnswer(answer) {
  // Alle Zettel mit Kästchen (2.1 und 6.1): nur die gewählte Option ankreuzen
  document
    .querySelectorAll('#frage .zettel-option, .zettel-ende .zettel-option')
    .forEach((option) => {
      const isChosen = option.dataset.antwort === answer;
      option.querySelector('.kaestchen').classList.toggle('ist-angekreuzt', isChosen);
      option.setAttribute('aria-pressed', isChosen);
    });

  // 2.2: nur die passende Karte zeigen
  document.querySelectorAll('.answer-card').forEach((card) => {
    card.hidden = card.dataset.antwort !== answer;
  });
  document.querySelector('.answers').classList.add('hat-antwort');
}

function initEnvelope() {
  const envelope = document.querySelector('.umschlag-zu');
  if (!envelope) return;

  envelope.addEventListener('click', () => {
    envelope.classList.add('ist-offen'); // CSS klappt die Klappe hoch
    setTimeout(() => {
      document.getElementById('brief').scrollIntoView({ behavior: 'smooth' });
    }, 700);
  });
}
