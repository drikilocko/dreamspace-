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
        <p class="eyebrow" v-reveal>{{ c.commitEyebrow }}</p>
        <div class="grid">
          <div v-for="(x, i) in commitments" :key="i" v-reveal="(i % 4) * 0.06" class="item">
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
    title: 'Un studio basé à Lomé, au service de votre réputation.',
    lead: 'Dreamspace conçoit et développe des sites corporate pour les entreprises et institutions d’Afrique de l’Ouest.',
    storyEyebrow: 'Notre approche',
    storyTitle: 'Le design au service de la confiance.',
    story: [
      'Votre site est souvent le premier contact entre votre entreprise et un client, un partenaire ou un investisseur. En quelques secondes, il doit prouver votre sérieux.',
      'Nous réunissons stratégie, design et développement dans une même équipe. Résultat : moins d’intermédiaires, des décisions plus rapides et un site qui vous ressemble vraiment.',
      'Nous travaillons depuis Lomé avec des clients au Togo, au Bénin et au-delà, en français comme en anglais.',
    ],
    commitEyebrow: 'Nos engagements',
    stackEyebrow: 'Savoir-faire',
    stackTitle: 'Des technologies modernes, choisies pour durer.',
    stack: [
      ['Design sur mesure', 'Chaque site est conçu pour votre marque, sans modèle tout fait.'],
      ['Performance', 'Sites rapides, pensés d’abord pour le mobile et les connexions 4G.'],
      ['Bilingue FR / EN', 'Une seule interface, deux langues, pour vos publics locaux et internationaux.'],
      ['Animation & 3D', 'WebGL et animations maîtrisées, utilisées quand elles servent votre message.'],
    ],
  },
  en: {
    title: 'A studio based in Lomé, serving your reputation.',
    lead: 'Dreamspace designs and builds corporate websites for West African companies and institutions.',
    storyEyebrow: 'Our approach',
    storyTitle: 'Design that builds trust.',
    story: [
      'Your website is often the first contact between your company and a client, partner or investor. In seconds, it has to prove you are serious.',
      'We bring strategy, design and development together in one team. The result: fewer intermediaries, faster decisions and a website that truly reflects you.',
      'We work from Lomé with clients in Togo, Benin and beyond, in French and English.',
    ],
    commitEyebrow: 'Our commitments',
    stackEyebrow: 'Know-how',
    stackTitle: 'Modern technology, chosen to last.',
    stack: [
      ['Custom design', 'Every website is designed for your brand, with no off-the-shelf template.'],
      ['Performance', 'Fast websites, built mobile-first for 4G connections.'],
      ['Bilingual FR / EN', 'One interface, two languages, for your local and international audiences.'],
      ['Motion & 3D', 'Controlled WebGL and animation, used when they serve your message.'],
    ],
  },
}
const c = computed(() => COPY[lang.value])
useSeoMeta({ title: () => `${siteName} - ${lang.value === 'en' ? 'About' : 'À propos'}`, description: () => COPY[lang.value].lead })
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
.grid { margin-top: 40px; display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(20px, 2.5vw, 40px); }
.item { display: grid; align-content: start; gap: 14px; padding-top: 24px; border-top: 1px solid var(--tc); }
.n { font-family: var(--font-serif); font-size: 28px; color: var(--accent); }
.stack { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
.stack li { display: grid; grid-template-columns: 1fr 1.4fr; gap: 24px; padding: 24px 0; border-bottom: 1px solid var(--line); }
@media (max-width: 960px) {
  .two { grid-template-columns: 1fr; }
  .grid { grid-template-columns: 1fr 1fr; }
  .stack li { grid-template-columns: 1fr; gap: 6px; }
}
@media (max-width: 560px) { .grid { grid-template-columns: 1fr; } }
</style>
