<template>
  <!-- Carrousel horizontal de photos du site : défilement natif (trackpad / molette horizontale / doigt),
       glisser à la souris avec inertie, aimantation sur chaque photo. Pleine largeur, déborde à droite. -->
  <div class="gallery relative -mx-40 max-md:-mx-20">
    <div
      ref="track"
      class="track flex gap-20 overflow-x-auto px-40 max-md:gap-12 max-md:px-20"
      :class="{ dragging }"
      @pointerdown="onDown"
      @click.capture="onClick"
    >
      <figure v-for="(src, i) in loop" :key="i" class="slide shrink-0" :aria-hidden="i < images.length || i >= images.length * 2 ? 'true' : undefined">
        <img
          :src="src"
          :alt="lang === 'en' ? `${title} website – screen ${(i % images.length) + 1}` : `Site ${title} – écran ${(i % images.length) + 1}`"
          width="1200"
          height="900"
          :loading="i >= images.length && i < images.length + 2 ? 'eager' : 'lazy'"
          decoding="async"
          draggable="false"
          class="para block h-full object-cover select-none"
        />
      </figure>
    </div>
    <!-- progression discrète -->
    <div class="mx-40 mt-24 h-px overflow-hidden bg-tc/15 max-md:mx-20 max-md:mt-16">
      <div class="h-full bg-tc/70" :style="{ width: `${100 / images.length}%`, transform: `translateX(${progress * images.length * 100}%)` }" />
    </div>
  </div>
</template>

<script setup>
const { lang } = useLang()
const props = defineProps({ images: { type: Array, required: true }, title: { type: String, default: '' } })
// Infini : la série est rendue 3 fois, on reste dans la copie du milieu ;
// en sortant d'un côté on saute d'une série entière (invisible : mêmes images, même aimantation).
const loop = computed(() => [...props.images, ...props.images, ...props.images])

const track = useTemplateRef('track')
const dragging = ref(false)
const progress = ref(0)
let startX = 0, startScroll = 0, lastX = 0, lastT = 0, velocity = 0, moved = 0, raf = 0

// largeur d'une série (de la 1re image de la copie du milieu à la 1re de la dernière copie)
function setWidth() {
  const n = props.images.length
  return offsets[2 * n] - offsets[n]
}
function wrap() {
  const t = track.value
  if (!t) return
  const w = setWidth()
  const base = offsets[props.images.length] - offsets[0]
  let shift = 0
  if (t.scrollLeft < base - w / 2) shift = w
  else if (t.scrollLeft > base + w / 2) shift = -w
  if (shift) { t.scrollLeft += shift; startScroll += shift; target += shift }
}
// Parallaxe : chaque image glisse en sens inverse du défilement, selon la position de sa carte
// par rapport au centre de l'écran (seulement transform, calculé une fois par image affichée).
const PARALLAX = 0.14 // amplitude (fraction de la largeur de l'image) ; reste dans la marge de .para
let paraRaf = 0
function parallax() {
  paraRaf = 0
  const t = track.value
  if (!t) return
  // positions calculées sans lire la mise en page à chaque carte : offsetLeft (fixe) - scrollLeft
  const vw = innerWidth, mid = vw / 2
  const origin = t.getBoundingClientRect().left - t.scrollLeft
  const figs = t.children
  for (let i = 0; i < figs.length; i++) {
    const f = figs[i]
    const left = origin + offsets[i]
    if (left + widths[i] < -widths[i] || left > vw + widths[i]) continue
    const p = Math.max(-0.94, Math.min(0.94, (left + widths[i] / 2 - mid) / vw))
    f.firstElementChild.style.transform = `translate3d(${(-p * PARALLAX * 100).toFixed(2)}%, 0, 0)`
  }
}
let offsets = [], widths = []
function measure() {
  const t = track.value
  if (!t) return
  const base = t.children[0].offsetLeft - parseFloat(getComputedStyle(t).paddingLeft)
  offsets = [...t.children].map(f => f.offsetLeft - base)
  widths = [...t.children].map(f => f.offsetWidth)
}
const queueParallax = () => { if (!paraRaf) paraRaf = requestAnimationFrame(parallax) }
const onResize = () => { measure(); queueParallax() }
let idle = 0
function updateProgress() {
  queueParallax()
  const t = track.value
  const w = setWidth(), base = offsets[props.images.length] - offsets[0]
  progress.value = (((t.scrollLeft - base) % w) + w) % w / w
  clearTimeout(idle)
  if (!dragging.value && !animating) idle = setTimeout(wrap, 140)
}

