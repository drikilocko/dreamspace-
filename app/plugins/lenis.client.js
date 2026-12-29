// Défilement doux (Lenis) sur tout le site, fenêtre principale.
// Désactivé si l'utilisateur préfère réduire les animations ; au doigt, le défilement natif reste.
// Mis en pause sur les pages projet, qui ont leur propre défilement (pop-up, marqué data-lenis-prevent
// pour que ce Lenis-ci n'annule pas ses gestes au doigt ou au trackpad).
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export default defineNuxtPlugin((nuxtApp) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const lenis = new Lenis({
    lerp: 0.09,
    wheelMultiplier: 0.9,
    smoothWheel: true,
    anchors: { offset: -100 },
  })

  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf) }
  requestAnimationFrame(raf)

  const router = useRouter()
  const sync = (path) => (path.startsWith('/projects/') ? lenis.stop() : lenis.start())
  sync(router.currentRoute.value.path)
  // Arrête l'élan en cours avant chaque navigation, pour que le scroll du routeur (haut de page, position sauvée) ne soit pas écrasé.
  router.beforeEach(() => { lenis.stop() })
  router.afterEach((to) => sync(to.path))

  return { provide: { lenis } }
})
