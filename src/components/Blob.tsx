import './Blob.css'

type CouleurBlob = 'sauge' | 'sauge-fonce' | 'orange-brulee' | 'perle-cacao'

interface BlobProps {
  variante?: 1 | 2 | 3
  couleur?: CouleurBlob
  className?: string
}

const FORMES = {
  1: 'M45.3,-58.5C58.6,-49.6,69.4,-35.8,73.6,-20.1C77.8,-4.4,75.4,13.2,67.5,27.8C59.6,42.4,46.2,54,31,60.8C15.7,67.6,-1.4,69.6,-18.1,65.9C-34.9,62.2,-51.3,52.8,-61.5,38.9C-71.6,25,-75.5,6.7,-71.9,-9.8C-68.3,-26.3,-57.3,-41,-43.7,-50.1C-30.1,-59.2,-15,-62.7,0.9,-63.9C16.9,-65.2,33.9,-67.5,45.3,-58.5Z',
  2: 'M39.6,-51.2C50.4,-43.6,57.5,-30.3,61.4,-15.9C65.3,-1.5,66,14,60.1,26.7C54.2,39.4,41.7,49.3,27.7,55.5C13.8,61.6,-1.7,64,-17.2,61.4C-32.7,58.9,-48.2,51.3,-57.4,39C-66.6,26.7,-69.5,9.6,-66.5,-6.1C-63.5,-21.8,-54.5,-36.1,-42.3,-43.8C-30.1,-51.5,-15,-52.6,0.3,-53C15.7,-53.4,28.8,-58.8,39.6,-51.2Z',
  3: 'M33.2,-45.3C43.2,-38.2,51.3,-28.2,55.6,-16.3C59.9,-4.4,60.4,9.4,55.6,21C50.8,32.7,40.7,42.2,28.8,48.7C16.9,55.2,3.2,58.7,-11,57.6C-25.2,56.5,-40,50.8,-49.8,40.1C-59.7,29.4,-64.6,13.7,-63.9,-1.6C-63.2,-16.9,-57,-31.8,-46.4,-39.4C-35.8,-47.1,-17.9,-47.5,-2.1,-44.9C13.7,-42.2,27.4,-36.6,33.2,-45.3Z',
} as const

/**
 * Blob organique décorateur de fond — 3 variantes redessinées pour éviter la
 * répétition mécanique (docs/DESIGN.md §3). Purement décoratif : aria-hidden.
 * Couleur toujours une des teintes nommées ou dérivées, jamais une nouvelle.
 */
export function Blob({ variante = 1, couleur = 'sauge', className }: BlobProps) {
  return (
    <svg viewBox="-80 -80 160 160" className={`blob${className ? ` ${className}` : ''}`} aria-hidden="true">
      <path d={FORMES[variante]} fill={`var(--${couleur})`} />
    </svg>
  )
}
