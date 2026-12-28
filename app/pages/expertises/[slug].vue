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

    <!-- Références du secteur -->
    <section v-if="sector.cases.length" class="section paper">
      <div class="wrap">
        <p class="eyebrow" v-reveal>{{ c.cases }}</p>
        <div class="cases">
          <CaseCard v-for="(slug, i) in sector.cases" :key="slug" v-reveal="(i % 2) * 0.08" :slug="slug" />
        </div>
      </div>
    </section>

    <!-- Questions fréquentes -->
    <section class="section">
      <div class="wrap two">
        <div v-reveal>
          <p class="eyebrow">FAQ</p>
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

    <!-- Autres secteurs -->
    <section class="section">
      <div class="wrap">
        <p class="eyebrow">{{ t.allSectors }}</p>
        <div class="others">
          <NuxtLink v-for="s in others" :key="s.slug" :to="`/expertises/${s.slug}`" class="other">
            <span>{{ tr(s.title) }}</span><span aria-hidden="true">→</span>
          </NuxtLink>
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
const { siteName } = useRuntimeConfig().public
const { t, tr, lang } = useLang()
const sector = computed(() => sectors.find(s => s.slug === route.params.slug))
const others = computed(() => sectors.filter(s => s.slug !== route.params.slug))
const { projects } = useProjects()
// vitrine : une seule réalisation -> ses photos ; plusieurs -> l'image principale de chacune
const reel = computed(() => {
  const list = (sector.value?.cases || []).map(slug => localize(projects.value.find(x => x.slug === slug), lang.value)).filter(Boolean)
  if (list.length === 1) {
    const p = list[0]
    return [p.image, ...(p.gallery || []).slice(0, 4)].map((src, i) => ({ slug: p.slug, title: i ? `${p.title} · ${i + 1}` : p.title, category: p.category, src }))
  }
  return list.map(p => ({ slug: p.slug, title: p.title, category: p.category, src: p.image }))
})

if (!sector.value) throw createError({ statusCode: 404, statusMessage: 'Secteur introuvable', fatal: true })

const COPY = {
  fr: {
    challenges: 'Vos enjeux',
    deliverables: 'Ce que nous livrons',
    services: 'Voir les services et tarifs',
    cases: 'Nos références dans ce secteur',
    faq: 'Questions fréquentes',
    ctaTitle: 'Un projet dans ce secteur ?',
  },
  en: {
    challenges: 'Your challenges',
    deliverables: 'What we deliver',
    services: 'See services and pricing',
    cases: 'Our references in this sector',
    faq: 'Frequently asked questions',
    ctaTitle: 'A project in this sector?',
  },
}
const c = computed(() => COPY[lang.value])

useSeoMeta({
  title: () => sector.value && `${siteName} - ${tr(sector.value.title)}`,
  description: () => sector.value && tr(sector.value.intro),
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
.cases { margin-top: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 3vw, 48px); }
.faq-title { margin-top: 18px; max-width: 12ch; }
.faq { display: grid; border-top: 1px solid var(--line); }
details { border-bottom: 1px solid var(--line); padding: 24px 0; }
summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 20px; }
summary::-webkit-details-marker { display: none; }
summary::after { content: "+"; font-weight: 400; color: var(--accent); transition: transform .3s; }
details[open] summary::after { transform: rotate(45deg); }
details p { margin-top: 14px; max-width: 60ch; }
.others { margin-top: 24px; display: flex; flex-wrap: wrap; gap: 12px; }
.other { display: inline-flex; gap: 12px; padding: 14px 22px; border: 1px solid var(--line); border-radius: 999px; transition: border-color .3s, color .3s; }
.other:hover { border-color: var(--accent); color: var(--accent); }
@media (max-width: 860px) {
  .two, .cases { grid-template-columns: 1fr; }
}
</style>
