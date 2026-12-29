<template>
  <footer class="footer section ink">
    <div class="wrap">
      <div class="top">
        <div class="brand">
          <!-- logo Dreamspace chromé animé (le noir de la vidéo se fond dans le fond sombre) -->
          <div class="logo"><ClientOnly><LogoMark /><template #fallback><img src="/space/logo-poster.webp" :alt="siteName" width="520" height="364" /></template></ClientOnly></div>
          <p class="h2 line">{{ t.footerLine }}</p>
        </div>
        <div class="ctas">
          <NuxtLink to="/contact" class="btn btn-primary">{{ t.book }} <span class="arrow">→</span></NuxtLink>
          <a :href="whatsapp" target="_blank" rel="noopener" class="btn btn-ghost">{{ t.whatsapp }}</a>
        </div>
      </div>

      <div class="cols rule">
        <div>
          <p class="label">{{ t.nav.expertises }}</p>
          <NuxtLink v-for="s in sectors" :key="s.slug" :to="`/expertises/${s.slug}`">{{ tr(s.title) }}</NuxtLink>
        </div>
        <div>
          <p class="label">{{ siteName }}</p>
          <NuxtLink to="/services">{{ t.nav.services }}</NuxtLink>
          <NuxtLink to="/projects">{{ t.nav.work }}</NuxtLink>
          <NuxtLink to="/a-propos">{{ t.nav.about }}</NuxtLink>
          <NuxtLink to="/confiance">{{ t.nav.trust }}</NuxtLink>
          <NuxtLink to="/contact">{{ t.nav.contact }}</NuxtLink>
        </div>
        <div>
          <p class="label">{{ t.nav.contact }}</p>
          <a :href="whatsapp" target="_blank" rel="noopener">WhatsApp · {{ contactPhone }}</a>
          <a v-if="hasEmail" :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
          <span class="muted">{{ t.based }}</span>
        </div>
      </div>

      <div class="bottom muted small">
        <span>© {{ year }} {{ siteName }}. {{ t.rights }}</span>
        <span>{{ lang === 'en' ? 'Founded by' : 'Fondé par' }} Foli Samson Blaise Sallah-Folikoue</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { sectors } from '~/data/site.js'
import { whatsappLink } from '~/composables/useLang'
const { siteName, contactPhone, contactEmail } = useRuntimeConfig().public
const { t, tr, lang } = useLang()
const whatsapp = computed(() => whatsappLink(contactPhone, t.value.talkMessage))
// l'adresse d'exemple n'est pas affichée
const hasEmail = !/exemple\.com$/.test(contactEmail)
const year = new Date().getFullYear()
</script>

<style scoped>
.footer { position: relative; z-index: 10; padding-bottom: 40px; }
.top { display: grid; grid-template-columns: 1.6fr 1fr; gap: 48px; align-items: end; padding-bottom: 72px; }
.brand { display: grid; gap: 32px; }
.logo { width: clamp(120px, 14vw, 200px); aspect-ratio: 520 / 364; mix-blend-mode: screen; }
.logo img { width: 100%; height: 100%; }
.line { max-width: 18ch; }
.ctas { display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end; }
.cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; padding-top: 48px; }
.cols > div { display: grid; align-content: start; gap: 10px; font-size: 15px; }
.cols a { color: rgba(245, 243, 239, .82); transition: color .25s; }
.cols a:hover { color: #fff; }
.label { font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: #9FC7B6; margin-bottom: 6px; }
.bottom { margin-top: 64px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 24px; }
@media (max-width: 860px) {
  .top { grid-template-columns: 1fr; }
  .ctas { justify-content: flex-start; }
  .cols { grid-template-columns: 1fr; }
}
</style>
