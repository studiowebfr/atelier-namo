# IMAGES.md — inventaire des photos attendues

Toutes les images du site sont actuellement des **emplacements réservés** (`PlaceholderImage`, un cadre avec le nom du fichier attendu écrit dessus). Ce document liste chaque photo à fournir : où la déposer, quel sujet, dans quel format. Pour la marche à suivre (comment remplacer un placeholder par une vraie photo), voir le README à la racine du projet, section "Remplacer une image".

Aucune photo de ce dossier ne doit venir d'Instagram, de Facebook ou de `namo.rest` — uniquement de nouvelles prises de vue (brief §0.4). Ce sont les cinq sujets explicitement demandés par le brief (§7), pensés pour porter le concept du site (« le verre qui se construit », le calme du lieu).

## Priorité 1 — au-dessus de la ligne de flottaison

| Chemin | Sujet | Ratio | Dimensions cibles | Poids max | Priorité |
|---|---|---|---|---|---|
| `/images/hero/verre-matcha-contre-jour.jpg` | Un verre de matcha à contre-jour, couches lisibles (perles, thé, lait, crème) | 4:5 (portrait) | 1600×2000 | 180 Ko | **Haute — c'est le LCP du site** |

## Priorité 2 — sections suivantes

| Chemin | Sujet | Ratio | Dimensions cibles | Poids max | Priorité |
|---|---|---|---|---|---|
| `/images/matcha/perles-tapioca-macro.jpg` | Perles de tapioca en macro, texture nette | 1:1 (carré) | 1200×1200 | 140 Ko | Moyenne — section Matcha |
| `/images/lieu/salle-vide-lumiere-naturelle.jpg` | La salle vide, en lumière naturelle | 4:3 (paysage) | 1600×1200 | 180 Ko | Moyenne — section Calme |
| `/images/lieu/table-de-travail.jpg` | Une table avec de quoi travailler (carnet, ordinateur, tasse) — illustre l'argument "lieu calme pour rester" | 4:5 (portrait) | 1200×1500 | 150 Ko | Moyenne — section Calme |
| `/images/lieu/devanture.jpg` | La devanture, 84 rue des Granges | 4:3 (paysage) | 1600×1200 | 180 Ko | Moyenne — section Granges |

## Optionnel — image de partage (réseaux sociaux)

| Chemin | Sujet | Ratio | Dimensions cibles | Poids max |
|---|---|---|---|---|
| `/images/og/atelier-namo-og.jpg` | Image affichée quand le site est partagé | 1200×630 exactement | 1200×630 | 250 Ko |

Suggestion pour cette image précise : le verre de matcha à contre-jour, même sujet que le Hero — c'est celui qui résume le mieux le site en un coup d'œil.

## Format technique (une fois les vraies photos disponibles)

Chaque `PlaceholderImage` sera remplacée par un vrai composant `<picture>` avec :
- trois formats : AVIF → WebP → JPEG (dans cet ordre, le navigateur choisit le premier qu'il sait afficher) ;
- `width` et `height` toujours renseignés, pour que la page ne saute pas pendant le chargement (CLS = 0) ;
- `loading="lazy"` sur tout sauf l'image du Hero (`priority`) ;
- `decoding="async"` ;
- un texte alternatif (`alt`) décrivant réellement l'image, jamais générique.

Cette étape technique est à la charge du développeur au moment de brancher les vraies photos — elle ne change rien pour la personne qui dépose les fichiers. Marche à suivre complète dans le README.
