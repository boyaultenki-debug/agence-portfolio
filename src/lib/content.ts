/**
 * Accès au contenu du site. (Provisoire : branché sur Keystatic à l'étape 2.)
 */
export interface Settings {
  nom: string;
  ville: string;
  email: string;
  telephone: string;
  presentation: string;
}

export async function getSettings(): Promise<Settings> {
  return {
    nom: '[NOM]',
    ville: '[VILLE]',
    email: '[EMAIL]',
    telephone: '',
    presentation: '[À REMPLIR]',
  };
}
