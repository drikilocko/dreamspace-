export default {
  scrollBehavior(to, from, savedPosition) {
    // Vers un projet : il s'ouvre dans son propre pop-up plein écran, la fenêtre ne bouge pas
    if (to.path.startsWith('/projects/')) return false
    // Sinon : position mémorisée (bouton précédent / retour depuis un projet) ou haut de page,
    // une fois la nouvelle page affichée
    const nuxtApp = useNuxtApp()
    return new Promise(resolve => {
      nuxtApp.hooks.hookOnce('page:finish', () => resolve(savedPosition || (to.hash ? { el: to.hash, top: 100 } : { top: 0 })))
    })
  },
}
