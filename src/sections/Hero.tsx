import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { Button } from '../components/Button'
import { GlassBuild } from '../components/GlassBuild'
import { PlaceholderImage } from '../components/PlaceholderImage'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { identite, coordonnees } from '../data/atelier'
import { gsap } from '../utils/gsapSetup'
import './Hero.css'

/**
 * Le verre apparaît ici vide, puis les premières perles se posent — une
 * courte séquence orchestrée au chargement, pas liée au scroll (docs/DESIGN.md §4).
 * La suite de la construction se joue dans Assemblage.
 */
export function Hero() {
  const reducedMotion = useReducedMotion()
  const [glassProgress, setGlassProgress] = useState(reducedMotion ? 1 : 0)

  useEffect(() => {
    if (reducedMotion) {
      setGlassProgress(1)
      return
    }
    const tween = { valeur: 0 }
    const anim = gsap.to(tween, {
      valeur: 0.13,
      duration: 1.8,
      delay: 0.4,
      ease: 'power1.out',
      onUpdate: () => setGlassProgress(tween.valeur),
    })
    return () => {
      anim.kill()
    }
  }, [reducedMotion])

  return (
    <section id="hero" className="hero" data-header-contraste="sauge">
      <div className="hero__fond">
        <PlaceholderImage
          src="/images/hero/verre-matcha-contre-jour.jpg"
          alt="Un verre de bubble tea matcha à contre-jour, couches visibles"
          width={1600}
          height={2000}
          priority
          className="hero__image"
        />
        <div className="hero__voile" aria-hidden="true" />
      </div>

      <div className="hero__contenu conteneur">
        <div className="hero__verre">
          <GlassBuild progress={glassProgress} taille="reduit" />
        </div>

        <h1 className="hero__titre font-display">{identite.nom}</h1>
        <p className="hero__formule font-display">
          {identite.formule}.
          <br />
          Bubble tea.
        </p>
        <p className="hero__sous-ligne">
          {coordonnees.adresse.ligne1}, {coordonnees.adresse.ville}.
        </p>

        <div className="hero__actions">
          <a href="#carte" className="bouton bouton--primaire">
            <span>La carte</span>
          </a>
          <Button
            href={`tel:${coordonnees.telephone.lien}`}
            variante="fantome"
            icone={<Phone size={18} strokeWidth={1.75} aria-hidden="true" />}
          >
            {coordonnees.telephone.affichage}
          </Button>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-trait" />
      </div>
    </section>
  )
}
