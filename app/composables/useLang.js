// Langue du site : 'fr' (par défaut) ou 'en'. Le choix est gardé dans le navigateur.
const KEY = 'dreamspace-lang'

// Textes de l'interface, dans les deux langues
export const UI = {
  fr: {
    tagline: 'Studio digital corporate',
    nav: { expertises: 'Expertises', services: 'Services', work: 'Réalisations', about: 'À propos', trust: 'Confiance', contact: 'Contact' },
    menu: 'Menu',
    close: 'Fermer',
    book: 'Réserver un appel',
    whatsapp: 'Écrire sur WhatsApp',
    talkMessage: 'Bonjour Dreamspace, j’aimerais parler de mon projet.',
    discover: 'Découvrir',
    viewCase: 'Voir le projet',
    allWork: 'Toutes les réalisations',
    allSectors: 'Tous les secteurs',
    back: 'Retour',
    backLabel: 'Retour aux réalisations',
    role: 'Rôle',
    year: 'Année',
    category: 'Catégorie',
    sector: 'Secteur',
    site: 'Site',
    allProjects: '← Toutes les réalisations',
    nextProject: 'Projet suivant',
    similar: 'Un projet similaire ?',
    similarText: 'Parlons de vos objectifs : nous vous répondons sous 24 h ouvrées.',
    dragHint: 'Glissez ou cliquez pour ouvrir',
    onQuote: 'Sur devis',
    switchTo: 'Switch to English',
    footerLine: 'Des sites corporate à la hauteur de votre réputation, conçus à Lomé pour l’Afrique de l’Ouest et le monde.',
    rights: 'Tous droits réservés.',
    based: 'Basé à Lomé, Togo · Interventions au Bénin, en Côte d’Ivoire et pour la diaspora',
  },
  en: {
    tagline: 'Corporate digital studio',
    nav: { expertises: 'Expertise', services: 'Services', work: 'Work', about: 'About', trust: 'Trust', contact: 'Contact' },
    menu: 'Menu',
    close: 'Close',
    book: 'Book a call',
    whatsapp: 'Message on WhatsApp',
    talkMessage: 'Hello Dreamspace, I’d like to talk about my project.',
    discover: 'Discover',
    viewCase: 'View project',
    allWork: 'All work',
    allSectors: 'All sectors',
    back: 'Back',
    backLabel: 'Back to work',
    role: 'Role',
    year: 'Year',
    category: 'Category',
    sector: 'Sector',
    site: 'Website',
    allProjects: '← All work',
    nextProject: 'Next project',
    similar: 'A similar project?',
    similarText: 'Let’s talk about your goals: we reply within one business day.',
    dragHint: 'Drag or click to open',
    onQuote: 'On quotation',
    switchTo: 'Passer en français',
    footerLine: 'Corporate websites that match your reputation, built in Lomé for West Africa and beyond.',
    rights: 'All rights reserved.',
    based: 'Based in Lomé, Togo · Working in Benin, Côte d’Ivoire and with the diaspora',
  },
}

export const useLang = () => {
  const lang = useState('lang', () => 'fr')
  const t = computed(() => UI[lang.value])
  const setLang = l => {
    lang.value = l
    try { localStorage.setItem(KEY, l) } catch {}
  }
  // texte { fr, en } -> texte dans la langue choisie
  const tr = v => (v && typeof v === 'object' && 'fr' in v ? v[lang.value] ?? v.fr : v)
  return { lang, t, setLang, tr }
}

// au chargement : reprend le choix enregistré
export const restoreLang = lang => {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'fr' || saved === 'en') lang.value = saved
  } catch {}
}

// projet dans la langue choisie (champs « en » s'ils existent)
export const localize = (project, lang) => (project && lang === 'en' && project.en ? { ...project, ...project.en } : project)

// lien WhatsApp avec un message déjà écrit
export const whatsappLink = (phone, text) => `https://wa.me/${String(phone).replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
