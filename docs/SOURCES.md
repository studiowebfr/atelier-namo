# SOURCES.md — Atelier Namo, Besançon

Sources consultées le 16 août 2026 pour renseigner `src/data/atelier.ts` et `src/data/carte.ts`. Aucune donnée factuelle du site ne provient d'ailleurs.

**Point important** : contrairement à un dossier appuyé sur une source officielle, celui-ci repose en grande partie sur des avis clients. Les annuaires eux-mêmes se contredisent sur un point aussi basique que les horaires. La fiabilité de chaque source est donc décisive et documentée ci-dessous.

## Sources primaires

| Source | Nature | Fiabilité | Utilisée pour |
|---|---|---|---|
| `namo.rest` | Site du groupe, choix entre Restaurant Namo et Atelier Namo | Haute pour l'existence des deux adresses — faible pour le détail, site en grande partie non renseigné côté Atelier | Existence du Restaurant Namo, lien entre les deux établissements |
| Facebook [@namobesancon](https://www.facebook.com/namobesancon/) | Page officielle | Haute pour ce qu'elle affiche, mais peu fournie | Formule « Salon de thé moderne », confirmation de l'activité, `sameAs` du JSON-LD |
| Annuaire Bottin | Annuaire d'entreprises | Moyenne — déclaratif, mis à jour irrégulièrement | Activité déclarée (magasin de thé, magasin de thé aux perles), un des deux jeux d'horaires concurrents (mar–sam 13h–19h) |
| Annuaire besancon.work | Annuaire local | Moyenne, mêmes réserves | Recoupement adresse/activité, second jeu d'horaires concurrent (tous les jours 10h–19h) |
| Agrégateurs d'avis (non nommés individuellement) | Avis clients publics | Variable, traité au cas par cas — voir plus bas | Ambiance du lieu, accessibilité PMR, parfums de bubble tea, dessert vegan en test, écarts horaires signalés |

**Règle appliquée à tout le dossier** : aucune note, aucun avis individuel et aucun agrégateur n'apparaît sur le site ni dans le JSON-LD (brief §0.3). Ces sources ne servent qu'à identifier des faits (ce qui existe), jamais à afficher une évaluation.

## Horaires — sources contradictoires, aucun horaire affiché

- Bottin : mardi à samedi, 13h–19h, fermé lundi et dimanche.
- besancon.work : tous les jours, 10h–19h.
- Des avis clients signalent des écarts occasionnels entre horaires affichés et ouverture réelle sur place.

Ces trois sources ne peuvent pas être conciliées sans confirmation directe de l'établissement. C'est pourquoi `horaires` dans `atelier.ts` reste entièrement `[[À COMPLÉTER]]`, et le JSON-LD ne contient aucun `openingHoursSpecification`. Le champ `fermetureExceptionnelle` est le correctif le plus utile que ce site puisse apporter dans l'immédiat.

## Ce qui reste `[[À VÉRIFIER]]` auprès des gérants

- **Tous les parfums de bubble tea** (`src/data/carte.ts`) : relevés dans des avis clients, jamais confirmés par l'Atelier. Présentés comme exemples, pas comme la carte actuelle.
- **Dessert vegan basilic, framboise, citron vert** : vu en test dans une publication, statut actuel inconnu.
- **Relation entre Atelier Namo et Restaurant Namo** : même exploitant, même carte, adresses distinctes ? À clarifier avant toute mise en ligne — impacte le lien en pied de page.

## Ce qui reste `[[À COMPLÉTER]]` (aucune source ne le donne)

- Email de contact, compte Instagram.
- Nom exact, adresse et URL du Restaurant Namo.
- Toutes les données de mentions légales : raison sociale, forme juridique, SIRET, RCS, TVA, directeur de publication, hébergeur.
- Carte salée et sucrée : existence confirmée, détail introuvable.
- Horaires jour par jour (voir plus haut).

## Prix — volontairement absents

Un agrégateur situe le ticket moyen entre 1 et 10 € par personne. C'est une fourchette bien trop large pour être une donnée utile ou honnête à afficher : elle n'est reprise nulle part sur le site. Le champ `prix` de `carte.ts` reste `undefined` sur toute la carte.
