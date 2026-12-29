// Photographs the opening scene of the running site as the picture that apps
// show when someone shares a link. A real browser joins the Arabic letters.
// Usage: npm run build && npm start, then node scripts/make-share-images.mjs [origin]
import fs from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const origin = process.argv[2] ?? 'http://localhost:3000';
const OUT = 'public/images/share';
// Links mean nothing in a picture.
const STYLE = '.site-header a[lang], .hero .button, .stage-index { display: none !important; }';

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
for (const [lang, path] of [['en', '/'], ['ar', '/ar']]) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
  await page.addInitScript(() => sessionStorage.setItem('curtain-seen', '1'));
  await page.goto(origin + path, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: STYLE });
  await page.waitForTimeout(1500);
  await sharp(await page.screenshot()).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(`${OUT}/${lang}.jpg`);
  await page.close();
}
await browser.close();
