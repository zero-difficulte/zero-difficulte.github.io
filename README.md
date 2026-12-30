# Site du laboratoire Zéro Difficulté

Site statique bilingue (français, anglais), sans installation ni compilation.
Pour le voir sur votre ordinateur, ouvrez `index.html` dans un navigateur.

## Modifier le contenu

| Fichier | Contenu |
|---|---|
| `contenu/labo.js` | Nom, présentation, coordonnées, bandeau « Maquette » |
| `contenu/activites.js` | Activités (présentations, réunions, consultance) |
| `contenu/rencontres.js` | Rencontres Google Meet : dates, vidéos, diapositives |
| `contenu/recherche.js` | Domaines et projets |
| `contenu/equipe.js` | Membres (photos dans `images/`) |
| `contenu/publications.js` | Publications |
| `contenu/actualites.js` | Actualités et offres |

Projets, publications, actualités et offres restent masqués tant que leur liste est vide.
Pour ajouter un élément, copiez un bloc `{ ... },` existant et modifiez-le.
Si une partie du site reste vide après une modification, il manque souvent une virgule ou un guillemet.

L'e-mail et l'adresse se renseignent dans `contenu/labo.js` ; la rubrique Contact s'affiche dès que l'un d'eux est rempli.

Le logo se trouve dans `images/` (`logo.png`, `embleme.png`, `favicon.png`).
Les couleurs se règlent en haut de `css/style.css`.

## Mettre en ligne avec GitHub Pages

1. Placez ces fichiers à la racine d'un dépôt GitHub.
2. Dans le dépôt : **Settings > Pages**.
3. Source : **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.

Le site paraît à l'adresse `https://zero-difficulte.github.io/`. Chaque modification sur `main` le met à jour.
Avec un compte GitHub gratuit, le dépôt doit être public.
