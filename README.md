# Site portfolio de l’agence

Le site présente vos réalisations, classées par secteur (coiffeurs, restaurants, artisans…), pour qu’un patron de PME retrouve des exemples dans **son** métier et vous contacte.

Tout le contenu se modifie dans une interface d’administration (**Keystatic**), sans toucher au code.

---

## Avant de commencer (une seule fois)

Il vous faut :

- **Node.js 22 ou plus récent** : [nodejs.org](https://nodejs.org) (version « LTS »).
- **Git**, déjà installé sur Mac. Vérifiez-le en tapant `git --version` dans le Terminal.
- Un compte **GitHub** et un compte **Cloudflare** (gratuits), pour la mise en ligne.

Dans le Terminal, placez-vous dans le dossier du site, puis :

```bash
npm install                          # installe les outils du site
npx playwright install chromium      # installe le navigateur utilisé par le script de capture
```

> Si la 2ᵉ commande échoue ou prend trop de temps, ce n’est pas grave : le script de capture utilisera Google Chrome s’il est installé.

---

## Démarrer le site sur votre ordinateur

```bash
npm run dev
```

Ouvrez ensuite :

- le site : **http://127.0.0.1:4321**
- l’admin : **http://127.0.0.1:4321/keystatic**

Pour arrêter : `Ctrl + C` dans le Terminal.

> En local, les projets en **brouillon** sont visibles avec un badge « BROUILLON ». En ligne, seuls les projets **publiés** apparaissent.

---

## Ajouter un projet en 2 minutes

### 1. Capturer le site du client (30 secondes)

```bash
npm run capture -- https://www.site-du-client.fr nom-du-projet
```

- `nom-du-projet` devient l’adresse de la page (`/projets/nom-du-projet/`). Utilisez des minuscules et des tirets, sans accents ni espaces. Exemple : `salon-maison-dupont`.
- Le script prend une capture **ordinateur** (1440 × 900) et une capture **mobile** (390 × 844). Il ferme les bandeaux cookies si possible.
- Si le projet n’existe pas encore, il crée une **fiche brouillon** dont la couverture est la capture ordinateur.

### 2. Compléter la fiche (1 minute)

1. Lancez `npm run dev` puis ouvrez **http://127.0.0.1:4321/keystatic**.
2. Cliquez sur **Projets**, puis sur votre projet.
3. Remplissez :
   - **Titre**, **Nom du client**, **Secteur** (obligatoire), **Type**, **Année** ;
   - **Résumé court** (160 caractères maximum, il sert aussi pour Google) ;
   - **Le besoin / Ce qu’on a fait / Le résultat** : uniquement des faits vrais ;
   - **Texte alternatif de la couverture** : une phrase qui décrit l’image ;
   - **Couleur du panneau** : laissez « Automatique » ou choisissez une couleur (voir plus bas) ;
   - facultatif : galerie (jusqu’à 8 images, chacune avec son texte alternatif), technologies, témoignage (**seulement un vrai témoignage du client** ; laissé vide, rien ne s’affiche).
4. Cochez **Mis en avant** si le projet doit apparaître sur l’accueil (les 3 premiers, selon le champ **Ordre**, s’affichent dans « Projets récents »).
5. Passez **Statut** sur **Publié**.
6. Cliquez sur **Save** (Enregistrer), en haut à droite.

Vérifiez le rendu sur http://127.0.0.1:4321/projets/.

### 3. Mettre en ligne (30 secondes)

```bash
git add -A
git commit -m "Nouveau projet : nom-du-projet"
git push
```

Cloudflare reconstruit le site automatiquement, en ligne en une à deux minutes.

### Sans le script de capture

Dans **/keystatic › Projets › Add**, envoyez vos propres images (couverture obligatoire, captures et galerie facultatives). Elles sont rangées automatiquement dans `src/content/projets/<nom-du-projet>/`.

---

### Choisir la couleur d’un projet

Chaque projet s’affiche dans un panneau en dégradé, avec la capture ordinateur et la capture mobile posées dessus.

1. Dans `/keystatic` › **Projets** › votre projet, trouvez **Couleur du panneau**.
2. Choisissez **Bleu**, **Ciel**, **Violet**, **Pêche** ou **Menthe**, ou laissez **Automatique** : les couleurs alternent alors toutes seules selon l’ordre des projets.
3. **Save**. La couleur est la même partout : accueil, /projets, page secteur et étude de cas.

Pour changer les teintes elles-mêmes, tout est au même endroit : en haut de `src/styles/global.css`, les variables `--panel-bleu-a`, `--panel-bleu-b`, `--panel-bleu-bg`, etc. (a = 1re tache de couleur, b = 2e tache, bg = fond).

Le panneau s’adapte aux images disponibles : capture ordinateur + téléphone si les deux captures existent, capture ordinateur seule et plus grande sans capture mobile, couverture à la place de la capture ordinateur s’il n’y a aucune capture. Le script `npm run capture` remplit les deux captures d’un coup.

### Régler l’intensité du grain

Le grain est une petite texture (`public/textures/grain.webp`, 9 Ko) posée sur les panneaux et les nuées. Son intensité est une seule ligne, en haut de `src/styles/global.css` :

```css
--grain-opacity: 0.22; /* 0 = aucun grain, 0.22 = par défaut, 0.5 = marqué */
```

Les nuées en arrière-plan se règlent juste en dessous : `--nuee-opacity` (accueil, 0.3) et `--nuee-opacity-doux` (services, projets, secteurs, études de cas, 0.18). Mettre 0 les fait disparaître.

La force des couleurs des panneaux se règle avec `--panel-intensity` (55 % par défaut : couleurs adoucies ; 100 % = couleurs pures). Les offres de la page Services utilisent une version encore plus pâle (22 %).

La texture n’a pas besoin d’être régénérée. Si un jour vous voulez la refaire : `npm run grain`.

## Ajouter un secteur

1. **/keystatic › Secteurs › Add**.
2. Remplissez :
   - **Nom** : par exemple « Boulangerie & pâtisserie ».
   - **Nom au pluriel** : par exemple « boulangers et pâtissiers ». Il complète le titre de la page « Création de site web pour … à [ville] ».
   - **Accroche** : une phrase.
   - **Texte d’introduction** : 150 à 300 mots, c’est ce que Google lit sur la page.
   - **Ordre** : sa position dans les listes.
3. **Save**, puis `git add -A`, `git commit -m "Nouveau secteur"`, `git push`.

> Tous les secteurs apparaissent sur l’accueil (« ce qu’on peut traiter »), dans le pied de page et dans le formulaire de contact. Tant qu’un secteur n’a pas de projet publié, sa tuile mène au formulaire avec le secteur présélectionné ; sa page `/secteurs/…` se crée toute seule dès que vous publiez un projet dans ce secteur.

**Renommer** un secteur : changez son nom dans Keystatic. Évitez de changer son « slug » (l’adresse de la page) une fois le site en ligne.
**Supprimer** un secteur : rattachez d’abord ses projets à un autre secteur, sinon le site refusera de se construire et vous dira quel projet corriger.

---

## Modifier mes infos

| Quoi | Où |
| --- | --- |
| Nom de l’agence, ville, email, téléphone, réseaux, présentation | **/keystatic › Réglages de l’agence** |
| Responsable, statut juridique, SIRET, TVA, adresse (mentions légales) | **/keystatic › Réglages de l’agence** |
| Clé du formulaire de contact (Web3Forms) | **/keystatic › Réglages de l’agence** |
| Adresse du site (nom de domaine) | fichier `site.config.mjs` (une seule ligne) |
| Textes des services, étapes du process | fichier `src/data/offre.ts` |
| **Tarifs** (formules, prix, inclus, formule recommandée) | fichier `src/data/tarifs.ts` |

Tout ce qui reste à remplir apparaît sur le site en **blanc sur fond noir**, par exemple `[À REMPLIR]`.

### Activer le formulaire de contact

1. Allez sur [web3forms.com](https://web3forms.com), saisissez votre email : vous recevez une **clé d’accès**.
2. Collez-la dans **/keystatic › Réglages › Clé d’accès Web3Forms**, puis Save, commit et push.

Les demandes arrivent directement dans votre boîte mail.

---

## Mettre en ligne sur GitHub Pages (en place)

Le site est publié sur **https://boyaultenki-debug.github.io/agence-portfolio/**.
Pour publier une mise à jour :

```bash
npm run deploy:pages
```

Le script compile le site et l’envoie sur la branche `gh-pages`, que GitHub sert (réglage : **Settings › Pages › Deploy from a branch › gh-pages / (root)**). Le site se met à jour une à deux minutes après.

Pour passer plus tard sur un nom de domaine à la racine (ou sur Cloudflare ci-dessous), modifiez `SITE_URL` et `BASE_PATH` dans `site.config.mjs`.

## Mettre en ligne sur Cloudflare (alternative)

### 1. Envoyer le code sur GitHub

Créez un dépôt **privé** vide sur [github.com/new](https://github.com/new), par exemple `agence-portfolio`, puis :

```bash
git remote add origin https://github.com/VOTRE-COMPTE/agence-portfolio.git
git push -u origin main
```

### 2. Connecter Cloudflare

1. Sur [dash.cloudflare.com](https://dash.cloudflare.com), ouvrez **Workers & Pages › Create › Import a repository**.
2. Choisissez votre dépôt GitHub.
3. Réglages de build :
   - **Build command** : `npm run build`
   - **Deploy command** : `npx wrangler deploy`
4. **Deploy**. Le site est disponible sur une adresse en `*.workers.dev`.

Ensuite, chaque `git push` met le site à jour automatiquement.

### 3. Brancher votre nom de domaine

1. Dans Cloudflare, ouvrez votre Worker › **Settings › Domains & Routes › Add › Custom domain**, puis saisissez votre domaine.
2. Mettez ce domaine dans `site.config.mjs` (par exemple `https://www.mon-agence.fr`), puis commit et push.

### Déployer sans GitHub (dépannage)

```bash
npm run deploy
```

La première fois, Cloudflare vous demande de vous connecter dans le navigateur.

---

## Commandes utiles

| Commande | Effet |
| --- | --- |
| `npm run dev` | Site + admin en local |
| `npm run capture -- <url> <nom>` | Captures + fiche brouillon |
| `npm run build` | Vérifie et construit le site (comme en ligne) |
| `npm run preview` | Affiche le site construit |
| `npm run deploy` | Construit et publie sur Cloudflare |
| `npm run screenshots -- <dossier>` | Captures de comparaison (accueil, /projets, étude de cas) dans `screenshots/<dossier>/`, site lancé avec `npm run preview -- --port 4330` |
| `npm run grain` | Régénère la texture de grain (rarement utile) |

## En cas de problème

- **« Le projet publié … n’a pas de secteur valide »** : ouvrez ce projet dans Keystatic et choisissez un secteur.
- **« Le résumé doit faire 160 caractères maximum »** : raccourcissez le résumé.
- **Une image n’apparaît pas** : vérifiez qu’elle est bien enregistrée dans Keystatic, puis relancez `npm run dev`.
- **Le formulaire n’envoie rien** : vérifiez la clé Web3Forms dans les Réglages.
