import { expect, test } from '@playwright/test';

test('portfolio filter shows only the selected category and updates ARIA state', async ({
  page,
}) => {
  await page.goto('/');
  const items = page.locator('.portfolio-item');
  const securityItems = page.locator('.portfolio-item[data-category~="security"]');
  const total = await items.count();
  const security = await securityItems.count();
  expect(security).toBeGreaterThan(0);
  expect(security).toBeLessThan(total);

  await page.locator('.filter-btn[data-filter="security"]').click();
  await expect(page.locator('.filter-btn[data-filter="security"]')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.locator('.filter-btn[data-filter="*"]')).toHaveAttribute(
    'aria-pressed',
    'false',
  );
  await expect(page.locator('.portfolio-item:not(.is-hidden)')).toHaveCount(security);
  await expect(page.locator('.portfolio-item.is-hidden').first()).toBeHidden();

  await page.locator('.filter-btn[data-filter="*"]').click();
  await expect(page.locator('.portfolio-item:not(.is-hidden)')).toHaveCount(total);
  await expect(page.locator('.portfolio-item.is-hidden')).toHaveCount(0);
});

test('selected work links open the matching case study, even behind a filter', async ({ page }) => {
  await page.goto('/');
  await page.locator('.filter-btn[data-filter="web"]').click();
  const link = page.locator('.selected-link').nth(1);
  const target = (await link.getAttribute('href')) ?? '';
  const card = page.locator(target);
  await expect(card).toBeHidden();

  await link.click();
  await expect(card).toBeInViewport();
  await expect(card.locator('details')).toHaveAttribute('open', '');
  await expect(card.locator('h3')).toHaveText('Security Audit Remediation');

  await page.goto(`/es/${target}`);
  await expect(page.locator(target)).toBeInViewport();
  await expect(page.locator(`${target} details`)).toHaveAttribute('open', '');
});

test('impact counters render locale-aware final values', async ({ page }) => {
  await page.goto('/');
  await page.locator('#stats').scrollIntoViewIfNeeded();
  await expect(page.locator('.stat-number').nth(2)).toHaveText('4.23', { timeout: 5000 });
});

test('impact counters use Spanish decimal formatting on the Spanish page', async ({ page }) => {
  await page.goto('/es/');
  await page.locator('#stats').scrollIntoViewIfNeeded();
  await expect(page.locator('.stat-number').nth(2)).toHaveText('4,23', { timeout: 5000 });
});

test('the quote rotation can be paused with the keyboard', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('[data-quote-pause]');
  await button.scrollIntoViewIfNeeded();
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await expect(button).toHaveAttribute('aria-label', 'Pause quote rotation');

  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect(button).toHaveAttribute('aria-label', 'Resume quote rotation');

  await page.keyboard.press('Enter');
  await expect(button).toHaveAttribute('aria-pressed', 'false');
});

test('section anchors leave room for the fixed mobile header', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const margin = await page
    .locator('#about')
    .evaluate((element) => getComputedStyle(element).scrollMarginTop);
  expect(margin).toBe('72px');
});

test('a malformed hash does not break the page', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/#123');
  await page.goto('/#%');

  expect(errors).toEqual([]);
  await expect(page.locator('h1')).toBeVisible();
});

test('TPS Stats links to the published repository across the portfolio and CV', async ({
  page,
}) => {
  const repository = 'https://github.com/AngelCanovas/opencode-tps-stats';
  for (const locale of ['', 'es/', 'fr/']) {
    await page.goto(`/${locale}`);
    const demo = page.locator('#selected-work .open-source');
    await expect(demo.getByRole('link')).toHaveAttribute('href', repository);
    await expect(demo.getByRole('img')).toHaveAccessibleName(/TPS Stats/);
    const card = page.locator('.portfolio-item').filter({ hasText: 'TPS Stats' });
    await expect(card.getByRole('link')).toHaveAttribute('href', repository);
    await page.goto(`/cv/${locale}`);
    const project = page.locator('.cv-project');
    await expect(project.getByRole('link')).toHaveAttribute('href', repository);
    await expect(project).toContainText('OpenCode Desktop');
  }
});
