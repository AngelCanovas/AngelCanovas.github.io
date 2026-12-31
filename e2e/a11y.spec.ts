import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

function luminance(rgb: number[]) {
  const linear = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

const pages = [
  { path: '/', name: 'portfolio EN' },
  { path: '/es/', name: 'portfolio ES' },
  { path: '/fr/', name: 'portfolio FR' },
  { path: '/cv/', name: 'online CV EN' },
  { path: '/cv/es/', name: 'online CV ES' },
  { path: '/cv/fr/', name: 'online CV FR' },
  { path: '/404.html', name: '404 page' },
];

for (const { path, name } of pages) {
  test(`no serious or critical accessibility violations on ${name}`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('theme', 'light'));
    await page.goto(path, { waitUntil: 'networkidle' });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    const blocking = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );
    expect(
      blocking.map((violation) => ({ id: violation.id, nodes: violation.nodes.length })),
      JSON.stringify(blocking, null, 2),
    ).toEqual([]);
  });
}

test('the page stays readable when JavaScript is disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');

  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#skills h2')).toBeVisible();
  await context.close();
});

test('without JavaScript the sidebar stays usable and the hamburger is hidden', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('#header')).toBeVisible();
  await expect(page.locator('#navmenu a[href="#about"]')).toBeVisible();
  await expect(page.locator('.header-toggle')).toBeHidden();

  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(horizontalOverflow).toBeLessThanOrEqual(0);

  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('#header')).toBeVisible();
  await expect(page.locator('#navmenu a[href="#about"]')).toBeVisible();
  await context.close();
});

test('the skip link is the first stop for keyboard users and is not covered', async ({ page }) => {
  await page.goto('/');

  await page.keyboard.press('Tab');
  const focused = page.locator(':focus');
  await expect(focused).toHaveAttribute('href', '#main-content');
  const visibleUnderPointer = await focused.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const top = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return top === element || element.contains(top);
  });
  expect(visibleUnderPointer).toBe(true);
});

test.describe('hero eyebrow contrast', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const route of ['/', '/es/']) {
    for (const width of [390, 1440]) {
      for (const theme of ['light', 'dark']) {
        test(`original ${theme} ${route} at ${width}`, async ({ page }) => {
          await page.setViewportSize({ width, height: 900 });
          await page.addInitScript(
            ({ theme, lang }) => {
              Math.random = () => 0.01;
              localStorage.setItem('theme', theme);
              localStorage.setItem('lang', lang);
            },
            { theme, lang: route === '/' ? 'en' : 'es' },
          );
          await page.goto(route);
          await page.evaluate(() => document.fonts.ready);
          await expect(page.locator('html')).toHaveAttribute('data-style', 'original');
          await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
          await expect(page.locator('html')).toHaveAttribute('lang', route === '/' ? 'en' : 'es');
          const eyebrow = page.locator('.hero-eyebrow');
          await expect(eyebrow).toBeVisible();
          const { box, foreground, lines } = await eyebrow.evaluate((element) => {
            const range = document.createRange();
            range.selectNodeContents(element);
            const rect = range.getBoundingClientRect();
            return {
              box: { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom },
              foreground: getComputedStyle(element)
                .color.match(/[\d.]+/g)!
                .slice(0, 3)
                .map(Number),
              lines: range.getClientRects().length,
            };
          });
          expect(lines).toBe(1);
          const x = Math.ceil(box.left);
          const sampleWidth = Math.floor(box.right) - x;
          expect(sampleWidth).toBeGreaterThan(0);
          const foregroundLuminance = luminance(foreground);

          for (const y of [Math.floor(box.top) - 2, Math.ceil(box.bottom) + 1]) {
            const png = await page.screenshot({
              clip: { x, y, width: sampleWidth, height: 1 },
              scale: 'css',
            });
            const backgrounds = await page.evaluate(async (base64) => {
              const image = new Image();
              image.src = `data:image/png;base64,${base64}`;
              await image.decode();
              const canvas = document.createElement('canvas');
              canvas.width = image.width;
              canvas.height = image.height;
              const context = canvas.getContext('2d')!;
              context.drawImage(image, 0, 0);
              const pixels = context.getImageData(0, 0, image.width, 1).data;
              return Array.from({ length: image.width }, (_, index) =>
                Array.from(pixels.slice(index * 4, index * 4 + 3)),
              );
            }, png.toString('base64'));
            const contrasts = backgrounds.map((background) => {
              const values = [foregroundLuminance, luminance(background)];
              return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
            });
            expect(
              Math.min(...contrasts),
              `original ${theme} ${route} at ${width}: eyebrow/background contrast at y=${y}`,
            ).toBeGreaterThanOrEqual(4.5);
          }
        });
      }
    }
  }
});

