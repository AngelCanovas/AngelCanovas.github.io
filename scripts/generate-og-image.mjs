/**
 * Render one 1200x630 Open Graph card per locale from the built home pages so
 * the social preview always matches the real design in that language. Runs
 * after `astro build` and writes dist/og-image.jpg (EN, the historical name),
 * dist/og-image-es.jpg and dist/og-image-fr.jpg.
 */
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { startStaticServer } from './serve-dist.mjs';

const DIST = process.argv[2] ?? 'dist';

const LOCALES = [
  { suffix: '', path: '/', lang: 'en', locale: 'en-US' },
  { suffix: '-es', path: '/es/', lang: 'es', locale: 'es-ES' },
  { suffix: '-fr', path: '/fr/', lang: 'fr', locale: 'fr-FR' },
];

async function renderOgImage(browser, origin, { suffix, path, lang, locale }) {
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    locale,
    colorScheme: 'light',
    reducedMotion: 'reduce',
  });
  try {
    const page = await context.newPage();
    await page.addInitScript(
      ({ code }) => {
        Math.random = () => 0.3;
        localStorage.setItem('lang', code);
        localStorage.setItem('theme', 'light');
      },
      { code: lang },
    );
    await page.goto(`${origin}${path}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      const hide = (selector) => {
        document.querySelectorAll(selector).forEach((element) => {
          element.style.setProperty('display', 'none', 'important');
        });
      };
      hide('.header');
      hide('.scroll-top');
      // Social previews are static. Omit the controls and their subpixel button edges.
      hide('.hero-actions');
      document.querySelectorAll('[data-aos]').forEach((element) => {
        element.style.opacity = '1';
        element.style.transform = 'none';
      });
      const main = document.querySelector('main');
      if (main) main.style.marginLeft = '0';
    });
    // Wait for the real paint signals instead of a fixed delay: the fonts, the
    // first hero backdrop paint (deferred to an idle slot, so the canvas
    // announces itself with `data-ready`) and two animation frames.
    await page.waitForSelector('#hero-canvas[data-ready]', { timeout: 5_000 });
    await page.evaluate(
      () =>
        new Promise((resolve) => {
          void document.fonts.ready.then(() =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve(undefined))),
          );
        }),
    );
    await page.locator('.typed').evaluate((element) => {
      const role = JSON.parse(element.getAttribute('data-typed-items') ?? '[]')[0];
      if (!role || element.textContent?.trim() !== role) {
        throw new Error('Open Graph role is missing or incomplete');
      }
      const box = element.getBoundingClientRect();
      if (
        box.width <= 0 ||
        box.height <= 0 ||
        box.left < 0 ||
        box.top < 0 ||
        box.right > 1200 ||
        box.bottom > 630
      ) {
        throw new Error('Open Graph role is outside the captured card');
      }
    });

    const target = join(DIST, `og-image${suffix}.jpg`);
    await page.screenshot({
      path: target,
      type: 'jpeg',
      quality: 85,
      animations: 'disabled',
      clip: { x: 0, y: 0, width: 1200, height: 630 },
    });

    const size = statSync(target).size;
    if (size < 10_000) throw new Error(`${target} looks empty (${size} bytes)`);
    console.log(`[og-image] ${target} (${size} bytes)`);
  } finally {
    await context.close();
  }
}

const { server, origin } = await startStaticServer({ root: DIST });
const browser = await chromium.launch();
try {
  for (const locale of LOCALES) {
    await renderOgImage(browser, origin, locale);
  }
} finally {
  await browser.close();
  server.close();
}
