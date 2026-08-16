import { ImageIcon } from 'lucide-react'
import './PlaceholderImage.css'

/**
 * Réserve la place et le ratio d'une image réelle avant qu'elle n'existe.
 * Props identiques à une future <Image> : remplacer un placeholder se limite
 * à déposer le fichier au chemin `src` et à changer l'import — jamais à
 * toucher ce composant. Voir public/images/IMAGES.md pour l'inventaire attendu.
 */
export interface PlaceholderImageProps {
  src: string
  alt: string
  width: number
  height: number
  sizes?: string
  priority?: boolean
  /** Forme de détourage — voir docs/DESIGN.md §3 : jamais de cadre carré par défaut. */
  forme?: 'rectangle' | 'cercle' | 'arche' | 'blob'
  className?: string
}

export function PlaceholderImage({
  src,
  alt,
  width,
  height,
  forme = 'rectangle',
  className,
}: PlaceholderImageProps) {
  const nomFichier = src.split('/').pop()

  return (
    <div
      className={`placeholder-image placeholder-image--${forme}${className ? ` ${className}` : ''}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      role="img"
      aria-label={alt}
    >
      <div className="placeholder-image__contenu" aria-hidden="true">
        <ImageIcon size={28} strokeWidth={1.5} />
        <span className="placeholder-image__nom">{nomFichier}</span>
        <span className="placeholder-image__dimensions">
          {width}×{height}
        </span>
      </div>
    </div>
  )
}
