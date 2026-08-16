import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Encapsule le cycle de vie d'un gsap.context() sur un scope de ref.
 * Chaque section animée doit passer par ce hook : ça garantit qu'aucun
 * ScrollTrigger ne survit au démontage (brief MOUVEMENT).
 */
export function useGsapContext<T extends HTMLElement>(
  setup: (scope: T) => void,
  deps: ReadonlyArray<unknown> = [],
) {
  const scope = useRef<T>(null)

  useLayoutEffect(() => {
    if (!scope.current) return
    const element = scope.current
    const ctx = gsap.context(() => setup(element), element)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}
