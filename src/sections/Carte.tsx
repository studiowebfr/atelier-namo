import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { bubbleTea, mentionCarte } from '../data/carte'
import './Carte.css'

/**
 * Aperçu éditorial de la carte, jamais un tableau (brief §6/Carte). La carte
 * complète, avec toutes les catégories, vit sur la page /carte.
 */
export function Carte() {
  const apercu = bubbleTea.slice(0, 4)

  return (
    <section id="carte" className="carte-section conteneur" data-header-contraste="creme">
      <Reveal className="carte-section__entete">
        <p className="carte-section__kicker">Bubble tea</p>
        <h2 className="font-display carte-section__titre">La carte</h2>
        <p className="mesure-texte-serree">{mentionCarte}</p>
      </Reveal>

      <div className="carte-section__liste">
        {apercu.map((item, index) => (
          <Reveal key={item.nom} delai={index * 0.06} className="carte-section__item">
            <span className="carte-section__nom font-display">{item.nom}</span>
            <span className="carte-section__description">{item.description}</span>
          </Reveal>
        ))}
      </div>

      <Link to="/carte" className="carte-section__lien">
        Voir la carte complète →
      </Link>
    </section>
  )
}
