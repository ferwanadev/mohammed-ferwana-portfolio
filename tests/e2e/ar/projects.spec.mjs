import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { ar } from '../../../src/data/content/ar.mjs';
import { en } from '../../../src/data/content/en.mjs';
import { projects } from '../../../src/data/work.mjs';
import { englishPath, pathFor } from '../../../src/lib/site.mjs';

const content = { en, ar };
const SLUGS = projects.map((project) => project.slug);

for (const lang of ['ar']) {
  for (const [index, project] of projects.entries()) {
    const { slug, links } = project;
    const path = pathFor(lang, slug);

    test(`${path} shows the project and its links`, async ({ page }) => {
      const broken = [];
      page.on('response', (response) => response.status() >= 400 && broken.push(response.url()));
      const response = await page.goto(path);
      const text = content[lang].projects[slug];
      expect(response.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toHaveText(text.name);
      for (const part of [text.problem, text.built, text.role]) await expect(page.getByText(part, { exact: true })).toBeVisible();

      const whatsapp = await page.locator('main a[href^="https://wa.me/"]').first().getAttribute('href');
      expect(decodeURIComponent(whatsapp)).toContain(text.name);
      await expect(page.locator(`.site-header a[href="${englishPath(slug) ?? '/'}"]`)).toHaveCount(1);
      const next = SLUGS[(index + 1) % SLUGS.length];
      await expect(page.locator(`main a[href="${pathFor(lang, next)}"]`)).toHaveCount(1);

      // A screenshot keeps its own shape.
      const shape = await page.locator('.show .face').evaluate((img) => img.offsetWidth / img.offsetHeight / (img.naturalWidth / img.naturalHeight));
      expect(Math.abs(shape - 1)).toBeLessThan(0.02);

      await expect(page.locator('main a[data-kind="live"]')).toHaveCount(links.live ? 1 : 0);
      await expect(page.locator('main a[data-kind="code"]')).toHaveCount(links.code ? 1 : 0);
      if (text.note) await expect(page.getByText(text.note).first()).toBeVisible();

      await expect(page.getByText(text.technical[0])).toBeHidden();
      await page.locator('summary').click();
      for (const line of text.technical) await expect(page.getByText(line)).toBeVisible();
      expect(broken).toEqual([]);
    });

    test(`${path} fits every width and has no accessibility violations`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `at ${width}`).toBeLessThanOrEqual(0);
        const overlap = await page.evaluate(() => {
          const a = document.querySelector('.show .intro-text').getBoundingClientRect();
          return [...document.querySelectorAll('.show .face, .show .part')].some((el) => {
            const b = el.getBoundingClientRect();
            return a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2;
          });
        });
        expect(overlap, `text over the screen at ${width}`).toBe(false);
      }
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }

  test(`${pathFor(lang, 'sawn')} works without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(pathFor(lang, 'sawn'));
    for (const item of await page.locator('h1, main h2, main p, main a, .show .face, figure img').all()) await expect(item).toBeVisible();
    await context.close();
  });

  test(`unknown projects answer 404 (${lang})`, async ({ page }) => {
    expect((await page.goto(pathFor(lang, 'nothing-here'))).status()).toBe(404);
  });
}
