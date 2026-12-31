/** Reveal the back-to-top control once the reader has scrolled the CV. */
export function initCvTop(): void {
  const link = document.querySelector<HTMLElement>('[data-cv-top]');
  if (!link) return;

  const update = () => {
    link.hidden = window.scrollY < 360;
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}
