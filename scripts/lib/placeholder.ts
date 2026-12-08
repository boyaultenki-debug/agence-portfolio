import sharp from 'sharp';

/** Génère une image grise neutre (PNG) avec un libellé, pour les données d'exemple. */
export async function greyImage(width: number, height: number, label: string, file: string): Promise<void> {
  const fontSize = Math.round(Math.min(width, height) / 14);
  const esc = label.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="#D6D6D6"/>
    <rect x="${width * 0.06}" y="${height * 0.08}" width="${width * 0.88}" height="${height * 0.84}" fill="none" stroke="#B5B5B5" stroke-width="2"/>
    <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Helvetica, Arial, sans-serif"
      font-weight="700" font-size="${fontSize}" fill="#5A5A5A">${esc}</text>
  </svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(file);
}
