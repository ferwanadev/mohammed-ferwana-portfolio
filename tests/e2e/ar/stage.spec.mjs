import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const HOMES = [
  { path: '/ar', lang: 'ar', dir: 'rtl', prefix: '/ar/projects/', headline: 'نظامك جاهز خلال أسابيع.' },
];
const SLUGS = ['saios-academy', 'sawn', 'teamline', 'pced', 'talentvault', 'pal-store', 'salla-coffee-demo'];
const SIZES = [
  [390, 844],
  [844, 390],
  [768, 1024],
  [900, 700],
  [1024, 600],
  [1440, 900],
];
const SCENES = 6;

const sceneOpacity = (page, scene) =>
  page.locator(`[data-scene-holder="${scene}"]`).evaluate((el) => Number(getComputedStyle(el).opacity));

/** Scrolls to a scene and waits until it is fully on show. */
async function goToScene(page, scene) {
  await page.evaluate((index) => {
    const stage = document.querySelector('.stage');
    const room = stage.offsetHeight - document.querySelector('.pin').clientHeight;
    window.scrollTo({ top: stage.offsetTop + ((index + 0.2) / 5.95) * room, behavior: 'instant' });
  }, scene);
  await expect.poll(() => sceneOpacity(page, scene)).toBe(1);
}

/** True when a point in the middle of the element belongs to it, not to something above. */
const isOnTop = (locator) =>
  locator.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return el.contains(hit);
  });

const curtainWidth = (page) =>
  page.evaluate(() => Math.max(...[...document.querySelectorAll('.fold.left')].map((f) => f.getBoundingClientRect().right)));

