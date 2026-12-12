<template>
  <!-- Phrase sous le logo : 4 phrases qui se succèdent (toutes les 15 s), lettre par lettre -->
  <div class="tagline" :style="{ '--cycle': CYCLE + 'ms' }">
    <p class="sr-only">{{ PHRASES[index].join(' ') }}</p>
    <Transition :duration="{ enter: enterMs, leave: leaveMs }" mode="out-in">
      <!-- toujours deux lignes -->
      <p :key="index" class="line" aria-hidden="true">
        <span v-for="(row, ri) in rows" :key="ri" class="row"><span v-for="c in row" :key="c.i" class="ch" :style="{ '--i': c.i, '--j': c.j }">{{ c.c }}</span></span>
      </p>
    </Transition>
    <!-- progression jusqu'à la phrase suivante + numéro -->
    <div class="meta" aria-hidden="true">
      <span class="num">{{ String(index + 1).padStart(2, '0') }}</span>
      <span class="bar"><span :key="index" class="fill" /></span>
      <span class="num opacity-50">{{ String(PHRASES.length).padStart(2, '0') }}</span>
    </div>
  </div>
</template>

<script setup>
// Chaque phrase tient sur deux lignes
const PHRASES = [
  ['Premier studio créatif d’Afrique', 'vos idées en orbite'],
  ['Vos clients lèvent les yeux', 'nous dessinons ce qui brille'],
  ['Un dévouement total au design', 'pixel après pixel'],
  ['Du rêve au lancement', 'au-delà des étoiles'],
]
const CYCLE = 15_000 // durée d'une phrase
const STAGGER = 22 // décalage entre deux lettres (ms)

const index = ref(0)
const preloading = useState('preloading', () => false)

// découpe en lettres, avec un numéro par lettre pour le décalage
const rows = computed(() => {
  let i = 0
  return PHRASES[index.value].map(line => [...line].map((c, j) => ({ c: c === ' ' ? '\u00a0' : c, i: i++, j })))
})
const count = computed(() => rows.value.reduce((n, r) => n + r.length, 0))
const enterMs = computed(() => 1100 + count.value * STAGGER)
const leaveMs = computed(() => 500 + count.value * 8)

let timer = 0
function next() {
  index.value = (index.value + 1) % PHRASES.length
}
onMounted(() => {
  // le compte à rebours démarre à l'ouverture du préchargeur
  const go = () => { clearInterval(timer); timer = setInterval(next, CYCLE) }
  if (preloading.value) { const stop = watch(preloading, v => { if (!v) { stop(); go() } }) } else go()
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<style scoped>
.tagline {
  width: calc(var(--spacing) * 640);
  max-width: 100%;
  text-align: center;
}
.line {
  font-family: 'Orbitron', var(--font-sans);
  font-weight: 800;
  font-size: calc(var(--spacing) * 26);
  line-height: 1.4;
  letter-spacing: .02em;
  text-transform: uppercase;
}
.row { display: block; white-space: nowrap; }
.ch { display: inline-block; will-change: transform, opacity; }

/* entrée : chaque lettre monte, se redresse et s'allume, l'une après l'autre */
.v-enter-active .ch {
  animation: ch-in 1s cubic-bezier(.2, .8, .2, 1) calc(var(--i) * 22ms) both;
}
/* sortie : les lettres s'envolent vers le haut, plus vite */
.v-leave-active .ch {
  animation: ch-out .5s cubic-bezier(.6, 0, .8, .4) calc(var(--i) * 8ms) both;
}
@keyframes ch-in {
  from { opacity: 0; transform: translate3d(0, .7em, 0) rotate(8deg) scale(.6); }
  60% { opacity: 1; }
}
@keyframes ch-out {
  to { opacity: 0; transform: translate3d(0, -.6em, 0) rotate(-6deg) scale(.8); }
}

.meta {
  margin-top: calc(var(--spacing) * 18);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: calc(var(--spacing) * 12);
  font-size: calc(var(--spacing) * 11);
  letter-spacing: .12em;
  font-variant-numeric: tabular-nums;
}
.bar {
  position: relative;
  width: calc(var(--spacing) * 64);
  height: 1px;
  background: rgb(255 255 255 / .2);
  overflow: hidden;
}
.fill {
  position: absolute;
  inset: 0;
  background: #fff;
  transform-origin: left;
  animation: fill var(--cycle) linear both;
}
@keyframes fill { from { transform: scaleX(0); } }
html.is-loading .fill, html.is-loading .ch { animation-play-state: paused; }

@media (max-width: 767px) {
  .tagline { width: calc(var(--spacing) * 330); }
  .line { font-size: calc(var(--spacing) * 14); }
  .meta { margin-top: calc(var(--spacing) * 14); font-size: calc(var(--spacing) * 10); }
}
@media (prefers-reduced-motion: reduce) {
  .v-enter-active .ch, .v-leave-active .ch, .fill { animation: none; }
}
</style>
