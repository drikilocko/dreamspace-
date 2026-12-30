<template>
  <div>
    <SiteHeader />
    <NuxtPage />
    <SiteFooter v-if="!isProject" />
  </div>
</template>

<script setup>
import { restoreLang } from '~/composables/useLang'
import { siteJsonLd } from '~/composables/useSeo'
const config = useRuntimeConfig().public
const { siteName } = config
const route = useRoute()
const isProject = computed(() => route.path.startsWith('/projects/'))

// langue (FR / EN) : choix enregistré, et attribut lang de la page
// Les pages générées (celles que lit Google) sont en anglais ; le français s'affiche dans le navigateur.
const { lang } = useLang()
onMounted(() => restoreLang(lang))
useHead({ htmlAttrs: { lang } })

// --- Référencement commun à toutes les pages ---
const base = String(config.siteUrl || 'https://www.dreamyyspace.com').replace(/\/+$/, '')
// adresse canonique : domaine complet + chemin, sans « / » final ni paramètres
const canonical = computed(() => `${base}${route.path === '/' ? '/' : route.path.replace(/\/+$/, '')}`)
const defaultTitle = computed(() => `${siteName} · ${lang.value === 'en' ? 'Corporate web design studio' : 'Studio de design web corporate'}`)
const defaultDescription = computed(() => (lang.value === 'en'
  ? 'Dreamspace designs and builds corporate websites for companies and institutions: strategy, design, development, in English and French.'
  : 'Dreamspace conçoit et réalise des sites corporate pour les entreprises et les institutions : stratégie, design, développement, en français et en anglais.'))
const ogImage = `${base}/og-image.png`

useHead({
  // « Titre de la page · Dreamspace » (un titre qui contient déjà le nom est gardé tel quel)
  titleTemplate: t => (!t ? defaultTitle.value : t.includes(siteName) ? t : `${t} · ${siteName}`),
  link: [{ rel: 'canonical', href: canonical }],
  script: [{ type: 'application/ld+json', key: 'ld-site', innerHTML: JSON.stringify(siteJsonLd(config, base)) }],
})

// valeurs par défaut : chaque page peut les remplacer avec son propre useSeoMeta
useSeoMeta({
  description: defaultDescription,
  ogSiteName: siteName,
  ogType: 'website',
  ogUrl: canonical,
  ogTitle: defaultTitle,
  ogDescription: defaultDescription,
  ogLocale: () => (lang.value === 'en' ? 'en_US' : 'fr_FR'),
  ogLocaleAlternate: () => (lang.value === 'en' ? 'fr_FR' : 'en_US'),
  ogImage,
  ogImageAlt: `${siteName}, corporate web design studio`,
  twitterCard: 'summary_large_image',
})
</script>
