import { maquette, messageMaquette } from '../data/atelier'
import './MaquetteBanner.css'

/**
 * Bandeau "ceci est un projet de démonstration" — pas une précaution
 * juridique cachée : les gérants doivent comprendre en un coup d'œil ce qui
 * reste à vérifier ou compléter. Disparaît entièrement quand `maquette`
 * (voir src/data/atelier.ts) passe à `false`.
 */
export function MaquetteBanner() {
  if (!maquette) return null

  return (
    <div className="bandeau-maquette" role="region" aria-label="Bandeau du projet de démonstration">
      <p>{messageMaquette}</p>
    </div>
  )
}
