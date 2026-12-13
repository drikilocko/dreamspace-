<template>
  <article v-if="project" ref="popup" class="popup fixed inset-0 z-[25] overflow-x-hidden overflow-y-auto overscroll-contain" @scroll.passive="onPopupScroll">
    <!-- Pop-up : défile dans son propre conteneur, la page d'accueil dessous ne bouge pas -->
    <!-- Bouton retour, toujours visible -->
    <NuxtLink
      to="/"
      @click.prevent="goBack"
      class="fixed top-[calc(var(--spacing)*72)] left-36 z-30 flex items-center gap-8 rounded-full border border-tc/25 bg-bc/50 px-20 py-10 text-[calc(var(--spacing)*13)] uppercase tracking-[0.15em] backdrop-blur-md transition-colors hover:bg-tc hover:text-bc max-md:top-[calc(var(--spacing)*62)] max-md:left-16 max-md:px-14 max-md:py-8 max-md:text-[calc(var(--spacing)*11)]"
      :aria-label="t.backLabel"
    >
      <span aria-hidden="true">←</span> {{ t.back }}
    </NuxtLink>

    <!-- Le héros est rendu par le slider WebGL en arrière-plan -->
    <section class="relative flex h-svh flex-col justify-end px-40 pb-48 max-md:px-20 max-md:pb-32">
      <div class="absolute inset-x-0 top-0 h-[calc(var(--spacing)*140)] bg-gradient-to-b from-bc to-transparent max-md:h-[calc(var(--spacing)*110)]" />
      <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bc/70 to-transparent" />
      <div class="relative flex items-end justify-between gap-24 max-md:flex-col max-md:items-start">
        <p class="text-[calc(var(--spacing)*13)] uppercase tracking-[0.2em] opacity-70 max-md:text-[calc(var(--spacing)*11)]">
          {{ project.category }} · {{ project.year }}
        </p>
        <LiveLink v-if="project.url" :url="project.url" class="text-[calc(var(--spacing)*22)] max-md:text-[calc(var(--spacing)*17)]" />
      </div>
    </section>

    <section class="relative bg-bc px-40 py-120 max-md:px-20 max-md:py-64">
      <h1 class="mb-100 text-[calc(var(--spacing)*120)] leading-[0.9] font-light tracking-[-0.035em] max-md:mb-48 max-md:text-[calc(var(--spacing)*48)]">
        {{ project.title }}
      </h1>
      <!-- Photos du site, en carrousel infini : sous le titre, avant les informations -->
      <ProjectGallery v-if="project.gallery?.length" :images="project.gallery" :title="project.title" class="mb-100 max-md:mb-56" />

      <div class="grid grid-cols-12 gap-x-24 gap-y-48 max-md:grid-cols-1">
        <dl class="col-span-4 space-y-28 text-[calc(var(--spacing)*14)] max-md:col-span-1 max-md:text-[calc(var(--spacing)*13)]">
          <div>
            <dt class="mb-6 uppercase tracking-[0.2em] opacity-40">{{ t.role }}</dt>
            <dd>{{ project.role }}</dd>
          </div>
          <div>
            <dt class="mb-6 uppercase tracking-[0.2em] opacity-40">{{ t.year }}</dt>
            <dd>{{ project.year }}</dd>
          </div>
          <div>
            <dt class="mb-6 uppercase tracking-[0.2em] opacity-40">{{ t.category }}</dt>
            <dd>{{ project.category }}</dd>
          </div>
          <div v-if="project.url">
            <dt class="mb-6 uppercase tracking-[0.2em] opacity-40">{{ t.site }}</dt>
            <dd><LiveLink :url="project.url" /></dd>
          </div>
        </dl>
        <div class="col-span-7 col-start-6 max-md:col-span-1 max-md:col-start-1">
          <p class="text-[calc(var(--spacing)*34)] leading-[1.25] font-light max-md:text-[calc(var(--spacing)*22)]">
            {{ project.summary }}
          </p>
          <p class="mt-40 text-[calc(var(--spacing)*17)] leading-[1.6] opacity-70 max-md:text-[calc(var(--spacing)*15)]">
            {{ project.description }}
          </p>
        </div>
      </div>

      <div class="mt-160 flex items-end justify-between border-t border-tc/15 pt-40 max-md:mt-80 max-md:flex-col max-md:items-start max-md:gap-24">
        <NuxtLink to="/" class="text-[calc(var(--spacing)*13)] uppercase tracking-[0.15em] opacity-70 transition-opacity hover:opacity-100">
          {{ t.allProjects }}
        </NuxtLink>
        <NuxtLink v-if="next" :to="`/projects/${next.slug}`" class="group text-right max-md:text-left">
          <span class="block text-[calc(var(--spacing)*12)] uppercase tracking-[0.2em] opacity-40">{{ t.nextProject }}</span>
          <span class="block text-[calc(var(--spacing)*64)] leading-none font-light tracking-[-0.02em] transition-opacity group-hover:opacity-60 max-md:text-[calc(var(--spacing)*36)]">
            {{ next.title }}
          </span>
        </NuxtLink>
      </div>
    </section>
  </article>
