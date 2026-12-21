import { expect, test } from 'playwright/test';

test('the portfolio is the homepage', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { level: 1, name: /lost in the art of building/ })
  ).toBeVisible();
  await expect(page).toHaveTitle('Vinny Builds');
});

test('old preview links lead to the same pages', async ({ page }) => {
  await page.goto('/rebuild');
  await expect(page).toHaveURL('/');
  await page.goto('/rebuild/work/vinnybuilds');
  await expect(page).toHaveURL('/work/vinnybuilds');
});

test('an unknown address gets the 404 page', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('404');
  await expect(page).toHaveTitle('404 · Vinny Builds');
  await page.getByRole('link', { name: 'Take me home' }).click();
  // It plays its exit first, then goes.
  await expect(page.locator('main[data-leaving]')).toHaveCount(1);
  await expect(page).toHaveURL('/');
  await expect(
    page.getByRole('heading', { level: 1, name: /lost in the art/ })
  ).toBeVisible();
});

test('the 404 goes straight there under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/no-such-page');
  await page.getByRole('link', { name: 'See my work' }).click();
  await expect(page).toHaveURL('/#work');
});

test('the tab shows the ball', async ({ page }) => {
  await page.goto('/');
  const icon = page.locator('link[rel="icon"][type="image/svg+xml"]');
  const href = await icon.getAttribute('href');
  expect(href).toBeTruthy();
  const response = await page.request.get(href!);
  expect(await response.text()).toContain('#ff5fa2');
});

// Until the content is real (app/layout.tsx).
test('stays out of search results', async ({ page, request }) => {
  const response = await page.goto('/');
  expect(response?.headers()['x-robots-tag']).toBe(
    'noindex, nofollow, noarchive, noimageindex'
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    /noindex/
  );
  // Crawlers may come in, or they'd never see the noindex.
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).not.toContain('Disallow');
});
