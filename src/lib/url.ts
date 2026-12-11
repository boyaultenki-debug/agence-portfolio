/**
 * Préfixe de déploiement (ex. « /agence-portfolio » sur GitHub Pages, vide sur un domaine propre).
 * Réglé par BASE_PATH dans site.config.mjs.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Lien interne : « /projets/ » devient « /agence-portfolio/projets/ ». */
export function url(path: string): string {
  return path.startsWith('/') && !path.startsWith('//') ? BASE + path : path;
}

/** Retire le préfixe d'un chemin (ex. Astro.url.pathname) pour le comparer aux routes. */
export function stripBase(pathname: string): string {
  if (!BASE) return pathname;
  if (pathname === BASE) return '/';
  return pathname.startsWith(BASE + '/') ? pathname.slice(BASE.length) : pathname;
}
