<template>
  <div>
    <PageHero :eyebrow="t.nav.about" :title="c.title" :lead="c.lead" />

    <div class="wrap">
      <figure class="visual" v-reveal>
        <img src="/images/about.webp" alt="" width="1248" height="826" loading="eager" />
      </figure>
    </div>

    <section class="section">
      <div class="wrap two">
        <div v-reveal>
          <p class="eyebrow">{{ c.storyEyebrow }}</p>
          <h2 class="h2 story-title">{{ c.storyTitle }}</h2>
        </div>
        <div v-reveal="0.1" class="story">
          <p v-for="(p, i) in c.story" :key="i" class="lead" :class="{ muted: i > 0 }">{{ p }}</p>
        </div>
      </div>
    </section>

    <section class="section paper">
      <div class="wrap">
        <h2 class="eyebrow" v-reveal>{{ c.commitEyebrow }}</h2>
        <div class="grid">
          <div v-for="(x, i) in commitments" :key="i" v-reveal="(i % 3) * 0.06" class="item">
            <span class="n">0{{ i + 1 }}</span>
            <h3 class="h3">{{ tr(x.title) }}</h3>
            <p class="muted">{{ tr(x.text) }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap two">
        <div v-reveal>
          <p class="eyebrow">{{ c.stackEyebrow }}</p>
          <h2 class="h2 story-title">{{ c.stackTitle }}</h2>
        </div>
        <ul class="stack" v-reveal="0.1">
          <li v-for="(s, i) in c.stack" :key="i"><span class="h3">{{ s[0] }}</span><span class="muted">{{ s[1] }}</span></li>
        </ul>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<script setup>
import { commitments } from '~/data/site.js'
const { siteName } = useRuntimeConfig().public
const { t, tr, lang } = useLang()

const COPY = {
  fr: {
    title: 'Stratégie, design et code : une seule équipe.',
    lead: 'Nous concevons et développons des sites pour les entreprises et institutions, en Afrique et ailleurs.',
    seoTitle: 'À propos du studio web corporate',
    seoDesc: 'Une seule équipe pour la stratégie, le design et le code. Dreamspace crée des sites corporate sur mesure et rapides, sans aucun modèle tout fait.',
    storyEyebrow: 'Pourquoi',
    storyTitle: 'Votre site est votre premier rendez-vous.',
    story: [
      'Avant de vous appeler, un client, un partenaire ou un investisseur visite votre site. En quelques secondes, il doit y voir votre sérieux.',
      'Une seule équipe s’en charge du début à la fin : moins d’intermédiaires, des décisions plus rapides, un site qui vous ressemble.',
    ],
    commitEyebrow: 'Nos engagements',
    stackEyebrow: 'Savoir-faire',
    stackTitle: 'Des technologies modernes, choisies pour durer.',
    stack: [
      ['Design sur mesure', 'Aucun modèle tout fait.'],
      ['Performance', 'Pensé d’abord pour le mobile et la 4G.'],
      ['Animation & 3D', 'WebGL et animations, quand elles servent votre message.'],
    ],
  },
  en: {
    title: 'Strategy, design and code: one team.',
    lead: 'We design and build websites for companies and institutions, in Africa and beyond.',
    seoTitle: 'About our corporate web design studio',
    seoDesc: 'One team for strategy, design and code. Dreamspace builds custom, fast corporate websites for companies and institutions, with no off-the-shelf templates.',
    storyEyebrow: 'Why',
    storyTitle: 'Your website is your first meeting.',
    story: [
      'Before calling you, a client, partner or investor visits your website. In seconds, they need to see you are serious.',
      'One team handles it from start to finish: fewer intermediaries, faster decisions, a website that reflects you.',
    ],
    commitEyebrow: 'Our commitments',
    stackEyebrow: 'Know-how',
    stackTitle: 'Modern technology, chosen to last.',
    stack: [
      ['Custom design', 'No off-the-shelf templates.'],
      ['Performance', 'Built mobile-first, for 4G.'],
      ['Motion & 3D', 'WebGL and animation, when they serve your message.'],
    ],
  },
}
const c = computed(() => COPY[lang.value])
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc, ogTitle: () => `${c.value.seoTitle} · ${siteName}`, ogDescription: () => c.value.seoDesc })
</script>

<style scoped>
.visual { margin: 0 0 clamp(24px, 4vw, 48px); border-radius: 16px; overflow: hidden; aspect-ratio: 21 / 9; background: #E7E3DC; }
.visual img { width: 100%; height: 100%; object-fit: cover; }
@supports (animation-timeline: view()) {
  .visual img { animation: zoom linear both; animation-timeline: view(); }
  @keyframes zoom { from { scale: 1.15; } to { scale: 1; } }
}
.two { display: grid; grid-template-columns: 1fr 1.2fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
.story-title { margin-top: 18px; max-width: 14ch; }
.story { display: grid; gap: 24px; }
.grid { margin-top: 40px; display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(20px, 2.5vw, 40px); }
.item { display: grid; align-content: start; gap: 14px; padding-top: 24px; border-top: 1px solid var(--tc); }
.n { font-family: var(--font-serif); font-size: 28px; color: var(--accent); }
.stack { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.stack li { display: grid; grid-template-columns: 1fr 1.4fr; gap: 24px; padding: 24px 0; border-bottom: 1px solid var(--line); }
@media (max-width: 960px) {
  .two { grid-template-columns: 1fr; }
  .grid { grid-template-columns: 1fr; }
  .stack li { grid-template-columns: 1fr; gap: 6px; }
}
@media (max-width: 560px) { .grid { grid-template-columns: 1fr; } }
</style>
