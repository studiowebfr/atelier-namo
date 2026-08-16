# Le site de l'Atelier Namo — guide pratique

Ce document explique comment faire tourner ce site, et comment le modifier vous-même, sans avoir besoin de savoir programmer. Il est écrit pour vous, pas pour un développeur — chaque étape est numérotée, sans jargon.

**Important à savoir avant tout** : c'est un **projet de démonstration**, pas le vrai site officiel de l'Atelier Namo. Beaucoup d'informations (horaires, parfums de bubble tea, mentions légales) restent à confirmer ou à compléter par vous — un bandeau en haut de chaque page le rappelle, et `docs/SOURCES.md` détaille d'où vient chaque donnée.

---

## 1. Faire tourner le site sur votre ordinateur

Il faut d'abord installer un programme gratuit appelé **Node.js** (une seule fois) :

1. Allez sur [nodejs.org](https://nodejs.org) et téléchargez la version "LTS".
2. Installez-le comme n'importe quel logiciel (suivant, suivant, terminer).

Ensuite, pour lancer le site :

1. Ouvrez un terminal dans le dossier du projet (sur Windows : clic droit dans le dossier → "Ouvrir dans le terminal").
2. Tapez `npm install` puis appuyez sur Entrée. Ça installe les briques du site — ça prend une minute, à ne faire qu'une fois (ou après chaque mise à jour du projet).
3. Tapez `npm run dev` puis Entrée.
4. Une adresse s'affiche (quelque chose comme `http://localhost:5173`) — ouvrez-la dans votre navigateur. Le site est là, sur votre ordinateur.
5. Pour arrêter, retournez dans le terminal et appuyez sur `Ctrl+C`.

Chaque modification que vous faites dans les fichiers (voir ci-dessous) apparaît automatiquement dans le navigateur pendant que `npm run dev` tourne — pas besoin de relancer.

Pour vérifier que le site est prêt à être mis en ligne : `npm run build` (voir section 8).

---

## 2. Modifier vos informations (adresse, téléphone, réseaux...)

Tout se passe dans un seul fichier : `src/data/atelier.ts`. Ouvrez-le avec un éditeur de texte (Bloc-notes fonctionne, mais [VS Code](https://code.visualstudio.com), gratuit, est plus confortable).

Le fichier est découpé en sections numérotées et commentées en français, chacune avec un exemple déjà rempli juste au-dessus de la zone à modifier :

- **Identité** : nom, formule, description.
- **Coordonnées** : adresse, téléphone, email, Facebook.
- **Accessibilité** : PMR, vente à emporter.
- **Société** : les informations pour les mentions légales.

Pour changer un texte : remplacez la valeur entre guillemets après les deux-points, en gardant les guillemets. Repère `[[À COMPLÉTER]]` : une information qu'il vous reste à fournir. Enregistrez le fichier, c'est tout.

---

## 3. Mettre à jour la carte (bubble tea, desserts)

Fichier : `src/data/carte.ts`.

1. Chaque parfum est un bloc comme celui-ci :
   ```
   {
     nom: 'Matcha aux perles de tapioca',
     description: 'Avec une crème en surface, d\'après des retours clients.',
     prix: undefined,
     dateReleve: '2026-08-16',
     source: 'avis clients',
     statut: 'a-verifier',
   },
   ```
2. Pour changer un nom ou une description : remplacez le texte entre guillemets.
3. Pour ajouter un parfum : copiez un bloc entier (de `{` à `},`) et modifiez-le. Une fois confirmé par vous, changez `statut` en `'confirme'` — l'étiquette "à vérifier" disparaît alors automatiquement du site.
4. Pour retirer un parfum qui n'est plus proposé : supprimez son bloc entier.
5. **Les prix** : laissez `prix: undefined` tant qu'aucun tarif n'est officiellement fixé. Pour afficher un prix, remplacez par exemple par `prix: '4,50 €'` (avec des guillemets, en euros).

---

## 4. Changer les horaires et annoncer une fermeture exceptionnelle

**C'est probablement la modification la plus importante à faire avant toute mise en ligne réelle** : les sources publiques actuelles se contredisent sur vos horaires, donc le site n'en affiche aucun pour l'instant.

Fichier : `src/data/atelier.ts`, cherchez `horaires`.

1. Pour chaque jour, remplacez `plage: '[[À COMPLÉTER]]'` par l'horaire réel, par exemple `plage: '13h – 19h'`.
2. Pour un jour fermé, passez `ferme` à `true`.
3. Une fois tous les jours renseignés, changez `statut: 'a-completer'` en `statut: 'confirme'` tout en bas du bloc — les horaires s'affichent alors sur le site et dans les résultats Google.

Pour annoncer une fermeture ponctuelle (congés, jour férié), cherchez `fermetureExceptionnelle` un peu plus bas dans le même fichier :

1. Passez `actif` à `true`.
2. Écrivez votre message entre les guillemets de `message`, par exemple : `'Fermeture exceptionnelle du 4 au 18 août pour congés annuels.'`
3. Un bandeau apparaît automatiquement en pied de page.
4. Une fois la fermeture passée, repassez `actif` à `false` (pas besoin d'effacer le texte, il resert la prochaine fois).

---

## 5. Retirer le bandeau "projet de démonstration"

Fichier : `src/data/atelier.ts`, tout en haut.

1. Trouvez la ligne `export const maquette = true`.
2. Remplacez `true` par `false`.
3. Le bandeau disparaît de toutes les pages, ainsi que la liste "à vérifier ou compléter" dans le pied de page.

**Ne faites cette étape qu'une fois tous les `[[À COMPLÉTER]]` et `[[À VÉRIFIER]]` du site traités** (voir `docs/SOURCES.md` pour la liste complète) — sinon le site affichera des informations non confirmées comme si elles l'étaient.

---

## 6. Remplacer une image

Toutes les images du site sont pour l'instant des rectangles avec un nom de fichier écrit dessus — ce sont des emplacements réservés, en attendant vos vraies photos.

1. Ouvrez `public/images/IMAGES.md` : ce fichier liste chaque photo attendue, son emplacement, et ses dimensions.
2. Faites prendre les photos (ou prenez-les vous-même) selon cette liste — cinq sujets sont prévus : le verre de matcha à contre-jour, les perles de tapioca en macro, la salle vide, une table de travail, la devanture.
3. Déposez chaque fichier exactement au chemin indiqué dans le dossier `public/images/` (créez les sous-dossiers s'ils n'existent pas).
4. C'est un développeur qui devra ensuite faire le dernier branchement technique (remplacer le composant `PlaceholderImage` par une vraie balise `<picture>` optimisée) — ce n'est pas à vous de le faire, mais vous pouvez déposer les fichiers dès qu'ils sont prêts.

---

## 7. Changer les couleurs ou les polices

Fichier : `src/styles/tokens.css`.

Les 5 couleurs du site sont tout en haut, sous forme de codes comme `#96A87E`. Le rôle de chacune est expliqué dans `docs/DESIGN.md`. Si vous voulez ajuster une teinte, remplacez le code hexadécimal — mais faites-le avec précaution : ces couleurs ont été choisies et vérifiées pour rester lisibles (contraste) partout sur le site. Un développeur peut vous aider à vérifier qu'un nouveau choix reste lisible.

Les polices (Bricolage Grotesque pour les titres, Public Sans pour le texte) sont définies dans `src/styles/typography.css`. Les changer demande de fournir de nouveaux fichiers de police — mieux vaut passer par un développeur pour cette partie.

---

## 8. Mettre le site en ligne (Netlify ou Vercel)

Ce site est prêt à être déployé sur [Netlify](https://netlify.com) ou [Vercel](https://vercel.com), deux services gratuits pour ce type de site.

1. Créez un compte sur l'un des deux services.
2. Connectez-le au dossier du projet (le plus simple : mettre le projet sur GitHub, puis "importer" ce dépôt depuis Netlify/Vercel — un développeur peut faire cette étape avec vous la première fois).
3. Ces deux services détectent automatiquement qu'il s'agit d'un projet Vite : la commande de build est `npm run build`, le dossier à publier est `dist`.
4. Les redirections nécessaires pour que toutes les pages du site fonctionnent une fois en ligne sont déjà prêtes dans le projet (`public/_redirects` pour Netlify, `vercel.json` pour Vercel) — rien à faire de plus.
5. **Avant la mise en ligne définitive** : repassez `maquette` à `false` (section 5), confirmez vos horaires (section 4), remplissez toutes les mentions légales (`societe` dans `src/data/atelier.ts`), et éditez `public/robots.txt` pour autoriser les moteurs de recherche à indexer le site (le fichier explique comment, en commentaire).

---

## 9. Si vous ajoutez un jour des statistiques de visites

Ce site ne contient aujourd'hui **aucun cookie et aucun outil de mesure d'audience** — c'est un choix : plus rapide, plus respectueux, pas de bandeau cookies à afficher.

Si vous voulez un jour savoir combien de personnes visitent le site, préférez un outil **sans cookie** comme [Plausible](https://plausible.io) ou [Fathom](https://usefathom.com) plutôt que Google Analytics — ils ne nécessitent pas de bandeau de consentement et respectent mieux la vie privée de vos visiteurs. Un développeur peut les ajouter en quelques lignes.

---

## Pour aller plus loin

- `docs/DESIGN.md` : toutes les décisions visuelles expliquées (couleurs, typographies, le verre qui se construit).
- `docs/SOURCES.md` : d'où vient chaque information du site, et ce qui reste à vérifier avec vous.
- `public/images/IMAGES.md` : la liste des photos à fournir.

---

*Ce site est un projet de démonstration non commandité. La marque « Atelier Namo », le nom, et l'ensemble des contenus réels appartiennent à leurs propriétaires respectifs.*
