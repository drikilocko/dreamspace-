<template>
  <div>
    <!-- 1. Héros : carte photo arrondie, badge, titre en deux graisses, deux boutons, preuves -->
    <section class="hero">
      <div class="hero-card">
        <img src="/images/hero.webp" :srcset="srcsetOf('/images/hero.webp')" sizes="100vw" alt="" width="1920" height="1280" class="hero-bg" loading="eager" fetchpriority="high" />
        <div class="hero-shade" aria-hidden="true" />
        <div class="hero-inner">
          <p class="badge in1"><span class="dot" aria-hidden="true" />{{ c.eyebrow }}</p>
          <div class="hero-text">
            <h1 class="hero-title in2">
              <span class="light">{{ c.title1 }}</span>
              <strong>{{ c.title2 }}</strong>
            </h1>
            <p class="hero-lead in3">{{ c.lead }}</p>
            <div class="ctas in4">
              <NuxtLink to="/contact" class="pill pill-cream">{{ t.book }} <span class="arrow" aria-hidden="true">→</span></NuxtLink>
              <NuxtLink to="/projects" class="pill pill-glass">{{ t.allWork }}</NuxtLink>
            </div>
          </div>
        </div>
      </div>
      <dl class="figures in5">
        <div v-for="f in figures" :key="f.value">
          <dt class="fig">{{ f.value }}</dt>
          <dd>{{ tr(f.label) }}</dd>
        </div>
      </dl>
    </section>

    <!-- Vitrine : les sites réalisés, présentés un par un -->
    <section class="reel">
      <div class="wrap"><Showcase :items="show" /></div>
    </section>

    <!-- 2. Clients -->
    <section class="clients">
      <div class="wrap">
        <p class="small muted label">{{ c.clients }}</p>
        <ul class="logos">
          <li v-for="p in projects" :key="p.slug">{{ p.title }}</li>
        </ul>
      </div>
    </section>

    <!-- 3. Réalisations phares -->
    <section class="section">
      <div class="wrap">
        <div class="head" v-reveal>
          <div>
            <p class="eyebrow">{{ c.workEyebrow }}</p>
            <h2 class="h2">{{ c.workTitle }}</h2>
          </div>
          <NuxtLink to="/projects" class="link-arrow">{{ t.allWork }} →</NuxtLink>
        </div>
        <div class="cases">
          <CaseCard v-for="(slug, i) in featured" :key="slug" v-reveal="i * 0.08" :slug="slug" :large="i === 0" :class="{ first: i === 0 }" />
        </div>
      </div>
    </section>

    <!-- 4. Expertises et services : simple aperçu, le détail est sur leurs pages -->
    <section class="section paper">
      <div class="wrap">
        <div class="head" v-reveal>
          <h2 class="h2">{{ c.offerTitle }}</h2>
        </div>
        <div class="offer">
          <div v-reveal>
            <p class="eyebrow">{{ t.nav.expertises }}</p>
            <ul class="links">
              <li v-for="s in sectors" :key="s.slug"><NuxtLink :to="`/expertises/${s.slug}`" class="row"><span class="h3">{{ tr(s.title) }}</span><span class="go" aria-hidden="true">→</span></NuxtLink></li>
            </ul>
          </div>
          <div v-reveal="0.08">
            <p class="eyebrow">{{ t.nav.services }}</p>
            <ul class="links">
              <li v-for="s in services" :key="s.id"><NuxtLink :to="`/services#${s.id}`" class="row"><span class="h3">{{ tr(s.title) }}</span><span class="go" aria-hidden="true">→</span></NuxtLink></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Méthode -->
    <section class="section">
      <div class="wrap">
        <div class="head" v-reveal>
          <div>
            <p class="eyebrow">{{ c.processEyebrow }}</p>
            <h2 class="h2">{{ c.processTitle }}</h2>
          </div>
        </div>
        <ol class="steps">
          <li v-for="(s, i) in process" :key="i" v-reveal="i * 0.08" class="step">
            <span class="step-num">{{ i + 1 }}</span>
            <h3 class="h3">{{ tr(s.title) }}</h3>
            <p class="muted">{{ tr(s.text) }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- 7. Témoignages (affichés dès qu'il y en a dans data/site.js) -->
    <section v-if="testimonials.length" class="section tint">
      <div class="wrap quotes">
        <figure v-for="(q, i) in testimonials" :key="i" v-reveal class="quote">
          <blockquote class="h2">« {{ tr(q.quote) }} »</blockquote>
          <figcaption class="muted">{{ q.name }} · {{ tr(q.role) }}, {{ q.company }}</figcaption>
        </figure>
      </div>
    </section>

    <CtaBand :title="c.ctaTitle" />
  </div>
</template>

<script setup>
import { figures, featured, sectors, services, process, testimonials } from '~/data/site.js'
import { localize } from '~/composables/useLang'
import { srcsetOf } from '~/composables/useImages'
const { siteName } = useRuntimeConfig().public
const { projects } = useProjects()
const { t, tr, lang } = useLang()

const COPY = {
  fr: {
    eyebrow: 'Studio digital corporate international',
    title1: 'Votre crédibilité,',
    title2: 'en ligne.',
    lead: 'Sites corporate bilingues pour les entreprises et institutions qui doivent inspirer confiance.',
    seoTitle: 'Dreamspace · Studio de création de sites corporate',
    seoDesc: 'Dreamspace crée des sites corporate bilingues pour les entreprises et institutions qui doivent convaincre clients, partenaires et investisseurs.',
    clients: 'Ils nous ont confié leur image',
    workEyebrow: 'Réalisations',
    workTitle: 'Une sélection de projets.',
    offerTitle: 'Votre secteur, notre savoir-faire.',
    processEyebrow: 'Méthode',
    processTitle: 'Du premier appel à la mise en ligne.',
    ctaTitle: 'Parlons de votre projet.',
  },
  en: {
    eyebrow: 'International corporate digital studio',
    title1: 'Your credibility,',
    title2: 'online.',
    lead: 'Bilingual corporate websites for companies and institutions that need to inspire trust.',
    seoTitle: 'Dreamspace · Corporate website design studio',
    seoDesc: 'Dreamspace designs bilingual corporate websites for companies and institutions that must convince clients, partners and investors. Strategy, design, code.',
    clients: 'They trusted us with their image',
    workEyebrow: 'Work',
    workTitle: 'Selected projects.',
    offerTitle: 'Your sector, our craft.',
    processEyebrow: 'Process',
    processTitle: 'From the first call to launch.',
    ctaTitle: 'Let’s talk about your project.',
  },
}
const c = computed(() => COPY[lang.value])

// vitrine : image principale des projets corporate d'abord
const show = computed(() => projects.value.slice(0, 7).map(p => {
  const l = localize(p, lang.value)
  return { slug: p.slug, title: p.title, category: l.category, src: p.image }
}))

// accueil : titre complet, la marque en tête (pas de suffixe du titleTemplate global)
useHead({ titleTemplate: '%s' })
useSeoMeta({
  title: () => c.value.seoTitle,
  description: () => c.value.seoDesc,
  ogTitle: () => `${siteName} · ${c.value.title1} ${c.value.title2}`,
  ogDescription: () => c.value.seoDesc,
})
</script>

<style scoped>
/* Héros : carte photo arrondie */
.hero { padding: 84px clamp(10px, 1.4vw, 20px) clamp(48px, 5vw, 80px); }
.hero-card {
  position: relative; overflow: hidden; isolation: isolate;
  min-height: min(calc(100svh - 104px), 900px);
  border-radius: clamp(22px, 2.4vw, 36px);
  background: #1A1612; color: #F7F1E8;
  display: flex;
}
.hero-bg { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; }
/* voile chaud : texte toujours lisible en bas */
.hero-shade { position: absolute; inset: 0; z-index: -1; background:
  linear-gradient(180deg, rgba(10, 13, 18, .4) 0%, rgba(10, 13, 18, .14) 35%, rgba(10, 13, 18, .72) 72%, rgba(10, 13, 18, .92) 100%),
  radial-gradient(120% 80% at 80% 10%, rgba(255, 220, 170, .10), transparent 60%); }
.hero-inner { width: 100%; max-width: var(--maxw); margin-inline: auto; padding: clamp(20px, 3vw, 48px) clamp(20px, 3.6vw, 56px); display: flex; flex-direction: column; justify-content: space-between; gap: 48px; }

.badge { align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; padding: 8px 16px 8px 12px; border-radius: 999px; background: rgba(255, 255, 255, .1); border: 1px solid rgba(255, 255, 255, .16); font-size: 12px; letter-spacing: .02em; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.dot { width: 7px; height: 7px; border-radius: 50%; background: #E9D7B5; box-shadow: 0 0 0 4px rgba(233, 215, 181, .18); }

.hero-text { max-width: 720px; }
.hero-title { font-family: var(--font-display); font-size: clamp(46px, 7.4vw, 112px); line-height: .98; letter-spacing: -.045em; margin: 0; }
.hero-title span, .hero-title strong { display: block; }
.hero-title .light { font-weight: 400; }
.hero-title strong { font-weight: 700; }
.hero-lead { margin-top: clamp(18px, 2vw, 28px); max-width: 46ch; font-size: clamp(14px, 1.1vw, 16px); line-height: 1.6; color: rgba(247, 241, 232, .82); }

.ctas { margin-top: clamp(24px, 2.6vw, 36px); display: flex; flex-wrap: wrap; gap: 12px; }
.pill { display: inline-flex; align-items: center; justify-content: center; gap: 12px; height: 52px; padding: 0 26px; border-radius: 999px; font-family: var(--font-display); font-size: 15px; font-weight: 500; transition: background-color .3s, color .3s, border-color .3s, transform .3s; }
.pill .arrow { transition: transform .3s; }
.pill:hover .arrow { transform: translateX(4px); }
.pill-cream { background: #E9D7B5; color: #1A1612; }
.pill-cream:hover { background: #F4E7CE; }
.pill-glass { border: 1px solid rgba(255, 255, 255, .3); color: #F7F1E8; background: rgba(255, 255, 255, .06); }
.pill-glass:hover { background: #F7F1E8; color: #1A1612; border-color: #F7F1E8; }

/* preuves sous la carte, en petites étiquettes */
.figures { max-width: var(--maxw); margin: clamp(16px, 2vw, 24px) auto 0; padding-inline: clamp(4px, 2vw, 44px); display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.figures > div { display: flex; align-items: baseline; gap: 10px; padding: 14px 18px; border: 1px solid var(--line); border-radius: 16px; background: var(--paper); }
.fig { font-family: var(--font-display); font-size: clamp(20px, 1.8vw, 26px); font-weight: 600; line-height: 1; letter-spacing: -.02em; }
.figures dd { margin: 0; font-size: 12px; color: var(--muted); }

.in1, .in2, .in3, .in4, .in5 { animation: hero-in 1s cubic-bezier(.2,.7,.2,1) both; }
.in2 { animation-delay: .08s; } .in3 { animation-delay: .18s; } .in4 { animation-delay: .26s; } .in5 { animation-delay: .36s; }
@keyframes hero-in { from { transform: translateY(14px); } }
@media (prefers-reduced-motion: reduce) { .in1, .in2, .in3, .in4, .in5 { animation: none; } }
@media (max-width: 768px), (pointer: coarse) { .badge { backdrop-filter: none; -webkit-backdrop-filter: none; background: rgba(0, 0, 0, .35); } }

/* Bandeaux d'images */
.reel { padding-bottom: clamp(64px, 8vw, 128px); }
/* sections sous la ligne de flottaison : le navigateur ne calcule leur mise en page qu'à l'approche */
.clients, .section { content-visibility: auto; contain-intrinsic-size: auto 900px; }

/* Clients */
.clients { padding-bottom: 0; }
.label { letter-spacing: .04em; }
.logos { list-style: none; margin: 20px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 14px 44px; }
.logos li { font-family: var(--font-display); font-size: clamp(18px, 1.6vw, 24px); font-weight: 600; letter-spacing: -.02em; color: #8F9399; }

/* En-têtes de section */
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; margin-bottom: clamp(40px, 5vw, 72px); }
.head .h2 { margin-top: 18px; max-width: 18ch; }

/* Réalisations */
.cases { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 3vw, 48px); }
.cases .first { grid-column: 1 / -1; }

/* Expertises et services */
.offer { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 4vw, 72px); }
.links { list-style: none; margin: 20px 0 0; padding: 0; border-top: 1px solid var(--line); }
.row { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--line); transition: color .3s; }
.row:hover { color: var(--accent); }
.go { font-size: 20px; transition: transform .3s; }
.row:hover .go { transform: translateX(4px); }

/* Méthode */
.steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(20px, 2.5vw, 40px); }
.step { display: grid; align-content: start; gap: 14px; padding-top: 24px; border-top: 1px solid var(--tc); }
.step-num { font-family: var(--font-serif); font-size: 40px; line-height: 1; color: var(--accent); }

/* Témoignages */
.quotes { display: grid; gap: 64px; }
.quote blockquote { margin: 0; max-width: 28ch; }
.quote figcaption { margin-top: 20px; }

@media (max-width: 960px) {
  .figures { grid-template-columns: repeat(2, 1fr); }
  .head { flex-direction: column; align-items: flex-start; }
  .cases { grid-template-columns: 1fr; }
  .offer { grid-template-columns: 1fr; }
  .steps { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .steps { grid-template-columns: 1fr; }
  .hero { padding-top: 80px; }
  .hero-card { min-height: calc(100svh - 150px); }
  .pill { height: 48px; padding: 0 20px; font-size: 14px; flex: 1 1 auto; }
  .figures > div { flex-direction: column; gap: 6px; padding: 12px 14px; }
}
</style>
