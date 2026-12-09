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
- [x] **Projets publiés** (09/12/2026) : Coup de Tête, Le Prestige Coiffure, Stella Coiffure Cindy (coiffeur & barbier), Maly Nails & Beauty (beauté & bien-être).

### Contenu
- [ ] **Prix** des 4 offres (en cours de définition au 09/12/2026) : `src/data/offre.ts` (`[PRIX]`).
- [ ] **Textes des services et du process** (`src/data/offre.ts`) : rédigés de façon générique et factuelle, à relire et adapter à ta façon de travailler.
- [ ] **Intro des 8 secteurs** (`[À REMPLIR]`, 150 à 300 mots chacune, dans Keystatic › Secteurs). Seules les pages des secteurs ayant un projet publié sont visibles.
- [ ] **Sous-titre du hero** : je n’avais pas la maquette, seulement le titre et les deux boutons. J’ai écrit « Sites vitrines, e-commerce et sur mesure pour les commerces, artisans et indépendants qui veulent être trouvés et contactés. » (`src/pages/index.astro`). À remplacer par celui de la maquette.
- [ ] **Tranches de budget** du formulaire : `src/pages/contact/index.astro` (constante `BUDGETS`).
- [x] **Projets d’exemple supprimés** (remplacés par les vrais projets).
- [ ] **« Le besoin » et « Le résultat »** des 4 projets publiés : `[À REMPLIR]`. « Ce qu’on a fait » a été rédigé à partir de ce qui est visible sur chaque site (pages, fonctionnalités) : à relire.
- [ ] **Type de projet** : les 4 sont en « Site vitrine ». Stella et Coup de Tête pointent vers un domaine existant (stellacoiffure-cindy.fr, coup-de-tete.fr) : si ce sont des refontes, passe-les en « Refonte ».
- [ ] **Liens « Site en ligne »** : ils pointent vers les versions github.io. À remplacer par les vrais domaines quand les sites y seront.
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
- **Numérotation des sections de l’accueil** : si aucun secteur n’est actif, la section Secteurs disparaît et la numérotation se décale (02 Services, 03 Process).

### Charte « Swiss minimal »
- Les palettes, ombres et arrondis par défaut de Tailwind sont **supprimés** dans `@theme` : `shadow-*`, `rounded-*`, `bg-blue-*`… ne génèrent rien. Seule exception codée à la main : le cadre de téléphone (`PhoneFrame.astro`).
- **Accent #E4002B** utilisé uniquement pour les numéros de section, le point du logo, et les états hover et focus (outline 2px).
- **Contraste du gris #888888** : 3,5:1 sur fond blanc, ce qui est **insuffisant en AA** pour du texte (minimum 4,5:1). Il est donc défini mais pas utilisé pour du texte. Les textes secondaires sont en #444444 (9,7:1). L’accent fait 4,85:1 et passe en AA.
- **Placeholders** `[À REMPLIR]`, `[PRIX]`, `[NOM]`… affichés en blanc sur noir, pour être repérés au premier coup d’œil.
- **Animations** : fondu + translation de 8px au scroll (IntersectionObserver) et zoom de 3 % des captures au survol. Tout est neutralisé avec `prefers-reduced-motion`, et le contenu reste visible sans JavaScript.
- **Flèche des listes déroulantes** : SVG (pas de dégradé CSS).

### Performance, SEO, vie privée
- Inter Tight 400/500/700 via `@fontsource`, sous-ensembles latin et latin-ext seulement. Le 700 latin est préchargé (titres = élément LCP).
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
