// Langue du site : 'fr' (par défaut) ou 'en'. Le choix est gardé dans le navigateur.
const KEY = 'dreamspace-lang'

// Textes de l'interface, dans les deux langues
export const UI = {
  fr: {
    tagline: 'Studio créatif indépendant',
    talk: 'Parlons-en',
    talkMessage: 'Bonjour Dreamspace, j’aimerais parler de mon projet.',
    back: 'Retour',
    backLabel: 'Retour aux projets',
    role: 'Rôle',
    year: 'Année',
    category: 'Catégorie',
    site: 'Site',
    allProjects: '← Tous les projets',
    nextProject: 'Projet suivant',
    switchTo: 'Switch to English',
  },
  en: {
    tagline: 'Independent creative studio',
    talk: 'Let’s talk',
    talkMessage: 'Hello Dreamspace, I’d like to talk about my project.',
    back: 'Back',
    backLabel: 'Back to projects',
    role: 'Role',
    year: 'Year',
    category: 'Category',
    site: 'Website',
    allProjects: '← All projects',
    nextProject: 'Next project',
    switchTo: 'Passer en français',
  },
}

export const useLang = () => {
  const lang = useState('lang', () => 'fr')
  const t = computed(() => UI[lang.value])
  const setLang = l => {
    lang.value = l
    try { localStorage.setItem(KEY, l) } catch {}
  }
  return { lang, t, setLang }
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
