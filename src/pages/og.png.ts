import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { getSettings } from '../lib/content';

/** Image de partage par défaut (1200×630), générée au build à partir du nom de l'agence. */
export const GET: APIRoute = async () => {
  const s = await getSettings();
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#FFFFFF"/>
    <rect x="64" y="64" width="1072" height="1" fill="#111111"/>
    <text x="64" y="300" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="120" letter-spacing="-5" fill="#111111">${esc(s.nom)}<tspan fill="#E4002B">.</tspan></text>
    <text x="64" y="520" font-family="Helvetica, Arial, sans-serif" font-weight="400" font-size="40" fill="#444444">Agence web — ${esc(s.ville)}</text>
  </svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
