import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { navigationPrincipale } from '../data/navigation'
import { coordonnees } from '../data/atelier'
import './MobileMenu.css'

interface MobileMenuProps {
  ouvert: boolean
  onFermer: () => void
}

/**
 * Menu plein écran mobile : focus trap, fermeture à Échap, scroll verrouillé,
 * retour du focus au déclencheur à la fermeture. Reste dans le DOM (inert
 * quand fermé) pour permettre une transition d'entrée/sortie animée.
 */
export function MobileMenu({ ouvert, onFermer }: MobileMenuProps) {
  const conteneurRef = useRef<HTMLDivElement>(null)
  const premierLienRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    conteneurRef.current?.toggleAttribute('inert', !ouvert)
  }, [ouvert])

  useEffect(() => {
    if (!ouvert) return

    document.documentElement.classList.add('menu-ouvert')
    const declencheur = document.activeElement as HTMLElement | null
    premierLienRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onFermer()
        return
      }
      if (event.key !== 'Tab' || !conteneurRef.current) return

      const focusables = conteneurRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (focusables.length === 0) return
      const premier = focusables[0]
      const dernier = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === premier) {
        event.preventDefault()
        dernier.focus()
      } else if (!event.shiftKey && document.activeElement === dernier) {
        event.preventDefault()
        premier.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.documentElement.classList.remove('menu-ouvert')
      window.removeEventListener('keydown', onKeyDown)
      declencheur?.focus()
    }
  }, [ouvert, onFermer])

  return (
    <div
      ref={conteneurRef}
      id="menu-mobile"
      className={`menu-mobile${ouvert ? ' menu-mobile--ouvert' : ''}`}
      aria-hidden={!ouvert}
      aria-label="Menu"
    >
      <nav aria-label="Navigation mobile">
        <ul className="menu-mobile__liste">
          {navigationPrincipale.map((lien, index) => (
            <li key={lien.href}>
              {lien.type === 'route' ? (
                <Link
                  to={lien.href}
                  ref={index === 0 ? premierLienRef : undefined}
                  onClick={onFermer}
                  className="font-display"
                >
                  {lien.label}
                </Link>
              ) : (
                <a
                  href={lien.href}
                  ref={index === 0 ? premierLienRef : undefined}
                  onClick={onFermer}
                  className="font-display"
                >
                  {lien.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <a href={`tel:${coordonnees.telephone.lien}`} className="menu-mobile__telephone">
        <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
        {coordonnees.telephone.affichage}
      </a>
    </div>
  )
}
