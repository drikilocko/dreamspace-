<template>
  <div class="work">
    <!-- Titre typographique : les mots s'éclaircissent et grandissent, petites étiquettes de couleur -->
    <section class="intro">
      <div class="stickers" aria-hidden="true">
        <span class="sticker s1">{{ c.sticker1 }}</span>
        <span class="sticker s2">{{ c.sticker2 }}</span>
        <span class="sticker s3">20 <i /> {{ String(new Date().getFullYear()).slice(2) }}</span>
      </div>
      <h1 class="headline">
        <span v-for="(w, i) in c.words" :key="i" class="word" :style="{ '--i': i }">{{ w }}</span>
      </h1>
    </section>

    <!-- Filtres + choix du nombre de colonnes -->
    <div class="bar">
      <div class="tabs" role="tablist" :aria-label="t.sector">
        <button type="button" role="tab" :aria-selected="!filter" :class="{ on: !filter }" @click="filter = ''">{{ c.all }}</button>
        <button v-for="s in usedSectors" :key="s.slug" type="button" role="tab" :aria-selected="filter === s.slug" :class="{ on: filter === s.slug }" @click="filter = s.slug">{{ tr(s.title) }}</button>
      </div>
      <div class="cols" role="group" :aria-label="c.columns">
        <button v-for="n in [2, 4]" :key="n" type="button" :class="{ on: cols === n }" :aria-pressed="cols === n" @click="cols = n">{{ n }}</button>
      </div>
    </div>

    <!-- Grille des réalisations -->
    <TransitionGroup tag="div" name="grid" class="grid" :class="`c${cols}`">
      <NuxtLink v-for="(p, i) in shown" :key="p.slug" :to="`/projects/${p.slug}`" class="item" @mouseenter="hover(p, true)" @mouseleave="hover(p, false)">
        <div v-reveal-cover="p.slug" class="cover" :style="{ '--d': `${(i % cols) * 0.08}s` }">
          <img :src="p.image" :srcset="srcsetOf(p.image)" :sizes="cols === 4 ? '(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw' : '(max-width: 600px) 100vw, 50vw'" :alt="p.title" width="1440" height="870" :loading="i < 2 || p.slug === lastProject ? 'eager' : 'lazy'" decoding="async" class="main" :style="{ viewTransitionName: `case-${p.slug}` }" />
          <img v-if="hovered === p.slug && p.gallery?.[1]" :src="p.gallery[1]" :srcset="srcsetOf(p.gallery[1])" sizes="(max-width: 900px) 50vw, 45vw" alt="" class="alt" decoding="async" />
          <span class="peek small">{{ t.viewCase }} <span aria-hidden="true">→</span></span>
        </div>
        <div class="meta">
          <h2 class="name">{{ p.title }}</h2>
          <p class="tags small">{{ p.category }} · {{ p.role }}</p>
        </div>
      </NuxtLink>
    </TransitionGroup>

    <CtaBand />
  </div>
</template>

<script setup>
import { sectors } from '~/data/site.js'
import { localize } from '~/composables/useLang'
const { siteName } = useRuntimeConfig().public
const { projects } = useProjects()
const { t, tr, lang } = useLang()
const { srcsetOf } = useImages()
// projet dont on revient : sa carte ne rejoue pas son apparition (l'image s'y repose en douceur)
const lastProject = useState('lastProject', () => '')

const filter = useState('workFilter', () => '')
const cols = useState('workCols', () => 2)
const hovered = ref('')
const usedSectors = sectors.filter(s => s.cases.length)

const shown = computed(() => {
  const list = projects.value.map(p => localize(p, lang.value))
  if (!filter.value) return list
  const s = sectors.find(x => x.slug === filter.value)
  return list.filter(p => s.cases.includes(p.slug))
})
// au survol, une 2e capture du site apparaît, une fois décodée (pas de flash)
let pending = ''
const hover = (p, on) => {
  pending = on ? p.slug : ''
  hovered.value = ''
  const src = on && p.gallery?.[1]
  if (!src) return
  const img = new Image()
  img.sizes = '(max-width: 900px) 50vw, 45vw'
  img.srcset = srcsetOf(src) || ''
  img.src = src
  img.decode().catch(() => {}).then(() => { if (pending === p.slug) hovered.value = p.slug })
}

// v-reveal-cover : l'image se dévoile de bas en haut en entrant à l'écran
const vRevealCover = {
  mounted(el, binding) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (binding.value && binding.value === lastProject.value) return
    el.classList.add('hide')
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('shown'); io.disconnect() }
    }, { rootMargin: '0px 0px -10% 0px' })
    io.observe(el)
    el._io = io
  },
  unmounted(el) { el._io?.disconnect() },
}

const COPY = {
  fr: {
    sticker1: 'Réalisations',
    sticker2: 'International',
    words: ['Chaque site,', 'une marque', 'à part.'],
    all: 'Tout',
    columns: 'Nombre de colonnes',
    seoTitle: 'Réalisations : sites corporate et vitrines',
    seoDesc: 'Sites corporate, vitrines et e-commerce conçus par Dreamspace pour des marques au Togo, au Bénin, au Nigeria et au Ghana. Filtrez par secteur.',
  },
  en: {
    sticker1: 'Selected work',
    sticker2: 'Worldwide',
    words: ['Every site,', 'a brand', 'of its own.'],
    all: 'All',
    columns: 'Number of columns',
    seoTitle: 'Corporate website portfolio',
    seoDesc: 'Corporate, showcase and e-commerce websites designed and built by Dreamspace for brands in Togo, Benin, Nigeria and Ghana. Browse our work by sector.',
  },
}
const c = computed(() => COPY[lang.value])
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc, ogTitle: () => `${c.value.seoTitle} · ${siteName}`, ogDescription: () => c.value.seoDesc })
</script>

