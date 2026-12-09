# Décisions techniques et éléments à remplir

Ce fichier liste les choix faits sans te consulter (non bloquants) et **tout ce qui reste à compléter**.

---

## À remplir avant la mise en ligne

### Bloquant (obligations légales ou fonctionnement)
- [x] **Réglages › identité** : Studio Web, Grenoble, boyaultenki@gmail.com (09/12/2026).
- [ ] **Réglages › texte de présentation** (pied de page et Google).
- [ ] **Réglages › légal** (09/12/2026 : statut « EI, micro-entreprise » et mention TVA 293 B renseignés ; immatriculation en cours) : responsable / directeur de la publication, statut juridique, SIRET, TVA (« TVA non applicable, art. 293 B du CGI » en micro-entreprise), adresse. Obligatoires selon la LCEN : l’entreprise doit être immatriculée avant la mise en ligne.
- [ ] **Réglages › clé Web3Forms** : sans elle, le bouton d’envoi du formulaire reste désactivé.
- [ ] **`site.config.mjs`** (domaine pas encore acheté au 09/12/2026) : le vrai nom de domaine (aujourd’hui `https://example.com`). Il sert aux URLs canoniques, au sitemap, à Open Graph, et à la redirection du formulaire sans JavaScript (Web3Forms n’accepte que des URLs absolues sur le même domaine).
- [x] **Projets publiés** (09/12/2026) : Coup de Tête, Le Prestige Coiffure (coiffeur & barbier), Prospecteur et Trade Board (outils & applications). Stella Coiffure Cindy et Maly Nails & Beauty retirés à ta demande le 09/12/2026.

### Contenu
- [x] **Tarifs** (09/12/2026) : formules Essentiel / Pro / Premium sur `/services`, modifiables dans `src/data/tarifs.ts`.
- [ ] **Textes des services et du process** (`src/data/offre.ts`) : rédigés de façon générique et factuelle, à relire et adapter à ta façon de travailler.
- [ ] **Intro des 8 secteurs** (`[À REMPLIR]`, 150 à 300 mots chacune, dans Keystatic › Secteurs). Seules les pages des secteurs ayant un projet publié sont visibles.
- [ ] **Sous-titre du hero** : je n’avais pas la maquette, seulement le titre et les deux boutons. J’ai écrit « Sites vitrines, e-commerce et sur mesure pour les commerces, artisans et indépendants qui veulent être trouvés et contactés. » (`src/pages/index.astro`). À remplacer par celui de la maquette.
- [ ] **Tranches de budget** du formulaire : `src/pages/contact/index.astro` (constante `BUDGETS`).
- [x] **Projets d’exemple supprimés** (remplacés par les vrais projets).
- [ ] **« Le besoin » et « Le résultat »** des projets publiés : `[À REMPLIR]`. « Ce qu’on a fait » a été rédigé à partir de ce qui est visible sur chaque site (pages, fonctionnalités) : à relire.
- [ ] **Type de projet** : les salons sont en « Site vitrine ». Coup de Tête pointe vers un domaine existant (coup-de-tete.fr) : si c’est une refonte, passe-le en « Refonte ».
- [ ] **Liens « Site en ligne »** : ils pointent vers les versions github.io. À remplacer par les vrais domaines quand les sites y seront.
- [ ] **Accueil** : seuls les 3 premiers projets mis en avant apparaissent dans le hero (Prospecteur, Coup de Tête, Le Prestige). Trade Board reste sur `/projets`. Pour changer l’ordre : champ « Ordre » dans Keystatic.
- [ ] **Témoignages** : aucun. À ajouter seulement s’ils sont réels (Keystatic › projet › Témoignage).
- [ ] **Prospecteur et Trade Board** : fiches en brouillon (invisibles en ligne). Aucun des 8 secteurs ne leur correspond et les captures ne montrent qu’un écran de connexion. Pour les publier : leur choisir un secteur (ou en créer un, ex. « Applications sur mesure ») et remplacer la couverture par une capture de l’intérieur de l’application, sans données personnelles.

### À vérifier
- [ ] **Web3Forms et RGPD** : Web3Forms est édité par Web3Creative (Inde) et ses serveurs sont aux États-Unis ; il indique ne pas stocker les messages. La page Confidentialité le mentionne. Sa politique de confidentialité (web3forms.com/privacy) n’a pas pu être consultée automatiquement (accès refusé) : à lire toi-même. Si tu veux un prestataire hébergé dans l’UE, le formulaire est facile à rebrancher sur un autre service.
- [ ] **Cloudflare et le Data Privacy Framework** : la page Confidentialité indique que Cloudflare encadre ses transferts par ce cadre. À revérifier au moment de la mise en ligne.
- [ ] **Durée de conservation** des demandes : 3 ans après le dernier échange (recommandation CNIL pour les prospects). À ajuster si besoin dans `src/pages/confidentialite.astro`.

---

