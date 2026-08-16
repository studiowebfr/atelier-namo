/**
 * DONNÉES DE LA CARTE — boissons et plats évoqués publiquement.
 *
 * IMPORTANT : rien ici ne vient de la carte officielle de l'Atelier Namo.
 * Ce fichier reconstitue ce qui a été repéré dans des avis clients publics
 * (`source: 'avis clients'`), pas dans un document fourni par l'établissement.
 * Chaque entrée est donc un exemple à vérifier, pas une carte à afficher
 * telle quelle. Détail des sources : voir docs/SOURCES.md.
 *
 * AUCUN PRIX N'EST INVENTÉ ICI. Le champ `prix` est optionnel et vide tant
 * que l'Atelier ne communique pas ses tarifs — un agrégateur situe le
 * ticket moyen entre 1 et 10 € par personne, ce qui est trop imprécis pour
 * être affiché.
 *
 * Pour ajouter ou modifier un parfum : copiez un bloc `{ nom: ..., ... }`
 * dans le tableau concerné. Pour retirer un parfum qui n'est plus proposé,
 * supprimez son bloc (ou tout le bloc entre accolades `{ }`, virgule comprise).
 */

/** Rappel affiché sous chaque section de la carte — ne pas retirer. */
export const mentionCarte =
  'Carte susceptible d\'évoluer, prix en boutique.'

export interface ElementCarte {
  nom: string
  description: string
  /** Laisser vide tant qu'aucun prix officiel n'est communiqué. */
  prix: string | undefined
  /** Date à laquelle l'information a été relevée dans les sources publiques. */
  dateReleve: string
  source: 'avis clients' | 'site officiel' | 'à confirmer'
  statut: 'a-verifier' | 'a-completer' | 'confirme'
}

// ---------------------------------------------------------------------------
// BUBBLE TEA — produit phare de l'Atelier
// ---------------------------------------------------------------------------

/**
 * Parfums relevés dans des avis clients publics, à vérifier intégralement
 * auprès de l'Atelier avant toute mise en ligne (brief §1.4). Present ici
 * comme exemples de ce qui existe, pas comme la carte actuelle.
 *
 * Exemple de bloc déjà rempli ci-dessous (matcha) — copiez ce modèle pour
 * ajouter un nouveau parfum.
 */
export const bubbleTea: ElementCarte[] = [
  {
    nom: 'Matcha aux perles de tapioca',
    description: 'Avec une crème en surface, d\'après des retours clients.',
    prix: undefined,
    dateReleve: '2026-08-16',
    source: 'avis clients',
    statut: 'a-verifier',
  },
  {
    nom: 'Oolong pêche',
    description: '[[À VÉRIFIER : description et composition]]',
    prix: undefined,
    dateReleve: '2026-08-16',
    source: 'avis clients',
    statut: 'a-verifier',
  },
  {
    nom: 'Thé noir classique au lait, perles de tapioca',
    description: '[[À VÉRIFIER : description et composition]]',
    prix: undefined,
    dateReleve: '2026-08-16',
    source: 'avis clients',
    statut: 'a-verifier',
  },
  {
    nom: 'Thé rouge classique',
    description: '[[À VÉRIFIER : description et composition]]',
    prix: undefined,
    dateReleve: '2026-08-16',
    source: 'avis clients',
    statut: 'a-verifier',
  },
  {
    nom: 'Osmanthus',
    description: '[[À VÉRIFIER : description et composition]]',
    prix: undefined,
    dateReleve: '2026-08-16',
    source: 'avis clients',
    statut: 'a-verifier',
  },
]

// ---------------------------------------------------------------------------
// DESSERTS
// ---------------------------------------------------------------------------

export const desserts: ElementCarte[] = [
  {
    nom: 'Dessert vegan basilic, framboise, citron vert',
    description: 'Mentionné en test dans une publication de l\'établissement. [[À VÉRIFIER : encore à la carte ?]]',
    prix: undefined,
    dateReleve: '2026-08-16',
    source: 'avis clients',
    statut: 'a-verifier',
  },
]

// ---------------------------------------------------------------------------
// CARTE SALÉE ET SUCRÉE
// ---------------------------------------------------------------------------

/**
 * Son existence est signalée publiquement, sans détail disponible.
 * Le lieu est adapté aux végétariens (brief §1.4 et §1.5).
 */
export const carteSaleeEtSucree = {
  existe: true,
  adapteVegetarien: true,
  description: '[[À COMPLÉTER : plats et pâtisseries proposés]]',
}
