import { Link } from 'react-router-dom'
import { navigationPrincipale } from '../data/navigation'
import './Nav.css'

export function Nav() {
  return (
    <nav className="nav-principale" aria-label="Navigation principale">
      <ul>
        {navigationPrincipale.map((lien) => (
          <li key={lien.href}>
            {lien.type === 'route' ? <Link to={lien.href}>{lien.label}</Link> : <a href={lien.href}>{lien.label}</a>}
          </li>
        ))}
      </ul>
    </nav>
  )
}
