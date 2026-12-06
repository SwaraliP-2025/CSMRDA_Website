import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const widths = [360, 390, 768, 1024, 1280, 1536];
const pages = [
  { name: 'home-mr', path: '/mr' },
  { name: 'services-mr', path: '/mr/services' },
  { name: 'service-bp-mr', path: '/mr/services/building-permission' },
  { name: 'contact-mr', path: '/mr/contact' },
  { name: 'home-en', path: '/en' },
];

const base = process.env.BASE_URL ?? 'http://localhost:3000';
const outDir = path.join(process.cwd(), 'reference', 'output');

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  for (const p of pages) {
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto(`${base}${p.path}`, { waitUntil: 'networkidle' });
      const file = path.join(outDir, `${p.name}-${w}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log('wrote', file);
    }
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});