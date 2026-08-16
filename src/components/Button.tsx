import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

type Variante = 'primaire' | 'fantome' | 'telephone'

interface ButtonBaseProps {
  variante?: Variante
  icone?: ReactNode
  children: ReactNode
}

type ButtonAsLink = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

export type ButtonProps = ButtonAsLink | ButtonAsButton

/** CTA du site : lien tel:, ancre de scroll, ou action. Cible tactile ≥ 44px, toujours. */
export function Button({ variante = 'primaire', icone, children, className, ...props }: ButtonProps) {
  const classes = `bouton bouton--${variante}${className ? ` ${className}` : ''}`

  if ('href' in props && props.href !== undefined) {
    return (
      <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {icone}
        <span>{children}</span>
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {icone}
      <span>{children}</span>
    </button>
  )
}
