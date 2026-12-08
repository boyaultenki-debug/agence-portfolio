/**
 * Offre de l'agence : services et process.
 * Textes génériques à relire et adapter. Les prix restent en [PRIX] tant que vous ne les avez pas fixés.
 */

export interface Service {
  id: string;
  nom: string;
  accroche: string;
  description: string;
  inclus: string[];
  prix: string;
}

export const SERVICES: Service[] = [
  {
    id: 'vitrine',
    nom: 'Site vitrine',
    accroche: 'Être trouvé, inspirer confiance, être contacté.',
    description:
      'Un site de quelques pages qui présente votre activité, vos prestations et vos coordonnées, pensé d’abord pour le mobile.',
    inclus: [
      'Design sur mesure, sans thème générique',
      'Pages essentielles : accueil, prestations, à propos, contact',
      'Formulaire de contact',
      'Référencement local de base (Google)',
      'Mise en ligne et nom de domaine',
    ],
    prix: '[PRIX]',
  },
  {
    id: 'ecommerce',
    nom: 'E-commerce',
    accroche: 'Vendre en ligne, simplement.',
    description:
      'Une boutique en ligne claire, avec paiement sécurisé, gestion des produits et des commandes que vous pilotez vous-même.',
    inclus: [
      'Catalogue produits et fiches détaillées',
      'Paiement en ligne sécurisé',
      'Gestion des commandes et des stocks',
      'Pages légales (CGV, livraison, retours)',
      'Prise en main accompagnée',
    ],
    prix: '[PRIX]',
  },
  {
    id: 'sur-mesure',
    nom: 'Sur mesure',
    accroche: 'Quand votre besoin sort du cadre.',
    description:
      'Réservation, espace client, outil interne, connexion à vos logiciels : on conçoit la fonctionnalité dont vous avez besoin.',
    inclus: [
      'Atelier de cadrage du besoin',
      'Maquettes validées avant développement',
      'Développement et tests',
      'Documentation et passation',
    ],
    prix: '[PRIX]',
  },
  {
    id: 'maintenance',
    nom: 'Maintenance',
    accroche: 'Un site à jour, sécurisé, qui évolue.',
    description:
      'Mises à jour techniques, sauvegardes, petites modifications de contenu et un interlocuteur qui répond quand vous en avez besoin.',
    inclus: [
      'Mises à jour et surveillance',
      'Sauvegardes régulières',
      'Petites modifications de contenu',
      'Support par email',
    ],
    prix: '[PRIX]',
  },
];

export const PROCESS = [
  {
    nom: 'Brief',
    description: 'On échange sur votre activité, vos clients et vos objectifs. Vous recevez une proposition claire.',
  },
  {
    nom: 'Maquette',
    description: 'On dessine les pages clés. Vous validez le rendu avant la moindre ligne de code.',
  },
  {
    nom: 'Développement',
    description: 'On construit un site rapide, accessible et facile à mettre à jour.',
  },
  {
    nom: 'Mise en ligne',
    description: 'On publie, on vérifie le référencement, et on vous montre comment faire vivre le site.',
  },
];
