import type { ReactNode } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useGsapContext } from '../hooks/useGsapContext'
import { gsap } from '../utils/gsapSetup'

interface RevealProps {
  children: ReactNode
  delai?: number
  y?: number
  duree?: number
  className?: string
}

/**
 * Révélation au scroll, ancrée à la position réelle (pas un déclenchement
 * ponctuel rejoué seul). Sans rebond : le lieu est calme, l'apparition est
 * lente et sobre, jamais un ressort (brief MOUVEMENT). Sous
 * prefers-reduced-motion, le contenu reste visible en permanence.
 */
export function Reveal({ children, delai = 0, y = 20, duree, className }: RevealProps) {
  const reducedMotion = useReducedMotion()

  const scope = useGsapContext<HTMLDivElement>(
    (element) => {
      if (reducedMotion) return

      gsap.set(element, { opacity: 0, y })
      gsap.to(element, {
        opacity: 1,
        y: 0,
        duration: duree ?? 1.1,
        delay: delai,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      })
    },
    [reducedMotion],
  )

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  )
}
