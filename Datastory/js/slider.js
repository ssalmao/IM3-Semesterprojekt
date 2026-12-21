/**
 * Macht einen Slider bedienbar (Pfeile ‹ und ›).
 * Alle Teile werden nur innerhalb des Slider-Elements gesucht, darum kann es
 * mehrere Slider auf der Seite geben. Nach jedem Wechsel meldet der Slider das
 * Ereignis «slidechange» (charts.js spielt dann die Diagramm-Animation ab).
 */
export function initSlider(slider) {
  const track = slider.querySelector('.slider-track');
  const slides = slider.querySelectorAll('.slide');
  const prevButton = slider.querySelector('.slider-prev');
  const nextButton = slider.querySelector('.slider-next');
  const title = slider.querySelector('.slider-title');
  const counter = slider.querySelector('.slider-count');

  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    title.textContent = slides[index].dataset.title;
    counter.textContent = `${index + 1} / ${slides.length}`;
    prevButton.disabled = index === 0;
    nextButton.disabled = index === slides.length - 1;
  }

  function goTo(index) {
    showSlide(index);
    slider.dispatchEvent(new CustomEvent('slidechange', { detail: { slide: slides[index] } }));
  }

  prevButton.addEventListener('click', () => goTo(currentIndex - 1));
  nextButton.addEventListener('click', () => goTo(currentIndex + 1));

  showSlide(0);
}