<style scoped>
.work { --edge: clamp(14px, 1.4vw, 24px); }

/* Titre */
.intro { position: relative; padding: calc(76px + clamp(64px, 9vw, 140px)) var(--edge) clamp(56px, 7vw, 110px); }
.headline { margin: 0; font-family: var(--font-display); display: flex; flex-wrap: wrap; align-items: baseline; font-weight: 500; letter-spacing: -.055em; line-height: .92; }
.word {
  font-size: calc(clamp(44px, 7.6vw, 132px) * (1 + var(--i) * .06));
  margin-right: .22em;
  color: color-mix(in srgb, var(--tc) calc(100% - var(--i) * 22%), var(--bc));
  animation: word-in 1.1s cubic-bezier(.2,.7,.2,1) calc(.1s + var(--i) * .12s) both;
}
@keyframes word-in { from { opacity: 0; transform: translateY(.3em); } }

.stickers { position: absolute; right: clamp(16px, 12vw, 220px); top: calc(76px + clamp(20px, 4vw, 60px)); display: grid; justify-items: start; gap: 2px; }
.sticker { padding: 3px 8px; font-size: 13px; font-weight: 500; line-height: 1.3; animation: pop .6s cubic-bezier(.3,1.4,.5,1) both; }
.s1 { background: var(--accent); color: #fff; transform: translateX(18px) rotate(-2deg); animation-delay: .5s; }
.s2 { background: #E9C46A; color: var(--tc); transform: rotate(1deg); animation-delay: .62s; }
.s3 { background: var(--tc); color: var(--bc); margin-left: 64px; display: inline-flex; gap: 10px; animation-delay: .74s; }
.s3 i { width: 1px; background: currentColor; opacity: .4; }
@keyframes pop { from { opacity: 0; scale: .6; } }

/* Barre de filtres */
.bar { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; margin: 0 var(--edge); border-bottom: 1px solid var(--line); }
.tabs { display: flex; flex-wrap: wrap; gap: 4px 28px; }
.tabs button, .cols button { position: relative; padding: 12px 0 14px; font-size: clamp(16px, 1.3vw, 20px); color: var(--muted); cursor: pointer; transition: color .3s; }
.tabs button::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: var(--tc); transform: scaleX(0); transform-origin: left; transition: transform .45s cubic-bezier(.2,.7,.2,1); }
.tabs button:hover, .tabs button.on, .cols button.on, .cols button:hover { color: var(--tc); }
.tabs button.on::after { transform: scaleX(1); }
.cols { display: flex; gap: 22px; }

/* Grille */
.grid { position: relative; display: grid; gap: clamp(36px, 4vw, 64px) var(--edge); padding: clamp(28px, 3vw, 40px) var(--edge) var(--section); }
.grid.c2 { grid-template-columns: repeat(2, 1fr); }
.grid.c4 { grid-template-columns: repeat(4, 1fr); }
.item { display: grid; gap: 14px; align-content: start; }
.cover { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #E7E3DC; }
.cover img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.main { transition: transform 1.4s cubic-bezier(.2,.7,.2,1); }
.item:hover .main { transform: scale(1.04); }
.alt { animation: alt-in .9s ease both; }
@keyframes alt-in { from { opacity: 0; transform: scale(1.04); } }
.peek {
  position: absolute; left: 16px; bottom: 16px; padding: 9px 15px; border-radius: 999px;
  background: rgba(255, 255, 255, .92); color: var(--tc); font-weight: 500;
  opacity: 0; transform: translateY(8px); transition: opacity .35s, transform .35s;
}
.item:hover .peek { opacity: 1; transform: none; }

/* dévoilement de l'image à l'entrée à l'écran : un cache couleur de page se replie vers le haut
   (transform, géré par la carte graphique : pas de repeinture à chaque image comme avec clip-path) */
.cover.hide::after { content: ""; position: absolute; inset: 0; z-index: 2; background: var(--bc); transform-origin: top; pointer-events: none; }
.cover.hide .main { transform: scale(1.18); }
.cover.hide.shown::after { transform: scaleY(0); transition: transform 1.2s cubic-bezier(.7,0,.2,1) var(--d, 0s); }
.cover.hide.shown .main { transform: scale(1); transition: transform 1.8s cubic-bezier(.2,.7,.2,1) var(--d, 0s); }
.item:hover .cover.shown .main { transform: scale(1.04); transition-delay: 0s; }

.meta { display: grid; gap: 4px; }
.name { margin: 0; font-family: var(--font-display); font-size: clamp(18px, 1.5vw, 24px); font-weight: 500; letter-spacing: -.02em; }
.c4 .name { font-size: clamp(16px, 1.1vw, 19px); }
.tags { color: var(--muted); }

.grid-enter-active, .grid-leave-active { transition: opacity .4s, transform .4s; }
.grid-enter-from, .grid-leave-to { opacity: 0; transform: translateY(14px); }
.grid-leave-active { position: absolute; visibility: hidden; }
.grid-move { transition: transform .6s cubic-bezier(.2,.7,.2,1); }

@media (max-width: 900px) {
  .stickers { position: static; margin-bottom: 28px; }
  .s1 { transform: rotate(-2deg); }
  .cols { display: none; }
  .grid.c2, .grid.c4 { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .grid.c2, .grid.c4 { grid-template-columns: 1fr; }
  .tabs { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
  .tabs button { white-space: nowrap; }
}
@media (prefers-reduced-motion: reduce) {
  .word, .sticker, .alt { animation: none; }
  .grid-move, .grid-enter-active, .grid-leave-active { transition: none; }
}
</style>
