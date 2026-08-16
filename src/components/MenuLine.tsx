import './MenuLine.css'

export interface MenuLineProps {
  nom: string
  description?: string
  /** Affiché seulement si renseigné — aucun prix n'est inventé (brief §1.4). */
  prixAffiche?: string
  /** Affiche une étiquette "à vérifier" : ce parfum vient d'avis clients, pas de la carte officielle. */
  statut?: 'a-verifier' | 'a-completer' | 'confirme'
  miseEnAvant?: boolean
}

/**
 * Une ligne de carte : nom, description courte, prix si connu (jamais
 * inventé). Traitement éditorial, jamais un tableau — voir docs/DESIGN.md.
 */
export function MenuLine({ nom, description, prixAffiche, statut, miseEnAvant }: MenuLineProps) {
  return (
    <li className={`menu-line${miseEnAvant ? ' menu-line--mise-en-avant' : ''}`}>
      <div className="menu-line__texte">
        <span className="menu-line__nom font-display">
          {nom}
          {statut && statut !== 'confirme' && (
            <span className="menu-line__etiquette">
              {statut === 'a-verifier' ? 'à vérifier' : 'à compléter'}
            </span>
          )}
        </span>
        {description && <span className="menu-line__description">{description}</span>}
      </div>
      {prixAffiche && <span className="menu-line__prix prix">{prixAffiche}</span>}
    </li>
  )
}
