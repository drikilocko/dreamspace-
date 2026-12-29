<template>
  <div>
    <PageHero :eyebrow="t.nav.trust" :title="c.title" :lead="c.lead" />

    <section class="section">
      <div class="wrap grid">
        <div v-for="(x, i) in trust" :key="i" v-reveal="(i % 3) * 0.06" class="item">
          <h2 class="h3">{{ tr(x.title) }}</h2>
          <p class="muted">{{ tr(x.text) }}</p>
        </div>
      </div>
    </section>

    <section class="section tint">
      <div class="wrap two">
        <div v-reveal>
          <p class="eyebrow">{{ c.tenderEyebrow }}</p>
          <h2 class="h2 tender-title">{{ c.tenderTitle }}</h2>
        </div>
        <div v-reveal="0.1" class="tender">
          <p class="lead">{{ c.tenderText }}</p>
          <ul class="check-list">
            <li v-for="(x, i) in c.tenderList" :key="i">{{ x }}</li>
          </ul>
          <NuxtLink to="/contact" class="btn btn-primary">{{ c.tenderCta }} <span class="arrow">→</span></NuxtLink>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<script setup>
import { trust } from '~/data/site.js'
const { siteName } = useRuntimeConfig().public
const { t, tr, lang } = useLang()

const COPY = {
  fr: {
    title: 'Sécurité, transparence, engagement.',
    lead: 'Banques, institutions et ONG attendent des garanties avant de confier leur site. Voici comment nous protégeons les sites que nous livrons, et ce à quoi nous nous engageons.',
    tenderEyebrow: 'Appels d’offres & référencement fournisseur',
    tenderTitle: 'Un dossier complet, sur demande.',
    tenderText: 'Vous préparez un appel d’offres ou une fiche fournisseur ? Nous vous transmettons rapidement les éléments nécessaires.',
    tenderList: [
      'Documents administratifs de l’entreprise',
      'Références clients et exemples de réalisations',
      'Note méthodologique et planning type',
      'Description de l’hébergement et de la sécurité',
    ],
    tenderCta: 'Demander le dossier',
  },
  en: {
    title: 'Security, transparency, commitment.',
    lead: 'Banks, institutions and NGOs expect guarantees before entrusting their website. Here is how we protect the sites we deliver, and what we commit to.',
    tenderEyebrow: 'Tenders & vendor onboarding',
    tenderTitle: 'A complete file, on request.',
    tenderText: 'Preparing a tender or a vendor file? We quickly send you everything you need.',
    tenderList: [
      'Company documents',
      'Client references and work samples',
      'Methodology note and typical schedule',
      'Hosting and security description',
    ],
    tenderCta: 'Request the file',
  },
}
const c = computed(() => COPY[lang.value])
useSeoMeta({ title: () => `${siteName} - ${lang.value === 'en' ? 'Trust & security' : 'Confiance & sécurité'}`, description: () => COPY[lang.value].lead })
</script>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
.item { display: grid; align-content: start; gap: 14px; padding: clamp(28px, 3vw, 44px); background: var(--bc); min-height: 220px; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
.tender-title { margin-top: 18px; max-width: 14ch; }
.tender { display: grid; gap: 28px; justify-items: start; }
@media (max-width: 960px) {
  .grid { grid-template-columns: 1fr; }
  .two { grid-template-columns: 1fr; }
}
</style>
