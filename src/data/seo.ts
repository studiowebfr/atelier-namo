/**
 * Données SEO par page — titres, meta descriptions, Open Graph.
 * Aucun texte de référencement en dur dans les composants : tout part d'ici.
 * Contenu ancré dans les données réelles (adresse, activité, accessibilité) —
 * aucune promesse invérifiable, aucune note ni avis (brief §0.3/§10).
 */

export interface SeoPage {
  path: string
  title: string
  description: string
  ogTitle: string
  ogDescription: string
}

/**
 * URL de production du site. Placeholder tant que le domaine n'est pas assigné :
 * ce projet est une démonstration non commanditée (voir README). À renseigner
 * avant tout déploiement réel, sans quoi canonical et Open Graph resteront relatifs.
 */
export const siteUrl = '[[À COMPLÉTER — URL de production]]'

export const ogImage = {
  path: '/images/og/atelier-namo-og.jpg',
  width: 1200,
  height: 630,
  alt: 'Un verre de bubble tea matcha à contre-jour, Atelier Namo, 84 rue des Granges à Besançon',
}

/**
 * L'Atelier n'a presque aucune présence web propre : tout est à gagner sur
 * la recherche locale. Titres et descriptions ciblent des requêtes réelles
 * (bubble tea Besançon, salon de thé Besançon, matcha Besançon, où travailler
 * au calme Besançon, thé aux perles rue des Granges), sans bourrage de mots-clés.
 */
export const seoPages: Record<'home' | 'carte' | 'mentionsLegales' | 'confidentialite', SeoPage> = {
  home: {
    path: '/',
    title: 'Atelier Namo — Bubble tea et salon de thé calme, Besançon',
    description:
      'Salon de thé moderne et bar à bubble tea au 84 rue des Granges à Besançon. Un lieu silencieux pour travailler ou prendre son temps, entrée et toilettes accessibles PMR, vente à emporter.',
    ogTitle: 'Atelier Namo — Salon de thé moderne, Besançon',
    ogDescription: 'Bubble tea, thé aux perles et un endroit calme où s\'installer, rue des Granges à Besançon.',
  },
  carte: {
    path: '/carte',
    title: 'La carte — bubble tea et thé aux perles, Atelier Namo Besançon',
    description:
      'La carte de l\'Atelier Namo à Besançon : bubble tea, matcha, thé aux perles, offre salée et sucrée. Carte susceptible d\'évoluer, prix en boutique.',
    ogTitle: 'La carte — Atelier Namo',
    ogDescription: 'Bubble tea et thé aux perles du salon de thé Atelier Namo, 84 rue des Granges à Besançon.',
  },
  mentionsLegales: {
    path: '/mentions-legales',
    title: 'Mentions légales — Atelier Namo, Besançon',
    description: 'Mentions légales du site Atelier Namo, salon de thé et bubble tea, 84 rue des Granges à Besançon.',
    ogTitle: 'Mentions légales — Atelier Namo',
    ogDescription: 'Informations légales relatives à l\'établissement et à l\'édition du site.',
  },
  confidentialite: {
    path: '/confidentialite',
    title: 'Confidentialité — Atelier Namo, Besançon',
    description: 'Politique de confidentialité du site Atelier Namo : aucun traceur, aucune analytics, aucun cookie tiers.',
    ogTitle: 'Confidentialité — Atelier Namo',
    ogDescription: 'Ce site ne dépose aucun cookie et n\'utilise aucun outil de mesure d\'audience.',
  },
}

/** Traduction des jours vers les valeurs attendues par schema.org (OpeningHoursSpecification) */
const JOURS_SCHEMA_ORG: Record<string, string> = {
  Lundi: 'Monday',
  Mardi: 'Tuesday',
  Mercredi: 'Wednesday',
  Jeudi: 'Thursday',
  Vendredi: 'Friday',
  Samedi: 'Saturday',
  Dimanche: 'Sunday',
}

/** Convertit "9h – 18h30" en { opens: '09:00', closes: '18:30' } */
function parsePlage(plage: string): { opens: string; closes: string } | null {
  const correspondance = plage.match(/(\d{1,2})h(\d{2})?\s*–\s*(\d{1,2})h(\d{2})?/)
  if (!correspondance) return null
  const [, hOuv, mOuv = '00', hFerm, mFerm = '00'] = correspondance
  return {
    opens: `${hOuv.padStart(2, '0')}:${mOuv}`,
    closes: `${hFerm.padStart(2, '0')}:${mFerm}`,
  }
}

/**
 * Construit `openingHoursSpecification` à partir des horaires réels
 * d'atelier.ts — jamais de valeur inventée. N'est appelé nulle part tant que
 * `horaires.statut !== 'confirme'` (voir components/Seo.tsx et brief §1.3) :
 * les sources actuelles se contredisent, donc aucun horaire n'est publié.
 */
export function buildOpeningHoursSpecification(
  detail: { jour: string; plage: string; ferme: boolean }[],
): Array<{ '@type': string; dayOfWeek: string[]; opens: string; closes: string }> {
  const groupes = new Map<string, string[]>()

  for (const { jour, plage, ferme } of detail) {
    if (ferme) continue
    const horaires = parsePlage(plage)
    if (!horaires) continue
    const cle = `${horaires.opens}-${horaires.closes}`
    const jourSchema = JOURS_SCHEMA_ORG[jour]
    if (!jourSchema) continue
    groupes.set(cle, [...(groupes.get(cle) ?? []), jourSchema])
  }

  return Array.from(groupes.entries()).map(([cle, jours]) => {
    const [opens, closes] = cle.split('-')
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: jours, opens, closes }
  })
}
