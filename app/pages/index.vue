<template>
  <div>
    <!-- 1. Héros : promesse + preuves -->
    <section class="hero">
      <div class="wrap">
        <p class="eyebrow in1">{{ c.eyebrow }}</p>
        <h1 class="display in2">
          {{ c.title1 }} <em>{{ c.title2 }}</em>
        </h1>
        <div class="hero-bottom">
          <p class="lead muted in3">{{ c.lead }}</p>
          <div class="ctas in4">
            <NuxtLink to="/contact" class="btn btn-primary">{{ t.book }} <span class="arrow">→</span></NuxtLink>
            <NuxtLink to="/projects" class="btn btn-ghost">{{ t.allWork }}</NuxtLink>
          </div>
        </div>
        <dl class="figures in5">
          <div v-for="f in figures" :key="f.value">
            <dt class="fig">{{ f.value }}</dt>
            <dd class="muted small">{{ tr(f.label) }}</dd>
          </div>
        </dl>
      </div>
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

    <!-- 4. Secteurs -->
    <section class="section paper">
      <div class="wrap">
        <div class="head" v-reveal>
          <div>
            <p class="eyebrow">{{ t.nav.expertises }}</p>
            <h2 class="h2">{{ c.sectorsTitle }}</h2>
          </div>
          <p class="lead muted head-text">{{ c.sectorsLead }}</p>
        </div>
        <ul class="sectors">
          <li v-for="(s, i) in sectors" :key="s.slug" v-reveal="i * 0.05">
            <NuxtLink :to="`/expertises/${s.slug}`" class="sector">
              <span class="num small muted">0{{ i + 1 }}</span>
              <span class="h3">{{ tr(s.title) }}</span>
              <span class="muted">{{ tr(s.short) }}</span>
              <span class="go" aria-hidden="true">→</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- 5. Services -->
    <section class="section ink">
      <div class="wrap">
        <div class="head" v-reveal>
          <div>
            <p class="eyebrow">{{ t.nav.services }}</p>
            <h2 class="h2">{{ c.servicesTitle }}</h2>
          </div>
          <NuxtLink to="/services" class="link-arrow">{{ c.servicesLink }} →</NuxtLink>
        </div>
        <div class="services">
          <NuxtLink v-for="(s, i) in services" :key="s.id" v-reveal="i * 0.06" :to="`/services#${s.id}`" class="service">
            <span class="num small muted">0{{ i + 1 }}</span>
            <h3 class="h3">{{ tr(s.title) }}</h3>
            <p class="muted">{{ tr(s.text) }}</p>
          </NuxtLink>
          <NuxtLink to="/contact" class="service service-cta" v-reveal="0.3">
            <h3 class="h3">{{ c.otherNeed }}</h3>
            <p class="muted">{{ c.otherNeedText }}</p>
            <span class="link-arrow small">{{ t.book }} →</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 6. Méthode -->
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

    <CtaBand :title="c.ctaTitle" :text="c.ctaText" />
  </div>
</template>

<script setup>
import { figures, featured, sectors, services, process, testimonials } from '~/data/site.js'
import { localize } from '~/composables/useLang'
const { siteName } = useRuntimeConfig().public
const { projects } = useProjects()
const { t, tr, lang } = useLang()

const COPY = {
  fr: {
    eyebrow: 'Studio digital corporate · Lomé',
    title1: 'Votre crédibilité,',
    title2: 'en ligne.',
    lead: 'Nous concevons des sites corporate à la hauteur de votre réputation, pour les entreprises et institutions d’Afrique de l’Ouest qui veulent convaincre clients, partenaires et investisseurs.',
    clients: 'Ils nous ont confié leur image',
    workEyebrow: 'Réalisations',
    workTitle: 'Des sites qui inspirent confiance.',
    sectorsTitle: 'Nous parlons le langage de votre secteur.',
    sectorsLead: 'Chaque secteur a ses publics, ses exigences et ses codes. Nous les connaissons, et nous construisons votre site en conséquence.',
    servicesTitle: 'De la stratégie à la maintenance.',
    servicesLink: 'Tous les services',
    otherNeed: 'Un autre besoin ?',
    otherNeedText: 'Intranet, application, migration… Décrivez-nous votre projet, nous vous orientons.',
    processEyebrow: 'Méthode',
    processTitle: 'Un processus clair, du premier appel à la mise en ligne.',
    ctaTitle: 'Parlons de votre projet.',
    ctaText: 'Un appel de 30 minutes suffit pour cadrer vos besoins. Vous recevez une proposition chiffrée sous 72 h.',
  },
  en: {
    eyebrow: 'Corporate digital studio · Lomé',
    title1: 'Your credibility,',
    title2: 'online.',
    lead: 'We design corporate websites that match your reputation, for West African companies and institutions that need to convince clients, partners and investors.',
    clients: 'They trusted us with their image',
    workEyebrow: 'Work',
    workTitle: 'Websites that inspire trust.',
    sectorsTitle: 'We speak your industry’s language.',
    sectorsLead: 'Every sector has its audiences, requirements and codes. We know them, and we build your website accordingly.',
    servicesTitle: 'From strategy to maintenance.',
    servicesLink: 'All services',
    otherNeed: 'Something else?',
    otherNeedText: 'Intranet, app, migration… Tell us about your project and we will guide you.',
    processEyebrow: 'Process',
    processTitle: 'A clear process, from the first call to launch.',
    ctaTitle: 'Let’s talk about your project.',
    ctaText: 'A 30-minute call is enough to scope your needs. You receive a costed proposal within 72 hours.',
  },
}
const c = computed(() => COPY[lang.value])

