<template>
  <!-- Vitrine : une fenêtre de navigateur fait glisser les projets un par un, en boucle sans fin
       (après le dernier, le premier arrive par la droite). Dessous : nom du site, compteur,
       temps restant et flèches. Pause au survol. -->
  <div ref="root" class="showcase" :style="{ '--t': `${interval}ms`, '--d': dir }" @mouseenter="hover = true" @mouseleave="hover = false">
    <NuxtLink :to="`/projects/${items[active].slug}`" class="frame" :aria-label="`${t.viewCase} : ${items[active].title}`">
      <div class="chrome" aria-hidden="true">
        <span class="dot" /><span class="dot" /><span class="dot" />
        <span class="url small">{{ host }}/{{ items[active].slug }}</span>
      </div>
      <div class="screen">
        <!-- seules l'image affichée, la précédente (qui sort) et la suivante (préchargée, en attente à droite) existent -->
        <template v-for="(it, i) in items" :key="it.src">
          <img
            v-if="near(i)"
            :src="it.src"
            :srcset="srcsetOf(it.src)"
            sizes="(max-width: 900px) 100vw, 70vw"
            :alt="altOf(it)"
            width="1440" height="870"
            :loading="i === 0 ? 'eager' : 'lazy'"
            decoding="async"
            :class="{ on: i === active, out: i === prev }"
          />
        </template>
        <span class="open small">{{ t.viewCase }} <span aria-hidden="true">→</span></span>
      </div>
    </NuxtLink>

    <!-- commandes : nom du site affiché, compteur, temps restant, flèches -->
    <div class="controls">
      <p class="now">
        <span class="name">{{ items[active].title }}</span>
        <span class="cat small">{{ items[active].category }}</span>
      </p>
      <div class="nav">
        <span class="count small">{{ String(active + 1).padStart(2, '0') }} / {{ String(n).padStart(2, '0') }}</span>
        <span class="bar" aria-hidden="true"><span :key="active" :class="{ paused }" /></span>
        <button type="button" class="arrow-btn" :aria-label="lang === 'fr' ? 'Projet précédent' : 'Previous project'" @click="go((active - 1 + n) % n, false, -1)">←</button>
        <button type="button" class="arrow-btn" :aria-label="t.nextProject" @click="go((active + 1) % n, false, 1)">→</button>
      </div>
    </div>
  </div>
</template>

<script setup>
// items : [{ slug, title, category, src, alt? }]
const props = defineProps({
  items: { type: Array, required: true },
  interval: { type: Number, default: 6000 },
})
const { t, lang } = useLang()
const { srcsetOf } = useImages()
// texte alternatif : « NTCL website – Corporate website · Logistics » (ou celui fourni par la page)
const altOf = it => it.alt || (lang.value === 'fr' ? `Site ${it.title} – ${it.category}` : `${it.title} website – ${it.category}`)
const host = 'dreamspace'
const active = ref(0)
const prev = ref(-1)
const incoming = ref(-1)
// sens du glissement : 1 = vers la gauche (suivant), -1 = vers la droite (flèche ←)
const dir = ref(1)
// en pause : survol, vitrine hors de l'écran ou onglet caché (rien ne tourne pour rien sur mobile)
const hover = ref(false)
const offscreen = ref(false)
const hidden = ref(false)
const paused = computed(() => hover.value || offscreen.value || hidden.value)
const root = useTemplateRef('root')
const n = props.items.length
const near = i => i === active.value || i === prev.value || i === incoming.value || i === (active.value + 1) % n
let timer = 0
let io = null
let left = props.interval
let startedAt = 0

function schedule(ms) {
  clearTimeout(timer)
  startedAt = performance.now()
  left = ms
  timer = setTimeout(() => go((active.value + 1) % props.items.length, true), ms)
}
// auto et flèche → : vers l'avant (le dernier enchaîne sur le premier) ; flèche ← : vers l'arrière
async function go(i, auto = false, d = 1) {
  if (i === active.value) return schedule(props.interval)
  dir.value = auto ? 1 : d
  // l'image visée doit exister à sa position de départ avant de glisser
  if (!near(i)) {
    incoming.value = i
    await nextTick()
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
  }
  prev.value = active.value
  active.value = i
  incoming.value = -1
  schedule(props.interval)
}
const onVisibility = () => { hidden.value = document.hidden }
// pause au survol : on garde le temps restant
watch(paused, p => {
  if (p) { clearTimeout(timer); left -= performance.now() - startedAt }
  else schedule(Math.max(left, 400))
})
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  io = new IntersectionObserver(([e]) => { offscreen.value = !e.isIntersecting })
  if (root.value) io.observe(root.value)
  document.addEventListener('visibilitychange', onVisibility)
  schedule(props.interval)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  io?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<style scoped>
