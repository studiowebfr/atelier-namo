import { useEffect } from 'react'
import type { SeoPage } from '../data/seo'
import { buildOpeningHoursSpecification, ogImage, siteUrl } from '../data/seo'
import { accessibilite, coordonnees, horaires, identite, maquette } from '../data/atelier'

interface SeoProps {
  page: SeoPage
  /** Injecte le JSON-LD CafeOrCoffeeShop — uniquement sur la page d'accueil */
  avecJsonLd?: boolean
}

function upsertMeta(selecteur: string, creer: () => HTMLMetaElement, valeur: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selecteur)
  if (!el) {
    el = creer()
    document.head.appendChild(el)
  }
  el.content = valeur
}

/**
 * Titre, meta description, Open Graph, canonical, robots et JSON-LD
 * CafeOrCoffeeShop. Aucun champ non sourcé : pas d'aggregateRating, pas de
 * geo inventé, pas de priceRange, pas d'openingHoursSpecification tant que
 * les horaires ne sont pas confirmés (brief §0.3/§1.3/§10).
 */
export function Seo({ page, avecJsonLd = false }: SeoProps) {
  useEffect(() => {
    document.title = page.title

    upsertMeta('meta[name="description"]', () => {
      const meta = document.createElement('meta')
      meta.name = 'description'
      return meta
    }, page.description)

    upsertMeta('meta[name="robots"]', () => {
      const meta = document.createElement('meta')
      meta.name = 'robots'
      return meta
    }, maquette ? 'noindex, nofollow' : 'index, follow')

    upsertMeta('meta[property="og:title"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:title')
      return meta
    }, page.ogTitle)

    upsertMeta('meta[property="og:description"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:description')
      return meta
    }, page.ogDescription)

    upsertMeta('meta[property="og:type"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:type')
      return meta
    }, 'website')

    upsertMeta('meta[property="og:image"]', () => {
      const meta = document.createElement('meta')
      meta.setAttribute('property', 'og:image')
      return meta
    }, ogImage.path)

    upsertMeta('meta[name="twitter:card"]', () => {
      const meta = document.createElement('meta')
      meta.name = 'twitter:card'
      return meta
    }, 'summary_large_image')

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = siteUrl.startsWith('[[') ? page.path : `${siteUrl}${page.path}`
  }, [page])

  useEffect(() => {
    if (!avecJsonLd) return

    const amenityFeature = [
      accessibilite.entreePmr && { '@type': 'LocationFeatureSpecification', name: 'Entrée accessible PMR', value: true },
      accessibilite.toilettesPmr && { '@type': 'LocationFeatureSpecification', name: 'Toilettes accessibles PMR', value: true },
      accessibilite.venteAEmporter && { '@type': 'LocationFeatureSpecification', name: 'Vente à emporter', value: true },
    ].filter(Boolean)

    const jsonLd: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'CafeOrCoffeeShop',
      name: identite.nom,
      url: siteUrl.startsWith('[[') ? undefined : siteUrl,
      telephone: coordonnees.telephone.affichage,
      address: {
        '@type': 'PostalAddress',
        streetAddress: coordonnees.adresse.ligne1,
        postalCode: coordonnees.adresse.codePostal,
        addressLocality: coordonnees.adresse.ville,
        addressCountry: 'FR',
      },
      servesCuisine: 'Salon de thé, bubble tea',
      amenityFeature,
      // Aucun horaire tant que les sources se contredisent — voir docs/SOURCES.md.
      ...(horaires.statut === 'confirme'
        ? { openingHoursSpecification: buildOpeningHoursSpecification(horaires.detail) }
        : {}),
      sameAs: [coordonnees.facebook.url],
    }

    let script = document.getElementById('jsonld-cafe') as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = 'jsonld-cafe'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(jsonLd)

    return () => {
      script?.remove()
    }
  }, [avecJsonLd])

  return null
}
