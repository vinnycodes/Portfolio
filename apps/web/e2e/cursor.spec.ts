import { expect, test } from 'playwright/test';

test.describe('custom cursor', () => {
  test('replaces the system cursor once the mouse moves', async ({ page }) => {
    await page.goto('/rebuild');
    const html = page.locator('html');
    await expect(async () => {
      await page.locator('#work-title').hover();
      await expect(html).toHaveAttribute('data-cursor', { timeout: 500 });
    }).toPass();
    await expect(page.locator('[data-emoji]')).toHaveText('🧑🏿‍💻');
    await expect(page.locator('body')).toHaveCSS('cursor', 'none');
  });

  test('leaves the system cursor alone under reduced motion', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/rebuild');
    await page.waitForLoadState('networkidle');
    await page.mouse.move(200, 200);
    await page.mouse.move(250, 250);
    await expect(page.locator('html')).not.toHaveAttribute('data-cursor');
  });
});
