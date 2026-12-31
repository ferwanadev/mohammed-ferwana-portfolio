import { expect, test } from '@playwright/test';
import { ar } from '../../src/data/content/ar.mjs';
import { en } from '../../src/data/content/en.mjs';
import { LANGS, pathFor } from '../../src/lib/site.mjs';

const content = { en, ar };
const STEPS = {
  ar: ['احكِ لي فكرتك', 'ترى أول شاشة من نظامك', 'تجرّب كل جزء، ثم تدفع ثمنه', 'كل شيء باسمك'],
  en: ['Tell me your idea', 'See the first screen', 'Try each part, then pay for it', 'Everything in your name'],
};


const NAMES = {
  ar: { 1: 'سايوس أكاديمي', 3: 'تيم لاين', 4: 'موقع الهيئة الأهلية' },
  en: { 1: 'SAIOS Academy', 3: 'TeamLine', 4: 'the PCED website' },
};

/** Opens the home page without the once-per-visit opening, with the stage ready. */
async function openHome(page, path) {
  await page.addInitScript(() => sessionStorage.setItem('curtain-seen', '1'));
  await page.goto(path);
  await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
}

async function goToScene(page, scene) {
  await page.evaluate((index) => {
    const stage = document.querySelector('.stage');
    const room = stage.offsetHeight - document.querySelector('.pin').clientHeight;
    scrollTo({ top: stage.offsetTop + ((index + 0.2) / 5.95) * room, behavior: 'instant' });
  }, scene);
  await expect(page.locator('.stage')).toHaveAttribute('data-scene', String(scene));
  await expect.poll(() => page.locator(`[data-scene-holder="${scene}"]`).evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);
}

const show = (page, selector, block = 'center') =>
  page.locator(selector).evaluate((el, at) => el.scrollIntoView({ block: at, behavior: 'instant' }), block);

for (const lang of LANGS) {
  const path = pathFor(lang);

  test(`${path} keeps the WhatsApp button at hand, but not where other buttons are`, async ({ page }) => {
    await openHome(page, path);
    const follow = page.locator('.follow');
    const focusable = () => follow.evaluate((el) => {
      el.focus({ preventScroll: true });
      return document.activeElement === el;
    });
    await expect(follow).toBeHidden();
    expect(await focusable()).toBe(false);

    for (let scene = 1; scene <= 5; scene += 1) {
      await goToScene(page, scene);
      await expect(follow, `scene ${scene}`).toBeVisible();
      if (NAMES[lang][scene]) await expect(follow).toHaveAttribute('href', new RegExp(encodeURIComponent(NAMES[lang][scene])));
    }
    expect(decodeURIComponent(await follow.getAttribute('href'))).toContain(content[lang].whatsapp.home);

    await show(page, '.services ul', 'start');
    await expect(follow).toBeHidden();
    expect(await focusable()).toBe(false);

    for (const selector of ['.start ol', '.me img']) {
      await show(page, selector);
      await expect(follow, selector).toBeVisible();
      await expect(follow).toHaveAttribute('href', new RegExp(encodeURIComponent(content[lang].whatsapp.home)));
    }

    await show(page, '#talk .button');
    await expect(follow).toBeHidden();
  });

  for (const [width, height] of [[390, 844], [1440, 810]]) {
    test(`${path} the WhatsApp button covers no link or button of the stage at ${width} wide`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await openHome(page, path);
      for (let scene = 1; scene <= 5; scene += 1) {
        await goToScene(page, scene);
        await expect(page.locator('.follow')).toBeVisible();
        const covered = () => page.evaluate(() => {
          const b = document.querySelector('.follow').getBoundingClientRect();
          const seen = (el) => {
            for (let node = el; node; node = node.parentElement) if (Number(getComputedStyle(node).opacity) < 0.5) return false;
            return el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
          };
          return [...document.querySelectorAll('.stage a, .stage button')]
            .filter(seen)
            .filter((el) => {
              const r = el.getBoundingClientRect();
              return b.left < r.right && r.left < b.right && b.top < r.bottom && r.top < b.bottom;
            })
            .map((el) => el.textContent.trim().slice(0, 30));
        });
        // The button slides in, so give it a moment to settle.
        await page.waitForTimeout(500);
        expect(await covered(), `scene ${scene}`).toEqual([]);
      }
    });
  }

  test(`${path} has no following button without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(path);
    await expect(page.locator('.follow')).toHaveCount(1);
    await expect(page.locator('.follow')).toBeHidden();
    await context.close();
  });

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

for (const [path, label, name] of [
  ['/ar', 'اكتب اسم مشروعك', 'متجر الزيتون'],
  ['/', "Type your project's name", 'Olive $& Store'],
]) {
  test(`${path} puts the visitor's project name on the closing screen and in the message`, async ({ page }) => {
    await page.goto(`${path}#talk`);
    const screen = page.locator('#talk .next-screen');
    const message = async () => new URL(await page.locator('#talk .button').getAttribute('href')).searchParams.get('text');
    const before = await message();
    await page.getByLabel(label).fill(name);
    await expect(screen).toContainText(name);
    expect(await message()).toContain(name);
    await page.getByLabel(label).fill('   ');
    expect(await message()).toBe(before);
  });
}
