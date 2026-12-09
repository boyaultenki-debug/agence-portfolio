import { config, collection, singleton, fields } from '@keystatic/core';

/**
 * Admin du site : http://127.0.0.1:4321/keystatic (pendant `npm run dev`).
 *
 * Les images d'un projet sont rangées dans src/content/projets/<slug>/ :
 *   - `directory` = dossier racine (Keystatic y ajoute /<slug>/),
 *   - `publicPath: '../'` écrit dans le YAML un chemin relatif à
 *     src/content/projets/<slug>/index.yaml que Astro (astro:assets) sait optimiser.
 */
const PROJECT_IMAGES = {
  directory: 'src/content/projets',
  publicPath: '../',
} as const;

const TYPES = [
  { label: 'Site vitrine', value: 'vitrine' },
  { label: 'E-commerce', value: 'ecommerce' },
  { label: 'Sur mesure', value: 'sur-mesure' },
  { label: 'Refonte', value: 'refonte' },
] as const;

export default config({
  storage: { kind: 'local' },
  /*
   * Mode GitHub (plus tard) : remplacez le bloc ci-dessus par :
   *
   * storage: {
   *   kind: 'github',
   *   repo: { owner: 'VOTRE-COMPTE', name: 'VOTRE-DEPOT' },
   * },
   *
   * puis suivez DECISIONS.md › « Keystatic en mode GitHub » (adapter Cloudflare + variables KEYSTATIC_*).
   */

  ui: {
    brand: { name: 'Admin du site' },
    navigation: {
      Contenu: ['projets', 'secteurs'],
      Réglages: ['reglages'],
    },
  },

  collections: {
    secteurs: collection({
      label: 'Secteurs',
      slugField: 'nom',
      path: 'src/content/secteurs/*',
      format: { data: 'yaml' },
      columns: ['nom', 'ordre'],
      schema: {
        nom: fields.slug({
          name: {
            label: 'Nom',
            description: 'Ex. « Coiffeur & barbier »',
            validation: { length: { min: 2 } },
          },
          slug: {
            label: 'Adresse de la page (slug)',
            description: 'Utilisée dans l’URL /secteurs/<slug>/. Évitez de la changer une fois le site en ligne.',
          },
        }),
        pluriel: fields.text({
          label: 'Nom au pluriel pour les titres',
          description: 'Complète « Création de site web pour … à [ville] ». Ex. « coiffeurs et barbiers ».',
          validation: { length: { min: 2 } },
        }),
        accroche: fields.text({
          label: 'Courte accroche',
          description: 'Une phrase affichée dans les listes de secteurs.',
          multiline: true,
          validation: { length: { min: 2, max: 200 } },
        }),
        intro: fields.markdoc.inline({
          label: 'Texte d’introduction (page SEO du secteur)',
          description: 'Affiché en haut de la page /secteurs/<slug>/. 150 à 300 mots conseillés.',
          options: { image: false, table: false, codeBlock: false, code: false, divider: false },
        }),
        ordre: fields.integer({
          label: 'Ordre d’affichage',
          description: 'Plus petit = affiché en premier.',
          defaultValue: 10,
        }),
      },
    }),

    projets: collection({
      label: 'Projets',
      slugField: 'titre',
      path: 'src/content/projets/*/',
      format: { data: 'yaml' },
      columns: ['titre', 'client', 'statut', 'annee'],
      entryLayout: 'form',
      schema: {
        titre: fields.slug({
          name: { label: 'Titre du projet', validation: { length: { min: 2 } } },
          slug: {
            label: 'Adresse de la page (slug)',
            description: 'Générée automatiquement à partir du titre.',
          },
        }),
        statut: fields.select({
          label: 'Statut',
          description: 'Seuls les projets « Publié » apparaissent sur le site en ligne.',
          options: [
            { label: 'Brouillon', value: 'brouillon' },
            { label: 'Publié', value: 'publie' },
          ],
          defaultValue: 'brouillon',
        }),
        client: fields.text({ label: 'Nom du client', validation: { length: { min: 1 } } }),
        secteur: fields.relationship({
          label: 'Secteur',
          collection: 'secteurs',
          validation: { isRequired: true },
        }),
        type: fields.select({
          label: 'Type de projet',
          options: TYPES,
          defaultValue: 'vitrine',
        }),
        couleurPanneau: fields.select({
          label: 'Couleur du panneau',
          description:
            'Couleur du dégradé derrière les captures. « Automatique » alterne les couleurs selon l’ordre des projets.',
          options: [
            { label: 'Automatique', value: 'auto' },
            { label: 'Bleu', value: 'bleu' },
            { label: 'Ciel', value: 'ciel' },
            { label: 'Violet', value: 'violet' },
            { label: 'Pêche', value: 'peche' },
            { label: 'Menthe', value: 'menthe' },
          ],
          defaultValue: 'auto',
        }),
        annee: fields.integer({
          label: 'Année',
          defaultValue: new Date().getFullYear(),
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        url: fields.url({
          label: 'URL du site en ligne (facultatif)',
          description: 'Ex. https://www.salon-exemple.fr',
        }),
        resume: fields.text({
          label: 'Résumé court',
          description: '160 caractères maximum. Sert aussi de description pour Google.',
          multiline: true,
          validation: { length: { min: 20, max: 160 } },
        }),

        couverture: fields.image({
          label: 'Image de couverture (obligatoire)',
          description: 'Format paysage conseillé (ex. 1600 × 1000). Utilisée aussi pour le partage sur les réseaux.',
          validation: { isRequired: true },
          ...PROJECT_IMAGES,
        }),
        couvertureAlt: fields.text({
          label: 'Texte alternatif de la couverture (obligatoire)',
          description: 'Décrivez l’image pour les personnes malvoyantes. Ex. « Page d’accueil du site du salon Exemple ».',
          validation: { length: { min: 5 } },
        }),
        captureDesktop: fields.image({
          label: 'Capture ordinateur',
          description: 'Générée par `npm run capture`. Son texte alternatif est créé automatiquement.',
          ...PROJECT_IMAGES,
        }),
        captureMobile: fields.image({
          label: 'Capture mobile',
          description: 'Affichée dans un cadre de téléphone. Générée par `npm run capture`.',
          ...PROJECT_IMAGES,
        }),
        galerie: fields.array(
          fields.object({
            image: fields.image({ label: 'Image', validation: { isRequired: true }, ...PROJECT_IMAGES }),
            alt: fields.text({
              label: 'Texte alternatif (obligatoire)',
              validation: { length: { min: 5 } },
            }),
            legende: fields.text({ label: 'Légende (facultative)' }),
          }),
          {
            label: 'Galerie (0 à 8 images)',
            itemLabel: (props) => props.fields.alt.value || 'Image',
            validation: { length: { max: 8 } },
          },
        ),

        besoin: fields.markdoc.inline({
          label: 'Le besoin',
          options: { image: false, table: false, codeBlock: false, code: false, divider: false },
        }),
        realisation: fields.markdoc.inline({
          label: 'Ce qu’on a fait',
          options: { image: false, table: false, codeBlock: false, code: false, divider: false },
        }),
        resultat: fields.markdoc.inline({
          label: 'Le résultat',
          description: 'Uniquement des faits vérifiables. Pas de chiffres inventés.',
          options: { image: false, table: false, codeBlock: false, code: false, divider: false },
        }),

        technologies: fields.array(fields.text({ label: 'Technologie' }), {
          label: 'Technologies',
          itemLabel: (props) => props.value || 'Technologie',
        }),

        temoignage: fields.object(
          {
            texte: fields.text({
              label: 'Texte du témoignage',
              description: 'Uniquement un vrai témoignage du client. Laissez vide sinon : rien ne s’affichera.',
              multiline: true,
            }),
            auteur: fields.text({ label: 'Auteur' }),
            role: fields.text({ label: 'Rôle (ex. « Gérante »)' }),
          },
          { label: 'Témoignage (facultatif)' },
        ),

        misEnAvant: fields.checkbox({
          label: 'Mis en avant',
          description: 'Affiché dans « Projets mis en avant » sur l’accueil (6 maximum).',
          defaultValue: false,
        }),
        ordre: fields.integer({
          label: 'Ordre',
          description: 'Plus petit = affiché en premier. À égalité, le plus récent passe devant.',
          defaultValue: 10,
        }),
      },
    }),
  },

  singletons: {
    reglages: singleton({
      label: 'Réglages de l’agence',
      path: 'src/content/reglages',
      format: { data: 'yaml' },
      schema: {
        nom: fields.text({ label: 'Nom de l’agence', validation: { length: { min: 1 } } }),
        ville: fields.text({ label: 'Ville', validation: { length: { min: 1 } } }),
        email: fields.text({ label: 'Email de contact', validation: { length: { min: 3 } } }),
        telephone: fields.text({ label: 'Téléphone (facultatif)' }),
        presentation: fields.text({
          label: 'Texte de présentation',
          description: 'Deux ou trois phrases. Affiché dans le pied de page et utilisé pour Google.',
          multiline: true,
        }),
        reseaux: fields.array(
          fields.object({
            nom: fields.text({ label: 'Réseau (ex. Instagram)' }),
            url: fields.url({ label: 'Lien', validation: { isRequired: true } }),
          }),
          { label: 'Réseaux sociaux', itemLabel: (props) => props.fields.nom.value || 'Réseau' },
        ),

        responsable: fields.text({
          label: 'Nom du responsable / directeur de la publication',
          description: 'Obligatoire dans les mentions légales.',
        }),
        statutJuridique: fields.text({
          label: 'Statut juridique',
          description: 'Ex. « Entrepreneur individuel (EI) » ou « SASU au capital de 1 000 € ».',
        }),
        siret: fields.text({ label: 'SIRET' }),
        rcs: fields.text({ label: 'RCS / RNE (facultatif)', description: 'Ex. « RCS Lyon 123 456 789 ».' }),
        tva: fields.text({
          label: 'TVA',
          description: 'N° de TVA intracommunautaire, ou « TVA non applicable, art. 293 B du CGI ».',
        }),
        adresse: fields.text({ label: 'Adresse postale', multiline: true }),

        web3formsKey: fields.text({
          label: 'Clé d’accès Web3Forms',
          description: 'Obtenue gratuitement sur web3forms.com avec votre email. Sans elle, le formulaire ne peut pas envoyer.',
        }),
      },
    }),
  },
});
