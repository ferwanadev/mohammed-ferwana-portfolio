import { expect, test } from '@playwright/test';

const curtain = (page) => page.locator('.curtain');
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
  // A slow opening, so a slow machine still has its fabric ready while it is closed.
  const devtools = await page.context().newCDPSession(page);
  await devtools.send('Animation.enable');
  await devtools.send('Animation.setPlaybackRate', { playbackRate: 0.2 });
  await page.goto('/ar');

  await expect(curtain(page)).toHaveAttribute('data-cloth', '');
  expect(await foldShown(page)).toBe('hidden');
  await expect(cloth(page)).toHaveAttribute('data-closed', '0.000', { timeout: 6000 });
  expect(await page.evaluate(() => window.mostClosed)).toBeGreaterThan(0.5);
});

test('the fabric is made away from the main thread', async ({ page }) => {
  await page.addInitScript(() => {
    window.contexts = [];
    const real = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function getContext(type, ...rest) {
      window.contexts.push(type);
      return real.call(this, type, ...rest);
    };
  });
  await page.goto('/ar');
  await expect(curtain(page)).toHaveAttribute('data-cloth', '');

  expect(await page.evaluate(() => window.contexts.filter((type) => type.startsWith('webgl')))).toEqual([]);
});

test('the fabric sways under the mouse and then hangs still', async ({ page }) => {
  await skipOpening(page);
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto('/ar');
  await expect(cloth(page)).toHaveAttribute('data-wave', '0.000');

  await page.mouse.move(12, 600);
  await page.mouse.move(52, 640, { steps: 6 });
  await expect.poll(() => cloth(page).evaluate((el) => Number(el.dataset.wave))).toBeGreaterThan(0.1);
  await expect(cloth(page)).toHaveAttribute('data-wave', '0.000', { timeout: 6000 });
});

test('a touch still shows when the next frame is late', async ({ page }) => {
  await skipOpening(page);
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto('/ar');
  await expect(cloth(page)).toHaveAttribute('data-wave', '0.000');

  await page.evaluate(() => {
    window.strongest = 0;
    const canvas = document.querySelector('.curtain canvas.cloth');
    new MutationObserver(() => {
      window.strongest = Math.max(window.strongest, Number(canvas.dataset.wave));
    }).observe(canvas, { attributes: true, attributeFilter: ['data-wave'] });

    // One swipe across the fabric, long after the last frame, as on a slow device.
    // Asking from here puts us behind the stage's own drawing in the next frame.
    return new Promise((resolve) => {
      requestAnimationFrame(() => {
        const busy = performance.now() + 800;
        while (performance.now() < busy);
        [12, 72].forEach((clientX) => window.dispatchEvent(new PointerEvent('pointermove', { clientX, pointerType: 'mouse' })));
        resolve();
      });
    });
  });

  await expect.poll(() => page.evaluate(() => window.strongest)).toBeGreaterThan(0.25);
});

test('the fabric closes after the last scene', async ({ page }) => {
  await skipOpening(page);
  await page.goto('/ar');
  await expect(cloth(page)).toHaveAttribute('data-closed', '0.000');

  await page.evaluate(() => {
    const stage = document.querySelector('.stage');
    window.scrollTo({ top: stage.offsetTop + stage.offsetHeight - window.innerHeight, behavior: 'instant' });
  });
  await expect.poll(() => cloth(page).evaluate((el) => Number(el.dataset.closed)), { timeout: 6000 }).toBeGreaterThan(0.95);
});

test('a browser that cannot draw away from the page keeps the flat folds', async ({ page }) => {
  await page.addInitScript(() => {
    delete HTMLCanvasElement.prototype.transferControlToOffscreen;
  });
  await skipOpening(page);
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toBeAttached();

  await expect(cloth(page)).toHaveCount(0);
  expect(await foldShown(page)).toBe('visible');
});

test('without WebGL the flat folds stay', async ({ page }) => {
  // Page scripts cannot reach inside a worker, so WebGL is taken away in its file.
  let blinded = 0;
  await page.context().route('**/_next/static/**/*.js', async (route) => {
    const response = await route.fetch();
    const body = await response.text();
    if (!body.includes('webglcontextlost')) return route.fulfill({ response });
    blinded += 1;
    return route.fulfill({ response, body: `OffscreenCanvas.prototype.getContext = () => null;\n${body}` });
  });
  await skipOpening(page);
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toBeAttached();

  // The fabric gives up and takes its canvas away with it.
  await expect.poll(() => blinded).toBeGreaterThan(0);
  await expect(cloth(page)).toHaveCount(0);
  await expect(curtain(page)).not.toHaveAttribute('data-cloth');
  expect(await foldShown(page)).toBe('visible');
});