.showcase { max-width: 1100px; margin-inline: auto; }

/* Fenêtre */
.frame {
  display: block; border-radius: 14px; overflow: hidden; background: #fff;
  position: relative;
  box-shadow: 0 1px 0 rgba(14, 17, 22, .04), 0 30px 60px -20px rgba(14, 17, 22, .28), 0 0 0 1px rgba(14, 17, 22, .06);
  transform: perspective(1600px) rotateY(-4deg) rotateX(2deg);
  transition: transform 1.2s cubic-bezier(.2,.7,.2,1);
}
/* ombre de survol sur un calque à part : on anime son opacité, pas l'ombre (moins de peinture) */
.frame::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; box-shadow: 0 40px 80px -24px rgba(14, 17, 22, .32); opacity: 0; transition: opacity 1.2s; }
.frame:hover { transform: perspective(1600px) rotateY(0) rotateX(0); }
.frame:hover::after { opacity: 1; }
.chrome { height: 38px; display: flex; align-items: center; gap: 7px; padding: 0 14px; background: #F1EFEA; border-bottom: 1px solid var(--line); }
.dot { width: 10px; height: 10px; border-radius: 50%; background: #D9D5CD; }
.url { margin-left: 14px; padding: 4px 14px; border-radius: 999px; background: #fff; color: var(--muted); font-size: 12px; }
.screen { position: relative; aspect-ratio: 16 / 10; background: #E7E3DC; overflow: hidden; }
/* glissement horizontal, sans zoom : en attente hors cadre du côté d'arrivée, puis au centre, puis sort de l'autre côté */
.screen img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  transform: translate3d(calc(var(--d) * 100%), 0, 0);
  visibility: hidden;
}
.screen img.on, .screen img.out { visibility: visible; transition: transform 1.1s cubic-bezier(.65, 0, .25, 1); }
.screen img.on { transform: translate3d(0, 0, 0); }
.screen img.out { transform: translate3d(calc(var(--d) * -100%), 0, 0); }
.open {
  position: absolute; right: 16px; bottom: 16px; padding: 10px 16px; border-radius: 999px;
  background: rgba(14, 17, 22, .78); color: #fff; backdrop-filter: blur(8px);
  opacity: 0; transform: translateY(6px); transition: opacity .4s, transform .4s;
}
.frame:hover .open { opacity: 1; transform: none; }

/* Commandes */
.controls { margin-top: clamp(18px, 2vw, 28px); display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.now { margin: 0; display: grid; gap: 2px; min-width: 0; }
.name { font-family: var(--font-display); font-size: clamp(18px, 1.5vw, 22px); font-weight: 500; letter-spacing: -.01em; }
.cat { color: var(--accent); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nav { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
.count { font-variant-numeric: tabular-nums; color: var(--muted); }
.bar { position: relative; width: clamp(48px, 8vw, 120px); height: 1px; background: var(--line); overflow: hidden; margin-right: 8px; }
.bar span { position: absolute; inset: 0; background: var(--accent); transform: scaleX(0); transform-origin: left; animation: fill var(--t) linear both; }
.bar span.paused { animation-play-state: paused; }
@keyframes fill { to { transform: scaleX(1); } }
.arrow-btn { width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--line); font-size: 18px; cursor: pointer; transition: background-color .3s, color .3s, border-color .3s; }
.arrow-btn:hover { background: var(--tc); color: var(--bc); border-color: var(--tc); }

@media (max-width: 900px) {
  .frame, .frame:hover { transform: none; }
  .bar { display: none; }
  .arrow-btn { width: 44px; height: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .screen img.on, .screen img.out { transition: none; }
}
</style>
