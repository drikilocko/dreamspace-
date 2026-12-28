// v-reveal : l'élément apparaît en fondu quand il entre à l'écran.
// v-reveal="0.1" = délai de 0,1 s (pour décaler des éléments d'une même rangée).
export default defineNuxtPlugin(nuxtApp => {
  let io = null
  const observer = () => {
    if (!io) {
      io = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    }
    return io
  }

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),
    mounted(el, { value }) {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (value) el.style.setProperty('--d', `${value}s`)
      el.classList.add('rv')
      observer().observe(el)
    },
    unmounted(el) { io?.unobserve(el) },
  })
})
