import { Link } from 'react-router-dom'
import { Link2, MapPin, Phone } from 'lucide-react'
import {
  coordonnees,
  elementsFictifs,
  fermetureExceptionnelle,
  horaires,
  identite,
  maquette,
  restaurantNamo,
  societe,
} from '../data/atelier'
import './Footer.css'

export function Footer() {
  const adresseComplete = `${coordonnees.adresse.ligne1}, ${coordonnees.adresse.codePostal} ${coordonnees.adresse.ville}`
  const adresseEncodee = encodeURIComponent(adresseComplete)

  return (
    <footer className="footer">
      {fermetureExceptionnelle.actif && (
        <div className="footer__fermeture conteneur" role="note">
          <p>{fermetureExceptionnelle.message}</p>
        </div>
      )}

      <div className="footer__contenu conteneur">
        <div className="footer__bloc">
          <p className="footer__logo font-display">{identite.nom}</p>
          <p>{identite.formule}</p>
        </div>

        <div className="footer__bloc">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${adresseEncodee}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__lien"
          >
            <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
            {adresseComplete}
          </a>
          <a href={`tel:${coordonnees.telephone.lien}`} className="footer__lien">
            <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
            {coordonnees.telephone.affichage}
          </a>
          <a href={coordonnees.facebook.url} target="_blank" rel="noopener noreferrer" className="footer__lien">
            <Link2 size={16} strokeWidth={1.75} aria-hidden="true" />
            Facebook
          </a>
        </div>

        <div className="footer__bloc">
          <p>{horaires.resume}</p>
        </div>

        <div className="footer__bloc footer__bloc--legal">
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/confidentialite">Confidentialité</Link>
          {restaurantNamo.url.startsWith('[[') ? (
            <span className="footer__lien-discret" title="Nom, adresse et URL à compléter — voir docs/SOURCES.md">
              Restaurant Namo (autre adresse) — lien à compléter
            </span>
          ) : (
            <a
              href={restaurantNamo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__lien-discret"
            >
              Restaurant Namo (autre adresse)
            </a>
          )}
        </div>
      </div>

      {maquette && (
        <div className="footer__maquette conteneur">
          <p className="footer__maquette-titre">À vérifier ou compléter avant mise en ligne réelle :</p>
          <ul>
            {elementsFictifs.map((ligne) => (
              <li key={ligne}>{ligne}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="footer__credits conteneur">
        <p>
          {societe.raisonSociale} — {societe.formeJuridique} — {societe.siret}
        </p>
        <p>Projet de démonstration non commandité. Marque et contenus appartenant à leurs propriétaires.</p>
      </div>
    </footer>
  )
}
