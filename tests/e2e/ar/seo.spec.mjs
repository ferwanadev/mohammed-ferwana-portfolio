import { expect, test } from '@playwright/test';
import { ar } from '../../../src/data/content/ar.mjs';
import { en } from '../../../src/data/content/en.mjs';
import { siteMetadata } from '../../../src/data/siteMetadata.js';
import { projects } from '../../../src/data/work.mjs';
import { englishPath, pathFor } from '../../../src/lib/site.mjs';

const content = { en, ar };
const { siteUrl, social } = siteMetadata;
const absolute = (path) => (path === '/' ? siteUrl : siteUrl + path);
const PAGES = [undefined, ...projects.map(({ slug }) => slug)];
// The English page that shows the same thing, where there is one.
const english = (slug) => (slug ? englishPath(slug) : '/');

test('the old Arabic services page moves once to /ar', async ({ request, baseURL }) => {
  const first = await request.get('/services', { maxRedirects: 0 });
  expect(first.status()).toBe(308);
  expect(new URL(first.headers().location, baseURL).pathname).toBe('/ar');
  expect((await request.get('/ar', { maxRedirects: 0 })).status()).toBe(200);
});

for (const lang of ['ar']) {
  test(`every page names its address, its translation and its share image (${lang})`, async ({ page }) => {
    for (const slug of PAGES) {
      const path = pathFor(lang, slug);
      await page.goto(path, { waitUntil: 'domcontentloaded' });
      const head = await page.evaluate(() => ({
        canonical: [...document.querySelectorAll('link[rel="canonical"]')].map((el) => el.href.replace(/\/$/, '')),
        languages: Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((el) => [el.hreflang, el.href.replace(/\/$/, '')])),
        meta: Object.fromEntries([...document.querySelectorAll('meta[property], meta[name]')].map((el) => [el.getAttribute('property') ?? el.name, el.content])),
        title: document.title,
      }));
      const text = slug ? content[lang].projects[slug] : null;
      const title = text ? `${text.name} | ${content[lang].header.home}` : content[lang].meta.title;
      const description = text ? text.line : content[lang].meta.description;

      expect(head.canonical, path).toEqual([absolute(path)]);
      expect(head.languages, path).toEqual({
        ...(english(slug) && { en: absolute(english(slug)) }),
        ar: absolute(path),
        'x-default': absolute(english(slug) ?? path),
      });
      expect(head.title).toBe(title);
      expect(head.meta).toMatchObject({
        description,
        'og:title': title,
        'og:description': description,
        'og:image': `${siteUrl}/images/share/${lang}.jpg`,
        'og:image:alt': content[lang].meta.shareAlt,
        'og:locale': lang === 'ar' ? 'ar_AR' : 'en_US',
        'twitter:card': 'summary_large_image',
      });
      expect(head.meta['og:url'].replace(/\/$/, ''), path).toBe(absolute(path));
    }
  });

  test(`the share image is a 1200x630 picture that messaging apps accept (${lang})`, async ({ page, request }) => {
    const response = await request.get(`/images/share/${lang}.jpg`);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toBe('image/jpeg');
    // WhatsApp skips large pictures.
    expect((await response.body()).length).toBeLessThan(300_000);
    await page.goto(`/images/share/${lang}.jpg`);
    expect(await page.locator('img').evaluate((img) => [img.naturalWidth, img.naturalHeight])).toEqual([1200, 630]);
  });

  test(`home search data describes one person with every profile (${lang})`, async ({ page }) => {
    await page.goto(pathFor(lang));
    const { '@graph': graph } = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    const find = (type) => graph.find((item) => item['@type'] === type);
    const person = find('Person');
    expect(graph.map((item) => item['@type']).sort()).toEqual(['Person', 'ProfilePage', 'WebSite']);
    expect(person['@id']).toBe(`${siteUrl}/#person`);
    expect([...person.sameAs].sort()).toEqual(Object.values(social).sort());
    expect(person.alternateName).toEqual(expect.arrayContaining([siteMetadata.handle, siteMetadata.alternateName, ...siteMetadata.nameVariants]));
    expect(find('WebSite')['@id']).toBe(`${siteUrl}/#website`);
    expect(find('ProfilePage')).toMatchObject({ url: absolute(pathFor(lang)), inLanguage: lang, mainEntity: { '@id': person['@id'] } });
  });
}

test('the sitemap lists the English pages as before, and the Arabic ones', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  for (const path of ['/', '/about', '/projects', '/experience', '/contact', '/projects/insurflow', '/projects/teamline']) {
    expect(urls).toContain(absolute(path));
  }
  for (const slug of PAGES) expect(urls).toContain(absolute(pathFor('ar', slug)));
  expect(urls).not.toContain(absolute('/services'));
  // Every address in it answers.
  for (const url of urls) expect((await request.get(url.slice(siteUrl.length) || '/', { maxRedirects: 0 })).status(), url).toBe(200);
});

test('an unknown Arabic address answers with the site 404, which links to /ar', async ({ page }) => {
  expect((await page.goto('/ar/nothing-here')).status()).toBe(404);
  await expect(page).toHaveTitle(/404/);
  await expect(page.locator('header a[href="/ar"]:visible')).toHaveCount(1);
});

test('the English home names its Arabic translation', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveAttribute('href', absolute('/ar'));
});

test('the English header links to the Arabic page', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/about');
    await expect(page.locator('header a[href="/ar"]:visible'), `${width} wide`).toHaveCount(1);
  }
});

test('Arabic pages and their search data do not mention Gaza', async ({ request }) => {
  for (const slug of PAGES) {
    expect(await (await request.get(pathFor('ar', slug))).text(), slug).not.toMatch(/gaza|غزة/i);
  }
});

test('the Google verification file is still served', async ({ request }) => {
  expect((await request.get('/google42342135bcc2cf50.html')).status()).toBe(200);
});
