import { Accessibility, Laptop, ShoppingBag } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { accessibilite } from '../data/atelier'
import './Pratique.css'

/**
 * L'accessibilité PMR est une information rare et décisive (brief §1.5) :
 * elle a ici une place visible, pas une ligne de pied de page. Ce sont les
 * informations qui déclenchent une visite.
 */
export function Pratique() {
  const items = [
    accessibilite.entreePmr &&
      accessibilite.toilettesPmr && {
        icone: Accessibility,
        titre: 'Accessible PMR',
        texte: 'Entrée et toilettes accessibles aux personnes à mobilité réduite.',
      },
    accessibilite.venteAEmporter && {
      icone: ShoppingBag,
      titre: 'Vente à emporter',
      texte: 'Tous les bubble tea et boissons se prennent aussi à emporter.',
    },
    {
      icone: Laptop,
      titre: 'Calme pour travailler',
      texte: 'Un cadre silencieux, adapté à une halte studieuse comme à un moment entre amis.',
    },
  ].filter((item): item is { icone: typeof Accessibility; titre: string; texte: string } => Boolean(item))

  return (
    <section id="pratique" className="pratique section-sauge section-differee">
      <div className="conteneur">
        <Reveal className="pratique__entete">
          <p className="pratique__kicker">Infos pratiques</p>
          <h2 className="font-display pratique__titre">Pratique</h2>
        </Reveal>

        <div className="pratique__grille">
          {items.map((item, index) => (
            <Reveal key={item.titre} delai={index * 0.1} className="pratique__carte">
              <item.icone size={28} strokeWidth={1.5} aria-hidden="true" />
              <h3 className="font-display pratique__carte-titre">{item.titre}</h3>
              <p>{item.texte}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
