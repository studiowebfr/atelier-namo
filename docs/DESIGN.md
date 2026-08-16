# DESIGN.md — Atelier Namo

Direction artistique validée avant tout CSS. Concept directeur : **« Le verre qui se construit. »** Namo se présente comme un *atelier*, et un bubble tea est un objet fabriqué en couches — les perles au fond, la glace, le thé versé, le lait qui se diffuse en nuage, la crème posée en surface, la paille plantée à la fin. Le site suit cette même construction, du bas vers le haut, section après section (brief §4).

---

## 1. Palette — 5 valeurs nommées

| Nom | Hex | Rôle |
|---|---|---|
| `creme` | `#F6F1E4` | Fond dominant du site — crème chaud, presque papier, jamais blanc pur. Sert aussi de couleur de texte inversé sur les fonds sombres. |
| `sauge` | `#96A87E` | Couleur signature, en grands aplats et formes organiques — jamais en texte (voir contraste §1.1). Vient du matcha, leur parfum le plus cité, pas d'un positionnement bien-être plaqué dessus. |
| `vert-profond` | `#24331F` | Couleur de texte principale, sur tous les fonds clairs, y compris sur le sauge. Zones denses, footer. |
| `orange-brulee` | `#C96A3C` | Accent unique, rare, réservé aux CTA. Justifié par les boissons vues en photo (pêche, thé rouge, osmanthus ont toutes une teinte ambrée/corail) — ce n'est pas une couleur de marque arbitraire, c'est celle du liquide dans le verre. |
| `perle-cacao` | `#3A2A20` | Brun presque noir, tiré directement des perles de tapioca. Détail décoratif (points, contours fins, petites icônes) — jamais une grande surface, jamais la couleur de texte par défaut (`vert-profond` garde ce rôle). |

### Teintes dérivées — variations des 5 ci-dessus, jamais une nouvelle couleur

- `--orange-brulee-fonce` `#A85429` — variante assombrie de l'accent, utilisée comme fond plein des boutons CTA pour que le texte crème posé dessus respecte le contraste (voir §1.1). L'orange clair, lui, ne porte jamais de texte.
- `--sauge-fonce` `#7A8C63` — sauge assombri, pour les états hover/actifs sur une surface déjà sauge, et pour les zones de sauge les plus denses (fond du verre dans `GlassBuild`, ombres portées douces).
- `--creme-doux` `rgb(246 241 228 / 92%)` — carte translucide "posée" sur une section sauge (îlot de lecture), jamais un nouveau blanc.
- `--vert-profond-doux` `rgb(36 51 31 / 8%)` — filets, séparateurs et hairlines sur fond crème.

### Pourquoi le sauge est justifié ici et pas ailleurs

Un vert sauge est un réflexe fréquent en identité "bien-être" ou "matcha" générique. Ici il ne vient pas d'un moodboard : c'est la couleur du parfum le plus cité par les clients de l'Atelier (brief §1.4), et la section Matcha du site (brief §6) le dit explicitement — le vert du site vient de là, pas d'ailleurs. Le brief l'interdit d'ailleurs en toute autre justification ("pas d'un positionnement bien-être").

### 1.1 Contraste — vérifié par calcul WCAG, pas à l'œil

Ratios de luminance relative calculés (formule WCAG standard, sRGB) sur les paires réellement envisagées comme texte, avant d'écrire une ligne de CSS :

| Paire | Ratio | Verdict |
|---|---|---|
| `vert-profond` texte sur `creme` fond | 11,87:1 | ✅ AAA |
| `perle-cacao` texte sur `creme` fond | 12,16:1 | ✅ AAA |
| `creme` texte sur `vert-profond` fond (footer sombre, bouton plein) | 11,87:1 | ✅ AAA |
| `vert-profond` texte sur `sauge` fond | 5,23:1 | ✅ AA |
| `perle-cacao` texte sur `sauge` fond | 5,35:1 | ✅ AA |
| `sauge` texte sur `creme` fond | 2,27:1 | ❌ échec net |
| `orange-brulee` texte sur `creme` fond | 3,32:1 | ❌ échec (texte normal) — passe seulement le seuil 3:1 du texte large ≥ 24px |
| `orange-brulee` texte sur `sauge` fond | 1,46:1 | ❌ échec net |
| `creme` texte sur `orange-brulee-fonce` fond (bouton CTA plein) | 4,70:1 | ✅ AA |

Les deux points de rupture annoncés par le brief se confirment chiffres à l'appui : le sauge clair sur crème échoue largement (2,27:1, loin des 4,5:1 requis), et l'accent orangé sur sauge est bien pire encore (1,46:1) — c'est le second piège annoncé, et il est réel. Conséquences directes pour la phase CSS :

