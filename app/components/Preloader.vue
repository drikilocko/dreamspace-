<template>
  <!-- Préchargeur : une fine ligne blanche se trace au centre ; quand tout est prêt,
       l'écran s'ouvre en deux (moitié haute vers le haut, moitié basse vers le bas). -->
  <div v-if="!gone" class="preloader" :class="{ ready, open }" aria-hidden="true">
    <div class="half top" />
    <div class="half bottom" />
    <div class="line"><span /></div>
  </div>
</template>

<script setup>
const MIN_TIME = 450 // durée minimale (ms) : la ligne a le temps d'être vue
const MAX_WAIT = 3500 // on n'attend jamais plus longtemps, même si un fichier traîne
const FILL = 220 // fin du tracé de la ligne
const OPEN = 900 // ouverture de l'écran

const loading = useState('preloading', () => true)
const ready = ref(false)
const open = ref(false)
const gone = ref(false)

// pendant le chargement, les apparitions de la section 1 sont en pause (voir main.css)
useHead({ htmlAttrs: { class: computed(() => (loading.value ? 'is-loading' : '')) } })

onMounted(async () => {
  const t0 = performance.now()
  const loaded = document.readyState === 'complete' ? null : new Promise(r => window.addEventListener('load', r, { once: true }))
  await Promise.race([
    Promise.all([loaded, document.fonts?.ready]),
    new Promise(r => setTimeout(r, MAX_WAIT)),
  ])
  const wait = MIN_TIME - (performance.now() - t0)
  if (wait > 0) await new Promise(r => setTimeout(r, wait))

  ready.value = true // la ligne finit de se tracer
  await new Promise(r => setTimeout(r, FILL))
  open.value = true // l'écran s'ouvre
  loading.value = false // les éléments de la section 1 apparaissent pendant l'ouverture
  setTimeout(() => (gone.value = true), OPEN + 50)
})
</script>

<style scoped>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 100;
  pointer-events: none;
  /* filet de sécurité sans JavaScript : disparaît tout seul */
  animation: pl-fallback 0s linear 8s forwards;
}
.half {
  position: absolute;
  left: 0;
  right: 0;
  height: 50.5%;
  background: var(--bc, #080808);
  transition: transform 0.9s cubic-bezier(.76, 0, .24, 1);
  will-change: transform;
}
.top { top: 0; }
.bottom { bottom: 0; }
.open .top { transform: translate3d(0, -100%, 0); }
.open .bottom { transform: translate3d(0, 100%, 0); }

.line {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(36vw, 420px);
  height: 1px;
  translate: -50% -50%;
  overflow: hidden;
  transition: opacity 0.35s ease, width 0.6s cubic-bezier(.76, 0, .24, 1);
}
.line span {
  position: absolute;
  inset: 0;
  background: #fff;
  transform-origin: left center;
  /* tracé rapide jusqu'à ~85 %, puis on attend la fin du chargement */
  animation: pl-grow 0.9s cubic-bezier(.2, .7, .2, 1) forwards;
}
.ready .line span { animation: none; transform: scaleX(1); transition: transform 0.22s ease-out; }
.open .line { opacity: 0; width: 100vw; }

@keyframes pl-grow {
  from { transform: scaleX(0); }
  to { transform: scaleX(0.85); }
}
@keyframes pl-fallback { to { visibility: hidden; } }

@media (prefers-reduced-motion: reduce) {
  .half { transition-duration: 0.3s; }
}
</style>