// Glisser à la souris (le tactile garde le défilement natif) :
// la souris fixe une cible, le carrousel la rejoint en douceur à chaque image (lissage),
// au relâchement : élan puis alignement doux sur la carte la plus proche.
const EASE = 0.16
let target = 0, animating = false
function animate() {
  const t = track.value
  if (!t) { animating = false; return }
  const d = target - t.scrollLeft
  if (!dragging.value && Math.abs(d) < 0.6) {
    t.scrollLeft = target
    animating = false
    t.style.scrollSnapType = '' // l'aimantation CSS reprend (déjà alignée)
    wrap()
    return
  }
  t.scrollLeft += d * EASE
  wrap()
  raf = requestAnimationFrame(animate)
}
function startAnimate() { if (!animating) { animating = true; raf = requestAnimationFrame(animate) } }
// position de défilement de la carte la plus proche de x
function nearest(x) {
  let best = offsets[0], bd = Infinity
  for (const o of offsets) { const p = o - offsets[0], d = Math.abs(p - x); if (d < bd) { bd = d; best = p } }
  return best
}
function onDown(e) {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  const t = track.value
  t.style.scrollSnapType = 'none' // tout de suite (pas au prochain rendu Vue), sinon le navigateur ramène la carte
  dragging.value = true
  moved = 0
  startX = lastX = e.clientX
  lastT = performance.now()
  target = startScroll = t.scrollLeft
  velocity = 0
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp, { once: true })
  startAnimate()
}
function onMove(e) {
  const now = performance.now(), dt = Math.max(1, now - lastT)
  // vitesse lissée (px/ms), moins sensible aux à-coups de la souris
  velocity = velocity * 0.7 + ((e.clientX - lastX) / dt) * 0.3
  lastX = e.clientX
  lastT = now
  moved = Math.max(moved, Math.abs(e.clientX - startX))
  target = startScroll - (e.clientX - startX)
}
function onUp() {
  window.removeEventListener('pointermove', onMove)
  if (performance.now() - lastT > 80) velocity = 0 // relâché sans bouger : pas d'élan
  target = nearest(target - velocity * 320)
  dragging.value = false
}
// un glisser ne doit pas être pris pour un clic
function onClick(e) { if (moved > 6) { e.preventDefault(); e.stopPropagation() } }

onMounted(() => {
  const t = track.value
  t.style.scrollSnapType = 'none'
  t.scrollLeft = t.children[props.images.length].offsetLeft - t.children[0].offsetLeft
  t.style.scrollSnapType = ''
  t.addEventListener('scroll', updateProgress, { passive: true })
  measure()
  window.addEventListener('resize', onResize)
  updateProgress()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  cancelAnimationFrame(paraRaf)
  window.removeEventListener('resize', onResize)
  clearTimeout(idle)
  window.removeEventListener('pointermove', onMove)
  track.value?.removeEventListener('scroll', updateProgress)
})
</script>

<style scoped>
.track {
  scroll-snap-type: x mandatory;
  scroll-padding-inline: calc(var(--spacing) * 40);
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  cursor: grab;
}
.track::-webkit-scrollbar { display: none; }
.track.dragging { cursor: grabbing; }
.slide {
  width: calc(var(--spacing) * 590);
  aspect-ratio: 4 / 3;
  scroll-snap-align: start;
  overflow: hidden;
  background: rgb(255 255 255 / 0.04);
}
.slide { position: relative; }
/* image plus large que la carte (marge de parallaxe de chaque côté) */
.para { position: absolute; top: 0; left: -18%; width: 136%; max-width: none; will-change: transform; }
@media (max-width: 767px) {
  .track { scroll-padding-inline: calc(var(--spacing) * 20); }
  .slide { width: calc(var(--spacing) * 320); }
}
</style>