- `sauge` est réservé aux **surfaces** (fonds de section, blobs, le verre lui-même) et n'est jamais utilisé comme couleur de texte, sur aucun fond.
- `orange-brulee` (clair) n'est **jamais un texte**, sur aucun fond, et n'est jamais posé en aplat décoratif directement sur `sauge` — seulement sur `creme`, en petites touches (CTA, paille du verre), ou comme fond plein de bouton via sa variante `orange-brulee-fonce`.
- Tout texte, sur fond `creme` comme sur fond `sauge`, est en `vert-profond` (ou `perle-cacao` pour un détail plus sombre) — jamais de sixième teinte introduite pour "faire texte".
- Les CTA sont toujours un bouton plein `orange-brulee-fonce` + texte `creme` (4,70:1), jamais un texte orange nu posé sur la page.

Script de vérification conservé pour référence future : calcul de contraste WCAG standard (luminance relative sRGB), seuils 4,5:1 (texte normal) / 3:1 (texte large ≥ 24px ou 19px gras).

---

## 2. Typographie — 2 familles, rôles distincts

| Famille | Rôle | Pourquoi |
|---|---|---|
| **Bricolage Grotesque** (variable, axes `wght` + `opsz`) | Display — « ATELIER NAMO », titres de section, la phrase pivot « Ça s'appelle un atelier. Voilà pourquoi. », « PRENEZ VOTRE TEMPS. » du Contact | Le brief demande une display "avec du caractère mais posée, dans un registre contemporain plutôt que décoratif" — un salon de thé moderne et silencieux, pas une pâtisserie mignonne. Bricolage Grotesque a des irrégularités subtiles dans ses formes (terminaisons légèrement décalées) qui lui donnent une personnalité sans jamais basculer dans le décoratif ou le manuscrit — exactement l'équilibre demandé, et à l'opposé du risque de pastiche esthétique asiatique explicitement interdit (brief : aucune typographie à faux empattements orientaux). C'est aussi un choix de portefeuille : Fraunces porte déjà deux autres maquettes de ce lot (Comfy, Les Tables d'Antan) ; une display entièrement grotesque, sans empattement, distingue clairement la voix de l'Atelier Namo du reste — cohérent avec un lieu qui se veut résolument contemporain, pas patrimonial. Alternatives écartées : *Newsreader*, trop éditoriale/presse, tire vers un ton littéraire que le lieu ne revendique pas ; *Instrument Serif*, élégante mais mono-graisse (un seul poids), incapable de porter à la fois un H1 énorme et un sous-titre sans rupture ; *Fraunces*, tentante mais déjà la voix de deux autres maisons du portefeuille. |
| **Public Sans** (statique, `wght` 400/500/600/700) | Corps — texte courant, navigation, carte, pages légales, footer | Grotesque conçue pour rester lisible longtemps sans fatigue (dessinée à l'origine pour des services publics américains) : neutralité posée, aucune coquetterie, ce qui sert directement le registre "calme, épuré" du brief. Elle n'a jamais servi ailleurs dans le portefeuille (Comfy utilise Figtree, Les Tables d'Antan utilise Schibsted Grotesk), ce qui évite de dupliquer une voix déjà prise. Alternatives écartées : *Figtree*, déjà utilisée par Comfy ; *Schibsted Grotesk*, déjà utilisée par Les Tables d'Antan. |

Aucune troisième famille introduite (limite du brief respectée). `woff2` statiques/variables auto-hébergés dans `src/assets/fonts/` (`BricolageGrotesque-var.woff2`, `PublicSans-Regular.woff2`, `PublicSans-Medium.woff2`, `PublicSans-SemiBold.woff2`), `font-display: swap`, `<link rel="preload">` sur la coupe Bricolage Grotesque utilisée dans le Hero (au-dessus de la ligne de flottaison).

---

## 3. Concept de grille — la colonne de lecture et la console du verre

Deux gabarits, jamais plus :

- **Gabarit plein cadre** (la majorité des sections — Hero, Calme, Matcha, Granges, Contact) : le fond (sauge ou crème) occupe toute la largeur, séparé de la section suivante par une vague douce (SVG, jamais une ligne droite). Le texte est contenu dans une colonne de lecture centrée ou légèrement décalée, mesure `--mesure-texte` (60ch), jamais pleine largeur sur desktop — la lecture reste confortable même dans une section très large.
- **Gabarit Assemblage** (la séquence pinnée, brief §6) : deux colonnes sur desktop. La colonne gauche (~40 % de la largeur) est fixe pendant le pin et porte `GlassBuild` seul ; la colonne droite défile et présente, une à une, les six étapes (LES PERLES → LA GLACE → LE THÉ → LE LAIT → LA CRÈME → LA PAILLE) dans une mesure de texte resserrée (~45ch). Sur mobile, empilement vertical strict : le verre passe en version réduite, fixe en haut du bloc, le texte des étapes défile dessous (brief MOUVEMENT, ligne "Sections pinnées").

Espacements sur échelle fluide `clamp()`, en `rem`, pas de breakpoints multiples figés — une seule bascule fonctionnelle documentée (le passage deux-colonnes → empilement de la section Assemblage), le reste du site s'adapte en continu.

---

## 4. Élément signature — le verre qui s'assemble

Retenu tel que spécifié au brief : c'est la seule idée qui vient à la fois du nom de la maison (*atelier*, un objet qu'on fabrique) et de la manière réelle dont un bubble tea est préparé — pas un dispositif graphique plaqué après coup.

**Le composant `GlassBuild`** (`src/components/GlassBuild.tsx`) est un SVG inline paramétrable, une seule implémentation, jamais six illustrations séparées :

| Prop | Rôle | Exemple |
|---|---|---|
| `progress` | 0–1, position dans la séquence — pilote la hauteur/opacité de chaque couche | `progress={0.66}` (thé + lait visibles, crème et paille pas encore) |
| `taille` | `plein` (Assemblage desktop, Contact) · `reduit` (Assemblage mobile, Hero) | `taille="reduit"` |
| `decoratif` | toujours `true` sauf si un équivalent textuel est fourni juste à côté (voir accessibilité) | `decoratif={true}` |

Six couches, dans l'ordre de préparation réel, chacune un groupe SVG indépendant activé par seuil de `progress` :

1. **Les perles** — points `perle-cacao`, tassés au fond du verre.
2. **La glace** — formes translucides (`creme` à faible opacité), arêtes douces.
3. **Le thé** — remplissage `sauge` qui monte depuis le fond.
4. **Le lait** — nuage `creme` qui se diffuse dans le sauge (dégradé radial doux, jamais un aplat net — c'est un nuage, pas une couche).
5. **La crème** — capuchon `creme` posé en surface, contour net.
6. **La paille** — trait `orange-brulee-fonce`, plantée en diagonale — la seule apparition de l'accent vif dans toute la séquence, à la toute fin. C'est une répétition volontaire de la règle du brief ("l'accent est rare") jusque dans l'objet lui-même : la paille est littéralement la seule touche vive du verre.

**Comportement au scroll** :
- *Hero* : le verre apparaît vide, puis les premières perles se posent (séquence orchestrée courte, au chargement — pas liée au scroll).
- *Assemblage* : séquence pinnée, `progress` piloté par ScrollTrigger (desktop) ou par `useScrollProgress` (mobile, sans pin) — voir §3.
- *Contact* : le verre est affiché complet d'emblée (les six couches), au-dessus de l'invitation à venir — c'est l'image qui doit rester en mémoire (brief §14), rien d'autre sur le site ne lui fait concurrence visuellement.
- **`prefers-reduced-motion`** : le verre est affiché complet immédiatement partout où il apparaît, aucune animation de remplissage, aucun pin (brief MOUVEMENT — testé réellement en Phase 4).

**Accessibilité** : `GlassBuild` est `aria-hidden="true"` partout — c'est une illustration, pas une information. La section Assemblage porte, juste à côté, un équivalent textuel visible (les six mots de la séquence sont déjà le texte de la section, pas une légende cachée séparée).

**Rien d'autre ne lui fait concurrence** : pas de curseur personnalisé qui capte l'attention en continu, pas de second objet récurrent, pas de grain qui pulse. Un seul élément mémorable, tenu de bout en bout.

---

## Notes pour la phase CSS (à construire ensuite, pas encore écrites)

- Les 5 couleurs ci-dessus deviennent des variables CSS dans `tokens.css` ; les teintes dérivées (§1) sont posées à côté, explicitement marquées comme des variations et non de nouvelles couleurs.
- Rayons de bordure généreux, échelle à quatre paliers (`--radius-s` à `--radius-pill`) — aucun angle vif nulle part, cohérent avec le seul objet du site qui ait vraiment une forme (le verre, rond).
- `GlassBuild` doit rester un SVG inline optimisé (pas un lot de PNG), pour tenir le budget JS/poids du brief PERFORMANCE — une seule implémentation, plusieurs usages (Hero, Assemblage, Contact), jamais un fichier par section.
