import { expect, test } from '@playwright/test';

test('menu follows the reading order and both X links open the same profile', async ({ page }) => {
  const sections = ['hero', 'about', 'portfolio', 'skills', 'resume', 'services', 'contact'];
  await page.setViewportSize({ width: 1366, height: 650 });
  for (const route of ['/', '/es/', '/fr/']) {
    await page.goto(route);
    expect(
      await page
        .locator('#navmenu a')
        .evaluateAll((links) => links.map((a) => a.getAttribute('href'))),
    ).toEqual(sections.map((id) => `#${id}`));
    expect(
      await page.locator('main > section[id]').evaluateAll((els) => els.map((el) => el.id)),
    ).toEqual([...sections, 'quote']);
    await expect(page.locator('#header img')).toHaveCount(0);
    await expect(page.locator('#about .about-portrait')).toBeVisible();
    for (const container of ['#header .sidebar-name + .sidebar-social', '#contact']) {
      const link = page.locator(`${container} a[href="https://x.com/acanovas_dev"]`);
      await expect(link).toHaveAccessibleName(/X.*@acanovas_dev/);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link.locator('svg use')).toHaveAttribute('href', '/sprite.svg#twitter-x');
    }
  }
});

test('all navigation and the CV fit short laptops and the open phone drawer', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of ['/', '/es/', '/fr/']) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [1366, 650],
      [1280, 600],
      [1200, 540],
      [320, 568],
    ]) {
      await page.setViewportSize({ width, height });
      if (width < 1200) await page.locator('.header-toggle').click();
      const header = page.locator('#header');
      await expect(header.locator('a[href="#contact"]')).toBeInViewport({ ratio: 1 });
      await expect(header.locator('.sidebar-cv')).toBeInViewport({ ratio: 1 });
      expect(
        await header.evaluate((el) => [
          el.scrollHeight - el.clientHeight,
          el.scrollWidth - el.clientWidth,
          el.scrollTop,
        ]),
      ).toEqual([0, 0, 0]);
    }
  }
});

test('switching languages keeps navigation, filters and case studies live', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1366, height: 650 });
  await page.goto('/es/');
  for (const locale of ['fr', 'en', 'es']) {
    await page.locator(`[data-set-lang="${locale}"]`).click();
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    const link = page.locator('#navmenu a[href="#portfolio"]');
    await link.click();
    await expect(link).toHaveAttribute('aria-current', 'true');
    await page.locator('[data-filter="security"]').click();
    await expect(page.locator('.portfolio-item:visible')).toHaveCount(1);
    await page.locator('.selected-link[href="#project-7"]').click();
    await expect(page.locator('#project-7 details')).toHaveAttribute('open', '');
    await page.locator('#scroll-top').click();
    await expect(page.locator('#hero')).toBeInViewport();
  }
});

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
  const link = page.locator('.selected-link[href="#project-4"]');
  const target = (await link.getAttribute('href')) ?? '';
  const card = page.locator(target);
  await expect(card).toBeHidden();

  await link.click();
  await expect(card).toBeInViewport();
  await expect(card.locator('details')).toHaveAttribute('open', '');
  await expect(card.getByRole('heading')).toHaveText('Security Audit Remediation');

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
    const groups = page.locator('#portfolio .project-group');
    await expect(groups.nth(0).locator('.portfolio-item')).toHaveCount(4);
    await expect(groups.nth(1).locator('.portfolio-item')).toHaveCount(3);
    const demo = groups.nth(1).locator('.open-source');
    await expect(demo.locator('.portfolio-external')).toHaveAttribute('href', repository);
    const figures = demo.locator('figure');
    await expect(figures).toHaveCount(2);
    await expect(figures.first()).toContainText(/82\s*%.*18\s*%/);
    await expect(figures.last()).toContainText(/Token stats|Estadísticas|Statistiques/);
    await expect(figures.last()).toContainText('48');
    for (const figure of await figures.all()) {
      const image = figure.getByRole('img');
      await expect(image).toHaveAccessibleName(/TPS Stats/);
      await expect(figure.getByRole('link')).toHaveAttribute(
        'href',
        (await image.getAttribute('src'))!,
      );
    }
    await page.locator('.filter-btn[data-filter="personal"]').click();
    await expect(groups.nth(0)).toBeHidden();
    await expect(groups.nth(1).locator('.portfolio-item:visible')).toHaveCount(3);
    await page.locator('.filter-btn[data-filter="security"]').click();
    await expect(groups.nth(1)).toBeHidden();
    await page.locator('#selected-work a[href="#project-7"]').click();
    await expect(demo.locator('details')).toHaveAttribute('open', '');
    await expect(demo).toBeInViewport();
    const card = page.locator('.portfolio-item').filter({ hasText: 'TPS Stats' });
    await expect(card.locator('.portfolio-external')).toHaveAttribute('href', repository);
    await expect(card.locator('details img')).toBeVisible();
    await page.locator('.hero-actions a[href="/cv/' + locale + '"]').click();
    await expect(page).toHaveURL(new RegExp(`/cv/${locale}$`));
    await page.locator('.cv-index a[href="#project"]').click();
    const project = page.locator('.cv-project');
    await expect(project).toBeInViewport();
    await expect(project.locator('a[href^="https:"]')).toHaveAttribute('href', repository);
    await expect(project.locator('a[href$="#project-7"]')).toHaveAttribute(
      'href',
      `/${locale}#project-7`,
    );
    await expect(project).toContainText('OpenCode Desktop');
    await expect(page.locator('.cv-foot a[download]')).toHaveAttribute(
      'href',
      `/cv/angel-canovas-cv-${locale.slice(0, 2) || 'en'}.pdf`,
    );
    await page.locator('.cv-foot a[href$="#contact"]').click();
    await expect(page.locator('#contact')).toBeInViewport();
  }
});

test('CV keeps the project across languages and links to both screenshots', async ({ page }) => {
  await page.goto('/cv/es/#project');
  await page.locator('[data-set-standalone-lang="fr"]').click();
  await expect(page).toHaveURL('/cv/fr/#project');
  await expect(page.locator('#project')).toBeInViewport();
  await page.locator('#project a[href$="#project-7"]').click();
  await expect(page).toHaveURL('/fr/#project-7');
  await expect(page.locator('#project-7')).toBeInViewport();
  for (const img of await page.locator('#project-7 figure img').all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate((el: HTMLImageElement) => el.decode());
  }
});
