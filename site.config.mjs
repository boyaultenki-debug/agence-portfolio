// @ts-check
/**
 * Adresse publique du site, utilisée pour les URLs canoniques, le sitemap,
 * robots.txt et Open Graph. Ces réglages ne se trouvent pas dans Keystatic,
 * car ils sont lus au moment de la compilation.
 *
 * Actuellement : GitHub Pages, à l'adresse
 * https://boyaultenki-debug.github.io/agence-portfolio/
 *
 * Avec un vrai nom de domaine (ex. https://mon-agence.fr) : mettez-le dans SITE_URL,
 * sans slash final, et passez BASE_PATH à '/'.
 */
export const SITE_URL = 'https://boyaultenki-debug.github.io';

/** Sous-dossier où le site est servi (« / » s'il est à la racine du domaine). */
export const BASE_PATH = '/agence-portfolio';
