import { expect, test } from '@playwright/test';

const cloth = (page) => page.locator('.curtain canvas.cloth');
const skipOpening = (page) => page.addInitScript(() => sessionStorage.setItem('curtain-seen', '1'));
const foldShown = (page) => page.evaluate(() => getComputedStyle(document.querySelector('.fold')).visibility);

test('the opening curtain is drawn as fabric, closed first and then open', async ({ page }) => {
  await page.addInitScript(() => {
    window.mostClosed = 0;
    new MutationObserver((changes) => {
      changes.forEach(({ target }) => {
        window.mostClosed = Math.max(window.mostClosed, Number(target.dataset.closed));
      });
    }).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-closed'] });
  });
  await page.goto('/ar');

  await expect(cloth(page)).toBeVisible();
  expect(await foldShown(page)).toBe('hidden');
  await expect(cloth(page)).toHaveAttribute('data-closed', '0.000', { timeout: 6000 });
  expect(await page.evaluate(() => window.mostClosed)).toBeGreaterThan(0.5);
});

test('the fabric sways under the mouse and then hangs still', async ({ page }) => {
  await skipOpening(page);
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto('/');
  await expect(cloth(page)).toHaveAttribute('data-wave', '0.000');

  await page.mouse.move(12, 600);
  await page.mouse.move(52, 640, { steps: 6 });
  await expect.poll(() => cloth(page).evaluate((el) => Number(el.dataset.wave))).toBeGreaterThan(0.1);
  await expect(cloth(page)).toHaveAttribute('data-wave', '0.000', { timeout: 6000 });
});

test('the fabric closes after the last scene', async ({ page }) => {
  await skipOpening(page);
  await page.goto('/');
  await expect(cloth(page)).toHaveAttribute('data-closed', '0.000');

  await page.evaluate(() => {
    const stage = document.querySelector('.stage');
    window.scrollTo({ top: stage.offsetTop + stage.offsetHeight - window.innerHeight, behavior: 'instant' });
  });
  await expect.poll(() => cloth(page).evaluate((el) => Number(el.dataset.closed)), { timeout: 6000 }).toBeGreaterThan(0.95);
});

test('without WebGL the flat folds stay', async ({ page }) => {
  await page.addInitScript(() => {
    const real = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getContext(type, ...rest) {
      return type.startsWith('webgl') ? null : real.call(this, type, ...rest);
    };
  });
  await skipOpening(page);
  await page.goto('/');
  await expect(page.locator('.stage[data-ready]')).toBeAttached();

  await expect(cloth(page)).toHaveCount(0);
  expect(await foldShown(page)).toBe('visible');
});
