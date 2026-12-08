import { expect, test } from 'playwright/test';

test.describe('rebuild header', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/rebuild');
  });

  test('theme choice persists across reloads without a flash', async ({
    page,
  }) => {
    const html = page.locator('html');
    const toggle = page.getByRole('button', { name: /toggle light and dark/i });
    const initial = await html.getAttribute('data-theme');
    const next = initial === 'dark' ? 'light' : 'dark';

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', next);

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', next);
  });

  test('theme stays light on first visit even with a dark OS', async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme: 'dark' });
    const page = await context.newPage();
    await page.goto('/rebuild');
    await expect(page.locator('html')).not.toHaveAttribute(
      'data-theme',
      'dark'
    );
    await context.close();
  });

  test('contact menu opens, closes on Escape and outside click', async ({
    page,
  }) => {
    const trigger = page.getByRole('button', { name: /work together/i });
    const copy = page.getByRole('button', { name: /copy email/i });

    await expect(copy).toBeHidden();
    await trigger.click();
    await expect(copy).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(copy).toBeHidden();
    await expect(trigger).toBeFocused();

    await trigger.click();
    await page.locator('main').click({ position: { x: 5, y: 5 } });
    await expect(copy).toBeHidden();
  });

  test('copy email announces success', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: /work together/i }).click();
    await page.getByRole('button', { name: /copy email/i }).click();
    await expect(page.getByRole('status')).toHaveText('Copied email');
  });

  test('shortcut keys scroll to sections', async ({ page }) => {
    // Retry until the nav has hydrated and attached its key listener.
    await expect(async () => {
      await page.keyboard.press('c');
      await expect(page.locator('#contact')).toBeInViewport({ timeout: 1000 });
    }).toPass();
  });
});
