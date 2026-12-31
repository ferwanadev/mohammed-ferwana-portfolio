// Makes the project images: screenshots of the public sites, and close-ups cut
// from screenshots that already exist.
// Usage: node scripts/capture-projects.mjs [name ...]   (no name makes them all)
import fs from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const DIR = 'public/images/projects';
const SAIOS = 'https://academy.saios.space/ar';
const PCED = 'https://pced.vercel.app';
const TALENTVAULT = 'https://simera-p3-web.vercel.app';

// `top` is how far down the page the picture starts. `trim` cuts a fixed header off.
// `screens` makes one tall picture of that many screens, for the stage to scroll.
const SHOTS = {
  'saios-academy': { url: SAIOS, top: 0 },
  'saios-academy-phone': { url: `${SAIOS}/login`, top: 0, phone: true },
  'pced-phone': { url: PCED, top: 0, phone: true, screens: 1 },
  'saios-academy-home-phone': { url: SAIOS, top: 0, phone: true },
  pced: { url: PCED, top: 0 },
  talentvault: { url: TALENTVAULT, top: 0 },
  'pced-detail': { url: PCED, top: 1480, trim: 135 },
  'talentvault-detail': { url: TALENTVAULT, top: 1050 },
  'saios-academy-long': { url: SAIOS, top: 0, screens: 3.5 },
  'pced-long': { url: PCED, top: 0, screens: 3.5 },
};
// A tall phone screen, saved 520 pixels wide.
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5, isMobile: true };
const CLOSE_UPS = {
  'sawn-detail': { from: 'sawn', left: 330, top: 155, width: 1250, height: 600 },
  'teamline-detail': { from: 'teamline', left: 90, top: 262, width: 1185, height: 440 },
  'pal-store-detail': { from: 'pal-store', left: 130, top: 222, width: 1340, height: 560 },
};

const wanted = process.argv.slice(2);
const pick = (list) => Object.entries(list).filter(([name]) => !wanted.length || wanted.includes(name));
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

async function save(name, image) {
  const file = `${DIR}/${name}.webp`;
  const info = await image.webp({ quality: 82 }).toFile(file);
  console.log(`${file} ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
}

const shots = pick(SHOTS);
if (shots.length) {
  const browser = await launch();
  try {
    await Promise.all(
      shots.map(async ([name, { url, top, trim = 0, phone, screens }]) => {
        const size = phone ? PHONE : { viewport: { width: 1440, height: 810 }, deviceScaleFactor: screens ? 1 : 1.5 };
        const page = await browser.newPage(size);
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
        await page.evaluate(() => document.fonts.ready);
        // The sites load their content after the first paint.
        await page.waitForFunction((y) => document.documentElement.scrollHeight >= y + innerHeight, top, { timeout: 30000 });
        await page.evaluate((y) => window.scrollTo(0, y), top);
        await page.waitForTimeout(5000);
        let clip = { x: 0, y: trim, width: size.viewport.width, height: size.viewport.height - trim };
        if (screens) {
          // Walk down first, so that sections which appear on scroll have appeared.
          const height = Math.min(
            Math.round(size.viewport.height * screens),
            await page.evaluate(() => document.documentElement.scrollHeight),
          );
          for (let y = 0; y < height; y += 400) {
            await page.evaluate((to) => window.scrollTo(0, to), y);
            await page.waitForTimeout(700);
          }
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.waitForTimeout(2500);
          clip = { ...clip, height };
        }
        const picture = sharp(await page.screenshot({ clip, fullPage: Boolean(screens), timeout: 45000 }));
        // The stage shows a screen at 840 pixels at most, so 1600 is sharp enough.
        // A tall picture is smaller, so that it stays light to download.
        const width = phone ? 520 : screens ? 1200 : 1600;
        await save(name, name.endsWith('-detail') ? picture : picture.resize(width));
      }),
    );
  } finally {
    await browser.close();
  }
}

await Promise.all(
  pick(CLOSE_UPS).map(([name, { from, ...area }]) => save(name, sharp(`${DIR}/${from}.webp`).extract(area))),
);
