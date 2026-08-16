import { Seo } from '../components/Seo'
import { seoPages } from '../data/seo'
import './LegalPage.css'

export function Confidentialite() {
  return (
    <div className="page-legale conteneur">
      <Seo page={seoPages.confidentialite} />
      <div className="page-legale__contenu">
        <h1 className="font-display">Confidentialité</h1>

        <section>
          <h2 className="font-display">Aucun traceur</h2>
          <p>
            Ce site ne dépose aucun cookie, n'utilise aucun outil de mesure d'audience (analytics) et n'intègre
            aucun contenu tiers (pas d'embed Facebook, pas de carte interactive tierce) susceptible de déposer un
            traceur. Aucune bannière de consentement aux cookies n'est donc nécessaire : il n'y a rien à consentir.
          </p>
        </section>

        <section>
          <h2 className="font-display">Polices et ressources</h2>
          <p>
            Les polices de caractères utilisées sont hébergées directement sur ce site, jamais chargées depuis un
            service tiers (Google Fonts ou équivalent) : votre navigateur ne contacte aucun serveur externe pour
            afficher cette page.
          </p>
        </section>

        <section>
          <h2 className="font-display">Formulaires</h2>
          <p>
            Ce site ne contient aucun formulaire et ne collecte aucune donnée personnelle. Le contact se fait
            directement par téléphone ou par Facebook, en dehors de ce site.
          </p>
        </section>

        <section>
          <h2 className="font-display">Évolution</h2>
          <p>
            Si des outils de mesure d'audience devaient être ajoutés à l'avenir, cette page serait mise à jour en
            conséquence et une solution respectueuse de la vie privée, sans cookie, serait privilégiée (voir le
            README du projet).
          </p>
        </section>
      </div>
    </div>
  )
}
