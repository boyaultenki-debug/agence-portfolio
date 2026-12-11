// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import { SITE_URL, BASE_PATH } from './site.config.mjs';

/**
 * L'admin Keystatic (/keystatic) n'est monté qu'en développement (`npm run dev`).
 * Le site publié reste 100 % statique, sans adapter ni code serveur.
 * Pour passer Keystatic en mode GitHub plus tard : voir DECISIONS.md, section « Keystatic en mode GitHub ».
 */
const isDev = process.argv.includes('dev');

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !/\/(contact\/merci|404)\/?$/.test(page),
    }),
    ...(isDev ? [react(), keystatic()] : []),
  ],
  image: {
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