for (const { path, lang, dir, prefix, headline } of HOMES) {
  test(`${path} opens with the headline in the site font`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveText(headline);
    expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toMatch(/Readex/);
  });

  test(`${path} sets the language, one h1 and seven project links`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('html')).toHaveAttribute('dir', dir);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const slug of SLUGS) await expect(page.locator(`.stage a[href="${prefix}${slug}"]`)).toHaveCount(1);
  });

  for (const mode of ['JavaScript off', 'reduced motion', 'main script blocked']) {
    test(`${path} shows everything with ${mode}`, async ({ browser }) => {
      test.setTimeout(45000);
      const context = await browser.newContext({
        javaScriptEnabled: mode !== 'JavaScript off',
        reducedMotion: mode === 'reduced motion' ? 'reduce' : 'no-preference',
        viewport: { width: 1280, height: 800 },
      });
      const page = await context.newPage();
      if (mode === 'main script blocked') await page.route('**/_next/static/**/*.js', (route) => route.abort());
      await page.goto(path);
      if (mode === 'main script blocked') await expect(page.locator('html')).not.toHaveClass(/live/, { timeout: 12000 });
      await expect(page.locator('.curtain')).toBeHidden();
      const items = page.locator('.words :is(h1, h2, p, a), .trio :is(h2, strong, img), .card .face');
      expect(await items.count()).toBeGreaterThan(20);
      for (const item of await items.all()) {
        await expect(item).toBeVisible();
        expect(await item.evaluate((el) => {
          for (let node = el; node; node = node.parentElement) if (getComputedStyle(node).opacity !== '1') return false;
          return true;
        })).toBe(true);
      }
      const boxes = await page.locator('.words, .card, .trio').evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()));
      for (let a = 0; a < boxes.length; a += 1) {
        for (let b = a + 1; b < boxes.length; b += 1) {
          const apart = boxes[a].right <= boxes[b].left + 1 || boxes[b].right <= boxes[a].left + 1 || boxes[a].bottom <= boxes[b].top + 1 || boxes[b].bottom <= boxes[a].top + 1;
          expect(apart, `blocks ${a} and ${b} overlap`).toBe(true);
        }
      }
      await context.close();
    });
  }

  for (const [width, height] of SIZES) {
    test(`${path} at ${width}x${height}: button in view, text clear of the screens, no sideways scroll`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      // The opening curtain has its own test. Start this one with it already open.
      await page.addInitScript(() => sessionStorage.setItem('curtain-seen', '1'));
      await page.goto(path);
      await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
      await goToScene(page, 0);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      const button = page.locator('.hero .button');
      const box = await button.boundingBox();
      expect(box.y + box.height).toBeLessThanOrEqual(height);
      expect(await isOnTop(button)).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

      for (let scene = 0; scene < SCENES; scene += 1) {
        await goToScene(page, scene);
        const problems = await page.evaluate(() => {
          const out = [];
          const shown = (el) => Number(getComputedStyle(el).opacity) > 0.5 && getComputedStyle(el).visibility !== 'hidden';
          const holder = [...document.querySelectorAll('.words, .trio')].filter(shown);
          if (holder.length !== 1) out.push(`${holder.length} text blocks on show`);
          const header = [...document.querySelectorAll('.site-header a')].map((a) => a.getBoundingClientRect());
          const screens = [...document.querySelectorAll('.card')]
            .filter((card) => getComputedStyle(card).visibility !== 'hidden')
            .flatMap((card) => [card.querySelector('.face'), ...[...card.querySelectorAll('.part')].filter(shown)])
            .map((el) => el.getBoundingClientRect());
          const hit = (a, b) => a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2;
          for (const el of holder[0]?.querySelectorAll('h1 span, h2, p, a, strong') ?? []) {
            const range = document.createRange();
            range.selectNodeContents(el);
            for (const r of range.getClientRects()) {
              if (!r.width) continue;
              if (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight) out.push(`outside: ${el.textContent.slice(0, 24)}`);
              if (screens.some((s) => hit(r, s))) out.push(`over a screen: ${el.textContent.slice(0, 24)}`);
              if (header[0].bottom > 0 && header.some((h) => hit(r, h))) out.push(`over the header: ${el.textContent.slice(0, 24)}`);
            }
          }
          return [...new Set(out)];
        });
        expect(problems, `scene ${scene}`).toEqual([]);
      }
      // The arch line would cut through the text of the last scene.
      await expect(page.locator('.arch')).toHaveCSS('opacity', '0');
      // One line of text in the closing button.
      expect((await page.locator('#talk .button').boundingBox()).height).toBeLessThan(75);
    });
  }

  for (const reducedMotion of ['reduce', 'no-preference']) {
    test(`${path} has no accessibility violations with motion set to ${reducedMotion}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto(path);
      await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 6000 });
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }

  test(`${path} opened at #talk is not behind the curtain`, async ({ page }) => {
    await page.goto(`${path}#talk`);
    await page.waitForTimeout(600);
    const button = page.locator('#talk .button');
    await expect(button).toBeInViewport();
    expect(await isOnTop(button)).toBe(true);
  });

  test(`${path} brings a project forward when its link gets keyboard focus`, async ({ page }) => {
    await page.goto(path);
    await page.waitForTimeout(2400);
    for (const slug of ['pced', 'pal-store']) {
      const link = page.locator(`.stage a[href="${prefix}${slug}"]`);
      for (let i = 0; i < 25 && !(await link.evaluate((el) => el === document.activeElement)); i += 1) await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
      await page.waitForTimeout(900);
      expect(await link.evaluate((el) => Number(getComputedStyle(el.closest('[data-scene-holder]')).opacity))).toBeGreaterThan(0.95);
    }
  });
}

test('the opening curtain plays once per visit and is soon out of the way', async ({ page }) => {
  await page.goto('/ar');
  expect(await page.evaluate(() => sessionStorage.getItem('curtain-seen'))).toBe('1');
  await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 6000 });
  expect(await curtainWidth(page)).toBeLessThan(120);
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/intro/);
  expect(await curtainWidth(page)).toBeLessThan(120);
});

// How many characters are still waiting to be written.
const unwritten = (page) =>
  page.evaluate(() => [...(CSS.highlights.get('unwritten') ?? [])].reduce((sum, range) => sum + range.toString().length, 0));
const heroUnwritten = (page) =>
  page.evaluate(() =>
    [...(CSS.highlights.get('unwritten') ?? [])]
      .filter((range) => range.startContainer.parentElement?.closest('.words.hero'))
      .reduce((sum, range) => sum + range.toString().length, 0),
  );
const screenWidth = (page) => page.locator('.card[data-index="0"]').evaluate((el) => el.getBoundingClientRect().width);

