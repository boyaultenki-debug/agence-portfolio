/**
 * Formules et tarifs affichés dans la section « Tarifs » de la page /services.
 * Pour changer un prix ou une ligne : modifiez uniquement ce fichier.
 *
 * - creation : prix de création, en euros (nombre entier, sans espace)
 * - mensuel  : abonnement mensuel, en euros
 * - inclus   : liste affichée dans la carte, dans cet ordre
 * - recommande : true pour la formule mise en avant (une seule)
 */

export interface Formule {
  id: string;
  nom: string;
  creation: number;
  mensuel: number;
  inclus: string[];
  recommande: boolean;
}

export const FORMULES: Formule[] = [
  {
    id: 'essentiel',
    nom: 'Essentiel',
    creation: 390,
    mensuel: 29,
    inclus: ['Site 1 page', 'Nom de domaine', 'Certificat SSL (https)', 'Hébergement'],
    recommande: false,
  },
  {
    id: 'pro',
    nom: 'Pro',
    creation: 790,
    mensuel: 59,
    inclus: [
      'Tout l’Essentiel',
      'Jusqu’à 5 pages',
      'Fiche Google optimisée',
      'Référencement local',
      'Petites modifications incluses chaque mois',
    ],
    recommande: true,
  },
  {
    id: 'premium',
    nom: 'Premium',
    creation: 1190,
    mensuel: 89,
    inclus: [
      'Tout le Pro',
      'Site sur mesure',
      'Réservation en ligne / avis clients',
      'Modifications prioritaires',
      'Rapport mensuel des visites',
    ],
    recommande: false,
  },
];

/** Texte de l'abonnement, identique pour toutes les formules. */
export const ABONNEMENT = {
  titre: 'Abonnement tout inclus',
  accroche: 'On s’occupe de tout.',
};

/** Mention affichée sous la grille. */
export const MENTION_TVA = 'TVA non applicable, art. 293 B du CGI';