## Choix validés avec toi
- Identité de l’agence : placeholders pour l’instant, modifiables dans `/keystatic` › Réglages.
- Hébergeur : **Cloudflare** (Workers avec assets statiques).
- Formulaire : **Web3Forms**.
- Statut légal : pas encore immatriculé. Les champs sont prévus et signalés plus haut.

---

## Choix techniques

### Stack (versions vérifiées sur npm le 08/12/2026)
- Astro 7.4, sortie 100 % statique, **sans adapter**.
- Tailwind CSS 4.3 via `@tailwindcss/vite`, tokens dans `src/styles/global.css` (`@theme`).
- Keystatic (core 0.6, intégration Astro 6) en mode `local`. React 19 n’est chargé que pour l’admin.
- TypeScript strict. `npm run build` lance `astro check` puis `astro build` : une erreur de type bloque le build.
- Node ≥ 22.12 (exigence d’Astro 7) ; `.nvmrc` = 22.

### Keystatic monté seulement en développement
Keystatic a besoin de routes serveur, donc d’un adapter. Dans `astro.config.mjs`, l’intégration (et React) n’est chargée que pour `astro dev`. Le site publié reste donc statique : pas de serveur, rien à maintenir, chargement très rapide. Testé : l’admin fonctionne en dev, et la création d’un projet avec upload d’image écrit bien dans `src/content/projets/<slug>/`.

### Keystatic en mode GitHub (plus tard)
Pour éditer depuis le site en ligne plutôt qu’en local :
1. Dans `keystatic.config.ts`, remplacer `storage: { kind: 'local' }` par le bloc `github` déjà écrit en commentaire.
2. `npx astro add cloudflare` (adapter), puis enlever la condition `isDev` dans `astro.config.mjs` pour monter Keystatic aussi en production.
3. Ouvrir `/keystatic` en local : l’assistant crée une GitHub App et génère `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` et `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`. Les recopier dans les variables du Worker Cloudflare.
4. Garder les pages en pré-rendu : seules `/keystatic` et `/api/keystatic` seront rendues à la demande.

### Contenu et images
- Un projet = un dossier `src/content/projets/<slug>/` (`index.yaml` + images). Keystatic y range lui-même les images (`directory: src/content/projets` + `publicPath: '../'`), ce qui donne dans le YAML des chemins relatifs que `astro:assets` optimise : AVIF + WebP, `srcset` responsive, lazy-load, largeur et hauteur fixées (pas de CLS).
- Les textes riches (besoin, réalisation, résultat, intro secteur) sont en Markdoc, rendus en HTML échappé (pas de HTML brut possible).
- Les textes alternatifs sont **obligatoires** pour la couverture et la galerie. Pour les captures, ils sont générés automatiquement (« Capture d’écran du site X, version mobile »), puisqu’elles sont produites par le script.
- **Brouillons** : en production, seuls les projets « Publié » existent (pas de page, pas de sitemap). `SHOW_DRAFTS=1 npm run build` les inclut, uniquement pour les audits.
- Un **projet publié sans secteur valide** fait échouer le build avec un message clair, plutôt que de publier une page bancale.
- **Projets mis en avant** : 3 à 6 sur l’accueil. Si moins de 3 sont cochés, on complète avec les plus récents.
- **Tri** : champ « Ordre » croissant, puis année décroissante.

### Pages et navigation
- **Filtres /projets** : sans JavaScript, les filtres secteur mènent aux pages `/secteurs/<slug>/` et les filtres type à des pages `/projets/type/<type>/`. Avec JavaScript, le filtrage est instantané, l’URL est mise à jour (`?secteur=…&type=…`), le nombre de résultats est annoncé aux lecteurs d’écran, et un état vide propose de réinitialiser ou de nous contacter.
- **Formulaire** : avec JavaScript, envoi en `fetch` et confirmation sur place ; sans JavaScript, envoi classique et redirection vers `/contact/merci/`. Anti-spam : champ caché `botcheck` (honeypot Web3Forms). Le paramètre `?secteur=` pré-sélectionne la liste. Elle ne propose que les secteurs ayant un projet publié, plus « Autre », conformément à la règle « un secteur sans projet n’apparaît nulle part ».
- **Menu mobile** : élément `<details>` natif, fonctionne sans JavaScript.
- **Lien « Secteurs »** du menu : ancre vers la section 02 de l’accueil (pas de page index des secteurs, non demandée).
- **Fil d’Ariane** visible sur les pages internes, doublé en JSON-LD `BreadcrumbList`.
- **Numérotation des sections de l’accueil** (01 Secteurs, 02 Services, 03 Process) : si aucun secteur n’est actif, la section Secteurs disparaît et la numérotation se décale.

