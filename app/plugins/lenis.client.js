// Défilement doux (Lenis) de la fenêtre principale, sur ordinateur (souris / trackpad) seulement :
// sur téléphone, le défilement natif est déjà fluide et Lenis n'est même pas téléchargé.
// Désactivé si l'utilisateur préfère réduire les animations.
// Mis en pause sur les pages projet, qui ont leur propre défilement (pop-up, marqué data-lenis-prevent
// pour que ce Lenis-ci n'annule pas ses gestes au doigt ou au trackpad).
export default defineNuxtPlugin(() => {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const router = useRouter()
  let lenis = null
  const sync = (path) => lenis && (path.startsWith('/projects/') ? lenis.stop() : lenis.start())
  // Arrête l'élan en cours avant chaque navigation, pour que le scroll du routeur (haut de page, position sauvée) ne soit pas écrasé.
  router.beforeEach(() => { lenis?.stop() })
  router.afterEach((to) => sync(to.path))

  Promise.all([import('lenis'), import('lenis/dist/lenis.css')]).then(([{ default: Lenis }]) => {
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      anchors: { offset: -100 },
    })
    sync(router.currentRoute.value.path)
  })
})
