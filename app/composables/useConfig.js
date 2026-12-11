// Facteur d'interpolation (lerp) appliqué à chaque frame : plus petit = plus doux.
export const MOTION_LERP = 0.075

// Dimensions des cartes, en pixels de la maquette (--size-canvas).
export const SLIDE = {
  desktop: { width: 1012, height: 612, gap: 80 },
  mobile: { width: 310, height: 200, gap: 20 },
}

// Rayon du cylindre sur lequel les cartes sont enroulées (multiple de l'écart
// entre deux cartes). Plus petit = courbure plus forte.
export const CURVE = 1.3

// La section 1 occupe tout l'écran ; le carrousel remonte de CAROUSEL_PEEK
// (en hauteurs d'écran) par-dessus son bas, pour dépasser légèrement.
// Sur téléphone les cartes sont bien moins hautes que l'écran : il faut remonter davantage pour qu'elles dépassent.
// (garder en phase avec la marge de la section du carrousel dans HomeScene.vue)
export const CAROUSEL_PEEK = 0.3
export const CAROUSEL_PEEK_MOBILE = 0.48
const isPhone = () => typeof window !== 'undefined' && window.innerWidth < 768
// Position du carrousel dans la page, en hauteurs d'écran (une fois arrivé dessus, il est centré)
export const carouselAnchor = () => 1 - (isPhone() ? CAROUSEL_PEEK_MOBILE : CAROUSEL_PEEK)