### Charte « Swiss minimal, version douce » (refonte du 09/12/2026)
- **Tokens** (`src/styles/global.css`) : texte #111, secondaire #555, navigation #444, fonds de cartes et boutons secondaires #F2F2F0, bordures #D9D9D9 / #ECECEC. Les palettes et ombres par défaut de Tailwind sont supprimées dans `@theme`.
- **Gris discret** : le brief demande #888, mais il n’atteint que 3,5:1 sur fond blanc, sous le minimum AA (4,5:1) que le brief exige aussi. Il est assombri au minimum : **#767676** (4,5:1).
- **Accent #E4002B** : uniquement le point du logo, les numéros de section et le focus clavier. Aucun survol n’est rouge.
- **Typo** : Inter Tight 400/500/600, jamais 700. Titres en 500 à -0,03em, `text-wrap: balance`. H1 de l’accueil 36 → 60 px (interligne 1,08), H2 36 → 44 px, corps 18 px / 1,6. Contenu limité à 1280 px.
- **Arrondis** : 6 px (boutons, pastilles, champs), 8 px (cartes, captures). Le cadre de téléphone garde ses propres arrondis.
- **Boutons** : principal noir, secondaire #F2F2F0, tous deux en 14×24 px, 15 px, graisse 500. Les liens de section restent des liens soulignés discrets.
- **Navigation** : logo à gauche, Projets / Services / Process au centre, « Me contacter » à droite. Sur mobile, menu burger plein écran sans JavaScript (`<details>`).
- **Hero** : centré, ~90 px sous la nav. Sur les écrans desktop de 820 px de haut ou moins, cet espace passe à 56 px pour que le hero et les 3 projets tiennent sans scroller en 1280×800 (bas des cartes à 759 px).
- **Placeholders** `[À REMPLIR]` affichés en blanc sur noir.
- **Flèche des listes déroulantes** : SVG (pas de dégradé CSS).

### Animations
- **Toujours** : fondu + translation de 8 px au scroll, zoom de 2 % des captures au survol.
- **À ta demande** : soulignés qui se dessinent (menu, pied de page), flèches qui avancent, cartes projet / services / tarifs qui montent de 4 px, lignes de secteurs qui glissent, point du logo qui saute.
- **« Portefeuille » du hero** : au repos, les 3 projets sont empilés en éventail, le premier dessus. Au survol (ou au focus clavier), ils se déplient un par un, puis les légendes apparaissent.
- Tout est réservé aux écrans avec souris. Sans souris, sur mobile ou avec `prefers-reduced-motion`, les cartes restent simplement côte à côte et rien ne bouge.

### Performance, SEO, vie privée
- Inter Tight 400/500/600 via `@fontsource`, sous-ensembles latin et latin-ext seulement. Le 500 latin est préchargé (titres = élément LCP).
- Image Open Graph : couverture du projet recadrée en 1200 × 630 ; sinon `/og.png`, générée au build avec le nom de l’agence.
- JSON-LD : `ProfessionalService` (accueil), `CreativeWork` (chaque projet), `BreadcrumbList` (pages internes). Les champs encore en placeholder sont omis.
- `robots.txt` et sitemap générés. `/contact/merci/` et la 404 sont exclus et en `noindex`.
- **Aucun cookie, aucun traceur, aucune requête tierce**. Emplacement commenté pour Plausible ou Umami dans `src/layouts/BaseLayout.astro`.
- En-têtes HTTP (`public/_headers`) : `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, HSTS, cache long pour `/_astro/*`. Pas de CSP stricte pour l’instant : à ajouter si tu actives un outil d’analyse.

### Outillage
- **Script de capture** (`scripts/capture.ts`, lancé directement par Node 22+, sans compilation) : il essaie d’abord le Chromium de Playwright, puis Google Chrome. Il gère les bandeaux Axeptio, Tarteaucitron, Didomi, OneTrust, Cookiebot, Complianz, CookieYes et Cookie Notice, sinon les boutons « Tout refuser / Tout accepter / OK… », sinon il masque le bandeau. Testé sur un site Axeptio.
- **Wrangler** n’est pas dans les dépendances (installation lourde, qui a bloqué) : il est appelé via `npx wrangler@4` (`npm run deploy`) ou par Cloudflare Workers Builds. Configuration validée par `wrangler deploy --dry-run`.
- **Données d’exemple** : `npm run seed:images` régénère les images grises des 3 brouillons.

### Captures et couvertures
- Pour les fiches créées par le script, la couverture est une copie de la capture ordinateur. L’étude de cas ne répète pas la même image : la capture ordinateur n’est affichée que si elle diffère de la couverture (comparaison de contenu).
- Le script attend désormais le DOM puis le chargement complet (20 s max), réessaie jusqu’à 3 fois, et attend que les images visibles soient chargées : les sites github.io répondaient en 8 à 34 s au moment des captures.

### Petites limites connues
- Dans Keystatic, le champ **Année** s’affiche « 2,026 » (format anglais de l’interface). La valeur enregistrée est bien `2026`.
- L’interface de Keystatic est en anglais (Save, Add…). Les libellés des champs sont en français.
