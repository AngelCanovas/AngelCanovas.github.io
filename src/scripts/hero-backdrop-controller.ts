type Renderer = (root: HTMLElement, canvas: HTMLCanvasElement) => () => void;

export function initHeroBackdropController(
  root: HTMLElement,
  canvas: HTMLCanvasElement,
): () => void {
  let cleanup = () => {};
  let activeStyle = '';
  let generation = 0;

  const syncBackdrop = () => {
    const style = document.documentElement.dataset.style ?? 'technical';
    if (style === activeStyle) return;
    const request = ++generation;
    cleanup();
    cleanup = () => {};
    activeStyle = style;
    delete canvas.dataset.ready;
    root.dataset.heroBackdropMode =
      style === 'original' ? 'code' : style === 'editorial' ? 'waves' : 'none';

    const activate = (initialize: Renderer) => {
      if (request === generation) cleanup = initialize(root, canvas);
    };
    if (style === 'original') {
      void import('./hero-code-backdrop')
        .then((module) => activate(module.initHeroCodeBackdrop))
        .catch((error) => console.error('[init]', error));
    } else if (style === 'editorial') {
      if (window.matchMedia('(hover: none), (pointer: coarse)').matches) {
        // The waves canvas is never painted on coarse-primary pointers and
        // its backdrop is display:none there. Skip loading it, but keep the
        // data-hero-paused sync the waves module owns (CSS pauses the hero
        // atmosphere from it and tests rely on the attribute).
        canvas.width = 300;
        canvas.height = 150;
        delete canvas.dataset.ready;
        let visible = true;
        const syncPaused = () => {
          root.toggleAttribute('data-hero-paused', !visible || document.hidden);
        };
        const intersection =
          typeof IntersectionObserver !== 'undefined'
            ? new IntersectionObserver((entries) => {
                visible = entries.some((entry) => entry.isIntersecting);
                syncPaused();
              })
            : null;
        intersection?.observe(root);
        document.addEventListener('visibilitychange', syncPaused);
        syncPaused();
        cleanup = () => {
          intersection?.disconnect();
          document.removeEventListener('visibilitychange', syncPaused);
          root.removeAttribute('data-hero-paused');
        };
      } else {
        void import('./hero-backdrop')
          .then((module) => activate(module.initHeroBackdrop))
          .catch((error) => console.error('[init]', error));
      }
    } else {
      canvas.width = 300;
      canvas.height = 150;
      if (window.matchMedia('(hover: none), (pointer: coarse)').matches)
        delete canvas.dataset.ready;
      else canvas.dataset.ready = 'true';
    }
  };

  const observer = new MutationObserver(syncBackdrop);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-style'],
  });
  syncBackdrop();

  return () => {
    generation += 1;
    observer.disconnect();
    cleanup();
    cleanup = () => {};
  };
}
