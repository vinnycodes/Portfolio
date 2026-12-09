import { expect, test } from 'playwright/test';
import type { Page } from 'playwright/test';

const dialog = (page: Page, name: string) =>
  page.getByRole('dialog', { name, exact: true });
const vinnyCodes = (page: Page) =>
  page.getByRole('link', { name: /View case study.*VinnyCodes/ });

/** Clicks the reads card's corner: its middle is covered by the books. */
const openReads = (page: Page) =>
  page
    .getByRole('link', { name: 'Open all reading notes' })
    .click({ position: { x: 12, y: 12 } });

/** The overlay has finished opening: focus lands on its Close button. */
async function expectOpen(page: Page, name: string) {
  await expect(dialog(page, name)).toBeVisible();
  await expect(
    dialog(page, name).getByRole('button', { name: 'Close' })
  ).toBeFocused();
}

test.describe('case studies', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/rebuild');
    await page.waitForLoadState('networkidle');
  });

  test('opens over the page, and Close returns to the link', async ({
    page,
  }) => {
    await vinnyCodes(page).click();
    await expectOpen(page, 'VinnyCodes');
    await expect(page).toHaveURL('/rebuild/work/vinnycodes');

    await dialog(page, 'VinnyCodes')
      .getByRole('button', { name: 'Close' })
      .click();
    await expect(dialog(page, 'VinnyCodes')).toHaveCount(0);
    await expect(page).toHaveURL('/rebuild');
    await expect(vinnyCodes(page)).toBeFocused();
  });

  test('keyboard opens it, stays inside, and Escape closes', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Open P2P' }).focus();
    await page.keyboard.press('Enter');
    await expectOpen(page, 'P2P');

    for (let i = 0; i < 4; i++) {
      await page.keyboard.press('Tab');
      // Anywhere but the page: the dev server adds its own button.
      const behind = await page.evaluate(
        () => !!document.activeElement?.closest('[inert]')
      );
      expect(behind).toBe(false);
    }

    // A second press while closing must not go back past the portfolio.
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    await expect(dialog(page, 'P2P')).toHaveCount(0);
    await expect(page).toHaveURL('/rebuild');
  });

  test('Back closes it and Forward opens it again', async ({ page }) => {
    await vinnyCodes(page).click();
    await expectOpen(page, 'VinnyCodes');
    await page.goBack();
    await expect(dialog(page, 'VinnyCodes')).toHaveCount(0);
    await page.goForward();
    await expectOpen(page, 'VinnyCodes');
  });

  test('Back partway through opening turns it around', async ({ page }) => {
    await vinnyCodes(page).click();
    await expect(dialog(page, 'VinnyCodes')).toBeAttached();
    await page.waitForTimeout(500);
    await page.goBack();
    await expect(dialog(page, 'VinnyCodes')).toHaveCount(0);
    // Nothing is left locked or moved.
    expect(
      await page.evaluate(() => ({
        overflow: document.documentElement.style.overflow,
        inert: document.querySelectorAll('[inert]').length,
      }))
    ).toEqual({ overflow: '', inert: 0 });
  });

  test('only fades under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.getByRole('link', { name: 'Open P2P' }).click();
    await expectOpen(page, 'P2P');
    expect(await dialog(page, 'P2P').evaluate((el) => el.style.transform)).toBe(
      ''
    );
  });

  test('survives a resize', async ({ page }) => {
    await openReads(page);
    await expectOpen(page, 'Current reads');
    await page.setViewportSize({ width: 500, height: 800 });
    const box = await dialog(page, 'Current reads').boundingBox();
    expect(box).toEqual({ x: 0, y: 0, width: 500, height: 800 });
    await page.keyboard.press('Escape');
    await expect(dialog(page, 'Current reads')).toHaveCount(0);
  });
});

test('book notes open over the reads, and Escape closes one at a time', async ({
  page,
}) => {
  await page.goto('/rebuild');
  await page.waitForLoadState('networkidle');
  await openReads(page);
  await expectOpen(page, 'Current reads');

  const book = dialog(page, 'Current reads').getByRole('link', {
    name: 'Atomic Habits',
  });
  await book.click();
  const notes = dialog(page, 'Atomic Habits');
  await expect(notes.getByRole('button', { name: 'Back' })).toBeFocused();
  await expect(page).toHaveURL('/rebuild/reading/atomic-habits');

  // The second press lands while it's still closing.
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');
  await expect(book).toBeFocused();
  await expect(page).toHaveURL('/rebuild/reading');

  await page.keyboard.press('Escape');
  await expect(dialog(page, 'Current reads')).toHaveCount(0);
  await expect(page).toHaveURL('/rebuild');
  expect(
    await page.evaluate(() => ({
      overflow: document.documentElement.style.overflow,
      inert: document.querySelectorAll('[inert]').length,
    }))
  ).toEqual({ overflow: '', inert: 0 });
});

test('a book in the list opens its notes and Back returns to it', async ({
  page,
}) => {
  await page.goto('/rebuild');
  await page.waitForLoadState('networkidle');
  const book = page.getByRole('link', { name: 'Atomic Habits' });
  await book.click();
  await dialog(page, 'Atomic Habits')
    .getByRole('button', { name: 'Back' })
    .click();
  await expect(book).toBeFocused();
  await expect(page).toHaveURL('/rebuild');
});

test('a new FAQ answer is on screen', async ({ page }) => {
  await page.goto('/rebuild');
  await page.waitForLoadState('networkidle');
  const answer = page.locator('#faq [aria-live] > div').first();
  // Each question goes away once asked.
  const questions = page.locator('#faq ul button');
  for (let left = await questions.count(); left > 0; left--) {
    await questions.first().click();
    await expect(questions).toHaveCount(left - 1);
    await expect(answer).toBeInViewport({ ratio: 1 });
  }
});

test('a case study has its own page, kept out of search', async ({ page }) => {
  const response = await page.goto('/rebuild/work/meltwater');
  expect(response?.headers()['x-robots-tag']).toContain('noindex');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Meltwater' })
  ).toBeVisible();
  await page.getByRole('link', { name: 'Back to portfolio' }).click();
  await expect(page).toHaveURL('/rebuild');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('cards link to their pages', async ({ page }) => {
    await page.goto('/rebuild');
    await vinnyCodes(page).click();
    await expect(page).toHaveURL('/rebuild/work/vinnycodes');
  });
});
