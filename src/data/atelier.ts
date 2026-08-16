/**
 * DONNÉES DE L'ATELIER — la seule source de vérité du site.
 *
 * Ce fichier est fait pour être modifié sans toucher au reste du code.
 * Aucune section du site n'écrit de texte "en dur" : chaque phrase que vous
 * lisez sur le site vient d'ici, ou de `carte.ts` pour la carte.
 *
 * Repère `[[À COMPLÉTER]]` : une information manquante à fournir par vous.
 * Repère `[[À VÉRIFIER]]` : une information trouvée en ligne (souvent dans
 * des avis clients), à confirmer avant mise en ligne.
 * Détail des sources et de leur fiabilité : voir docs/SOURCES.md.
 *
 * Pour changer un texte : remplacez la valeur entre guillemets après les
 * deux-points, gardez les guillemets. N'effacez pas les `//` (ce sont des
 * commentaires, ils n'apparaissent jamais sur le site).
 */

// ---------------------------------------------------------------------------
// 1. MAQUETTE — le bandeau "ceci est une maquette"
// ---------------------------------------------------------------------------

/**
 * Passez à `false` le jour où ce site devient le vrai site de l'Atelier Namo :
 * le bandeau en haut de page et la ligne dans le pied de page disparaissent
 * partout, automatiquement, sans autre modification.
 *
 * Exemple : maquette: false   → le bandeau disparaît
 */
export const maquette = true

/**
 * Ce que le bandeau explique concrètement aux gérants. Modifiable, mais en
 * principe vous n'aurez jamais besoin d'y toucher : passez plutôt `maquette`
 * à `false` une fois le site officialisé.
 */
export const messageMaquette =
  'Projet de démonstration non commandité — contenus à vérifier avant toute mise en ligne. Voir docs/SOURCES.md.'

/**
 * Liste affichée dans le pied de page, sous `maquette`, pour repérer d'un
 * coup d'œil ce qui reste à confirmer ou à compléter dans cette maquette.
 */
export const elementsFictifs = [
  'Les horaires : les sources publiques se contredisent, aucune n\'est affichée en l\'état — voir §7.',
  'Les parfums de bubble tea listés viennent d\'avis clients, pas de la carte officielle — voir carte.ts.',
  'Aucun prix n\'est affiché : aucune source fiable ne les donne.',
  'Les photos : emplacements réservés, aucune image de l\'Atelier n\'a été utilisée.',
  'Les mentions légales : toutes les données de société restent à compléter.',
]

// ---------------------------------------------------------------------------
// 2. IDENTITÉ
// ---------------------------------------------------------------------------

export interface Identite {
  nom: string
  formule: string
  activiteDeclaree: string
  description: string
}

export const identite: Identite = {
  nom: 'Atelier Namo',
  // La formule de la maison, reprise telle quelle depuis leur page Facebook.
  formule: 'Salon de thé moderne',
  activiteDeclaree: 'Magasin de thé, magasin de thé aux perles',
  description: 'Salon de thé et bar à bubble tea, avec vente à emporter.',
}

// ---------------------------------------------------------------------------
// 3. LES DEUX ADRESSES — Atelier Namo et Restaurant Namo
// ---------------------------------------------------------------------------

/**
 * Le domaine namo.rest propose de choisir entre "Restaurant Namo" et
 * "Atelier Namo", décrit comme la nouvelle adresse Namo au centre-ville.
 * Ce site ne couvre que l'Atelier : le lien ci-dessous n'apparaît qu'en
 * pied de page, discret, vers l'autre établissement.
 *
 * La relation exacte entre les deux (même exploitant ? même carte ?) n'est
 * pas confirmée et doit être clarifiée avant mise en ligne — voir docs/SOURCES.md.
 */
export interface RestaurantNamo {
  nom: string
  adresse: string
  url: string
}

export const restaurantNamo: RestaurantNamo = {
  // [[À COMPLÉTER : nom exact, adresse et URL du Restaurant Namo]]
  nom: '[[À COMPLÉTER : nom exact du Restaurant Namo]]',
  adresse: '[[À COMPLÉTER : adresse du Restaurant Namo]]',
  url: '[[À COMPLÉTER : URL du Restaurant Namo]]',
}

// ---------------------------------------------------------------------------
// 4. LE LIEU
// ---------------------------------------------------------------------------

export interface Lieu {
  argumentPrincipal: string
  ambiance: string
  details: string[]
  proximite: string
}

/**
 * Le calme est l'argument central du site (brief §1.2) : aucun concurrent
 * bisontin ne le revendique. Ne pas diluer ce texte avec d'autres arguments.
 */
export const lieu: Lieu = {
  argumentPrincipal:
    'Un endroit silencieux où l\'on peut rester, travailler, prendre son temps — ce que personne d\'autre ne revendique à Besançon.',
  ambiance:
    'Cadre apaisant et silencieux, propreté remarquée, décor soigné, accueil chaleureux des gérants.',
  details: [
    'Un lieu calme qui invite à se poser et prendre son temps.',
    'Adapté aussi bien à une halte studieuse qu\'à un moment entre amis.',
  ],
  proximite: 'À proximité de l\'église Saint-Maurice, rue des Granges.',
}

// ---------------------------------------------------------------------------
// 5. HORAIRES
// ---------------------------------------------------------------------------

export interface HorairesJour {
  jour: string
  plage: string
  ferme: boolean
}

export interface Horaires {
  resume: string
  detail: HorairesJour[]
  statut: 'a-completer' | 'confirme'
}

