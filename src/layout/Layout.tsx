import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { Grain } from '../components/Grain'
import { MaquetteBanner } from '../components/MaquetteBanner'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useLenis } from '../hooks/useLenis'
import './Layout.css'

export function Layout() {
  const reducedMotion = useReducedMotion()
  const estMobile = useMediaQuery('(max-width: 719px)')
  useLenis(reducedMotion || estMobile)

  return (
    <>
      <a href="#contenu" className="lien-evitement">
        Aller au contenu
      </a>
      <Grain />
      <MaquetteBanner />
      <Header />
      <main id="contenu">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
