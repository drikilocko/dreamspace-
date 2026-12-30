export const projectSummary = project =>
  project?.summary || 'Dreamspace, corporate web design studio.'

// siteUrl (optionnel) rend l'URL de l'image absolue pour les partages sociaux.
export const projectShareImage = (project, siteUrl = '') => {
  if (!project?.image) return undefined
  if (/^https?:\/\//.test(project.image)) return project.image
  return `${siteUrl}${project.image}`
}

// Données structurées (JSON-LD) communes à tout le site : l'entreprise + le site.
// Uniquement des faits vérifiables. Ajoute ici les liens Instagram / LinkedIn (sameAs) quand ils existent.
export const siteJsonLd = (config, base) => {
  const org = {
    '@type': 'ProfessionalService',
    '@id': `${base}/#organization`,
    name: config.siteName,
    url: `${base}/`,
    logo: { '@type': 'ImageObject', url: `${base}/favicon-512.png`, width: 512, height: 512 },
    image: `${base}/og-image.png`,
    description: 'Corporate web design studio: strategy, design and development of websites for companies and institutions, in English and French.',
    founder: { '@type': 'Person', name: 'Samson Blaise SALLAH-FOLIKOUE' },
    address: { '@type': 'PostalAddress', addressLocality: 'Lomé', addressCountry: 'TG' },
    // pays où l'agence a déjà travaillé + le reste du monde (projets à distance)
    areaServed: [
      { '@type': 'Country', name: 'Togo' },
      { '@type': 'Country', name: 'Benin' },
      { '@type': 'Country', name: 'Nigeria' },
      { '@type': 'Country', name: 'Ghana' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    knowsLanguage: ['fr', 'en'],
  }
  if (config.contactPhone) {
    org.telephone = config.contactPhone
    org.contactPoint = { '@type': 'ContactPoint', contactType: 'customer service', telephone: config.contactPhone, availableLanguage: ['French', 'English'] }
  }
  // e-mail seulement s'il est réel (pas l'adresse d'exemple par défaut)
  if (config.contactEmail && !/exemple\.com$/.test(config.contactEmail)) {
    org.email = config.contactEmail
    if (org.contactPoint) org.contactPoint.email = config.contactEmail
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: `${base}/`,
        name: config.siteName,
        inLanguage: ['en', 'fr'],
        publisher: { '@id': `${base}/#organization` },
      },
    ],
  }
}
