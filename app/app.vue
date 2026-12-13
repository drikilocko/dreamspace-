<template>
  <div>
    <Preloader />
    <SiteHeader />
    <ClientOnly>
      <LazySlider
        :projects="projects"
        :active-index="activeIndex"
        :anchor="isHome ? anchor : 0"
        :enabled="isHome"
        @change="i => (sliderIndex = i)"
        @progress="p => (sliderProgress = p)"
        @open="openProject"
      />
    </ClientOnly>
    <HomeScene :active="isHome" />
    <NuxtPage />
  </div>
</template>

<script setup>
import { carouselAnchor } from '~/composables/useConfig'
import { restoreLang } from '~/composables/useLang'
const { siteName } = useRuntimeConfig().public
const { projects } = useProjects()
const { activeIndex } = useActiveProject()
const route = useRoute()
const isHome = computed(() => route.path === '/')
// position du carrousel (différente sur téléphone), recalculée au redimensionnement
const anchor = ref(carouselAnchor())
const onResize = () => (anchor.value = carouselAnchor())
onMounted(() => { onResize(); window.addEventListener('resize', onResize) })

// langue (FR / EN) : choix enregistré, et attribut lang de la page
const { lang } = useLang()
onMounted(() => restoreLang(lang))
useHead({ htmlAttrs: { lang } })
onBeforeUnmount(() => window.removeEventListener('resize', onResize))
const sliderIndex = useState('sliderIndex', () => 0)
const sliderProgress = useState('sliderProgress', () => 0)

// Ouvrir un projet : l'accueil se cale en douceur sur le carrousel (sous le pop-up), puis n'en bouge plus
function openProject(slug) {
  const y = Math.round(carouselAnchor() * window.innerHeight)
  if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: 'smooth' })
  navigateTo(`/projects/${slug}`)
}

useHead({ titleTemplate: t => t || `${siteName} - Portfolio` })
</script>
