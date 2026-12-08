import { expect, test } from 'playwright/test';

test.describe('unlisted rebuild route', () => {
  test('renders directly without being linked from the homepage', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.locator('a[href="/rebuild"]')).toHaveCount(0);

    await page.goto('/rebuild');
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /lost in the art of building/i,
      })
    ).toBeVisible();
    await expect(page).toHaveTitle(/Rebuild · Vinny Nyamu/);
  });

  test('sends page-level and response-level indexing protections', async ({
    page,
  }) => {
    const response = await page.goto('/rebuild');

    expect(response?.headers()['x-robots-tag']).toBe(
      'noindex, nofollow, noarchive, noimageindex'
    );

    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveAttribute('content', /noindex/);
    await expect(robots).toHaveAttribute('content', /nofollow/);
    await expect(robots).toHaveAttribute('content', /noarchive/);
    await expect(robots).toHaveAttribute('content', /noimageindex/);
  });

  test('disallows the route in robots.txt', async ({ request }) => {
    const response = await request.get('/robots.txt');
    const body = await response.text();

    expect(response.ok()).toBe(true);
    expect(body).toContain('Disallow: /rebuild');
  });
});
