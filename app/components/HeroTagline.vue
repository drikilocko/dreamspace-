<template>
  <!-- Phrase sous le logo : 4 phrases qui se succèdent (toutes les 15 s), lettre par lettre -->
  <div class="tagline" :style="{ '--cycle': CYCLE + 'ms' }">
    <p class="sr-only">{{ PHRASES[index].text.replace(/\*/g, '') }}</p>
    <Transition :duration="{ enter: enterMs, leave: leaveMs }" mode="out-in">
      <p :key="index" class="line" aria-hidden="true"><span>
        <template v-for="(w, wi) in words" :key="wi">
          <span class="word" :class="{ hl: w.hl }"><span v-for="c in w.chars" :key="c.i" class="ch" :style="{ '--i': c.i }">{{ c.c }}</span></span>{{ ' ' }}
        </template>
      </span></p>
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
// Les mots entre *étoiles* sont mis en valeur (dégradé lune → soucoupe)
const PHRASES = [
  { text: 'Le premier studio créatif d’Afrique à mettre vos idées *en orbite.*' },
  { text: 'Vos clients lèvent les yeux : nous dessinons *ce qui brille.*' },
  { text: 'Un dévouement absolu au design, pixel après pixel, *étoile après étoile.*' },
  { text: 'Du rêve au lancement, nous propulsons votre marque *au-delà des étoiles.*' },
]
const CYCLE = 15_000 // durée d'une phrase
const STAGGER = 22 // décalage entre deux lettres (ms)

const index = ref(0)
const preloading = useState('preloading', () => false)

// découpe : mots (insécables) puis lettres, avec un numéro par lettre pour le décalage
const words = computed(() => {
  let i = 0
  let hl = false
  return PHRASES[index.value].text.split(' ').map(raw => {
    const starts = raw.startsWith('*')
    if (starts) hl = true
    const word = { hl, chars: [...raw.replace(/\*/g, '')].map(c => ({ c, i: i++ })) }
    if (raw.endsWith('*') || raw.endsWith('*.')) hl = false
    return word
  })
})
const count = computed(() => words.value.reduce((n, w) => n + w.chars.length, 0))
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
  height: calc(var(--spacing) * 26 * 1.3 * 2); /* 2 lignes réservées : le bloc ne saute pas */
  font-size: calc(var(--spacing) * 26);
  line-height: 1.3;
  font-weight: 300;
  letter-spacing: -0.015em;
  /* texte centré verticalement dans les lignes réservées */
  display: grid;
  place-content: center;
}
.line > span { text-wrap: balance; }
.word { display: inline-block; white-space: nowrap; }
.ch { display: inline-block; will-change: transform, opacity; }
.hl .ch {
  /* dégradé posé sur chaque lettre, étalé sur la largeur du mot */
  background: linear-gradient(100deg, #c3a9f2, #8a72e6 45%, #8fe3ff);
  background-size: 400% 100%;
  background-position: calc(var(--i) * 4%) 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-weight: 400;
}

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
  background: linear-gradient(90deg, #a184d6, #5fd0f5);
  transform-origin: left;
  animation: fill var(--cycle) linear both;
}
@keyframes fill { from { transform: scaleX(0); } }
html.is-loading .fill, html.is-loading .ch { animation-play-state: paused; }

@media (max-width: 767px) {
  .tagline { width: calc(var(--spacing) * 330); }
  .line { font-size: calc(var(--spacing) * 19); height: calc(var(--spacing) * 19 * 1.3 * 3); }
  .meta { margin-top: calc(var(--spacing) * 14); font-size: calc(var(--spacing) * 10); }
}
@media (prefers-reduced-motion: reduce) {
  .v-enter-active .ch, .v-leave-active .ch, .fill { animation: none; }
}
</style>
