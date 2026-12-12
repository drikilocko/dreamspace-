<template>
  <section ref="root" class="pointer-events-none relative h-svh overflow-hidden" aria-label="Dreamspace">
    <!-- Logo : au centre ; en défilant vers la section 2 il vient se poser dans la barre de navigation -->
    <!-- placé dans <body>, sous tout le reste (z -1) : seul le fond noir est derrière lui -->
    <Teleport to="body">
    <div ref="logoEl" class="logo pointer-events-none fixed will-change-transform top-0 left-0 -z-1 w-[calc(var(--spacing)*170)] max-md:w-[calc(var(--spacing)*140)]" style="aspect-ratio: 520 / 364; transform: translate(calc(50vw - 50%), calc(50svh - 50% - var(--spacing) * var(--hero-shift)))">
      <!-- 1 : le logo -->
      <div class="reveal h-full w-full" style="--d: 0s"><LogoMark priority /></div>
    </div>
    <StarField class="reveal-fade" style="--d: 0s" />
    </Teleport>

    <!-- Phrases sous le logo (le groupe logo + phrase est centré dans l'écran) ; s'efface quand le logo part dans la barre -->
    <div class="hero-tagline reveal absolute left-1/2 -translate-x-1/2" style="--d: .5s">
      <HeroTagline />
    </div>

  </section>
</template>

<script setup>
// Vol du logo : centre de la section 1 -> emplacement [data-nav-logo] de la barre de navigation
const logoEl = useTemplateRef('logoEl')
let flyRaf = 0
let lastFly = ''
const smooth = t => t * t * (3 - 2 * t)
// mesures mises en cache (recalculées seulement si la fenêtre change de taille) ;
// la variable --nav-logo-p est posée sur l'en-tête seul (pas sur <html>, qui recalculerait toute la page)
let geo = null
const queueFly = () => { if (!flyRaf) flyRaf = requestAnimationFrame(flyLogo) }
let lastP = -1
function flyLogo() {
  flyRaf = 0
  const el = logoEl.value
  const vw = innerWidth, vh = innerHeight, y = scrollY
  const key = vw + ',' + vh + ',' + y
  if (!el || key === lastFly) return
  if (!geo || geo.vw !== vw || geo.vh !== vh) {
    const slot = document.querySelector('[data-nav-logo]')
    if (!slot) return
    const r = slot.getBoundingClientRect()
    const sec = root.value
    const u = vw >= 768 ? vw / 1536 : vw / 390
    const shift = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hero-shift')) * u || 0
    geo = { vw, vh, c0: (sec ? sec.offsetHeight : vh) / 2 - shift, sec, w: el.offsetWidth, h: el.offsetHeight, tx: r.left + r.width / 2, ty: r.top + r.height / 2, sw: r.width, header: slot.closest('header') }
    lastP = -1
  }
  lastFly = key
  const p = smooth(Math.min(1, Math.max(0, y / (vh * 0.55))))
  if (p === 1 && lastP === 1) return // déjà posé dans la barre : rien à faire
  const { w, h, tx, ty, sw, header, c0, sec } = geo
  const cx = vw / 2 + (tx - vw / 2) * p
  const cy = c0 - y + (ty - (c0 - y)) * p
  const sc = 1 + (sw / w - 1) * p
  el.style.transform = `translate3d(${(cx - w / 2).toFixed(1)}px, ${(cy - h / 2).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`
  if (p !== lastP) {
    header?.style.setProperty('--nav-logo-p', p.toFixed(3))
    sec?.style.setProperty('--hero-p', p.toFixed(3))
  }
  lastP = p
}

const root = ref(null)
onMounted(() => {
  flyLogo()
  window.addEventListener('scroll', queueFly, { passive: true })
  window.addEventListener('resize', queueFly)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(flyRaf)
  window.removeEventListener('scroll', queueFly)
  window.removeEventListener('resize', queueFly)
  geo?.header?.style.removeProperty('--nav-logo-p')
})
</script>

<style scoped>
/* la phrase se place sous le logo (voir --hero-shift dans main.css) et s'efface en défilant */
.hero-tagline {
  top: calc(50% + var(--spacing) * var(--tagline-top));
  opacity: calc(1 - var(--hero-p, 0) * 2.2);
}
</style>
