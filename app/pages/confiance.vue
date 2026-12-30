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
    title: 'Nos garanties, par écrit.',
    lead: 'Ce que nous mettons en place sur chaque site livré.',
    tenderEyebrow: 'Appels d’offres & référencement fournisseur',
    tenderTitle: 'Un dossier complet, sur demande.',
    tenderText: 'Pour un appel d’offres ou une fiche fournisseur, nous transmettons :',
    tenderList: [
      'RCCM, NIF et attestations',
      'Références et exemples de réalisations',
      'Note méthodologique et planning type',
      'Fiche hébergement et sécurité',
    ],
    tenderCta: 'Demander le dossier',
    seoTitle: 'Sécurité, hébergement et appels d’offres',
    seoDesc: 'Hébergement, sécurité, sauvegardes, données personnelles, SLA et propriété : nos garanties écrites, et un dossier complet pour vos appels d’offres.',
  },
  en: {
    title: 'Our guarantees, in writing.',
    lead: 'What we put in place on every website we deliver.',
    tenderEyebrow: 'Tenders & vendor onboarding',
    tenderTitle: 'A complete file, on request.',
    tenderText: 'For a tender or a vendor file, we send:',
    tenderList: [
      'Company registration, tax ID and certificates',
      'References and work samples',
      'Methodology note and typical schedule',
      'Hosting and security sheet',
    ],
    tenderCta: 'Request the file',
    seoTitle: 'Security, hosting & tender documents',
    seoDesc: 'Hosting, security, backups, personal data, SLA and full ownership: our written guarantees on every website, plus a complete file for tenders.',
  },
}
const c = computed(() => COPY[lang.value])
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc, ogTitle: () => `${c.value.seoTitle} · ${siteName}`, ogDescription: () => c.value.seoDesc })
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
