import { Leaf } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { carteSaleeEtSucree } from '../data/carte'
import './Manger.css'

/**
 * La carte salée et sucrée existe mais n'a aucun détail public (brief
 * §6/Manger et §1.4) — état d'attente digne plutôt qu'un bloc mort, prêt à
 * s'alimenter dès que carte.ts sera complété.
 */
export function Manger() {
  return (
    <section id="manger" className="manger section-differee conteneur" data-header-contraste="creme">
      <Reveal className="manger__contenu">
        <p className="manger__kicker">Salé et sucré</p>
        <h2 className="font-display manger__titre">Manger</h2>
        <p className="mesure-texte-serree manger__texte">
          {carteSaleeEtSucree.description.startsWith('[[')
            ? 'Une offre salée et sucrée existe à l\'Atelier, sans détail public pour l\'instant — cette section s\'alimentera dès que la carte sera confirmée.'
            : carteSaleeEtSucree.description}
        </p>
        {carteSaleeEtSucree.adapteVegetarien && (
          <p className="manger__vegetarien">
            <Leaf size={18} strokeWidth={1.75} aria-hidden="true" />
            Le lieu est adapté aux végétariens.
          </p>
        )}
      </Reveal>
    </section>
  )
}
