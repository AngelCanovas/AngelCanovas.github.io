import { initMobileNav } from './mobile-nav';
import { onPage, safeInit } from './safe-init';
import { initScrollReveal } from './scroll-reveal';
import { initScrollTop } from './scroll-top';
import { initScrollspy } from './scrollspy';
import { initThemeToggle } from './theme';
import { initStyleToggle } from './style';
import { initEditorialMotion } from './editorial-motion';

/**
 * The progress backdrop is decorative canvas work that is only visible at
 * desktop widths once the hero has scrolled away (below 1200px it is
 * `display: none`). Loading its module eagerly taxed every first paint, so
 * it is imported on first use: at desktop widths after the hero, and never
 * on smaller viewports unless the window grows and the hero is passed.
 */
function initStyleProgressBackdropWhenNeeded() {
  let styleProgressStarted = false;
  let cleanup: (() => void) | undefined;
  const onScrollOrResize = () => {
    if (styleProgressStarted) return;
    if (window.matchMedia('(max-width: 1199px)').matches) return;
    const hero = document.getElementById('hero');
    if (hero && window.scrollY < hero.clientHeight) return;
    styleProgressStarted = true;
    window.removeEventListener('scroll', onScrollOrResize);
    window.removeEventListener('resize', onScrollOrResize);
    void import('./style-progress-backdrop')
      .then((module) => {
        if (backdrop?.isConnected) cleanup = module.initStyleProgressBackdrop();
      })
      .catch((error) => console.error('[init]', error));
  };
  // The backdrop module also owns the initial hidden state of this inert
  // decorative layer. Apply that one sync eagerly so assistive technology
  // never sees an unsynced backdrop while the painting code is deferred.
  const backdrop = document.querySelector<HTMLElement>('[data-style-progress-backdrop]');
  const heroAtLoad = document.getElementById('hero');
  if (
    backdrop &&
    heroAtLoad &&
    window.scrollY < heroAtLoad.clientHeight &&
    !backdrop.hasAttribute('aria-hidden')
  ) {
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('inert', '');
  }
  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);
  onScrollOrResize();
  return () => {
    window.removeEventListener('scroll', onScrollOrResize);
    window.removeEventListener('resize', onScrollOrResize);
    cleanup?.();
  };
}

export function initPortfolio(): void {
  safeInit(initThemeToggle);
  safeInit(initStyleToggle);
  onPage(initStyleProgressBackdropWhenNeeded);
  safeInit(initMobileNav);
  onPage(initScrollTop);
  onPage(initScrollReveal);
  onPage(initScrollspy);
  onPage(initEditorialMotion);
}
