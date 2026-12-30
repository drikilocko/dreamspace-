<template>
  <!-- Carte d'une réalisation : au survol, les photos du site défilent en fondu -->
  <NuxtLink v-if="p" :to="`/projects/${p.slug}`" class="case" :class="{ large }" @mouseenter="play" @mouseleave="stop" @focus="play" @blur="stop">
    <div class="shot">
      <img :src="p.image" :srcset="srcsetOf(p.image)" sizes="(max-width: 900px) 100vw, 50vw" :alt="lang === 'fr' ? `Site ${p.title} – page d’accueil` : `${p.title} website – home page`" width="1440" height="870" loading="lazy" decoding="async" class="base" :style="{ viewTransitionName: `case-${p.slug}` }" />
      <!-- seules la photo affichée, la précédente et la suivante existent (pas 6 images décodées d'un coup) -->
      <template v-for="(src, i) in slides" :key="src">
        <img v-if="nearSlide(i)" :src="src" :srcset="srcsetOf(src)" sizes="(max-width: 900px) 100vw, 50vw" alt="" decoding="async" class="slide" :class="{ on: i === current }" />
      </template>
      <span v-if="slides.length" class="dots" aria-hidden="true">
        <span v-for="(s, i) in slides" :key="i" :class="{ on: i === current }" />
      </span>
    </div>
    <div class="meta">
      <p class="cat small">{{ p.category }}</p>
      <h3 class="h3">{{ p.title }}</h3>
      <p class="muted">{{ p.summary }}</p>
      <span class="more small">{{ t.viewCase }} <span class="arrow">→</span></span>
    </div>
  </NuxtLink>
</template>

<script setup>
import { localize } from '~/composables/useLang'
const props = defineProps({ slug: { type: String, required: true }, large: { type: Boolean, default: false } })
const { projects } = useProjects()
const { lang, t } = useLang()
const { srcsetOf } = useImages()
const p = computed(() => localize(projects.value.find(x => x.slug === props.slug), lang.value))

// diaporama au survol (chargé seulement au premier survol)
const slides = ref([])
const current = ref(-1)
const prevSlide = ref(-1)
const nearSlide = i => {
  const n = slides.value.length
  return i === current.value || i === prevSlide.value || (current.value >= 0 && i === (current.value + 1) % n)
}
let timer = 0
// la photo suivante est décodée avant d'être affichée : pas de flash
async function next() {
  const n = slides.value.length
  const i = (current.value + 1) % n
  const img = new Image()
  img.src = slides.value[i]
  await img.decode().catch(() => {})
  if (timer === 0) return
  prevSlide.value = current.value
  current.value = i
}
function play() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!slides.value.length) slides.value = (p.value?.gallery || []).slice(0, 6)
  if (!slides.value.length) return
  clearInterval(timer)
  current.value = 0
  timer = setInterval(next, 2600)
}
function stop() { clearInterval(timer); timer = 0; current.value = -1; prevSlide.value = -1 }
onBeforeUnmount(stop)
</script>

<style scoped>
.case { display: grid; gap: 20px; }
.shot { position: relative; overflow: hidden; border-radius: 10px; background: #E7E3DC; aspect-ratio: 16 / 10; }
.shot img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.base { transition: transform 1.4s cubic-bezier(.2,.7,.2,1); }
.case:hover .base { transform: scale(1.05); }
.slide { opacity: 0; transform: scale(1.05); transition: opacity 1.2s ease, transform 4s cubic-bezier(.2,.6,.3,1); }
.slide.on { opacity: 1; transform: scale(1); }
.dots { position: absolute; left: 16px; bottom: 16px; display: flex; gap: 6px; }
.dots span { width: 18px; height: 3px; border-radius: 2px; background: rgba(255, 255, 255, .45); transform-origin: left; transition: background-color .3s, transform .3s; }
.dots span.on { background: #fff; transform: scaleX(1.66); margin-right: 12px; }
.meta { display: grid; gap: 6px; }
.cat { color: var(--accent); font-weight: 500; letter-spacing: .04em; }
.more { margin-top: 8px; font-weight: 500; display: inline-flex; gap: 6px; }
.more .arrow { transition: transform .3s; }
.case:hover .more .arrow { transform: translateX(4px); }
.large .shot { aspect-ratio: 16 / 9; }
/* légère parallaxe au défilement (navigateurs compatibles) */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .base { animation: drift linear both; animation-timeline: view(); scale: 1.08; }
  }
  @keyframes drift { from { translate: 0 -3%; } to { translate: 0 3%; } }
}
</style>
