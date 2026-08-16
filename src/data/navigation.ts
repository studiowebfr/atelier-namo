/**
 * Liens de la navigation principale (Header desktop et menu mobile).
 * `type: 'route'` va vers une page distincte (react-router) ; `type: 'ancre'`
 * pointe vers une section de la page d'accueil (fonctionne aussi depuis une
 * autre page grâce au chemin absolu "/#id").
 */
export interface LienNav {
  label: string
  href: string
  type: 'route' | 'ancre'
}

export const navigationPrincipale: LienNav[] = [
  { label: 'La maison', href: '/#calme', type: 'ancre' },
  { label: 'La carte', href: '/carte', type: 'route' },
  { label: 'Infos pratiques', href: '/#pratique', type: 'ancre' },
  { label: 'Nous trouver', href: '/#granges', type: 'ancre' },
]
