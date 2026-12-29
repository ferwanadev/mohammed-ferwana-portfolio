// Captures the public sites of three projects for the stage.
// Usage: node scripts/capture-projects.mjs [slug ...]
import fs from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const SITES = {
  'saios-academy': 'https://academy.saios.space/ar',
  pced: 'https://pced.vercel.app',
  talentvault: 'https://simera-p3-web.vercel.app',
};

const wanted = process.argv.slice(2);
const targets = Object.entries(SITES).filter(([slug]) => !wanted.length || wanted.includes(slug));
const channels = fs.existsSync(chromium.executablePath()) ? [undefined] : ['chrome', 'msedge'];

async function launch() {
  let lastError;
  for (const channel of channels) {
    try {
      return await chromium.launch({ channel });
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const browser = await launch();
try {
  await Promise.all(
    targets.map(async ([slug, url]) => {
      const page = await browser.newPage({
        viewport: { width: 1440, height: 810 },
        deviceScaleFactor: 1.5,
      });
      await page.goto(url, { waitUntil: 'load', timeout: 45000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(4000);
      const file = `public/images/projects/${slug}.webp`;
      const info = await sharp(await page.screenshot()).webp({ quality: 82 }).toFile(file);
      console.log(`${file} ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
    }),
  );
} finally {
  await browser.close();
}
