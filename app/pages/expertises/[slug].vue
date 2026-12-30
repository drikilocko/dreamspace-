<template>
  <div v-if="sector">
    <PageHero :eyebrow="t.nav.expertises" :title="tr(sector.title)" :lead="tr(sector.intro)" />

    <!-- Les sites de ce secteur, présentés un par un -->
    <div v-if="reel.length" class="wrap reel"><Showcase :items="reel" /></div>

    <!-- Enjeux et livrables -->
    <section class="section">
      <div class="wrap two">
        <div v-reveal>
          <p class="eyebrow">{{ c.challenges }}</p>
          <ol class="challenges">
            <li v-for="(x, i) in sector.challenges" :key="i">
              <span class="n">0{{ i + 1 }}</span>
              <span class="lead">{{ tr(x) }}</span>
            </li>
          </ol>
        </div>
        <div v-reveal="0.1" class="box">
          <p class="eyebrow">{{ c.deliverables }}</p>
          <ul class="check-list">
            <li v-for="(x, i) in sector.deliverables" :key="i">{{ tr(x) }}</li>
          </ul>
          <NuxtLink to="/services" class="link-arrow small">{{ c.services }} →</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Questions fréquentes -->
    <section v-if="sector.faq.length" class="section">
      <div class="wrap two">
        <div v-reveal>
          <h2 class="h2 faq-title">{{ c.faq }}</h2>
        </div>
        <div class="faq">
          <details v-for="(f, i) in sector.faq" :key="i" v-reveal="i * 0.06" :open="i === 0">
            <summary class="h3">{{ tr(f.q) }}</summary>
            <p class="muted">{{ tr(f.a) }}</p>
          </details>
        </div>
      </div>
    </section>

    <CtaBand :title="c.ctaTitle" />
  </div>
</template>

<script setup>
import { sectors } from '~/data/site.js'
import { localize } from '~/composables/useLang'
const route = useRoute()
const { siteName, siteUrl } = useRuntimeConfig().public
const { t, tr, lang } = useLang()
const sector = computed(() => sectors.find(s => s.slug === route.params.slug))
const { projects } = useProjects()
// vitrine : une seule réalisation -> ses photos ; plusieurs -> l'image principale de chacune
const reel = computed(() => {
  const list = (sector.value?.cases || []).map(slug => localize(projects.value.find(x => x.slug === slug), lang.value)).filter(Boolean)
  if (list.length === 1) {
    const p = list[0]
    return [p.image, ...(p.gallery || []).slice(0, 4)].map((src, i) => ({
      slug: p.slug, title: i ? `${p.title} · ${i + 1}` : p.title, category: p.category, src,
      alt: lang.value === 'fr' ? `Site ${p.title} – écran ${i + 1}` : `${p.title} website – screen ${i + 1}`,
    }))
  }
  return list.map(p => ({ slug: p.slug, title: p.title, category: p.category, src: p.image }))
})

if (!sector.value) throw createError({ statusCode: 404, statusMessage: 'Secteur introuvable', fatal: true })

const COPY = {
  fr: {
    challenges: 'Vos enjeux',
    deliverables: 'Ce que nous livrons',
    services: 'Voir les services et tarifs',
    faq: 'Questions fréquentes',
    ctaTitle: 'Un projet dans ce secteur ?',
  },
  en: {
    challenges: 'Your challenges',
    deliverables: 'What we deliver',
    services: 'See services and pricing',
    faq: 'Frequently asked questions',
    ctaTitle: 'A project in this sector?',
  },
}
const c = computed(() => COPY[lang.value])

// Référencement : titre et description propres au secteur (FR / EN), données structurées Service + FAQ
const seoTitle = computed(() => sector.value && tr(sector.value.seo?.title || sector.value.title))
const seoDescription = computed(() => sector.value && tr(sector.value.seo?.description || sector.value.intro))
useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
})
const org = { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: siteName, url: siteUrl }
useHead({
  script: computed(() => {
    const s = sector.value
    if (!s) return []
    const url = `${siteUrl}/expertises/${s.slug}`
    const list = [{
      key: 'ld-service',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: seoTitle.value,
        serviceType: seoTitle.value,
        description: seoDescription.value,
        url,
        provider: org,
        areaServed: { '@type': 'Place', name: 'Worldwide' },
      }),
    }]
    if (s.faq.length) {
      list.push({
        key: 'ld-faq',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: s.faq.map(f => ({ '@type': 'Question', name: tr(f.q), acceptedAnswer: { '@type': 'Answer', text: tr(f.a) } })),
        }),
      })
    }
    return list
  }),
})
</script>

<style scoped>
.reel { margin-bottom: clamp(16px, 3vw, 40px); }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
.challenges { list-style: none; margin: 28px 0 0; padding: 0; display: grid; }
.challenges li { display: grid; grid-template-columns: 48px 1fr; gap: 12px; padding: 22px 0; border-bottom: 1px solid var(--line); }
.challenges li:first-child { border-top: 1px solid var(--line); }
.n { font-family: var(--font-serif); color: var(--accent); font-size: 22px; }
.box { display: grid; gap: 24px; padding: clamp(28px, 3.5vw, 48px); border-radius: 16px; background: var(--accent-soft); }
.box .link-arrow { justify-self: start; }
.faq-title { max-width: 12ch; }
.faq { display: grid; border-top: 1px solid var(--line); }
details { border-bottom: 1px solid var(--line); padding: 24px 0; }
summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 20px; }
summary::-webkit-details-marker { display: none; }
summary::after { content: "+"; font-weight: 400; color: var(--accent); transition: transform .3s; }
details[open] summary::after { transform: rotate(45deg); }
details p { margin-top: 14px; max-width: 60ch; }
@media (max-width: 860px) {
  .two { grid-template-columns: 1fr; }
}
</style>
