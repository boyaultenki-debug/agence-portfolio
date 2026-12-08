# Décisions techniques et éléments à remplir

Ce fichier liste les choix faits sans te consulter (non bloquants) et tout ce qui reste à compléter.

## Choix validés avec toi
- Identité de l'agence : placeholders `[À REMPLIR]` pour l'instant, modifiables dans `/keystatic` › Réglages.
- Hébergeur : Cloudflare.
- Formulaire : Web3Forms.
- Statut légal : pas encore immatriculé. Les champs légaux sont prévus et doivent être remplis avant la mise en ligne.

## Choix techniques
- **Dossier du projet** : `agence-portfolio/`, à côté de tes autres projets.
- **Versions** (vérifiées sur npm le 08/12/2026) : Astro 7.4, Tailwind CSS 4.3 (plugin Vite `@tailwindcss/vite`), Keystatic core 0.6 / astro 6, React 19 (utilisé uniquement par l'admin Keystatic), TypeScript strict.
- **`npm run build` lance `astro check` puis `astro build`** : une erreur de type bloque le build.
- **Node** : version 22 ou plus (`.nvmrc` = 22 pour l'hébergeur).
- **Tokens Tailwind remis à zéro** : les palettes, ombres et arrondis par défaut sont supprimés dans `@theme`. Les classes `shadow-*`, `rounded-*` ou `bg-blue-*` ne génèrent donc rien : la charte est garantie par le code.
- **Polices** : `@fontsource/inter-tight` (400/500/700), sous-ensembles latin et latin-ext seulement, servis depuis le site. Aucun appel à Google.
- **Contraste du gris #888888** : sur fond blanc il fait 3,5:1, ce qui est **insuffisant en AA pour du texte courant** (minimum 4,5:1). Je ne l'utilise que pour des éléments non textuels ou décoratifs. Les textes secondaires utilisent #444444 (9,7:1). L'accent #E4002B fait 4,85:1 sur blanc, il passe en AA.
- **Menu mobile** : un élément `<details>` natif, qui fonctionne sans JavaScript.
- **Wrangler** n'est pas installé dans le projet (installation trop lourde et bloquante) : on l'appelle avec `npx wrangler@4` au moment du déploiement.
