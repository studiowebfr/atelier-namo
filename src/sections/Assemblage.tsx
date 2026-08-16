import { useState } from 'react'
import { GlassBuild } from '../components/GlassBuild'
import { useGsapContext } from '../hooks/useGsapContext'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { ScrollTrigger } from '../utils/gsapSetup'
import './Assemblage.css'

const ETAPES = [
  { titre: 'Les perles', texte: 'Au fond du verre, les perles de tapioca — la base de la plupart des bubble tea.' },
  { titre: 'La glace', texte: 'Elle vient rafraîchir le verre avant que le liquide ne soit versé dessus.' },
  { titre: 'Le thé', texte: 'Versé sur la glace, il descend et remplit le verre.' },
  { titre: 'Le lait', texte: 'Il se diffuse dans le thé en un nuage, avant de se mélanger complètement.' },
  { titre: 'La crème', texte: 'Posée en surface — c\'est le détail que les clients citent le plus souvent, sur le matcha.' },
  { titre: 'La paille', texte: 'Plantée à la fin. Le verre est prêt.' },
] as const

/**
 * Séquence la plus forte du site (brief §6/Assemblage) : le verre se
 * construit sous les yeux du visiteur, couche par couche. Desktop : section
 * pinnée via ScrollTrigger, la progression du scroll pilote GlassBuild et
 * l'étape de texte active. Mobile : pas de pin — le verre reste visible en
 * haut du bloc (position sticky, CSS pur, pas de scroll-jacking), les
 * étapes s'enchaînent normalement en dessous (docs/DESIGN.md §3-4).
 */
export function Assemblage() {
  const reducedMotion = useReducedMotion()
  const estDesktop = useMediaQuery('(min-width: 960px)')
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0)

  const scope = useGsapContext<HTMLElement>(
    (element) => {
      if (reducedMotion || !estDesktop) return

      const trigger = ScrollTrigger.create({
        trigger: element,
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => setProgress(self.progress),
      })

      return () => trigger.kill()
    },
    [reducedMotion, estDesktop],
  )

  const { ref: mobileRef, progress: mobileProgress } = useScrollProgress<HTMLElement>()
  const progressEffective = reducedMotion ? 1 : estDesktop ? progress : mobileProgress
  const etapeActive = reducedMotion ? ETAPES.length - 1 : Math.min(ETAPES.length - 1, Math.floor(progressEffective * ETAPES.length))

  return (
    <section
      id="assemblage"
      ref={estDesktop ? scope : mobileRef}
      className={`assemblage section-sauge${reducedMotion ? ' assemblage--statique' : ''}`}
      data-header-contraste="sauge"
    >
      <div className="assemblage__intro conteneur">
        <p className="assemblage__pivot font-display">Ça s'appelle un atelier. Voilà pourquoi.</p>
      </div>

      <div className="assemblage__scene conteneur">
        <div className="assemblage__verre">
          <GlassBuild progress={progressEffective} taille={estDesktop ? 'plein' : 'reduit'} />
        </div>

        {reducedMotion ? (
          <ol className="assemblage__etapes assemblage__etapes--statique">
            {ETAPES.map((etape) => (
              <li key={etape.titre}>
                <span className="assemblage__etape-titre font-display">{etape.titre.toUpperCase()}</span>
                <span className="assemblage__etape-texte">{etape.texte}</span>
              </li>
            ))}
          </ol>
        ) : estDesktop ? (
          <div className="assemblage__etapes assemblage__etapes--crossfade">
            {ETAPES.map((etape, index) => (
              <div
                key={etape.titre}
                className={`assemblage__etape${index === etapeActive ? ' assemblage__etape--active' : ''}`}
                aria-hidden={index !== etapeActive}
              >
                <span className="assemblage__etape-titre font-display">{etape.titre.toUpperCase()}</span>
                <span className="assemblage__etape-texte">{etape.texte}</span>
              </div>
            ))}
          </div>
        ) : (
          <ol className="assemblage__etapes assemblage__etapes--mobile">
            {ETAPES.map((etape) => (
              <li key={etape.titre}>
                <span className="assemblage__etape-titre font-display">{etape.titre.toUpperCase()}</span>
                <span className="assemblage__etape-texte">{etape.texte}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
