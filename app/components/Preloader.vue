<template>
  <!-- Préchargeur : une fine ligne blanche se trace au centre ; quand tout est prêt,
       l'écran s'ouvre en deux (moitié haute vers le haut, moitié basse vers le bas). -->
  <div v-if="!gone" class="preloader" :class="{ ready, open }" aria-hidden="true">
    <div class="half top" />
    <div ref="bottom" class="half bottom" />
    <div class="line"><span /></div>
  </div>
</template>

<script setup>
const MIN_TIME = 450 // durée minimale (ms) : la ligne a le temps d'être vue
const MAX_WAIT = 3500 // on n'attend jamais plus longtemps, même si un fichier traîne
const FILL = 470 // la ligne finit de se tracer puis s'étire sur toute la largeur
const OPEN = 1400 // ouverture du rideau

const loading = useState('preloading', () => true)
const ready = ref(false)
const open = ref(false)
const gone = ref(false)
const bottom = ref(null)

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
  // retiré à la fin de l'ouverture (avec une sécurité si l'évènement ne vient pas)
  const remove = () => (gone.value = true)
  bottom.value?.addEventListener('transitionend', e => e.propertyName === 'transform' && remove())
  setTimeout(remove, OPEN * 3)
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

/* Les deux moitiés du rideau : un léger dégradé et un bord lumineux pour qu'on voie bien la séparation */
.half {
  position: absolute;
  left: 0;
  right: 0;
  height: 50.2%;
  transition: transform 1.4s cubic-bezier(.83, 0, .17, 1);
  will-change: transform;
}
.top { top: 0; background: linear-gradient(to bottom, #050505 0%, #0b0b0b 70%, #161616 100%); }
.bottom { bottom: 0; background: linear-gradient(to top, #050505 0%, #0b0b0b 70%, #161616 100%); }
/* bord du rideau : un filet blanc avec un halo, qui prend le relais de la ligne au moment de l'ouverture */
.half::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: #fff;
  box-shadow: 0 0 18px 2px rgba(255, 255, 255, .45), 0 0 60px 6px rgba(160, 200, 255, .18);
  opacity: 0;
  transition: opacity 0.6s ease 0.8s;
}
.top::after { bottom: 0; }
.bottom::after { top: 0; }
.open .half::after { opacity: 1; animation: pl-edge 1.4s ease forwards; }
.open .top { transform: translate3d(0, -101%, 0); }
.open .bottom { transform: translate3d(0, 101%, 0); }

/* La ligne du centre */
.line {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(36vw, 420px);
  height: 1px;
  translate: -50% -50%;
  transition: width 0.38s cubic-bezier(.65, 0, .35, 1) 0.08s;
}
.line span {
  position: absolute;
  inset: 0;
  background: #fff;
  box-shadow: 0 0 10px rgba(255, 255, 255, .35);
  transform-origin: left center;
  /* tracé rapide jusqu'à ~85 %, puis on attend la fin du chargement */
  animation: pl-grow 0.9s cubic-bezier(.2, .7, .2, 1) forwards;
}
/* prêt : la ligne se termine puis s'étire d'un bord à l'autre de l'écran */
.ready .line { width: 100vw; }
.ready .line span { animation: none; transform: scaleX(1); transition: transform 0.12s ease-out; }
/* ouverture : la ligne se dédouble sur les bords des deux moitiés */
.open .line { opacity: 0; transition: none; }

@keyframes pl-grow {
  from { transform: scaleX(0); }
  to { transform: scaleX(0.85); }
}
/* le bord lumineux s'éteint pendant que le rideau s'écarte */
@keyframes pl-edge {
  0%, 35% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes pl-fallback { to { visibility: hidden; } }

@media (prefers-reduced-motion: reduce) {
  .half { transition-duration: 0.4s; }
}
</style>
