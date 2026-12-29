<template>
  <div>
    <SiteHeader />
    <NuxtPage />
    <SiteFooter v-if="!isProject" />
  </div>
</template>

<script setup>
import { restoreLang } from '~/composables/useLang'
const { siteName } = useRuntimeConfig().public
const route = useRoute()
const isProject = computed(() => route.path.startsWith('/projects/'))

// langue (FR / EN) : choix enregistré, et attribut lang de la page
const { lang } = useLang()
onMounted(() => restoreLang(lang))
useHead({ htmlAttrs: { lang } })


useHead({ titleTemplate: t => t || `${siteName} - ${lang.value === 'en' ? 'Corporate digital studio' : 'Studio digital corporate'}` })
</script>
