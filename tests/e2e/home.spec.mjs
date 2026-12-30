import { expect, test } from '@playwright/test';
import { ar } from '../../src/data/content/ar.mjs';
import { en } from '../../src/data/content/en.mjs';
import { LANGS, pathFor } from '../../src/lib/site.mjs';

const content = { en, ar };
const STEPS = {
  ar: ['احكِ لي فكرتك', 'ترى أول شاشة من نظامك', 'تجرّب كل جزء، ثم تدفع ثمنه', 'كل شيء باسمك'],
  en: ['Tell me your idea', 'See the first screen', 'Try each part, then pay for it', 'Everything in your name'],
};

for (const lang of LANGS) {
  const path = pathFor(lang);

  test(`${path} offers four services, each with one request link and its proof`, async ({ page }) => {
    await page.goto(path);
    const items = page.locator('.services li');
    await expect(items).toHaveCount(4);
    for (const [i, service] of content[lang].services.items.entries()) {
      const item = items.nth(i);
      const ask = item.locator('a[href^="https://wa.me/"]');
      await expect(ask).toHaveCount(1);
      expect(decodeURIComponent(await ask.getAttribute('href'))).toContain(service.want);
      const proof = await item.locator('a:not([href^="https://wa.me/"])').evaluateAll((links) => links.map((a) => a.getAttribute('href')));
      expect(proof).toEqual(service.proof.map((slug) => pathFor(lang, slug)));
    }
  });

  for (const width of [390, 768, 1100, 1440]) {
    test(`${path} services at ${width} wide: no device covers a word, a button or a link`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 850 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('.services li')).toHaveCount(4);
      const covered = await page.evaluate(() => {
        const out = [];
        const hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
        for (const item of document.querySelectorAll('.services li')) {
          const devices = [...item.querySelectorAll('.device')].map((el) => el.getBoundingClientRect());
          if (!devices.length) out.push('no device');
          for (const el of item.querySelectorAll('h3, p, a, .act span')) {
            if (devices.some((d) => hit(d, el.getBoundingClientRect()))) out.push(el.textContent.slice(0, 30));
          }
        }
        return out;
      });
      expect(covered).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }

  test(`${path} promises a sample before payment, between the services and the portrait`, async ({ page }) => {
    await page.goto(path);
    const sections = await page.locator('main > section').evaluateAll((els) => els.map((el) => el.classList[0]));
    expect(sections).toEqual(['stage', 'services', 'start', 'me', 'finale']);
    await expect(page.locator('.start ol > li h3')).toHaveText(STEPS[lang]);
  });

  test(`${path} shows every service with JavaScript off`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto(path);
    const items = page.locator('.services :is(h2, h3, p, a)');
    expect(await items.count()).toBeGreaterThan(20);
    for (const item of await items.all()) await expect(item).toBeVisible();
    await context.close();
  });
}
