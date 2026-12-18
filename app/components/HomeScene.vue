<template>
  <!-- Toujours monté (même sur une page projet) : le défilement de l'accueil ne bouge jamais.
       Sur une page projet, il s'efface en fondu sous le pop-up. -->
  <main class="home-scene pointer-events-none relative z-10 transition-opacity duration-500" :class="{ 'opacity-0': !active }" :aria-hidden="!active">
    <h1 class="sr-only">{{ siteName }} - Projets</h1>

    <!-- Section 1 : logo, lune, planètes et météorite -->
    <SpaceHero />

    <!-- Astronaute et soucoupe : volent au-dessus de toute la page -->
    <ClientOnly><SpaceFriends :active="active" /></ClientOnly>

    <!-- Section du carrousel : le slider WebGL est dessiné derrière -->
    <section class="carousel-section pointer-events-none relative h-svh">
      <div ref="finalScene" class="final-scene" aria-hidden="true">
        <img
          src="/images/final-scene.png"
          alt=""
          width="1242"
          height="800"
          loading="lazy"
          decoding="async"
        />
      </div>
      <nav class="sr-only">
        <NuxtLink v-for="p in projects" :key="p.slug" :to="`/projects/${p.slug}`">{{ p.title }}</NuxtLink>
      </nav>

      <!-- Arc de progression -->
      <svg
        class="absolute bottom-24 left-1/2 w-100 -translate-x-1/2 overflow-visible max-md:bottom-28 max-md:w-80"
        viewBox="0 0 100 14"
        fill="none"
        aria-hidden="true"
      >
        <path :d="arc" stroke="currentColor" stroke-opacity="0.28" stroke-width="1" vector-effect="non-scaling-stroke" />
        <path
          :d="arc"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
          pathLength="100"
          :stroke-dasharray="`${segment} 200`"
          :stroke-dashoffset="-progress * (100 - segment)"
        />
      </svg>
    </section>
  </main>
</template>

<script setup>
defineProps({ active: { type: Boolean, default: true } })
const { siteName } = useRuntimeConfig().public
const { projects } = useProjects()
const progress = useState('sliderProgress', () => 0)
const arc = 'M1 13 Q50 -11 99 13'
const segment = computed(() => Math.max(100 / projects.value.length, 12))

const finalScene = useTemplateRef('finalScene')
let pointerRaf = 0
let cursorPosition = null

function updateFinalScene() {
  pointerRaf = 0
  const el = finalScene.value
  if (!el) return

  const { x, y } = cursorPosition || { x: 0, y: 0 }
  el.style.setProperty('--tilt-x', `${(-y * 1.2).toFixed(2)}deg`)
  el.style.setProperty('--tilt-y', `${(x * 1.5).toFixed(2)}deg`)
  el.style.setProperty('--shift-x', `${(-x * 8).toFixed(1)}px`)
  el.style.setProperty('--shift-y', `${(-y * 5).toFixed(1)}px`)
}

function onPointerMove(event) {
  const el = finalScene.value
  const desktopMouse = matchMedia('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches
  const bounds = el?.getBoundingClientRect()

  if (!desktopMouse || !bounds || event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    cursorPosition = null
  } else {
    cursorPosition = {
      x: (event.clientX - bounds.left) / bounds.width * 2 - 1,
      y: (event.clientY - bounds.top) / bounds.height * 2 - 1,
    }
  }

  if (!pointerRaf) pointerRaf = requestAnimationFrame(updateFinalScene)
}

onMounted(() => window.addEventListener('pointermove', onPointerMove, { passive: true }))
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  cancelAnimationFrame(pointerRaf)
})
</script>

<style scoped>
/* remonte par-dessus le bas de la section 1 (= CAROUSEL_PEEK / CAROUSEL_PEEK_MOBILE de useConfig.js) */
.carousel-section { margin-top: -30svh; }
@media (max-width: 767px) { .carousel-section { margin-top: -48svh; } }
.final-scene {
  position: absolute;
  inset: auto 0 0;
  display: none;
  height: min(72svh, 800px);
  overflow: hidden;
}
.final-scene::before {
  position: absolute;
  z-index: 1;
  inset: 0 0 auto;
  height: 24%;
  background: linear-gradient(to bottom, var(--bc), transparent);
  content: '';
}
.final-scene img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
  transform: perspective(1200px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translate3d(var(--shift-x, 0px), var(--shift-y, 0px), 0) scale(1.04);
  transition: transform 500ms cubic-bezier(.2, .7, .2, 1);
  will-change: transform;
}
@media (min-width: 1024px) { .final-scene { display: block; } }
@media (prefers-reduced-motion: reduce) { .final-scene img { transform: none; transition: none; } }
</style>
