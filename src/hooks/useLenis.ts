import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

/**
 * Initialise Lenis pour le scroll fluide desktop.
 * Le composant appelant décide de `disabled` (reduced motion et/ou mobile) :
 * ce hook ne prend pas cette décision lui-même, il l'applique.
 */
export function useLenis(disabled: boolean) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (disabled) return

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [disabled])

  return lenisRef
}
