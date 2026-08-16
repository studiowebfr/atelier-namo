import { Link2, Phone } from 'lucide-react'
import { GlassBuild } from '../components/GlassBuild'
import { Reveal } from '../components/Reveal'
import { coordonnees, fermetureExceptionnelle, horaires, restaurantNamo } from '../data/atelier'
import './Contact.css'

/**
 * Fin de parcours (brief §6/Contact) : le verre atteint sa forme complète,
 * au-dessus de l'invitation à venir — l'image qui doit rester en mémoire
 * (docs/DESIGN.md §4). Aucun formulaire, aucune newsletter (brief §0.5/§6).
 */
export function Contact() {
  const adresseComplete = `${coordonnees.adresse.ligne1}, ${coordonnees.adresse.codePostal} ${coordonnees.adresse.ville}`
  const adresseEncodee = encodeURIComponent(adresseComplete)

  return (
    <section id="contact" className="contact section-sauge">
      <div className="contact__verre">
        <GlassBuild progress={1} taille="plein" />
      </div>

      <Reveal className="contact__manifeste conteneur">
        <p className="font-manifeste">Prenez votre temps.</p>
      </Reveal>

      <div className="contact__infos conteneur">
        {fermetureExceptionnelle.actif && (
          <p className="contact__fermeture" role="note">
            {fermetureExceptionnelle.message}
          </p>
        )}

        {horaires.statut === 'confirme' ? (
          <p className="contact__horaires">{horaires.resume}</p>
        ) : (
          <p className="contact__horaires contact__horaires--a-completer">
            Horaires en cours de confirmation — appelez pour vérifier avant de venir.
          </p>
        )}

        <a href={`tel:${coordonnees.telephone.lien}`} className="contact__telephone">
          <Phone size={22} strokeWidth={1.75} aria-hidden="true" />
          {coordonnees.telephone.affichage}
        </a>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${adresseEncodee}`}
          target="_blank"
          rel="noopener noreferrer"
          className="contact__adresse"
        >
          {adresseComplete}
        </a>

        <a href={coordonnees.facebook.url} target="_blank" rel="noopener noreferrer" className="contact__facebook">
          <Link2 size={18} strokeWidth={1.75} aria-hidden="true" />
          Facebook
        </a>

        {!restaurantNamo.url.startsWith('[[') && (
          <a href={restaurantNamo.url} target="_blank" rel="noopener noreferrer" className="contact__restaurant">
            Restaurant Namo (autre adresse)
          </a>
        )}
      </div>
    </section>
  )
}