/**
 * LES SOURCES SE CONTREDISENT (brief §1.3) : un annuaire indique
 * mardi-samedi 13h-19h, un autre indique tous les jours 10h-19h, et des
 * clients signalent des écarts entre horaires affichés et ouverture réelle.
 *
 * Aucun horaire n'est donc affiché tant qu'il n'est pas confirmé par vous.
 * Pour les renseigner : remplacez chaque `plage` par l'horaire réel et
 * passez `ferme` à `false` (ou gardez `true` pour un jour fermé), puis
 * changez `statut` en `'confirme'`.
 *
 * Exemple pour un mardi ouvert de 13h à 19h :
 *   { jour: 'Mardi', plage: '13h – 19h', ferme: false }
 */
export const horaires: Horaires = {
  resume: '[[À COMPLÉTER : horaires jour par jour, confirmés par l\'établissement]]',
  detail: [
    { jour: 'Lundi', plage: '[[À COMPLÉTER]]', ferme: false },
    { jour: 'Mardi', plage: '[[À COMPLÉTER]]', ferme: false },
    { jour: 'Mercredi', plage: '[[À COMPLÉTER]]', ferme: false },
    { jour: 'Jeudi', plage: '[[À COMPLÉTER]]', ferme: false },
    { jour: 'Vendredi', plage: '[[À COMPLÉTER]]', ferme: false },
    { jour: 'Samedi', plage: '[[À COMPLÉTER]]', ferme: false },
    { jour: 'Dimanche', plage: '[[À COMPLÉTER]]', ferme: false },
  ],
  statut: 'a-completer',
}

/**
 * FERMETURE EXCEPTIONNELLE — congés, jour férié, événement.
 *
 * C'est le correctif le plus utile que ce site puisse apporter (brief §1.3) :
 * des clients signalent des écarts entre horaires affichés et ouverture
 * réelle. Ce champ permet de prévenir en une minute.
 *
 * Pour annoncer une fermeture ponctuelle : remplissez `actif: true` et le
 * texte ci-dessous. Un bandeau discret apparaît alors sur le site.
 * Pour le faire disparaître une fois la fermeture passée : remettez
 * `actif: false`, pas besoin d'effacer le texte.
 *
 * Exemple rempli (à titre d'illustration, ne pas laisser tel quel) :
 *   {
 *     actif: true,
 *     message: 'Fermeture exceptionnelle du 4 au 18 août pour congés annuels.',
 *   }
 */
export const fermetureExceptionnelle: { actif: boolean; message: string } = {
  actif: false,
  message: '',
}

// ---------------------------------------------------------------------------
// 6. COORDONNÉES
// ---------------------------------------------------------------------------

export interface Coordonnees {
  adresse: {
    ligne1: string
    codePostal: string
    ville: string
    pays: string
  }
  telephone: {
    /** Format lisible pour affichage à l'écran */
    affichage: string
    /** Format international pour les liens "appeler" (tel:) */
    lien: string
  }
  email: string
  instagram: { handle: string; url: string } | undefined
  facebook: { url: string }
  siteExistant: string
  /**
   * Lien vers un futur système de commande en ligne. Laissez `undefined` :
   * il n'en existe pas, le contact se fait par téléphone (brief §0.5).
   * Aucun bouton "Commander" n'apparaît sur le site tant que ce champ n'est
   * pas renseigné.
   */
  commandeUrl: string | undefined
}

export const coordonnees: Coordonnees = {
  adresse: {
    ligne1: '84 rue des Granges',
    codePostal: '25000',
    ville: 'Besançon',
    pays: 'France',
  },
  telephone: {
    affichage: '09 88 36 09 08',
    lien: '+33988360908',
  },
  // [[À COMPLÉTER]] : adresse email de contact de l'Atelier.
  email: '[[À COMPLÉTER]]',
  // [[À COMPLÉTER]] : compte Instagram, s'il existe.
  instagram: undefined,
  facebook: {
    url: 'https://www.facebook.com/namobesancon/',
  },
  siteExistant: 'https://namo.rest/',
  commandeUrl: undefined,
}

// ---------------------------------------------------------------------------
// 7. SERVICES ET ACCESSIBILITÉ
// ---------------------------------------------------------------------------

/**
 * L'accessibilité PMR est une information rare et décisive (brief §1.5) :
 * elle doit avoir une place visible sur le site, pas une ligne de pied de
 * page. Voir sections/Pratique.tsx.
 */
export interface Accessibilite {
  entreePmr: boolean
  toilettesPmr: boolean
  venteAEmporter: boolean
  adapteVegetarien: boolean
}

export const accessibilite: Accessibilite = {
  entreePmr: true,
  toilettesPmr: true,
  venteAEmporter: true,
  adapteVegetarien: true,
}

// ---------------------------------------------------------------------------
// 8. SOCIÉTÉ (mentions légales)
// ---------------------------------------------------------------------------

/**
 * Aucune donnée société trouvée publiquement (brief §1.6). C'est une
 * obligation légale à remplir avant toute mise en ligne réelle du site.
 */
export interface Societe {
  raisonSociale: string
  formeJuridique: string
  siret: string
  rcs: string
  directeurPublication: string
  hebergeur: string
  tvaIntracommunautaire: string
}

export const societe: Societe = {
  raisonSociale: '[[À COMPLÉTER]]',
  formeJuridique: '[[À COMPLÉTER]]',
  siret: '[[À COMPLÉTER]]',
  rcs: '[[À COMPLÉTER]]',
  directeurPublication: '[[À COMPLÉTER]]',
  hebergeur: '[[À COMPLÉTER]]',
  tvaIntracommunautaire: '[[À COMPLÉTER]]',
}
