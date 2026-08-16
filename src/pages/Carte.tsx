import { Seo } from '../components/Seo'
import { seoPages } from '../data/seo'
import { bubbleTea, carteSaleeEtSucree, desserts, mentionCarte } from '../data/carte'
import { MenuLine } from '../components/MenuLine'
import './Carte.css'

export function Carte() {
  return (
    <div className="page-carte">
      <Seo page={seoPages.carte} />

      <div className="page-carte__entete conteneur">
        <h1 className="font-display">La carte</h1>
        <p className="mesure-texte">
          Bubble tea, thé aux perles, et une offre salée et sucrée à savourer sur place ou à emporter.
        </p>
        <p className="page-carte__mention">{mentionCarte}</p>
      </div>

      <div className="page-carte__categories conteneur">
        <section className="page-carte__categorie">
          <h2 className="font-display">Bubble tea</h2>
          <p className="page-carte__categorie-note">
            Le produit phare de l'Atelier. Parfums relevés dans des avis clients publics — à vérifier auprès de
            l'établissement, présentés ici comme exemples.
          </p>
          <ul>
            {bubbleTea.map((item) => (
              <MenuLine key={item.nom} nom={item.nom} description={item.description} statut={item.statut} />
            ))}
          </ul>
        </section>

        <section className="page-carte__categorie">
          <h2 className="font-display">Dessert</h2>
          <ul>
            {desserts.map((item) => (
              <MenuLine key={item.nom} nom={item.nom} description={item.description} statut={item.statut} />
            ))}
          </ul>
        </section>

        <section className="page-carte__categorie">
          <h2 className="font-display">Salé et sucré</h2>
          <p className="page-carte__categorie-note">
            {carteSaleeEtSucree.description}
            {carteSaleeEtSucree.adapteVegetarien && ' Le lieu est adapté aux végétariens.'}
          </p>
        </section>
      </div>
    </div>
  )
}
