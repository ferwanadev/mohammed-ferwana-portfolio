import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects } from '../../src/data/work.mjs';
import { LANGS, pathFor } from '../../src/lib/site.mjs';

const OK_ROUTES = LANGS.flatMap((lang) => [pathFor(lang), ...projects.map(({ slug }) => pathFor(lang, slug))]);
const NOT_FOUND_ROUTES = ['/does-not-exist', '/ar/does-not-exist'];
const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];

async function collectHiddenTextFailures(page) {
  return page.evaluate(() => {
    const failures = [];
    const elements = document.querySelectorAll('body *');
    for (const el of elements) {
      const tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'SVG' || el.closest('svg') || el.closest('[aria-hidden="true"]')) {
        continue;
      }

      const hasDirectText = Array.from(el.childNodes).some(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0
      );
      if (!hasDirectText) continue;

      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      if (el.closest(':disabled, [aria-disabled="true"]')) continue;

      const rect = el.getBoundingClientRect();
      if (rect.width <= 1 || rect.height <= 1) continue;

      // Skip screen-reader-only visually hidden clips (e.g. .sr-only)
      if (style.clip === 'rect(0px, 0px, 0px, 0px)' || style.clipPath === 'inset(50%)') {
        continue;
      }

      let node = el;
      let minOpacity = 1;
      while (node && node !== document.documentElement) {
        const op = parseFloat(getComputedStyle(node).opacity);
        if (!Number.isNaN(op) && op < minOpacity) {
          minOpacity = op;
        }
        node = node.parentElement;
      }

      if (minOpacity <= 0.9) {
        failures.push({
          tag: tag.toLowerCase(),
          text: el.textContent.trim().slice(0, 60),
          opacity: minOpacity,
        });
      }
    }
    return failures;
  });
}

test.describe('Portfolio quality gates', () => {
  for (const viewport of VIEWPORTS) {
    for (const route of [...OK_ROUTES, ...NOT_FOUND_ROUTES]) {
      const missing = NOT_FOUND_ROUTES.includes(route);

      test(`${route} at ${viewport.width}x${viewport.height} passes overflow, network, console, axe and reduced-motion checks`, async ({ page, baseURL }) => {
        const consoleErrors = [];
        const failedRequests = [];
        const isMissingPage = (url) => missing && new URL(url).pathname === route;

        page.on('console', (msg) => {
          if (msg.type() !== 'error') return;
          const url = msg.location()?.url;
          if (url && isMissingPage(url) && msg.text().includes('404 (Not Found)')) return;
          consoleErrors.push(msg.text());
        });
        page.on('pageerror', (error) => consoleErrors.push(error.message));
        page.on('response', (response) => {
          if (response.url().startsWith(baseURL) && response.status() >= 400 && !isMissingPage(response.url())) {
            failedRequests.push(`${response.status()} ${response.url()}`);
          }
        });
        page.on('requestfailed', (request) => {
          if (request.url().startsWith(baseURL)) failedRequests.push(`${request.failure()?.errorText} ${request.url()}`);
        });

        await page.setViewportSize(viewport);
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const response = await page.goto(route);
        expect(response.status()).toBe(missing ? 404 : 200);
        await page.evaluate(() => document.fonts.ready);

        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
        await expect.poll(() => collectHiddenTextFailures(page)).toEqual([]);

        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
        expect(consoleErrors).toEqual([]);
        expect(failedRequests).toEqual([]);
      });
    }
  }

  test('every internal link on every page returns 200', async ({ request, baseURL }) => {
    const links = new Set();
    for (const route of OK_ROUTES) {
      const html = await (await request.get(route)).text();
      for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
        const url = new URL(href.replaceAll('&amp;', '&'), baseURL + route);
        if (url.origin === new URL(baseURL).origin) links.add(url.pathname);
      }
    }
    // Every page, plus the CV.
    expect(links.size).toBeGreaterThan(OK_ROUTES.length);
    for (const path of links) expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(200);
  });

  test('all text is visible with JavaScript disabled', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    for (const route of OK_ROUTES) {
      expect((await page.goto(route)).status(), route).toBe(200);
      expect(await collectHiddenTextFailures(page), route).toEqual([]);
    }
    await context.close();
  });

  test('og image', async ({ request }) => {
    const res = await request.get('/opengraph-image');
    expect(res.status()).toBe(200);

    const contentType = res.headers()['content-type'] || '';
    expect(contentType).toContain('image/png');

    const buffer = await res.body();
    expect(buffer.length).toBeGreaterThan(0);

    // PNG signature check
    expect(buffer[0]).toBe(0x89);
    expect(buffer[1]).toBe(0x50); // P
    expect(buffer[2]).toBe(0x4e); // N
    expect(buffer[3]).toBe(0x47); // G

    // PNG width and height in IHDR chunk (bytes 16-23)
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    expect(width).toBe(1200);
    expect(height).toBe(630);
  });
});
