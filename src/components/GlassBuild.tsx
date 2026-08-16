import { useReducedMotion } from '../hooks/useReducedMotion'
import './GlassBuild.css'

export interface GlassBuildProps {
  /** 0–1, position dans la séquence de préparation — voir docs/DESIGN.md §4. */
  progress: number
  taille?: 'plein' | 'reduit'
  className?: string
}

/** Progression locale d'une couche entre deux seuils du progrès global, bornée 0–1. */
function etape(progress: number, debut: number, fin: number): number {
  return Math.min(1, Math.max(0, (progress - debut) / (fin - debut)))
}

const HAUTEUR_LIQUIDE_MAX = 250
const Y_FOND = 336

/**
 * Le verre qui se construit — élément signature du site (docs/DESIGN.md §4).
 * SVG inline paramétrable, une seule implémentation pour Hero, Assemblage et
 * Contact. Purement décoratif (aria-hidden) : chaque section porteuse doit
 * fournir son propre équivalent textuel à côté.
 *
 * Six couches, dans l'ordre réel de préparation : perles → glace → thé →
 * lait → crème → paille. Sous prefers-reduced-motion, le verre est toujours
 * affiché complet, quelle que soit la valeur de `progress` reçue.
 */
export function GlassBuild({ progress, taille = 'plein', className }: GlassBuildProps) {
  const reducedMotion = useReducedMotion()
  const p = reducedMotion ? 1 : Math.min(1, Math.max(0, progress))

  const perles = etape(p, 0, 0.14)
  const glace = etape(p, 0.12, 0.28)
  const the = etape(p, 0.26, 0.54)
  const lait = etape(p, 0.5, 0.7)
  const creme = etape(p, 0.68, 0.86)
  const paille = etape(p, 0.84, 1)

  const hauteurLiquide = the * HAUTEUR_LIQUIDE_MAX
  const yLiquide = Y_FOND - hauteurLiquide

  return (
    <svg
      viewBox="0 0 240 380"
      className={`glass-build glass-build--${taille}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="glass-build-forme">
          <path d="M46 34 L194 34 L170 318 Q168 334 152 334 L88 334 Q72 334 70 318 Z" />
        </clipPath>
        <radialGradient id="glass-build-lait" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="var(--creme)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--creme)" stopOpacity="0" />
        </radialGradient>
        <filter id="glass-build-flou" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <g clipPath="url(#glass-build-forme)">
        {/* 3. Le thé */}
        <rect x="60" y={yLiquide} width="120" height={hauteurLiquide} fill="var(--sauge)" />

        {/* 1. Les perles */}
        <g
          style={{
            opacity: perles,
            transform: `translateY(${(1 - perles) * 10}px)`,
          }}
        >
          {[92, 114, 136, 158].map((cx, i) => (
            <circle key={cx} cx={cx} cy={324 - (i % 2) * 8} r="9" fill="var(--perle-cacao)" />
          ))}
        </g>

        {/* 2. La glace */}
        <g
          style={{
            opacity: glace * 0.85,
            transform: `translateY(${(1 - glace) * 14}px)`,
          }}
        >
          <rect x="82" y="250" width="28" height="28" rx="7" fill="var(--creme)" opacity="0.5" />
          <rect x="130" y="270" width="26" height="26" rx="7" fill="var(--creme)" opacity="0.4" />
          <rect x="100" y="200" width="24" height="24" rx="6" fill="var(--creme)" opacity="0.4" />
        </g>

        {/* 4. Le lait, en nuage diffus */}
        <ellipse
          cx="120"
          cy={yLiquide + 30}
          rx="70"
          ry="46"
          fill="url(#glass-build-lait)"
          filter="url(#glass-build-flou)"
          style={{ opacity: lait * 0.9 }}
        />

        {/* 5. La crème, en surface */}
        <ellipse
          cx="120"
          cy={Math.max(70, yLiquide)}
          rx="58"
          ry="16"
          fill="var(--creme)"
          style={{
            opacity: creme,
            transform: `translateY(${(1 - creme) * 10}px)`,
          }}
        />
      </g>

      {/* Contour du verre */}
      <path
        d="M46 34 L194 34 L170 318 Q168 334 152 334 L88 334 Q72 334 70 318 Z"
        fill="none"
        stroke="var(--vert-profond)"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* 6. La paille */}
      <g
        style={{
          opacity: paille,
          transform: `translateY(${(1 - paille) * -24}px)`,
        }}
      >
        <rect
          x="0"
          y="0"
          width="14"
          height="220"
          rx="7"
          fill="var(--orange-brulee-fonce)"
          transform="translate(150 -10) rotate(12)"
        />
      </g>
    </svg>
  )
}
