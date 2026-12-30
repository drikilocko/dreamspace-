<template>
  <div>
    <PageHero :eyebrow="t.nav.services" :title="c.title" :lead="c.lead" />

    <!-- Prestations -->
    <section class="section">
      <div class="wrap list">
        <article v-for="(s, i) in services" :id="s.id" :key="s.id" v-reveal class="service">
          <span class="num small muted">0{{ i + 1 }}</span>
          <div>
            <h2 class="h2 title">{{ tr(s.title) }}</h2>
            <p class="lead muted">{{ tr(s.text) }}</p>
          </div>
          <div class="side">
            <ul class="check-list">
              <li v-for="(x, j) in s.items" :key="j">{{ tr(x) }}</li>
            </ul>
            <p class="price">{{ showPrices ? tr(s.price) : t.onQuote }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- Maintenance -->
    <section class="section ink">
      <div class="wrap">
        <div class="head" v-reveal>
          <p class="eyebrow">{{ c.plansEyebrow }}</p>
          <h2 class="h2">{{ c.plansTitle }}</h2>
        </div>
        <div class="plans">
          <div v-for="(p, i) in plans" :key="p.id" v-reveal="i * 0.08" class="plan" :class="{ hl: p.highlight }">
            <p v-if="p.highlight" class="badge small">{{ c.popular }}</p>
            <h3 class="h3">{{ tr(p.title) }}</h3>
            <p class="plan-price">{{ showPrices ? tr(p.price) : t.onQuote }}</p>
            <ul class="check-list">
              <li v-for="(x, j) in p.items" :key="j">{{ tr(x) }}</li>
            </ul>
          </div>
        </div>
        <p class="muted small note">{{ c.plansNote }}</p>
      </div>
    </section>

    <CtaBand :title="c.ctaTitle" :text="c.ctaText" />
  </div>
</template>

<script setup>
import { services, plans, showPrices } from '~/data/site.js'
const { siteName } = useRuntimeConfig().public
const { t, tr, lang } = useLang()

const COPY = {
  fr: {
    title: 'Ce que nous faisons pour vous.',
    lead: 'Prix d’entrée affichés, devis détaillé après un appel de cadrage.',
    plansEyebrow: 'Maintenance',
    plansTitle: 'Un site qui reste sûr, rapide et à jour.',
    popular: 'Le plus choisi',
    plansNote: 'Engagement de 12 mois, facturé par trimestre. Montants hors taxes.',
    ctaTitle: 'Besoin d’un devis précis ?',
    ctaText: 'Décrivez votre projet en quelques lignes.',
    seoTitle: 'Création de site corporate et maintenance',
    seoDesc: 'Sites corporate bilingues, refontes, portails clients, landing pages et identité digitale. Prix d’entrée affichés et formules de maintenance.',
  },
  en: {
    title: 'What we do for you.',
    lead: 'Starting prices shown, detailed quote after a scoping call.',
    plansEyebrow: 'Maintenance',
    plansTitle: 'A website that stays secure, fast and up to date.',
    popular: 'Most chosen',
    plansNote: '12-month commitment, billed quarterly. Amounts exclude tax.',
    ctaTitle: 'Need a precise quote?',
    ctaText: 'Describe your project in a few lines.',
    seoTitle: 'Corporate website design & maintenance',
    seoDesc: 'Bilingual corporate websites, redesigns, client portals, landing pages and digital identity. Starting prices shown, maintenance plans included.',
  },
}
const c = computed(() => COPY[lang.value])
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc, ogTitle: () => `${c.value.seoTitle} · ${siteName}`, ogDescription: () => c.value.seoDesc })
</script>

<style scoped>
.list { display: grid; border-top: 1px solid var(--line); }
.service { display: grid; grid-template-columns: 64px 1.3fr 1fr; gap: clamp(20px, 4vw, 64px); padding: clamp(36px, 5vw, 64px) 0; border-bottom: 1px solid var(--line); scroll-margin-top: 100px; }
.title { font-size: clamp(28px, 3.2vw, 46px); }
.service .lead { margin-top: 18px; max-width: 46ch; }
.side { display: grid; gap: 28px; align-content: start; }
.price { font-weight: 600; color: var(--accent); }

.head { max-width: 760px; margin-bottom: 56px; }
.head .h2 { margin-top: 18px; }
.plans { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.plan { position: relative; display: grid; align-content: start; gap: 18px; padding: 36px 32px; border: 1px solid rgba(245, 243, 239, .16); border-radius: 16px; }
.plan.hl { background: #F5F3EF; color: var(--ink); border-color: #F5F3EF; }
.plan.hl .check-list li::before { border-color: var(--accent); }
.ink .plan:not(.hl) .check-list li::before { border-color: #9FC7B6; }
.badge { position: absolute; top: -12px; left: 32px; padding: 4px 12px; border-radius: 999px; background: var(--accent); color: #fff; font-weight: 500; }
.plan-price { font-family: var(--font-serif); font-size: 26px; line-height: 1.2; }
.note { margin-top: 28px; }

@media (max-width: 960px) {
  .service { grid-template-columns: 1fr; }
  .plans { grid-template-columns: 1fr; }
}
</style>
