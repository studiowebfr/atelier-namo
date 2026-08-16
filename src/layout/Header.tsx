import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { Nav } from '../components/Nav'
import { MobileMenu } from '../components/MobileMenu'
import { coordonnees, identite } from '../data/atelier'
import './Header.css'

/**
 * Le header se compacte au scroll et inverse son contraste quand il survole
 * une section à fond crème (brief Navigation). Les sections qui utilisent un
 * fond crème portent `data-header-contraste="creme"` sur leur élément
 * racine (voir docs/DESIGN.md §1 — la majorité des sections sont en sauge,
 * 2-3 seulement basculent en crème). Un IntersectionObserver surveille la
 * bande sous le header et bascule la classe en conséquence.
 */
export function Header() {
  const [compact, setCompact] = useState(false)
  const [surCreme, setSurCreme] = useState(false)
  const [menuOuvert, setMenuOuvert] = useState(false)
  const boutonMenuRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        setCompact(window.scrollY > 40)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const cibles = Array.from(document.querySelectorAll<HTMLElement>('[data-header-contraste]'))
    if (cibles.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setSurCreme(entry.target.getAttribute('data-header-contraste') === 'creme')
          }
        }
      },
      { rootMargin: '-50% 0px -49% 0px' },
    )

    cibles.forEach((cible) => observer.observe(cible))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header
        className={`header${compact ? ' header--compact' : ''}${surCreme ? ' header--sur-creme' : ''}`}
      >
        <div className="header__contenu">
          <Link to="/" className="header__logo font-display">
            {identite.nom}
          </Link>

          <Nav />

          <div className="header__actions">
            <a href={`tel:${coordonnees.telephone.lien}`} className="header__telephone">
              <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{coordonnees.telephone.affichage}</span>
            </a>
            <button
              ref={boutonMenuRef}
              type="button"
              className="header__bouton-menu"
              aria-expanded={menuOuvert}
              aria-controls="menu-mobile"
              onClick={() => setMenuOuvert((v) => !v)}
            >
              <span className="visually-hidden">{menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
              <span className="header__icone-menu" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu ouvert={menuOuvert} onFermer={() => setMenuOuvert(false)} />

      <div role="region" aria-label="Appel rapide" className="barre-appel-region">
        <a href={`tel:${coordonnees.telephone.lien}`} className="barre-appel">
          <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
          Appeler — {coordonnees.telephone.affichage}
        </a>
      </div>
    </>
  )
}
