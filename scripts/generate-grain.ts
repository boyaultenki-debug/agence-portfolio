/**
 * Génère UNE fois la texture de grain : public/textures/grain.webp (200×200, < 10 Ko).
 * Bruit monochrome centré sur le gris moyen (l'overlay l'éclaircit et l'assombrit de façon égale).
 * Relancer : npm run grain   (inutile en temps normal, le fichier est versionné)
 */
import sharp from 'sharp';
import { statSync, mkdirSync } from 'node:fs';

const SIZE = 200;
const OUT = 'public/textures/grain.webp';

// Générateur pseudo-aléatoire déterministe : la texture est identique à chaque génération.
let seed = 42;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

const px = Buffer.alloc(SIZE * SIZE);
for (let i = 0; i < px.length; i++) {
  // Bruit gaussien approché (somme de 3 tirages), quantifié par pas de 8 pour bien compresser.
  const g = (rand() + rand() + rand()) / 3; // 0..1, centré sur 0.5
  const v = 128 + (g - 0.5) * 2 * 110;
  px[i] = Math.max(0, Math.min(255, Math.round(v / 8) * 8));
}

mkdirSync('public/textures', { recursive: true });
await sharp(px, { raw: { width: SIZE, height: SIZE, channels: 1 } })
  .webp({ quality: 15, effort: 6, smartSubsample: false })
  .toFile(OUT);

const kb = statSync(OUT).size / 1024;
console.log(`✓ ${OUT} : ${SIZE}×${SIZE}, ${kb.toFixed(1)} Ko`);
if (kb >= 10) {
  console.error('✗ La texture dépasse 10 Ko.');
  process.exit(1);
}
