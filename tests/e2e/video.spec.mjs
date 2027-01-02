import { expect, test } from '@playwright/test';

const watch = (page) => page.getByRole('button', { name: 'شاهد العرض: صون' });
const screening = (page) => page.locator('dialog.screening');

async function openArabic(page) {
  await page.addInitScript(() => sessionStorage.setItem('curtain-seen', '1'));
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toBeAttached();
  // Phones hide the index, so the event is sent to it rather than clicked.
  await page.locator('.stage-index button', { hasText: 'صون' }).dispatchEvent('click');
  await expect(watch(page).locator('..')).toHaveCSS('opacity', '1');
}

test('the Sawn video loads only after the visitor asks for it', async ({ page }) => {
  const asked = [];
  page.on('request', (request) => request.url().includes('/videos/') && asked.push(new URL(request.url()).pathname));
  await openArabic(page);
  await expect(watch(page)).toBeInViewport();
  expect(asked).toEqual([]);
  await expect(page.locator('video')).toHaveCount(0);

  await watch(page).click();

  await expect(screening(page)).toBeVisible();
  const video = screening(page).locator('video');
  await expect(video).toHaveAttribute('src', '/videos/sawn.mp4');
  await expect.poll(() => video.evaluate((el) => el.currentTime), { timeout: 10_000 }).toBeGreaterThan(0.2);
  expect(await video.evaluate((el) => Math.round(el.duration))).toBe(60);
});

test('Escape and the close button both end the screening', async ({ page }) => {
  await openArabic(page);

  await watch(page).click();
  await page.keyboard.press('Escape');
  await expect(screening(page)).toHaveCount(0);
  await expect(watch(page)).toBeFocused();

  await watch(page).click();
  await screening(page).getByRole('button', { name: 'إغلاق' }).click();
  await expect(screening(page)).toHaveCount(0);
  await expect(page.locator('video')).toHaveCount(0);
});

test('the screening fits a phone screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await openArabic(page);
  await expect(watch(page)).toBeInViewport({ ratio: 1 });

  await watch(page).click();

  await expect(screening(page).locator('video')).toBeInViewport({ ratio: 1 });
  await expect(screening(page).getByRole('button', { name: 'إغلاق' })).toBeInViewport({ ratio: 1 });
  // In the middle of the screen, not wherever the dialog happened to land.
  const box = await screening(page).boundingBox();
  expect(Math.abs(box.x + box.width / 2 - 195)).toBeLessThan(2);
  expect(Math.abs(box.y + box.height / 2 - 390)).toBeLessThan(2);
});

test('on a small phone the button does not push the title into the picture', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await openArabic(page);
  const gap = () =>
    page.evaluate(() => {
      const picture = document.querySelector('.card[data-index="1"]').getBoundingClientRect();
      const title = document.querySelector('.words[data-scene-holder="2"] h2').getBoundingClientRect();
      return title.top - picture.bottom;
    });
  await expect.poll(gap).toBeGreaterThan(0);
});

test('the English page offers no Arabic video', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.watch')).toHaveCount(0);
});

async function openSaios(page) {
  await page.addInitScript(() => sessionStorage.setItem('curtain-seen', '1'));
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toBeAttached();
  await page.locator('.stage-index button', { hasText: 'سايوس' }).dispatchEvent('click');
  const button = page.getByRole('button', { name: /شاهد العرض: سايوس/ });
  await expect(button.locator('..')).toHaveCSS('opacity', '1');
  return button;
}

test('the SAIOS video opens and plays from its own project', async ({ page }) => {
  const button = await openSaios(page);
  await button.click();

  const video = screening(page).locator('video');
  await expect(video).toHaveAttribute('src', '/videos/saios.mp4');
  await expect.poll(() => video.evaluate((el) => el.currentTime), { timeout: 10_000 }).toBeGreaterThan(0.2);
});

test('on a small phone the SAIOS button does not push the title into the picture', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await openSaios(page);
  const gap = () =>
    page.evaluate(() => {
      const picture = document.querySelector('.card[data-index="0"]').getBoundingClientRect();
      const title = document.querySelector('.words[data-scene-holder="1"] h2').getBoundingClientRect();
      return title.top - picture.bottom;
    });
  await expect.poll(gap).toBeGreaterThan(0);
});
