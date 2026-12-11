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
</script>

<style scoped>
/* remonte par-dessus le bas de la section 1 (= CAROUSEL_PEEK / CAROUSEL_PEEK_MOBILE de useConfig.js) */
.carousel-section { margin-top: -30svh; }
@media (max-width: 767px) { .carousel-section { margin-top: -48svh; } }
</style>
