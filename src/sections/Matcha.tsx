import { Reveal } from '../components/Reveal'
import { PlaceholderImage } from '../components/PlaceholderImage'
import './Matcha.css'

/**
 * Le parfum le plus cité par les clients (brief §6/Matcha) : le vert du
 * site vient de là, pas d'un positionnement bien-être (docs/DESIGN.md §1).
 * Section courte, une seule image, beaucoup de silence autour.
 */
export function Matcha() {
  return (
    <section id="matcha" className="matcha section-sauge section-differee">
      <div className="matcha__conteneur conteneur">
        <Reveal duree={1.3} className="matcha__image">
          <PlaceholderImage
            src="/images/matcha/perles-tapioca-macro.jpg"
            alt="Perles de tapioca en macro, texture nette"
            width={1200}
            height={1200}
            forme="cercle"
          />
        </Reveal>

        <Reveal delai={0.15} duree={1.3} className="matcha__texte">
          <p className="matcha__kicker">Le vert du site</p>
          <h2 className="font-display matcha__titre">Matcha</h2>
          <p className="mesure-texte-serree">
            C'est le parfum le plus cité par les clients de l'Atelier — matcha aux perles de tapioca, une crème
            posée en surface. Le vert sauge de ce site vient de cette boisson-là, pas d'un positionnement bien-être :
            c'est la couleur qu'on voit vraiment dans le verre.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
