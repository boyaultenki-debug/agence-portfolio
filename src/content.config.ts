import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Schémas lus par Astro. Ils reflètent keystatic.config.ts (qui reste la source de vérité côté admin).
 * Les valeurs vides envoyées par Keystatic (null, '') sont tolérées et normalisées.
 */

const optionalText = z
  .string()
  .nullish()
  .transform((v) => (v ?? '').trim());

const secteurs = defineCollection({
  loader: glob({ base: './src/content/secteurs', pattern: '*.yaml' }),
  schema: z.object({
    nom: z.string().min(1),
    pluriel: z.string().min(1),
    accroche: optionalText,
    intro: optionalText,
    ordre: z.number().int().nullish().transform((v) => v ?? 10),
  }),
});

const projets = defineCollection({
  loader: glob({
    base: './src/content/projets',
    pattern: '*/index.yaml',
    // Un projet = un dossier : l'identifiant est le nom du dossier (le slug).
    generateId: ({ entry }) => entry.split('/')[0]!,
  }),
  schema: ({ image }) =>
    z.object({
      titre: z.string().min(1),
      statut: z.enum(['brouillon', 'publie']).default('brouillon'),
      client: optionalText,
      secteur: z
        .string()
        .nullish()
        .transform((v) => v || null),
      type: z.enum(['vitrine', 'ecommerce', 'sur-mesure', 'refonte']).default('vitrine'),
      couleurPanneau: z.enum(['auto', 'bleu', 'ciel', 'violet', 'peche', 'menthe']).default('auto'),
      annee: z.number().int(),
      url: z
        .string()
        .nullish()
        .transform((v) => v || null),
      resume: z.string().max(160, 'Le résumé doit faire 160 caractères maximum.').default(''),
      couverture: image(),
      couvertureAlt: optionalText,
      captureDesktop: image().optional(),
      captureMobile: image().optional(),
      galerie: z
        .array(
          z.object({
            image: image(),
            alt: optionalText,
            legende: optionalText,
          }),
        )
        .max(8, 'La galerie accepte 8 images maximum.')
        .default([]),
      besoin: optionalText,
      realisation: optionalText,
      resultat: optionalText,
      technologies: z.array(z.string()).default([]),
      temoignage: z
        .object({
          texte: optionalText,
          auteur: optionalText,
          role: optionalText,
        })
        .nullish(),
      misEnAvant: z.boolean().default(false),
      ordre: z.number().int().nullish().transform((v) => v ?? 10),
    }),
});

const reglages = defineCollection({
  loader: glob({ base: './src/content', pattern: 'reglages.yaml' }),
  schema: z.object({
    nom: z.string().min(1),
    ville: z.string().min(1),
    email: z.string().min(1),
    telephone: optionalText,
    presentation: optionalText,
    reseaux: z
      .array(z.object({ nom: optionalText, url: z.string().nullish() }))
      .default([])
      .transform((list) => list.filter((r): r is { nom: string; url: string } => !!r.url)),
    responsable: optionalText,
    statutJuridique: optionalText,
    siret: optionalText,
    rcs: optionalText,
    tva: optionalText,
    adresse: optionalText,
    web3formsKey: optionalText,
  }),
});

export const collections = { secteurs, projets, reglages };