// vitrine : image principale des projets corporate d'abord
const show = computed(() => projects.value.slice(0, 7).map(p => {
  const l = localize(p, lang.value)
  return { slug: p.slug, title: p.title, category: l.category, src: p.image }
}))

useSeoMeta({
  title: () => `${siteName} - ${lang.value === 'en' ? 'Corporate digital studio in Lomé' : 'Studio digital corporate à Lomé'}`,
  description: () => COPY[lang.value].lead,
  ogTitle: () => `${siteName} - ${lang.value === 'en' ? 'Your credibility, online.' : 'Votre crédibilité, en ligne.'}`,
  ogDescription: () => COPY[lang.value].lead,
})
</script>

<style scoped>
/* Héros */
.hero { padding: calc(76px + clamp(48px, 7vw, 120px)) 0 clamp(48px, 5vw, 80px); }
.hero .display { margin-top: 28px; font-size: clamp(48px, 9vw, 150px); max-width: 15ch; }
.hero-bottom { margin-top: clamp(32px, 4vw, 56px); display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; align-items: end; }
.hero-bottom .lead { max-width: 52ch; }
.ctas { display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end; }
.figures { margin-top: clamp(56px, 7vw, 110px); display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid var(--line); }
.figures > div { padding: 24px 24px 0 0; }
.figures > div + div { padding-left: 24px; border-left: 1px solid var(--line); }
.fig { font-family: var(--font-serif); font-size: clamp(36px, 4vw, 60px); line-height: 1; letter-spacing: -.02em; }
.figures dd { margin-top: 10px; }

.in1, .in2, .in3, .in4, .in5 { animation: hero-in 1s cubic-bezier(.2,.7,.2,1) both; }
.in2 { animation-delay: .08s; } .in3 { animation-delay: .18s; } .in4 { animation-delay: .26s; } .in5 { animation-delay: .36s; }
@keyframes hero-in { from { opacity: 0; transform: translateY(20px); } }
@media (prefers-reduced-motion: reduce) { .in1, .in2, .in3, .in4, .in5 { animation: none; } }

/* Bandeaux d'images */
.reel { padding-bottom: clamp(64px, 8vw, 128px); animation: hero-in 1.2s cubic-bezier(.2,.7,.2,1) .45s both; }

/* Clients */
.clients { padding-bottom: 0; }
.label { letter-spacing: .04em; }
.logos { list-style: none; margin: 20px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 14px 44px; }
.logos li { font-family: var(--font-display); font-size: clamp(18px, 1.6vw, 24px); font-weight: 600; letter-spacing: -.02em; color: #8F9399; }

/* En-têtes de section */
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; margin-bottom: clamp(40px, 5vw, 72px); }
.head .h2 { margin-top: 18px; max-width: 18ch; }
.head-text { max-width: 44ch; }

/* Réalisations */
.cases { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 3vw, 48px); }
.cases .first { grid-column: 1 / -1; }

/* Secteurs */
.sectors { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.sector { display: grid; grid-template-columns: 64px 1fr 1.2fr 40px; gap: 24px; align-items: center; padding: 28px 0; border-bottom: 1px solid var(--line); transition: color .3s; }
.sector > * { transition: transform .4s cubic-bezier(.2,.7,.2,1); }
.sector:hover { color: var(--accent); }
.sector:hover > :not(.go) { transform: translateX(12px); }
.go { justify-self: end; font-size: 22px; transition: transform .3s; }
.sector:hover .go { transform: translateX(4px); }

/* Services */
.services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: rgba(245, 243, 239, .12); border: 1px solid rgba(245, 243, 239, .12); border-radius: 14px; overflow: hidden; }
.service { display: grid; align-content: start; gap: 14px; padding: clamp(24px, 3vw, 40px); background: var(--ink); min-height: 240px; transition: background-color .3s; }
.service:hover { background: #161B22; }
.service-cta { background: var(--accent); }
.service-cta:hover { background: #0B3A2C; }
.service-cta .muted { color: rgba(255, 255, 255, .75); }
.service-cta .link-arrow { justify-self: start; margin-top: auto; }

/* Méthode */
.steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(20px, 2.5vw, 40px); }
.step { display: grid; align-content: start; gap: 14px; padding-top: 24px; border-top: 1px solid var(--tc); }
.step-num { font-family: var(--font-serif); font-size: 40px; line-height: 1; color: var(--accent); }

/* Témoignages */
.quotes { display: grid; gap: 64px; }
.quote blockquote { margin: 0; max-width: 28ch; }
.quote figcaption { margin-top: 20px; }

@media (max-width: 960px) {
  .hero-bottom { grid-template-columns: 1fr; }
  .ctas { justify-content: flex-start; }
  .figures { grid-template-columns: repeat(2, 1fr); }
  .figures > div:nth-child(3) { padding-left: 0; border-left: 0; }
  .head { flex-direction: column; align-items: flex-start; }
  .cases { grid-template-columns: 1fr; }
  .sector { grid-template-columns: 40px 1fr 28px; }
  .sector > .muted:not(.num) { grid-column: 2; }
  .sector .go { grid-row: 1; grid-column: 3; }
  .services { grid-template-columns: 1fr; }
  .steps { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .steps { grid-template-columns: 1fr; }
}
</style>
