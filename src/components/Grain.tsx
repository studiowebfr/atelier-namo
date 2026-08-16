import './Grain.css'

/**
 * Grain photographique statique, discret — pas de pulsation, pas d'animation.
 * Texture générée en SVG inline (aucun fichier image), opacité réduite sur mobile.
 */
export function Grain() {
  return (
    <div className="grain" aria-hidden="true">
      <svg width="0" height="0">
        <filter id="grain-filtre">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>
    </div>
  )
}
