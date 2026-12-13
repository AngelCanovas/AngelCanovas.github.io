import { expect, test } from '@playwright/test';

test('loads Hero renderers only when their styles are selected', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const scripts: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'script') scripts.push(new URL(request.url()).pathname);
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  const codeLoaded = () => scripts.some((path) => /\/hero-code-backdrop\.[^/]+\.js$/.test(path));
  const wavesLoaded = () => scripts.some((path) => /\/hero-backdrop\.[^/]+\.js$/.test(path));
  const toggle = page.locator('[data-style-toggle]');
  // Loads always start in original, so only the code renderer is fetched.
  await expect(page.locator('#hero')).toHaveAttribute('data-hero-backdrop-mode', 'code');
  await expect(page.locator('#hero-canvas')).toHaveAttribute('data-ready', 'true');
  expect(codeLoaded()).toBe(true);
  expect(wavesLoaded()).toBe(false);
  await toggle.click();
  await expect(page.locator('#hero')).toHaveAttribute('data-hero-backdrop-mode', 'waves');
  await expect(page.locator('#hero-canvas')).toHaveAttribute('data-ready', 'true');
  expect(wavesLoaded()).toBe(true);
  await toggle.click();
  await expect(page.locator('#hero')).toHaveAttribute('data-hero-backdrop-mode', 'none');
  await toggle.click();
  await expect(page.locator('#hero')).toHaveAttribute('data-hero-backdrop-mode', 'none');
  expect(codeLoaded()).toBe(true);
  expect(wavesLoaded()).toBe(true);
});
