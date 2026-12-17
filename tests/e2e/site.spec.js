const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const ROOT = path.resolve(__dirname, '../..');
const POSTS = ['three-swims-and-a-long-lunch', 'when-to-visit-vela-by-month', 'market-day-in-the-old-town'];

async function imagesLoaded(page) {
  await page.evaluate(() => { document.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }); });
  await expect.poll(() => page.$$eval('img', (imgs) => imgs.every((i) => i.complete && i.naturalWidth > 0)), { timeout: 7000 }).toBe(true);
}

test('home renders poster hero, facts, experiences, planner band, stays, and notes', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Find your');
  await expect(page.locator('.vv-facts div')).toHaveCount(4);
  await expect(page.locator('.exp-card')).toHaveCount(4);
  await expect(page.locator('.ticket-preview li')).toHaveCount(5);
  await expect(page.locator('.stay-card')).toHaveCount(3);
  await expect(page.locator('.note-teaser')).toHaveCount(2);
  await imagesLoaded(page);
  expect(errors).toEqual([]);
});

test('experience filters update cards and count by category', async ({ page }) => {
  await page.goto('/pages/experiences.html');
  await expect(page.locator('.exp-card')).toHaveCount(13);
  await page.locator('[data-cat-filter="Food"]').click();
  await expect(page.locator('.exp-card:not([hidden])')).toHaveCount(4);
  await expect(page.locator('#exp-count')).toHaveText('Showing 4 of 13 experiences');
  await page.locator('[data-cat-filter="Culture"]').click();
  await expect(page.locator('.exp-card:not([hidden])')).toHaveCount(3);
  await expect(page.locator('[data-cat-filter="Culture"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-cat-filter="All"]').click();
  await expect(page.locator('.exp-card:not([hidden])')).toHaveCount(13);
});

test('planner generates day cards that match length and pace', async ({ page }) => {
  await page.goto('/pages/planner.html');
  await expect(page.locator('#ticket-title')).toHaveText('5 days in Vela');
  await expect(page.locator('.planner-day')).toHaveCount(5);
  await expect(page.locator('.planner-day').first().locator('.itinerary-block')).toHaveCount(3);
  await expect(page.locator('.planner-day').first().locator('.itinerary-block').first()).toContainText('Arrive in Vela');
  await page.locator('input[name="length"][value="3"]').check();
  await expect(page.locator('.planner-day')).toHaveCount(3);
  await expect(page.locator('#ticket-title')).toHaveText('3 days in Vela');
  await page.locator('input[name="pace"][value="easy"]').check();
  await expect(page.locator('.planner-day').first().locator('.itinerary-block')).toHaveCount(2);
  await expect(page.locator('#ticket-blocks')).toHaveText('6 stops');
  await page.locator('input[name="pace"][value="full"]').check();
  await expect(page.locator('.planner-day').first().locator('.itinerary-block')).toHaveCount(4);
  await expect(page.locator('#itinerary-note')).toContainText('Full pace');
});

test('planner prioritises matching interests and updates ticket summary', async ({ page }) => {
  await page.goto('/pages/planner.html');
  await page.locator('input[name="length"][value="3"]').check();
  await page.locator('#trip-season').selectOption('Early autumn (September to October)');
  await page.locator('input[name="interest"][value="Food and markets"]').check();
  await expect(page.locator('#ticket-interests')).toHaveText('Food and markets');
  await expect(page.locator('#ticket-sub')).toHaveText('Balanced pace / Early autumn');
  const firstDay = page.locator('.planner-day').first();
  await expect(firstDay).toContainText('Market morning and producer tasting');
  await expect(firstDay).toContainText('Vineyard terraces and farmhouse lunch');
});

test('planner validates contact and interests then persists saved itinerary', async ({ page }) => {
  await page.goto('/pages/planner.html');
  await page.locator('.trip-ticket button[type="submit"]').click();
  await expect(page.locator('#trip-result')).toBeHidden();
  await expect(page.locator('#trip-status')).toContainText('name and a valid email');
  await page.locator('#trip-name').fill('Mina Sol');
  await page.locator('#trip-email').fill('mina@example.com');
  await page.locator('.trip-ticket button[type="submit"]').click();
  await expect(page.locator('#trip-result')).toBeHidden();
  await expect(page.locator('#trip-status')).toContainText('at least one interest');
  await page.locator('input[name="interest"][value="Beach and swim"]').check();
  await page.locator('.trip-ticket button[type="submit"]').click();
  await expect(page.locator('#trip-result')).toBeVisible();
  await expect(page.locator('#trip-result')).toContainText('Mina Sol');
  await expect(page.locator('#trip-result')).toContainText('5 days in Vela');
  await expect(page.locator('#trip-result')).toContainText('VV-2026-');
  await page.reload();
  await expect(page.locator('#trip-result')).toBeVisible();
  await expect(page.locator('#trip-result')).toContainText('Mina Sol');
});

test('stays page lists three stays, area guidance, and prices', async ({ page }) => {
  await page.goto('/pages/stays.html');
  await expect(page.locator('.stay-row')).toHaveCount(3);
  await expect(page.locator('.stay-row').first()).toContainText('Casa das Mares');
  await expect(page.locator('.stay-row').nth(2)).toContainText('$210');
  await expect(page.locator('.area-grid article')).toHaveCount(3);
  await imagesLoaded(page);
});

test('travel notes index and article render complete content', async ({ page }) => {
  await page.goto('/pages/notes.html');
  await expect(page.locator('.note-row')).toHaveCount(3);
  await page.goto('/pages/notes/when-to-visit-vela-by-month.html');
  await expect(page.locator('h1')).toHaveText('When to visit Vela, by month');
  await expect(page.locator('.article-prose p')).toHaveCount(2);
  await expect(page.locator('.article-prose blockquote')).toBeVisible();
  await expect(page.locator('.article-aside a.btn')).toHaveAttribute('href', 'pages/planner.html');
  await imagesLoaded(page);
});

test('experiences page lists all categories and prices', async ({ page }) => {
  await page.goto('/pages/experiences.html');
  await expect(page.locator('.exp-card')).toHaveCount(13);
  await expect(page.locator('.exp-card').nth(1)).toContainText('Harbour sail at golden hour');
  await expect(page.locator('.exp-card').nth(1)).toContainText('From $58');
  await expect(page.locator('.exp-card').nth(12)).toContainText('Night swim and stargazing');
  await imagesLoaded(page);
});

test('all routes render and internal links resolve', async ({ page }) => {
  const routes = ['index.html', 'pages/experiences.html', 'pages/planner.html', 'pages/stays.html', 'pages/notes.html', ...POSTS.map((slug) => `pages/notes/${slug}.html`)];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const route of routes) {
    await page.goto('/' + (route === 'index.html' ? '' : route));
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.title()).not.toBe('');
    await expect(page.locator('.site-footer a[href="https://github.com/gtkrshnaaa"]')).toBeVisible();
    const links = await page.$$eval('a[href]', (nodes) => nodes.map((n) => ({ raw: n.getAttribute('href'), absolute: n.href })));
    for (const link of links) {
      if (!link.raw || link.raw.startsWith('#') || link.raw.startsWith('mailto:')) continue;
      const resolved = new URL(link.absolute);
      if (resolved.origin !== new URL(page.url()).origin) continue;
      const local = path.join(ROOT, decodeURIComponent(resolved.pathname));
      expect(fs.existsSync(local), `broken link ${link.raw} on ${route}`).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test('responsive layouts avoid overflow and axe checks pass', async ({ page }) => {
  test.setTimeout(80000);
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport);
    for (const route of ['/', '/pages/experiences.html', '/pages/planner.html', '/pages/stays.html']) {
      await page.goto(route);
      await imagesLoaded(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `overflow on ${route} at ${viewport.width}px`).toBeLessThanOrEqual(1);
    }
  }
  const routes = ['/', '/pages/experiences.html', '/pages/planner.html', '/pages/stays.html', '/pages/notes.html', '/pages/notes/three-swims-and-a-long-lunch.html'];
  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
    expect(results.violations, `axe violations on ${route}: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
  }
  await page.goto('/pages/planner.html');
  await page.locator('#trip-name').fill('Mina Sol');
  await page.locator('#trip-email').fill('mina@example.com');
  await page.locator('input[name="interest"][value="Beach and swim"]').check();
  await page.locator('.trip-ticket button[type="submit"]').click();
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(results.violations, `axe trip confirmation: ${JSON.stringify(results.violations.map((v) => v.id))}`).toEqual([]);
});