</template>

<script setup>
import { projectShareImage, projectSummary } from '~/composables/useSeo'
import { popupScroll } from '~/composables/popupScroll'
import { carouselAnchor } from '~/composables/useConfig'
import { localize } from '~/composables/useLang'
import 'lenis/dist/lenis.css'

const { siteName } = useRuntimeConfig().public
const { projects } = useProjects()
const { activeProject: rawProject, activeIndex } = useActiveProject()
// textes et projet dans la langue choisie (FR / EN)
const { lang, t } = useLang()
const project = computed(() => localize(rawProject.value, lang.value))

// Retour : on remonte d'abord en douceur jusqu'à l'image du projet (dans le pop-up),
// puis on revient à l'accueil, resté calé sur le carrousel : la carte s'y referme.
const popup = useTemplateRef('popup')
function onPopupScroll() { popupScroll.y = popup.value?.scrollTop || 0 }
let leaving = false
async function goBack() {
  if (leaving) return
  leaving = true
  try {
    const el = popup.value
    if (el && el.scrollTop > 4) {
      if (lenis) lenis.scrollTo(0, { duration: 0.8 })
      else el.scrollTo({ top: 0, behavior: 'smooth' })
      const t0 = performance.now()
      await new Promise(done => {
        const wait = () => (el.scrollTop <= 2 || performance.now() - t0 > 1000 ? done() : requestAnimationFrame(wait))
        wait()
      })
    }
    await navigateTo('/')
  } finally { leaving = false } // jamais bloqué, même si la navigation échoue
}
// Défilement doux (Lenis) dans le pop-up, sur ordinateur seulement : au doigt, le défilement natif reste.
// Les gestes horizontaux (carrousel photo) restent natifs.
let lenis = null
onMounted(async () => {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { default: Lenis } = await import('lenis')
  if (!popup.value) return
  lenis = new Lenis({
    wrapper: popup.value,
    content: popup.value,
    autoRaf: true,
    lerp: 0.09,
    wheelMultiplier: 1,
    virtualScroll: ({ deltaX, deltaY }) => Math.abs(deltaY) >= Math.abs(deltaX),
  })
})
onBeforeUnmount(() => { lenis?.destroy(); lenis = null })
onMounted(() => {
  popupScroll.y = 0
  // arrivée directe sur un projet : on cale l'accueil (caché dessous) sur le carrousel pour le retour
  const y = Math.round(carouselAnchor() * window.innerHeight)
  if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y)
})
// Échap ferme aussi le pop-up
const onKey = e => { if (e.key === 'Escape') goBack() }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { popupScroll.y = 0; window.removeEventListener('keydown', onKey) })

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Projet introuvable', fatal: true })
}

const next = computed(() => {
  const list = projects.value
  return list.length > 1 ? list[(activeIndex.value + 1) % list.length] : null
})

useSeoMeta({
  title: () => project.value && `${siteName} - ${project.value.title}`,
  description: () => projectSummary(project.value),
  ogImage: () => projectShareImage(project.value),
})
</script>
