/**
 * Captures de comparaison avant/après : npm run screenshots -- <dossier> [url de base]
 * Prend l'accueil, /projets et une étude de cas à 1280px et 390px (pleine page).
 */
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';

const outDir = path.resolve('screenshots', process.argv[2] ?? 'apres');
const base = process.argv[3] ?? 'http://localhost:4330';
const pages = [
  ['accueil', '/'],
  ['projets', '/projets/'],
  ['etude-de-cas', '/projets/coup-de-tete/'],
] as const;

fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
for (const width of [1280, 390]) {
  for (const [name, url] of pages) {
    const page = await browser.newPage({ viewport: { width, height: width === 1280 ? 800 : 844 }, reducedMotion: 'reduce' });
    await page.goto(base + url, { waitUntil: 'networkidle' });
    // Charge les images en lazy avant la capture pleine page.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
    const file = path.join(outDir, `${name}-${width}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log('→', path.relative(process.cwd(), file));
    await page.close();
  }
}
await browser.close();
