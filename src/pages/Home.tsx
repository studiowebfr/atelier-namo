import { lazy, Suspense } from 'react'
import { Seo } from '../components/Seo'
import { seoPages } from '../data/seo'
import { Hero } from '../sections/Hero'
import { Calme } from '../sections/Calme'
import { Assemblage } from '../sections/Assemblage'
import { Carte } from '../sections/Carte'

/**
 * Au-dessus de la ligne de flottaison (Hero → Carte), la performance gagne :
 * chargement immédiat. En dessous, l'expérience gagne, mais le JS de ces
 * sections est tout de même chargé à la demande (brief PERFORMANCE) — GSAP
 * lui-même est déjà nécessaire plus haut (Hero, Reveal, Assemblage) et ne
 * peut donc pas être différé davantage.
 */
const Matcha = lazy(() => import('../sections/Matcha').then((m) => ({ default: m.Matcha })))
const Manger = lazy(() => import('../sections/Manger').then((m) => ({ default: m.Manger })))
const Pratique = lazy(() => import('../sections/Pratique').then((m) => ({ default: m.Pratique })))
const Granges = lazy(() => import('../sections/Granges').then((m) => ({ default: m.Granges })))
const Contact = lazy(() => import('../sections/Contact').then((m) => ({ default: m.Contact })))

export function Home() {
  return (
    <>
      <Seo page={seoPages.home} avecJsonLd />
      <Hero />
      <Calme />
      <Assemblage />
      <Carte />
      <Suspense fallback={null}>
        <Matcha />
        <Manger />
        <Pratique />
        <Granges />
        <Contact />
      </Suspense>
    </>
  )
}
