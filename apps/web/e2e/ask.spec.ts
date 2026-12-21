import { expect, test } from 'playwright/test';
import type { Page } from 'playwright/test';

const button = (page: Page) =>
  page.getByRole('button', { name: 'Ask about Vinny' });
const chat = (page: Page) =>
  page.getByRole('dialog', { name: 'Ask about Vinny' });
const question = 'How is this site built?';
const answer = /monorepo deployed on Vercel/;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
});

test('asks in the chat window, and Escape closes it', async ({ page }) => {
  await button(page).click();
  await expect(
    chat(page).getByRole('textbox', { name: 'Ask a question' })
  ).toBeFocused();
  const scroll = await page.evaluate(() => scrollY);
  await chat(page).getByRole('button', { name: question }).click();
  await expect(chat(page).getByText(answer)).toBeVisible();
  // The FAQ has the answer too, but mustn't pull the page down to it.
  expect(await page.evaluate(() => scrollY)).toBe(scroll);

  await page.keyboard.press('Escape');
  await expect(chat(page)).toHaveCount(0);
  await expect(button(page)).toBeFocused();
});

test('becomes the FAQ with the conversation, and comes back', async ({
  page,
}) => {
  await button(page).click();
  await chat(page).getByRole('button', { name: question }).click();

  await page.locator('#faq').scrollIntoViewIfNeeded();
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect(chat(page)).toHaveCount(0);
  await expect(button(page)).toBeHidden();
  await expect(page.locator('#faq').getByText(answer)).toBeInViewport();

  await page.evaluate(() => scrollTo(0, 0));
  await expect(button(page)).toBeVisible();
  // Nothing is left over the page.
  await expect(page.locator('#faq')).toHaveCSS('opacity', '1');
});

test('turning around partway leaves the FAQ readable', async ({ page }) => {
  for (let i = 0; i < 3; i++) {
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(300);
  }
  await expect(button(page)).toBeVisible();
  await expect(page.locator('#faq')).toHaveCSS('opacity', '1');
});

test('is out of reach while a case study is open', async ({ page }) => {
  await page
    .getByRole('link', { name: /View case study.*VinnyBuilds/ })
    .click();
  await expect(page.getByRole('dialog', { name: 'VinnyBuilds' })).toBeVisible();
  // Inert elements can't be focused. (getByRole still finds them.)
  await button(page).focus();
  await expect(button(page)).not.toBeFocused();
});

test('swaps without flying under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(button(page)).toBeVisible();
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect(button(page)).toBeHidden();
});
