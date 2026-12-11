export default {
  scrollBehavior(to, from, savedPosition) {
    // Accueil <-> projet : la fenêtre ne bouge pas (le projet défile dans son propre pop-up)
    const popup = p => p.startsWith('/projects/')
    if (popup(to.path) || popup(from.path)) return false
    // Sinon : position mémorisée (bouton précédent du navigateur) ou haut de page,
    // une fois la transition de page terminée
    const nuxtApp = useNuxtApp()
    return new Promise(resolve => {
      nuxtApp.hooks.hookOnce('page:finish', () => resolve(savedPosition || { top: 0 }))
    })
  },
}
