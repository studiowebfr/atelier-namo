import type { ReactNode } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useGsapContext } from '../hooks/useGsapContext'
import { gsap } from '../utils/gsapSetup'
import './ParallaxImage.css'

interface ParallaxImageProps {
  children: ReactNode
  amplitude?: number
  className?: string
}

/**
 * Parallax léger sur une image, une seule couche. Amplitude divisée par
 * trois sur mobile, désactivée sous prefers-reduced-motion (brief MOUVEMENT).
 */
export function ParallaxImage({ children, amplitude = 40, className }: ParallaxImageProps) {
  const reducedMotion = useReducedMotion()
  const estMobile = useMediaQuery('(max-width: 719px)')
  const amplitudeEffective = estMobile ? amplitude / 3 : amplitude

  const scope = useGsapContext<HTMLDivElement>(
    (element) => {
      if (reducedMotion) return
      const image = element.querySelector<HTMLElement>('.parallax-image__inner')
      if (!image) return

      gsap.fromTo(
        image,
        { y: -amplitudeEffective },
        {
          y: amplitudeEffective,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            onEnter: () => { image.style.willChange = 'transform' },
            onEnterBack: () => { image.style.willChange = 'transform' },
            onLeave: () => { image.style.willChange = 'auto' },
            onLeaveBack: () => { image.style.willChange = 'auto' },
          },
        },
      )
    },
    [reducedMotion, amplitudeEffective],
  )

  return (
    <div ref={scope} className={`parallax-image${className ? ` ${className}` : ''}`}>
      <div className="parallax-image__inner">{children}</div>
    </div>
  )
}
