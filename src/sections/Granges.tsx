import { MapPin } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { coordonnees, lieu } from '../data/atelier'
import './Granges.css'

/**
 * Pas d'iframe Google Maps (poids, cookies, RGPD, brief §6/Granges) : une
 * carte SVG stylisée aux couleurs du site, purement illustrative — le bouton
 * Itinéraire fait le vrai travail de guidage.
 */
export function Granges() {
  const adresseComplete = `${coordonnees.adresse.ligne1}, ${coordonnees.adresse.codePostal} ${coordonnees.adresse.ville}`
  const adresseEncodee = encodeURIComponent(adresseComplete)

  return (
    <section id="granges" className="granges section-differee conteneur" data-header-contraste="creme">
      <div className="granges__grille">
        <Reveal className="granges__texte">
          <p className="granges__kicker">Nous trouver</p>
          <h2 className="font-display granges__titre">84 rue des Granges</h2>
          <p className="mesure-texte-serree">
            Centre-ville de Besançon. {lieu.proximite}
          </p>
          <a
            className="bouton bouton--primaire granges__cta"
            href={`https://www.google.com/maps/dir/?api=1&destination=${adresseEncodee}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={18} strokeWidth={1.75} aria-hidden="true" />
            <span>Itinéraire</span>
          </a>
        </Reveal>

        <Reveal delai={0.15} className="granges__carte">
          <svg viewBox="0 0 320 260" className="granges__svg" aria-hidden="true" focusable="false">
            <rect width="320" height="260" rx="32" fill="var(--sauge)" />
            <path d="M0 90 H320" stroke="var(--creme)" strokeWidth="14" opacity="0.7" />
            <path d="M0 170 H320" stroke="var(--creme)" strokeWidth="10" opacity="0.5" />
            <path d="M120 0 V260" stroke="var(--creme)" strokeWidth="10" opacity="0.5" />
            <path d="M230 0 V260" stroke="var(--creme)" strokeWidth="8" opacity="0.4" />
            <circle cx="70" cy="60" r="14" fill="var(--creme)" opacity="0.55" />
            <circle cx="260" cy="200" r="18" fill="var(--creme)" opacity="0.4" />
            <circle cx="180" cy="130" r="10" fill="var(--vert-profond)" opacity="0.5" />
            <circle cx="170" cy="115" r="9" fill="var(--orange-brulee-fonce)" />
            <path d="M170 90 L170 106 M158 106 L182 106" stroke="var(--orange-brulee-fonce)" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </Reveal>
      </div>
    </section>
  )
}
