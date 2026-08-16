import { useMediaQuery } from './useMediaQuery'

/**
 * true si l'utilisateur a demandé moins de mouvement au niveau système.
 * Toute animation du site (Lenis, ScrollTrigger, parallax, GlassBuild,
 * curseur personnalisé, grain) doit se replier proprement quand ce hook
 * renvoie true — voir docs/DESIGN.md §4 et le brief MOUVEMENT.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
