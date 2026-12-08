/**
 * Régénère les images grises des 3 projets d'exemple.
 * Usage : node scripts/seed-images.ts
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { greyImage } from './lib/placeholder.ts';

const ROOT = path.resolve(import.meta.dirname, '..', 'src/content/projets');
const SLUGS = ['exemple-salon-de-coiffure', 'exemple-restaurant', 'exemple-artisan'];

for (const slug of SLUGS) {
  const dir = path.join(ROOT, slug);
  await mkdir(path.join(dir, 'galerie', '0'), { recursive: true });
  await mkdir(path.join(dir, 'galerie', '1'), { recursive: true });
  await greyImage(1600, 1000, 'Couverture — exemple', path.join(dir, 'couverture.png'));
  await greyImage(1440, 900, 'Capture ordinateur — exemple', path.join(dir, 'captureDesktop.png'));
  await greyImage(780, 1688, 'Capture mobile', path.join(dir, 'captureMobile.png'));
  await greyImage(1600, 1000, 'Galerie 1 — exemple', path.join(dir, 'galerie', '0', 'image.png'));
  await greyImage(1600, 1000, 'Galerie 2 — exemple', path.join(dir, 'galerie', '1', 'image.png'));
  console.log(`✓ ${slug}`);
}
