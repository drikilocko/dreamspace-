<template>
  <div>
    <PageHero :eyebrow="t.nav.expertises" :title="c.title" :lead="c.lead" />

    <section class="section">
      <div class="wrap grid">
        <NuxtLink v-for="(s, i) in sectors" :key="s.slug" v-reveal="(i % 2) * 0.08" :to="`/expertises/${s.slug}`" class="card">
          <span class="num small muted">0{{ i + 1 }}</span>
          <h2 class="h2 title">{{ tr(s.title) }}</h2>
          <p class="muted">{{ tr(s.short) }}</p>
          <p class="refs small">
            <template v-if="s.cases.length">{{ c.refs }} : {{ s.cases.map(name).join(', ') }}</template>
            <template v-else>{{ c.first }}</template>
          </p>
          <span class="link-arrow small">{{ t.discover }} →</span>
        </NuxtLink>
      </div>
    </section>

    <CtaBand :title="c.ctaTitle" :text="c.ctaText" />
  </div>
</template>

<script setup>
import { sectors } from '~/data/site.js'
const { siteName } = useRuntimeConfig().public
const { projects } = useProjects()
const { t, tr, lang } = useLang()
const name = slug => projects.value.find(p => p.slug === slug)?.title || slug

const COPY = {
  fr: {
    title: 'Une expertise par secteur.',
    lead: 'Nous concentrons notre travail sur les secteurs où la confiance se joue en ligne : finance, logistique, santé, immobilier et institutions.',
    refs: 'Références',
    first: 'Soyez notre première référence dans ce secteur.',
    ctaTitle: 'Votre secteur n’est pas listé ?',
    ctaText: 'Nous accompagnons aussi les entreprises de services, l’éducation privée et les cabinets de conseil. Parlons-en.',
  },
  en: {
    title: 'Expertise by sector.',
    lead: 'We focus on the sectors where trust is won online: finance, logistics, healthcare, real estate and institutions.',
    refs: 'References',
    first: 'Be our first reference in this sector.',
    ctaTitle: 'Your sector isn’t listed?',
    ctaText: 'We also work with service companies, private education and consulting firms. Let’s talk.',
  },
}
const c = computed(() => COPY[lang.value])
useSeoMeta({ title: () => `${siteName} - ${lang.value === 'en' ? 'Expertise' : 'Expertises'}`, description: () => COPY[lang.value].lead })
</script>

<style scoped>
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.card {
  display: grid; align-content: start; gap: 16px; padding: clamp(28px, 3.5vw, 48px);
  border: 1px solid var(--line); border-radius: 16px; background: var(--paper);
  transition: border-color .3s, transform .4s cubic-bezier(.2,.7,.2,1);
}
.card:hover { border-color: var(--accent); transform: translateY(-4px); }
.title { font-size: clamp(28px, 3vw, 44px); }
.refs { color: var(--accent); }
.link-arrow { justify-self: start; margin-top: 8px; }
@media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
</style>
