import { Reveal } from '../components/Reveal'
import { PlaceholderImage } from '../components/PlaceholderImage'
import { lieu } from '../data/atelier'
import './Calme.css'

/**
 * L'argument principal du lieu, et celui que personne d'autre ne revendique
 * (brief §6/Calme). Traitement le plus épuré du site, beaucoup de blanc
 * tournant, animations les plus lentes — voir Reveal (durée par défaut 1,1s).
 */
export function Calme() {
  return (
    <section id="calme" className="calme conteneur" data-header-contraste="creme">
      <div className="calme__grille">
        <Reveal className="calme__texte" duree={1.4}>
          <p className="calme__kicker">La maison</p>
          <h2 className="font-display calme__titre">{lieu.argumentPrincipal}</h2>
          <p className="mesure-texte-serree calme__paragraphe">{lieu.ambiance}</p>
          <ul className="calme__details">
            {lieu.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <p className="calme__proximite">{lieu.proximite}</p>
        </Reveal>

        <Reveal delai={0.15} duree={1.4} className="calme__image">
          <PlaceholderImage
            src="/images/lieu/table-de-travail.jpg"
            alt="Une table de l'Atelier Namo, avec de quoi s'installer pour travailler"
            width={1200}
            height={1500}
            forme="arche"
          />
        </Reveal>
      </div>
    </section>
  )
}
