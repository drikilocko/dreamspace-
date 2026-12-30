<template>
  <!-- Vitrine : une fenêtre de navigateur fait glisser les projets un par un, en boucle sans fin
       (après le dernier, le premier arrive par la droite). La liste à côté indique le projet affiché
       et le temps restant. Pause au survol. -->
  <div ref="root" class="showcase" :style="{ '--t': `${interval}ms`, '--d': dir }" @mouseenter="hover = true" @mouseleave="hover = false">
    <NuxtLink :to="`/projects/${items[active].slug}`" class="frame" :aria-label="items[active].title">
      <div class="chrome" aria-hidden="true">
        <span class="dot" /><span class="dot" /><span class="dot" />
        <span class="url small">{{ host }}/{{ items[active].slug }}</span>
      </div>
      <div class="screen">
        <!-- seules l'image affichée, la précédente (qui sort) et la suivante (préchargée, en attente à droite) existent -->
        <template v-for="(it, i) in items" :key="it.slug">
          <img
            v-if="near(i)"
            :src="it.src"
            :srcset="srcsetOf(it.src)"
            sizes="(max-width: 900px) 100vw, 70vw"
            :alt="it.title"
            width="1440" height="870"
            :loading="i === 0 ? 'eager' : 'lazy'"
            decoding="async"
            :class="{ on: i === active, out: i === prev }"
          />
        </template>
        <span class="open small">{{ t.viewCase }} <span aria-hidden="true">→</span></span>
      </div>
    </NuxtLink>

    <ol class="list">
      <li v-for="(it, i) in items" :key="it.slug">
        <button type="button" class="row" :class="{ on: i === active, paused }" @click="go(i)">
          <span class="n small">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="txt">
            <span class="name">{{ it.title }}</span>
            <span class="cat small">{{ it.category }}</span>
          </span>
          <span class="bar" aria-hidden="true"><span :key="`${active}-${i}`" /></span>
        </button>
      </li>
    </ol>
  </div>
</template>

<script setup>
// items : [{ slug, title, category, src }]
const props = defineProps({
  items: { type: Array, required: true },
  interval: { type: Number, default: 6000 },
})
const { t } = useLang()
const { srcsetOf } = useImages()
const host = 'dreamspace'
const active = ref(0)
const prev = ref(-1)
const incoming = ref(-1)
// sens du glissement : 1 = vers la gauche (suivant), -1 = vers la droite (retour en arrière dans la liste)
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
// auto : toujours vers l'avant, le dernier enchaîne sur le premier ; clic : selon la position dans la liste
async function go(i, auto = false) {
  if (i === active.value) return schedule(props.interval)
  dir.value = auto || i > active.value ? 1 : -1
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
.showcase { display: grid; grid-template-columns: minmax(0, 1fr) clamp(260px, 26vw, 380px); gap: clamp(24px, 3vw, 48px); align-items: center; }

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

/* Liste */
.list { list-style: none; margin: 0; padding: 0; display: grid; }
.row {
  position: relative; width: 100%; display: grid; grid-template-columns: 36px 1fr; gap: 12px; align-items: baseline;
  padding: 16px 0 18px; text-align: left; cursor: pointer; color: var(--muted);
  border-bottom: 1px solid var(--line); transition: color .4s;
}
.row:hover, .row.on { color: var(--tc); }
.n { font-variant-numeric: tabular-nums; }
.txt { display: grid; gap: 2px; }
.name { font-family: var(--font-display); font-size: clamp(18px, 1.5vw, 22px); font-weight: 500; letter-spacing: -.01em; transition: transform .5s cubic-bezier(.2,.7,.2,1); }
.row.on .name { transform: translateX(4px); }
.cat { opacity: 0; transform: translateY(4px); color: var(--accent); transition: opacity .5s, transform .5s; }
.row.on .cat { opacity: 1; transform: none; }
.bar { position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; overflow: hidden; }
.bar span { display: block; height: 100%; width: 100%; background: var(--accent); transform: scaleX(0); transform-origin: left; }
.row.on .bar span { animation: fill var(--t) linear both; }
.row.on.paused .bar span { animation-play-state: paused; }
@keyframes fill { to { transform: scaleX(1); } }

@media (max-width: 900px) {
  .showcase { grid-template-columns: 1fr; }
  .frame, .frame:hover { transform: none; }
  .list { grid-template-columns: repeat(2, 1fr); column-gap: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .screen img.on, .screen img.out { transition: none; }
}
</style>
