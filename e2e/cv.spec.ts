import { expect, test } from '@playwright/test';
import { cvContent } from '../src/data/cv';
import { personal } from '../src/data/site';

const routes = [
  { lang: 'en', path: '/cv/' },
  { lang: 'es', path: '/cv/es/' },
  { lang: 'fr', path: '/cv/fr/' },
] as const;

for (const { lang, path } of routes) {
  test(`online CV in ${lang} keeps all sections linked, X contact and updated facts`, async ({
    page,
  }) => {
    await page.goto(path);
    const c = cvContent[lang];
    const indexHrefs = await page
      .locator('.cv-index a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    const sectionIds = await page
      .locator('article.cv-doc section[id]')
      .evaluateAll((sections) => sections.map((section) => `#${section.id}`));
    expect(indexHrefs).toEqual(sectionIds);
    expect(indexHrefs).toEqual([
      '#summary',
      '#highlights',
      '#experience',
      '#project',
      '#skills',
      '#education',
      '#certifications',
      '#languages',
      '#home-lab',
    ]);
    for (const href of indexHrefs) {
      expect(href).toBeTruthy();
      await expect(page.locator(href!)).toHaveCount(1);
    }

    await expect(page.locator('.cv-head h1')).toHaveText(personal.fullName);
    await expect(page.locator('.cv-role')).toContainText(c.role);
    await expect(page.locator(`.cv-contact a[href="${personal.x}"]`)).toContainText(
      `x.com/${personal.xHandle}`,
    );
    await expect(page.locator('.cv-doc')).toContainText('B2');
    await expect(page.locator('.cv-foot p')).toContainText(c.ui.updatedPrefix);
    await expect(page.locator('.cv-mobile-pdf')).toHaveAttribute('aria-label', c.ui.download);
  });
}

test('desktop index is sticky and anchor jumps land below it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/cv/es/');
  await expect(page.locator('.cv-index')).toHaveCSS('position', 'sticky');
  await page.locator('.cv-index a[href="#skills"]').click();
  await expect.poll(() => page.evaluate(() => window.location.hash)).toBe('#skills');
  await expect
    .poll(() =>
      page.evaluate(() => {
        const index = document.querySelector('.cv-index')!.getBoundingClientRect();
        const heading = document.querySelector('#skills h2')!.getBoundingClientRect();
        return (
          Math.round(index.top) === 0 &&
          heading.top >= index.bottom &&
          heading.top <= index.bottom + 48
        );
      }),
    )
    .toBe(true);
});

test.describe('clipboard and share actions', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  test('copy text, copy Markdown and fallback share write the expected content', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
    });
    await page.goto('/cv/');
    const c = cvContent.en;
    const copyButtons = page.locator('[data-copy-cv]');
    await expect(copyButtons).toHaveCount(2);

    await copyButtons.nth(0).click();
    await expect(copyButtons.nth(0)).toHaveText(c.ui.copied);
    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).toContain(personal.fullName.toUpperCase());
    expect(text).toContain('PROFESSIONAL EXPERIENCE');

    await copyButtons.nth(1).click();
    await expect(copyButtons.nth(1)).toHaveText(c.ui.markdownCopied);
    const markdown = await page.evaluate(() => navigator.clipboard.readText());
    expect(markdown.startsWith(`# ${personal.fullName} — CV`)).toBe(true);
    expect(markdown).toContain('## Professional summary');

    await page.locator('[data-share-cv]').click();
    await expect(page.locator('[data-cv-status]')).toHaveText(c.ui.linkCopied);
    const sharedUrl = await page.evaluate(() => navigator.clipboard.readText());
    expect(sharedUrl).toContain('/cv/');
  });

  test('native share uses the Web Share API when available', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: async (data: ShareData) => {
          (window as unknown as { __shared: ShareData }).__shared = data;
        },
      });
    });
    await page.goto('/cv/es/');
    await page.locator('[data-share-cv]').click();
    await expect(page.locator('[data-cv-status]')).toHaveText(cvContent.es.ui.shared);
    const shared = await page.evaluate(
      () => (window as unknown as { __shared?: ShareData }).__shared,
    );
    expect(shared?.url).toContain('/cv/es/');
    expect(shared?.title).toContain('Angel Cánovas Mula');
  });
});

test('mobile PDF shortcut and back-to-top work without overflowing', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/cv/');
  await expect(page.locator('.cv-mobile-pdf')).toBeVisible();
  await expect(page.locator('[data-cv-top]')).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, 1200));
  await expect(page.locator('[data-cv-top]')).toBeVisible();
  await page.locator('[data-cv-top]').click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
  ).toBeLessThanOrEqual(0);

  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.cv-mobile-pdf')).toBeHidden();
});
