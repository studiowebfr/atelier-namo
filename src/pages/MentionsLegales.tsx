import { Seo } from '../components/Seo'
import { seoPages } from '../data/seo'
import { coordonnees, societe } from '../data/atelier'
import './LegalPage.css'

export function MentionsLegales() {
  return (
    <div className="page-legale conteneur">
      <Seo page={seoPages.mentionsLegales} />
      <div className="page-legale__contenu">
        <h1 className="font-display">Mentions légales</h1>

        <section>
          <h2 className="font-display">Éditeur du site</h2>
          <dl>
            <dt>Raison sociale</dt>
            <dd className="a-completer">{societe.raisonSociale}</dd>
            <dt>Forme juridique</dt>
            <dd className="a-completer">{societe.formeJuridique}</dd>
            <dt>SIRET</dt>
            <dd className="a-completer">{societe.siret}</dd>
            <dt>RCS</dt>
            <dd className="a-completer">{societe.rcs}</dd>
            <dt>Directeur de publication</dt>
            <dd className="a-completer">{societe.directeurPublication}</dd>
            <dt>TVA intracommunautaire</dt>
            <dd className="a-completer">{societe.tvaIntracommunautaire}</dd>
          </dl>
        </section>

        <section>
          <h2 className="font-display">Contact</h2>
          <p>
            {coordonnees.adresse.ligne1}, {coordonnees.adresse.codePostal} {coordonnees.adresse.ville}
            <br />
            Téléphone : {coordonnees.telephone.affichage}
          </p>
        </section>

        <section>
          <h2 className="font-display">Hébergement</h2>
          <p className="a-completer">{societe.hebergeur}</p>
        </section>

        <section>
          <h2 className="font-display">Propriété intellectuelle</h2>
          <p>
            L'ensemble des contenus de ce site (textes, mise en page, illustrations) est la propriété de son
            éditeur, sauf mention contraire. Ce site est un projet de démonstration non commandité : marque et
            contenus réels appartiennent à leurs propriétaires respectifs.
          </p>
        </section>
      </div>
    </div>
  )
}