test('after the curtain the screens come closer', async ({ page }) => {
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
  const far = await screenWidth(page);
  await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 6000 });
  expect(far).toBeLessThan((await screenWidth(page)) * 0.85);
});

test('the headline is written out on the first visit, then the button appears', async ({ page }) => {
  await page.goto('/ar');
  await expect.poll(() => heroUnwritten(page)).toBeGreaterThan(20);
  await expect(page.locator('.hero .button')).toHaveCSS('opacity', '0');
  await expect.poll(() => heroUnwritten(page), { timeout: 6000 }).toBe(0);
  await expect(page.locator('.hero .button')).toHaveCSS('opacity', '1');
  await page.reload();
  await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
  expect(await heroUnwritten(page)).toBe(0);
});

for (const [name, act] of Object.entries({
  wheel: (page) => page.mouse.wheel(0, 40),
  key: (page) => page.keyboard.press('Shift'),
  touch: (page) => page.locator('.pin').dispatchEvent('touchstart'),
})) {
  test(`a ${name} during the opening shows everything at once`, async ({ page }) => {
    await page.goto('/ar');
    await expect.poll(() => heroUnwritten(page)).toBeGreaterThan(20);
    await act(page);
    await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 300 });
    await expect.poll(() => heroUnwritten(page), { timeout: 300 }).toBe(0);
  });
}

test('each project is written when the visitor reaches it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto('/ar#top');
  await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
  const words = page.locator('.words[data-scene-holder="2"]');
  await expect(words).toHaveAttribute('data-writing', 'held');
  await goToScene(page, 2);
  await expect(words).toHaveAttribute('data-writing', 'done', { timeout: 4000 });
  expect(await words.locator('h2').evaluate((el) => el.textContent)).toBe('صون');
});

test('reduced motion writes nothing', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/ar');
  await page.waitForTimeout(600);
  expect(await unwritten(page)).toBe(0);
  await expect(page.locator('.hero .button')).toHaveCSS('opacity', '1');
});

const tallPictures = (page) => {
  const seen = [];
  page.on('request', (request) => request.url().includes('-long.webp') && seen.push(request.url()));
  return seen;
};

test('the stage lights come up during the opening', async ({ page }) => {
  await page.goto('/ar');
  const dark = () =>
    page.locator('.pin').evaluate((el) => {
      const cover = getComputedStyle(el, '::after');
      return cover.content === 'none' ? 0 : Number(cover.opacity);
    });
  expect(await dark()).toBeGreaterThan(0.5);
  await expect.poll(dark, { timeout: 4000 }).toBe(0);
});

test('a copper line is drawn under the promise once it is written', async ({ page }) => {
  await page.goto('/ar');
  // The line follows the words themselves, also where the promise wraps.
  const line = () =>
    page
      .locator('.hero h1 span')
      .last()
      .locator('b')
      .evaluate((el) => {
        const style = getComputedStyle(el);
        return style.backgroundImage === 'none' ? 'missing' : style.backgroundSize.split(' ')[0];
      });
  await expect.poll(line).toBe('0%');
  await expect.poll(line, { timeout: 6000 }).toBe('100%');
});

test('a project screen scrolls through its site once its words are written', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 810 });
  const requested = tallPictures(page);
  await page.goto('/ar#top');
  await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
  await page.waitForTimeout(500);
  expect(requested).toEqual([]);
  await goToScene(page, 1);
  const card = page.locator('.card[data-index="0"]');
  await expect(card).toHaveAttribute('data-touring', '', { timeout: 5000 });
  const top = () => card.locator('.tour img').evaluate((el) => el.getBoundingClientRect().top);
  const before = await top();
  await page.waitForTimeout(3000);
  expect(await top()).toBeLessThan(before - 20);
  await expect(card.locator('.part').first()).toHaveCSS('opacity', '0');
  await goToScene(page, 2);
  await expect(card).not.toHaveAttribute('data-touring', '');
  // Sawn has no public page to photograph, so its screen keeps its lifted parts.
  await expect(page.locator('.card[data-index="1"] .tour')).toHaveCount(0);
});

test('reduced motion loads no tall picture', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const requested = tallPictures(page);
  await page.goto('/ar');
  await page.mouse.wheel(0, 2000);
  await page.waitForTimeout(800);
  expect(requested).toEqual([]);
});

