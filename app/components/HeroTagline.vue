<template>
  <!-- Phrase sous le logo : 4 phrases qui se succèdent (toutes les 15 s), lettre par lettre -->
  <div class="tagline" :style="{ '--cycle': CYCLE + 'ms' }">
    <p class="sr-only">{{ phrases[index].join(' ') }}</p>
    <Transition :duration="{ enter: enterMs, leave: leaveMs }" mode="out-in">
      <!-- toujours deux lignes -->
      <p :key="lang + index" class="line" aria-hidden="true">
        <span v-for="(row, ri) in rows" :key="ri" class="row"><span v-for="c in row" :key="c.i" class="ch" :style="{ '--i': c.i, '--j': c.j, '--x': `${c.x}em`, '--y': `${c.y}em`, '--r': `${c.rotation}deg` }">{{ c.c }}</span></span>
      </p>
    </Transition>
    <!-- progression jusqu'à la phrase suivante + numéro -->
    <div class="meta" aria-hidden="true">
      <span class="num">{{ String(index + 1).padStart(2, '0') }}</span>
      <span class="bar"><span :key="index" class="fill" /></span>
      <span class="num opacity-50">{{ String(phrases.length).padStart(2, '0') }}</span>
    </div>
    <!-- Appel à l'action : discussion WhatsApp avec un message déjà écrit -->
    <a :href="whatsapp" target="_blank" rel="noopener" class="talk">
      <span>{{ t.talk }}</span>
      <span class="arrow" aria-hidden="true">→</span>
    </a>
  </div>
</template>

<script setup>
// Chaque phrase tient sur deux lignes (30 caractères max par ligne, sinon débordement sur mobile)
const PHRASES = {
  fr: [
    ['Votre marque mérite', 'd’être vue depuis l’espace'],
    ['Premier studio d’Afrique', 'à viser au-delà des étoiles'],
    ['Des sites qui captivent', 'des clients qui reviennent'],
    ['Un design pensé au pixel', 'pour faire décoller vos ventes'],
  ],
  en: [
    ['Your brand deserves', 'to be seen from space'],
    ['Africa’s first studio', 'aiming beyond the stars'],
    ['Websites that captivate', 'clients who keep coming back'],
    ['Pixel-perfect design', 'built to launch your sales'],
  ],
}
const CYCLE = 15_000 // durée d'une phrase
const STAGGER = 22 // décalage entre deux lettres (ms)

const index = ref(0)
const { lang, t } = useLang()
const { contactPhone } = useRuntimeConfig().public
const whatsapp = computed(() => `https://wa.me/${contactPhone.replace(/\D/g, '')}?text=${encodeURIComponent(t.value.talkMessage)}`)
const phrases = computed(() => PHRASES[lang.value])
const preloading = useState('preloading', () => false)

// découpe en lettres, avec un numéro par lettre pour le décalage
const rows = computed(() => {
  let i = 0
  return phrases.value[index.value].map(line => [...line].map((c, j) => {
    const order = i++
    return {
      c: c === ' ' ? '\u00a0' : c,
      i: order,
      j,
      x: (((order * 17) % 11) - 5) * 0.12,
      y: (((order * 29) % 9) - 4) * 0.14,
      rotation: ((order * 13) % 31) - 15,
    }
  }))
})
const count = computed(() => rows.value.reduce((n, r) => n + r.length, 0))
const enterMs = computed(() => 1100 + count.value * STAGGER)
const leaveMs = computed(() => 500 + count.value * 8)

let timer = 0
function next() {
  index.value = (index.value + 1) % phrases.value.length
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

/* entrée : chaque lettre rejoint sa place, l'une après l'autre */
.v-enter-active .ch {
  animation: ch-in 1s cubic-bezier(.2, .8, .2, 1) calc(var(--i) * 22ms) both;
}
/* sortie : les lettres s'envolent vers le haut, plus vite */
.v-leave-active .ch {
  animation: ch-out .5s cubic-bezier(.6, 0, .8, .4) calc(var(--i) * 8ms) both;
}
@keyframes ch-in {
  from {
    opacity: 0;
    transform: translate3d(var(--x), var(--y), 0) rotate(var(--r)) scale(.55);
  }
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

/* bouton « Parlons-en / Let's talk » */
.talk {
  pointer-events: auto;
  margin-top: calc(var(--spacing) * 26);
  display: inline-flex;
  align-items: center;
  gap: .9em;
  padding: 1em 1.9em;
  border: 1px solid rgb(255 255 255 / .35);
  border-radius: 999px;
  font-family: 'Orbitron', var(--font-sans);
  font-weight: 700;
  font-size: calc(var(--spacing) * 13);
  letter-spacing: .14em;
  text-transform: uppercase;
  background: rgb(0 0 0 / .35);
  backdrop-filter: blur(6px);
  transition: background-color .35s, color .35s, border-color .35s, box-shadow .35s;
}
.talk .arrow { transition: transform .35s cubic-bezier(.2, .7, .2, 1); }
.talk:hover { background: #fff; color: #000; border-color: #fff; box-shadow: 0 0 2.2em rgb(255 255 255 / .25); }
.talk:hover .arrow { transform: translateX(.35em); }

@media (max-width: 767px) {
  .talk { margin-top: calc(var(--spacing) * 20); font-size: calc(var(--spacing) * 11); }
  .tagline { width: calc(var(--spacing) * 330); }
  .line { font-size: calc(var(--spacing) * 14); }
  .meta { margin-top: calc(var(--spacing) * 14); font-size: calc(var(--spacing) * 10); }
}
@media (prefers-reduced-motion: reduce) {
  .v-enter-active .ch, .v-leave-active .ch, .fill { animation: none; }
}
</style>
