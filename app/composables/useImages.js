// Images adaptées à l'écran : chaque image de /images a une version 800 px « -800.webp »
// (générée une fois, à refaire si on ajoute une image). Le navigateur choisit la plus légère
// qui suffit : un téléphone charge ~40 % de moins.
// Largeurs d'origine : 1200 px pour les galeries, 1440 px pour les couvertures.
const WIDTHS = { '/images/about.webp': 1248, '/images/hero.webp': 1920, '/images/lydluxe.webp': 1600 }

export function srcsetOf(src) {
  if (typeof src !== 'string' || !src.startsWith('/images/') || !src.endsWith('.webp') || src.endsWith('-800.webp')) return undefined
  const full = WIDTHS[src] || (src.includes('/gallery/') ? 1200 : 1440)
  return `${src.slice(0, -5)}-800.webp 800w, ${src} ${full}w`
}

export function useImages() {
  return { srcsetOf }
}