test('the phone version stands beside a screen that is in front', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto('/ar#top');
  await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
  const card = page.locator('.card[data-index="0"]');
  await expect(card.locator('.mobile')).toHaveCSS('opacity', '0');
  await goToScene(page, 1);
  await expect(card.locator('.mobile')).toHaveCSS('opacity', '1', { timeout: 5000 });
  expect(await card.locator('.mobile img').evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
  await goToScene(page, 2);
  await expect(card.locator('.mobile')).toHaveCSS('opacity', '0');
  await expect(page.locator('.card[data-index="1"] .mobile')).toHaveCount(0);
});

test('the curtain closes after the last scene', async ({ page }) => {
  await page.goto('/ar');
  await page.waitForTimeout(2400);
  await page.evaluate(() => {
    const stage = document.querySelector('.stage');
    window.scrollTo({ top: stage.offsetHeight - window.innerHeight, behavior: 'instant' });
  });
  await page.waitForTimeout(1200);
  expect(await curtainWidth(page)).toBeGreaterThan(600);
});

test('one scene takes at most five wheel steps', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
  const step = await page.evaluate(() => (document.querySelector('.stage').offsetHeight - document.querySelector('.pin').clientHeight) / 5.95);
  expect(step).toBeLessThanOrEqual(500);
});

test('the stage says which scene is on show, and hidden screens stay fully hidden', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.addInitScript(() => sessionStorage.setItem('curtain-seen', '1'));
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
  for (const scene of [5, 1, 3, 5, 2, 4, 3]) {
    await goToScene(page, scene);
    await expect(page.locator('.stage')).toHaveAttribute('data-scene', String(scene));
    const leaks = await page.evaluate(() =>
      [...document.querySelectorAll('.card')]
        .filter((card) => getComputedStyle(card).visibility === 'hidden')
        .flatMap((card) => [...card.querySelectorAll('*')])
        .filter((el) => getComputedStyle(el).visibility === 'visible')
        .map((el) => el.className),
    );
    expect(leaks, `scene ${scene}`).toEqual([]);
  }
});

// The English site keeps its own pages; only some projects have one there.
for (const [from, to] of Object.entries({ '/ar': '/', '/ar/projects/sawn': '/projects/insurflow', '/ar/projects/teamline': '/projects/teamline', '/ar/projects/pced': '/' })) {
  test(`the English link of ${from} opens ${to}`, async ({ page }) => {
    await page.goto(from);
    await page.locator('.site-header a[lang="en"]').click();
    await expect(page).toHaveURL((url) => url.pathname === to);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#main-content h1').first()).toBeVisible();
    await expect(page.getByText('Page Not Found')).toHaveCount(0);
  });
}

test('the side curtains always reach the edge of the window', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 810 });
  await page.addInitScript(() => sessionStorage.setItem('curtain-seen', '1'));
  await page.goto('/ar');
  await expect(page.locator('.stage[data-ready]')).toHaveCount(1);
  // Watch them for a few seconds, through the first frames and after.
  const gap = await page.evaluate(async () => {
    const edge = (side) => document.querySelector(`.fold.${side}`).getBoundingClientRect();
    let worst = 0;
    const end = performance.now() + 4000;
    while (performance.now() < end) {
      await new Promise(requestAnimationFrame);
      worst = Math.max(worst, edge('left').left, document.documentElement.clientWidth - edge('right').right);
    }
    return worst;
  });
  expect(gap).toBeLessThan(0.1);
});

for (const path of ['/ar']) {
  test(`${path} loads the first screen first and each font once`, async ({ page }) => {
    const fonts = [];
    page.on('response', async (response) => {
      if (response.url().endsWith('.woff2')) fonts.push(response.body().then((body) => body.length));
    });
    await page.goto(path, { waitUntil: 'networkidle' });
    const sizes = await Promise.all(fonts);
    expect(new Set(sizes).size, `font files: ${sizes}`).toBe(sizes.length);
    await expect(page.locator('link[rel="preload"][as="image"]')).toHaveCount(1);
    await expect(page.locator('link[rel="preload"][as="image"]')).toHaveAttribute('fetchpriority', 'high');
    await expect(page.locator('.card .face').first()).toHaveAttribute('fetchpriority', 'high');
  });
}
