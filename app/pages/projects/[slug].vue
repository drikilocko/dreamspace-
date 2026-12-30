<template>
  <article v-if="project" ref="popup" data-lenis-prevent class="popup fixed inset-0 z-[25] overflow-x-hidden overflow-y-auto overscroll-contain" @scroll.passive="onPopupScroll">
    <!-- Pop-up : défile dans son propre conteneur, la page d'accueil dessous ne bouge pas -->
    <!-- Bouton retour, toujours visible -->
    <NuxtLink
      to="/projects"
      @click.prevent="goBack"
      class="fixed top-[calc(var(--spacing)*72)] left-36 z-30 flex items-center gap-8 rounded-full border border-tc/25 bg-bc/50 px-20 py-10 text-[calc(var(--spacing)*13)] uppercase tracking-[0.15em] backdrop-blur-md max-md:backdrop-blur-none max-md:bg-bc/90 transition-colors hover:bg-tc hover:text-bc max-md:top-[calc(var(--spacing)*62)] max-md:left-16 max-md:px-14 max-md:py-8 max-md:text-[calc(var(--spacing)*11)]"
      :aria-label="t.backLabel"
    >
      <span aria-hidden="true">←</span> {{ t.back }}
    </NuxtLink>

    <!-- Héros : l'image de la carte cliquée s'agrandit jusqu'ici (View Transitions), puis parallaxe au défilement -->
    <section class="hero relative flex h-svh flex-col justify-end overflow-hidden px-40 pb-48 text-white max-md:px-20 max-md:pb-32">
      <img ref="heroImg" :src="project.image" :alt="heroAlt" width="1440" height="870" fetchpriority="high" decoding="sync" class="hero-img absolute inset-0 h-full w-full object-cover" :style="{ viewTransitionName: `case-${project.slug}` }" />
      <div class="absolute inset-x-0 top-0 h-[calc(var(--spacing)*160)] bg-gradient-to-b from-black/45 to-transparent max-md:h-[calc(var(--spacing)*120)]" />
      <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
      <div class="relative flex items-end justify-between gap-24 max-md:flex-col max-md:items-start">
        <p class="text-[calc(var(--spacing)*13)] uppercase tracking-[0.2em] opacity-90 max-md:text-[calc(var(--spacing)*11)]">
          {{ project.category }} · {{ project.year }}
        </p>
      </div>
    </section>

    <section class="relative bg-bc px-40 py-120 max-md:px-20 max-md:py-64">
      <h1 class="mb-100 text-[calc(var(--spacing)*120)] leading-[0.9] font-serif font-semibold tracking-[-0.05em] max-md:mb-48 max-md:text-[calc(var(--spacing)*48)]">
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
          <div v-if="sector">
            <dt class="mb-6 uppercase tracking-[0.2em] opacity-40">{{ t.sector }}</dt>
            <dd><NuxtLink :to="`/expertises/${sector.slug}`" class="underline decoration-1 underline-offset-[0.25em] hover:text-accent">{{ tr(sector.title) }}</NuxtLink></dd>
          </div>
        </dl>
        <div class="col-span-7 col-start-6 max-md:col-span-1 max-md:col-start-1">
          <p class="text-[calc(var(--spacing)*34)] leading-[1.35] max-md:text-[calc(var(--spacing)*22)]">
            {{ project.summary }}
          </p>
          <p class="mt-40 text-[calc(var(--spacing)*17)] leading-[1.6] opacity-70 max-md:text-[calc(var(--spacing)*15)]">
            {{ project.description }}
          </p>
          <!-- Résultats chiffrés : ajoute un champ results: [{ value: '+40 %', label: { fr, en } }] au projet -->
          <dl v-if="project.results?.length" class="results mt-56 grid grid-cols-3 gap-24 border-t border-tc/15 pt-32 max-md:grid-cols-1">
            <div v-for="(r, i) in project.results" :key="i">
              <dt class="font-serif text-[calc(var(--spacing)*44)] leading-none text-accent max-md:text-[calc(var(--spacing)*32)]">{{ r.value }}</dt>
              <dd class="mt-8 text-[calc(var(--spacing)*14)] opacity-70">{{ tr(r.label) }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Appel à l'action -->
      <div class="cta-box mt-120 flex items-end justify-between gap-32 rounded-[16px] p-56 max-md:mt-64 max-md:flex-col max-md:items-start max-md:p-28">
        <div>
          <p class="font-serif text-[calc(var(--spacing)*44)] leading-[1.05] font-semibold tracking-[-0.03em] max-md:text-[calc(var(--spacing)*28)]">{{ t.similar }}</p>
          <p class="mt-12 text-[calc(var(--spacing)*16)] opacity-70 max-md:text-[calc(var(--spacing)*14)]">{{ t.similarText }}</p>
        </div>
        <NuxtLink to="/contact" class="btn btn-primary">{{ t.book }} <span class="arrow">→</span></NuxtLink>
      </div>

      <div class="mt-120 flex items-end justify-between border-t border-tc/15 pt-40 max-md:mt-64 max-md:flex-col max-md:items-start max-md:gap-24">
        <NuxtLink to="/projects" class="text-[calc(var(--spacing)*13)] uppercase tracking-[0.15em] opacity-70 transition-opacity hover:opacity-100">
          {{ t.allProjects }}
        </NuxtLink>
        <NuxtLink v-if="next" :to="`/projects/${next.slug}`" class="group text-right max-md:text-left">
          <span class="block text-[calc(var(--spacing)*12)] uppercase tracking-[0.2em] opacity-40">{{ t.nextProject }}</span>
          <span class="block text-[calc(var(--spacing)*64)] leading-none font-serif font-semibold tracking-[-0.04em] transition-opacity group-hover:opacity-60 max-md:text-[calc(var(--spacing)*36)]">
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
import { localize } from '~/composables/useLang'
import { sectorOf } from '~/composables/useProjects'
import 'lenis/dist/lenis.css'

const { siteName, siteUrl } = useRuntimeConfig().public
const { projects } = useProjects()
const { activeProject: rawProject, activeIndex } = useActiveProject()
// textes et projet dans la langue choisie (FR / EN)
const { lang, t, tr } = useLang()
const project = computed(() => localize(rawProject.value, lang.value))
const sector = computed(() => rawProject.value && sectorOf(rawProject.value.slug))

// Retour : on remonte d'abord en douceur jusqu'à l'image du projet (dans le pop-up),
// puis on revient à la page d'où l'on vient : l'image se referme dans sa carte.
const popup = useTemplateRef('popup')
// parallaxe : on écrit directement le style de l'image (pas de re-rendu Vue à chaque image du défilement)
const heroImg = useTemplateRef('heroImg')
let lastShift = -1
function onPopupScroll() {
  popupScroll.y = popup.value?.scrollTop || 0
  const s = Math.round(Math.min(popupScroll.y, window.innerHeight) * 0.35)
  if (s !== lastShift && heroImg.value) { lastShift = s; heroImg.value.style.transform = `translate3d(0, ${s}px, 0)` }
}
// la carte de ce projet ne rejouera pas son apparition au retour
const lastProject = useState('lastProject', () => '')
watch(() => rawProject.value?.slug, s => { if (s) lastProject.value = s }, { immediate: true })
const router = useRouter()
let leaving = false
async function goBack() {
  if (leaving) return
  leaving = true
  try {
    const el = popup.value
    // loin dans la page : retour immédiat en fondu (sans attendre de remonter)
    if (el && el.scrollTop > window.innerHeight) {
      if (heroImg.value) heroImg.value.style.viewTransitionName = 'none'
    } else if (el && el.scrollTop > 4) {
      if (lenis) lenis.scrollTo(0, { duration: 0.8 })
      else el.scrollTo({ top: 0, behavior: 'smooth' })
      const t0 = performance.now()
      await new Promise(done => {
        const wait = () => (el.scrollTop <= 2 || performance.now() - t0 > 1000 ? done() : requestAnimationFrame(wait))
        wait()
      })
    }
    if (window.history.state?.back) router.back()
    else await navigateTo('/projects')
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
onMounted(() => { popupScroll.y = 0 })
// Échap ferme aussi le pop-up
const onKey = e => { if (e.key === 'Escape') goBack() }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { popupScroll.y = 0; window.removeEventListener('keydown', onKey) })

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const next = computed(() => {
  const list = projects.value
  return list.length > 1 ? list[(activeIndex.value + 1) % list.length] : null
})

// Référencement : titre, description et image de partage propres à chaque projet (FR / EN)
const seoTitle = computed(() => project.value && `${project.value.title} – ${project.value.category}`)
const seoDescription = computed(() => {
  const p = project.value
  if (!p) return projectSummary(p)
  const by = lang.value === 'fr' ? 'conçu et développé par' : 'designed and built by'
  return `${p.title} (${p.category}), ${by} ${siteName}. ${p.description}`
})
const shareImage = computed(() => projectShareImage(project.value, siteUrl))
const heroAlt = computed(() => project.value && (lang.value === 'fr' ? `Site ${project.value.title} – page d’accueil` : `${project.value.title} website – home page`))
useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'article',
  ogImage: shareImage,
  ogImageAlt: heroAlt,
  twitterCard: 'summary_large_image',
  twitterImage: shareImage,
})
// Données structurées : l'œuvre (le site réalisé) et son auteur
useHead({
  script: [{
    key: 'ld-project',
    type: 'application/ld+json',
    innerHTML: computed(() => {
      const p = project.value
      if (!p) return ''
      return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: p.title,
        headline: seoTitle.value,
        description: seoDescription.value,
        genre: p.category,
        image: shareImage.value,
        url: `${siteUrl}/projects/${p.slug}`,
        dateCreated: p.year,
        inLanguage: lang.value,
        ...(p.url ? { sameAs: p.url } : {}),
        creator: { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: siteName, url: siteUrl },
      })
    }),
  }],
})
</script>

<style scoped>
.popup { background: var(--bc); }
.hero-img { will-change: transform; }
.cta-box { background: var(--accent-soft); }
</style>
