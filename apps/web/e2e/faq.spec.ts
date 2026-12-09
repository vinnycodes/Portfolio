import { expect, test } from 'playwright/test';

test.describe('footer FAQ', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/rebuild');
  });

  test('answers a suggested question', async ({ page }) => {
    const faq = page.locator('#faq');
    const suggestion = faq.getByRole('button', {
      name: 'How is this site built?',
    });
    // Retry until hydration attaches the click handler.
    await expect(async () => {
      await suggestion.click();
      await expect(faq.getByText(/monorepo deployed on Vercel/)).toBeVisible({
        timeout: 500,
      });
    }).toPass();
  });

  test('answers a typed question from the keyboard', async ({ page }) => {
    const faq = page.locator('#faq');
    const input = faq.getByRole('textbox', { name: 'Ask a question' });
    await expect(async () => {
      await input.fill('Do you like coffee?');
      await input.press('Enter');
      await expect(faq.getByText(/don’t have an answer/)).toBeVisible({
        timeout: 500,
      });
    }).toPass();
    await expect(input).toHaveValue('');
  });
});

test('footer word swap cycles on click', async ({ page }) => {
  await page.goto('/rebuild');
  const swap = page.locator('#contact h2 button');
  await expect(swap).toHaveText('build');
  await expect(async () => {
    await swap.click();
    await expect(swap).not.toHaveText('build', { timeout: 500 });
  }).toPass();
});
