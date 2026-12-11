import type { Settings } from './content';
import { url } from './url';

export interface Crumb {
  name: string;
  path: string;
}

/** Vrai si la valeur est renseignée (ni vide, ni placeholder du type [À REMPLIR]). */
export function filled(v: string | null | undefined): v is string {
  return !!v && v.trim() !== '' && !/\[[^\]]+\]/.test(v);
}

/** URL absolue d'une route du site (le préfixe de déploiement est ajouté ici). */
export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(url(path), site ?? 'https://example.com').href;
}

export function breadcrumbLd(crumbs: Crumb[], site: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path, site),
    })),
  };
}

export function organizationLd(s: Settings, site: URL | undefined, image?: string) {
  const ld: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': absoluteUrl('/#agence', site),
    name: s.nom,
    url: absoluteUrl('/', site),
    description: filled(s.presentation) ? s.presentation : undefined,
    email: filled(s.email) ? s.email : undefined,
    telephone: filled(s.telephone) ? s.telephone : undefined,
    image,
    areaServed: filled(s.ville) ? { '@type': 'City', name: s.ville } : undefined,
    address: filled(s.adresse)
      ? { '@type': 'PostalAddress', streetAddress: s.adresse.replace(/\n/g, ', '), addressCountry: 'FR' }
      : filled(s.ville)
        ? { '@type': 'PostalAddress', addressLocality: s.ville, addressCountry: 'FR' }
        : undefined,
    sameAs: s.reseaux.length ? s.reseaux.map((r) => r.url) : undefined,
    knowsAbout: ['Création de site web', 'E-commerce', 'Référencement local', 'Maintenance de site web'],
  };
  return JSON.parse(JSON.stringify(ld)) as Record<string, unknown>;
}

/** Sérialise du JSON-LD pour une balise <script> (échappe « < »). */
export function ldString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
