/**
 * Accès au contenu du site (seul endroit qui lit les collections).
 *
 * Règles métier :
 *  - En production, seuls les projets « publie » existent.
 *    En développement (`npm run dev`), les brouillons sont visibles avec un badge.
 *    `SHOW_DRAFTS=1 npm run build` les inclut aussi (réservé aux audits).
 *  - Un secteur sans projet visible n'apparaît nulle part.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projets'>;
export type Sector = CollectionEntry<'secteurs'>;
export type Settings = CollectionEntry<'reglages'>['data'];
export type ProjectType = Project['data']['type'];

export const SHOW_DRAFTS = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export const PROJECT_TYPES: { value: ProjectType; label: string; slug: string }[] = [
  { value: 'vitrine', label: 'Site vitrine', slug: 'vitrine' },
  { value: 'ecommerce', label: 'E-commerce', slug: 'e-commerce' },
  { value: 'sur-mesure', label: 'Sur mesure', slug: 'sur-mesure' },
  { value: 'refonte', label: 'Refonte', slug: 'refonte' },
];

export function typeLabel(type: ProjectType): string {
  return PROJECT_TYPES.find((t) => t.value === type)?.label ?? type;
}
export function typeSlug(type: ProjectType): string {
  return PROJECT_TYPES.find((t) => t.value === type)?.slug ?? type;
}

export function isDraft(p: Project): boolean {
  return p.data.statut !== 'publie';
}

let settingsCache: Settings | undefined;
export async function getSettings(): Promise<Settings> {
  if (settingsCache) return settingsCache;
  const entry = await getEntry('reglages', 'reglages');
  if (!entry) {
    throw new Error('Réglages introuvables : src/content/reglages.yaml est manquant. Ouvrez /keystatic › Réglages.');
  }
  settingsCache = entry.data;
  return settingsCache;
}

function sortProjects(a: Project, b: Project): number {
  return (
    a.data.ordre - b.data.ordre ||
    b.data.annee - a.data.annee ||
    a.data.titre.localeCompare(b.data.titre, 'fr')
  );
}

function sortSectors(a: Sector, b: Sector): number {
  return a.data.ordre - b.data.ordre || a.data.nom.localeCompare(b.data.nom, 'fr');
}

let projectsCache: Project[] | undefined;
/** Projets visibles (publiés, + brouillons en dev), triés. */
export async function getProjects(): Promise<Project[]> {
  if (projectsCache) return projectsCache;
  const all = await getCollection('projets');
  const sectorIds = new Set((await getCollection('secteurs')).map((s) => s.id));
  const visible = all.filter((p) => SHOW_DRAFTS || !isDraft(p));

  for (const p of visible) {
    if (!isDraft(p) && (!p.data.secteur || !sectorIds.has(p.data.secteur))) {
      throw new Error(
        `Le projet publié « ${p.data.titre} » n'a pas de secteur valide (« ${p.data.secteur ?? 'vide'} »). ` +
          'Choisissez un secteur dans /keystatic ou repassez-le en brouillon.',
      );
    }
  }

  projectsCache = visible.sort(sortProjects);
  return projectsCache;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.data.misEnAvant);
  // 3 à 6 projets : si moins de 3 sont cochés, on complète avec les plus récents.
  const rest = projects.filter((p) => !p.data.misEnAvant);
  return [...featured, ...rest].slice(0, Math.max(3, Math.min(featured.length, 6)));
}

export interface SectorWithCount {
  sector: Sector;
  count: number;
}

/** Secteurs ayant au moins un projet visible, avec leur nombre de projets. */
export async function getActiveSectors(): Promise<SectorWithCount[]> {
  const [sectors, projects] = await Promise.all([getCollection('secteurs'), getProjects()]);
  return sectors
    .sort(sortSectors)
    .map((sector) => ({ sector, count: projects.filter((p) => p.data.secteur === sector.id).length }))
    .filter((s) => s.count > 0);
}

export async function getSectorMap(): Promise<Map<string, Sector>> {
  const sectors = await getCollection('secteurs');
  return new Map(sectors.map((s) => [s.id, s]));
}

/** Types de projet réellement utilisés (pour les filtres). */
export async function getActiveTypes(): Promise<{ value: ProjectType; label: string; slug: string; count: number }[]> {
  const projects = await getProjects();
  return PROJECT_TYPES.map((t) => ({ ...t, count: projects.filter((p) => p.data.type === t.value).length })).filter(
    (t) => t.count > 0,
  );
}

/** Couleurs de panneau, dans l'ordre d'alternance automatique (variables CSS --panel-<couleur>-*). */
export const PANEL_COLORS = ['bleu', 'ciel', 'violet', 'peche', 'menthe'] as const;
export type PanelColor = (typeof PANEL_COLORS)[number];

/**
 * Couleur de panneau de chaque projet : celle choisie dans Keystatic,
 * sinon une couleur qui alterne selon la position du projet dans la liste triée.
 * Calculée sur la liste complète, pour qu'un projet garde la même couleur sur toutes les pages.
 */
export async function getPanelColors(): Promise<Map<string, PanelColor>> {
  const projects = await getProjects();
  return new Map(
    projects.map((p, i) => [
      p.id,
      p.data.couleurPanneau === 'auto' ? PANEL_COLORS[i % PANEL_COLORS.length]! : p.data.couleurPanneau,
    ]),
  );
}

/** Texte alternatif d'une capture générée automatiquement. */
export function captureAlt(p: Project, device: 'ordinateur' | 'mobile'): string {
  const who = p.data.client || p.data.titre;
  return `Capture d'écran du site ${who}, version ${device}`;
}

/**
 * Vrai si deux images ont le même contenu (ex. couverture copiée depuis la capture ordinateur).
 * En build, Astro place une empreinte du contenu dans le nom du fichier ; en dev, on compare les fichiers.
 */
export async function sameImage(a: { src: string } | undefined, b: { src: string } | undefined): Promise<boolean> {
  if (!a || !b) return false;
  const hash = (src: string) => /\.([\w-]{6,})\.(?:png|jpe?g|webp|avif|gif)$/i.exec(new URL(src, 'http://x').pathname)?.[1];
  const ha = hash(a.src);
  const hb = hash(b.src);
  if (ha && hb) return ha === hb;
  const file = (src: string) => decodeURIComponent(new URL(src, 'http://x').pathname.replace(/^\/@fs/, ''));
  try {
    const { readFile } = await import('node:fs/promises');
    const [ba, bb] = await Promise.all([readFile(file(a.src)), readFile(file(b.src))]);
    return ba.equals(bb);
  } catch {
    return false;
  }
}