test.describe('progress control keyboard focus', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });

  for (const route of ['/', '/es/']) {
    for (const theme of ['light', 'dark']) {
      for (const [index, style] of ['original', 'editorial', 'technical', 'noir'].entries()) {
        test(`rendered focus contrast ${style} ${theme} ${route}`, async ({ page }) => {
          await page.addInitScript(
            ({ theme, lang }) => {
              localStorage.setItem('theme', theme);
              localStorage.setItem('lang', lang);
            },
            { index, theme, lang: route === '/' ? 'en' : 'es' },
          );
          await page.goto(route);
          for (let i = 0; i < index; i++) {
            await page.locator('[data-style-toggle]').click();
          }
          await expect(page.locator('html')).toHaveAttribute('data-style', style);
          // A real scroll gesture takes precedence over style-change scroll restoration.
          const distance = await page
            .locator('#hero')
            .evaluate((hero) => hero.getBoundingClientRect().bottom + 100);
          await page.mouse.move(720, 450);
          await page.mouse.wheel(0, distance);
          await expect(page.locator('[data-style-progress-backdrop]')).toHaveAttribute(
            'data-hero-visible',
            'false',
          );
          await page
            .locator('#main-content')
            .evaluate((element) => element.focus({ preventScroll: true }));
          await page.keyboard.press('Tab');
          const control = page.locator('[data-style-progress-control]');
          await expect(control).toBeFocused();
          expect(await control.evaluate((element) => element.matches(':focus-visible'))).toBe(true);
          await expect(control).toHaveCSS('outline-width', '2px');
          for (const warning of [false, true]) {
            if (warning) {
              await page.emulateMedia({ reducedMotion: 'no-preference' });
              await page
                .locator('[data-style-progress-backdrop]')
                .evaluate((element) => element.classList.add('style-progress--warning'));
              await page.locator('[data-style-progress-tube]').evaluate((element) => {
                for (const animation of element.getAnimations()) {
                  animation.pause();
                  animation.currentTime = 525;
                }
              });
            }
            const box = await control.boundingBox();
            if (!box) throw new Error('Focused progress control has no rendered box');
            const png = await page.screenshot({
              clip: {
                x: Math.floor(box.x) - 6,
                y: Math.floor(box.y + box.height / 2),
                width: 8,
                height: 1,
              },
            });
            const [background, outline] = await page.evaluate(async (base64) => {
              const image = new Image();
              image.src = `data:image/png;base64,${base64}`;
              await image.decode();
              const canvas = document.createElement('canvas');
              canvas.width = image.width;
              canvas.height = image.height;
              const context = canvas.getContext('2d')!;
              context.drawImage(image, 0, 0);
              return [1, 3].map((x) => [...context.getImageData(x, 0, 1, 1).data].slice(0, 3));
            }, png.toString('base64'));
            const values = [luminance(background), luminance(outline)];
            const contrast = (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
            expect(
              contrast,
              `${style} ${theme} warning=${warning} rendered outline/background contrast`,
            ).toBeGreaterThanOrEqual(3);
          }
        });
      }
    }
  }
});

test('the mobile navigation is keyboard operable and exposes ARIA state', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const toggle = page.locator('.header-toggle');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#header')).toHaveClass(/header-show/);
  await expect(page.locator('#main-content')).toHaveAttribute('inert', '');
  await expect(page.locator('.skip-link')).toHaveAttribute('inert', '');
  await expect(page.locator('#navmenu a').first()).toBeFocused();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#header')).not.toHaveClass(/header-show/);
  await expect(page.locator('#main-content')).not.toHaveAttribute('inert', '');
  await expect(page.locator('body')).toHaveCSS('overflow', 'visible');
  await expect(toggle).toBeFocused();
});

test('the closed mobile navigation is unreachable by keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  for (let index = 0; index < 15; index += 1) {
    await page.keyboard.press('Tab');
    const focusedInsideNav = await page.evaluate(() =>
      Boolean(document.activeElement?.closest('#navmenu, .social-links, .lang-switch')),
    );
    expect(focusedInsideNav).toBe(false);
  }
});

test('choosing a section in the mobile menu moves focus to that section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await page.locator('.header-toggle').click();
  await page.locator('#navmenu a[href="#about"]').click();

  await expect(page.locator('#about')).toBeFocused();
  await expect(page.locator('#about')).toHaveAttribute('tabindex', '-1');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});

test.describe('dark colour scheme', () => {
  test.use({ colorScheme: 'dark' });

  for (const { path, name } of pages) {
    test(`no serious or critical accessibility violations on ${name} in dark mode`, async ({
      page,
    }) => {
      await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
      await page.goto(path, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const blocking = results.violations.filter(
        (violation) => violation.impact === 'critical' || violation.impact === 'serious',
      );
      expect(
        blocking.map((violation) => ({ id: violation.id, nodes: violation.nodes.length })),
        JSON.stringify(blocking, null, 2),
      ).toEqual([]);
    });
  }

  test('the online CV keeps its light tokens', async ({ page }) => {
    await page.goto('/cv/');
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    await expect(page.locator('body')).toHaveClass(/cv-page/);
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('continuous animations are disabled', async ({ page }) => {
    await page.goto('/');

    const animation = await page
      .locator('.hero-availability-dot')
      .evaluate((element) => getComputedStyle(element).animationName);
    expect(animation).toBe('none');
    await expect(page.locator('[data-quote-pause]')).toBeHidden();
  });
});

test.describe('scroll reveal', () => {
  test('a jump to the bottom never leaves content invisible', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, document.body.scrollHeight);
    });

    await expect
      .poll(
        () =>
          page
            .locator('[data-aos]')
            .evaluateAll(
              (elements) =>
                elements.filter((element) => getComputedStyle(element).opacity === '0').length,
            ),
        { timeout: 5000 },
      )
      .toBe(0);
  });

  test('a section below the fold still fades in on a normal scroll', async ({ page }) => {
    await page.goto('/');
    const target = page.locator('#resume [data-aos]').first();
    await expect(target).toHaveClass(/aos-ready/);
    await expect(target).not.toHaveClass(/aos-animate/);

    const transition = await target.evaluate(
      (element) => getComputedStyle(element).transitionDuration,
    );
    expect(transition).not.toBe('0s');

    await target.scrollIntoViewIfNeeded();
    await expect(target).toHaveClass(/aos-animate/);
    await expect(target).toHaveCSS('opacity', '1');
  });
});
