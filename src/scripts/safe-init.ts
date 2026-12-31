/** Run one client module; a failure must never take the rest of the page down. */
export function safeInit(init: () => void): void {
  try {
    init();
  } catch (error) {
    console.error('[init]', error);
  }
}

/** Astro runs bundled scripts once, but each language has its own DOM. */
export function onPage(init: () => void | (() => void)): void {
  const mount = () =>
    safeInit(() => {
      const cleanup = init();
      if (cleanup) document.addEventListener('astro:before-swap', cleanup, { once: true });
    });
  mount();
  document.addEventListener('astro:after-swap', mount);
}
