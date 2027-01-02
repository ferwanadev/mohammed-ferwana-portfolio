import { expect, test } from '@playwright/test';

const sketch = (page) => page.locator('.card[data-index="0"] .sketch');

test('on a first visit the first screen is drawn in lines and then becomes the real system', async ({ page }) => {
  await page.goto('/ar');

  await expect(sketch(page)).toBeVisible();
  expect(await sketch(page).locator('.line').count()).toBeGreaterThan(20);
  // The lines are drawn, not shown at once.
  await expect.poll(() => sketch(page).locator('.line').first().evaluate((el) => getComputedStyle(el).strokeDashoffset), { timeout: 4000 }).toBe('0px');
  await expect(sketch(page)).toBeHidden({ timeout: 8000 });
});

test('a visitor who starts scrolling gets the real system at once', async ({ page }) => {
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toBeAttached();
  await page.mouse.wheel(0, 40);
  await expect(sketch(page)).toBeHidden({ timeout: 500 });
});

test('a return visit and reduced motion have no drawing', async ({ page, browser }) => {
  await page.addInitScript(() => sessionStorage.setItem('curtain-seen', '1'));
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toBeAttached();
  await expect(sketch(page)).toBeHidden();

  const still = await browser.newPage({ reducedMotion: 'reduce' });
  await still.goto('/ar');
  await expect(sketch(still)).toBeHidden();
  await still.close();
});
