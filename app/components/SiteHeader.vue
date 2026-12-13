<template>
  <!-- sur une page projet (après clic sur une carte), l'en-tête se cache en glissant vers le haut -->
  <header :class="{ 'is-hidden': isProject }" :style="{ '--nav-logo-default': isHome ? 0 : 1 }" class="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start px-36 pt-14 text-[calc(var(--spacing)*14)] leading-[1.35] max-md:px-16 max-md:pt-14 max-md:text-[calc(var(--spacing)*13)]">
    <NuxtLink to="/" class="pointer-events-auto relative block">
      <!-- Emplacement du logo dans la barre : sur l'accueil, le logo de la section 1 vient s'y poser
           en défilant (--nav-logo-p de 0 à 1) ; sur les autres pages, il y est directement. -->
      <span data-nav-logo class="nav-logo absolute top-0 left-0">
        <LogoMark v-if="!isHome" />
      </span>
      <span class="nav-text block">
        <span class="block">{{ siteName }}</span>
        <span class="block opacity-80">{{ t.tagline }}</span>
      </span>
    </NuxtLink>
    <!-- Choix de la langue -->
    <div class="lang pointer-events-auto ml-auto flex items-center rounded-full border border-tc/25 p-[3px]" role="group" :aria-label="t.switchTo">
      <button v-for="l in ['fr', 'en']" :key="l" type="button" class="lang-btn" :class="{ on: lang === l }" :aria-pressed="lang === l" @click="setLang(l)">{{ l.toUpperCase() }}</button>
    </div>
  </header>
</template>

<script setup>
const { siteName } = useRuntimeConfig().public
const { lang, t, setLang } = useLang()
const route = useRoute()
const isHome = computed(() => route.path === '/')
const isProject = computed(() => route.path.startsWith('/projects/'))
</script>

<style scoped>
header { transition: transform 0.7s cubic-bezier(.2,.7,.2,1), opacity 0.5s ease; }
header.is-hidden { transform: translateY(-120%); opacity: 0; }
header.is-hidden * { pointer-events: none; }
/* hauteur = les deux lignes de texte ; largeur selon le format du logo (520 x 364) */
.nav-logo { height: 2.7em; aspect-ratio: 520 / 364; }
.nav-text { margin-left: calc(var(--nav-logo-p, var(--nav-logo-default, 1)) * (2.7em * 520 / 364 + 0.8em)); }
.lang-btn {
  min-width: 2.6em;
  padding: .3em .7em;
  border-radius: 999px;
  font-size: .82em;
  font-weight: 500;
  letter-spacing: .08em;
  opacity: .55;
  cursor: pointer;
  transition: background-color .3s, color .3s, opacity .3s;
}
.lang-btn:hover { opacity: 1; }
.lang-btn.on { background: var(--tc); color: var(--bc); opacity: 1; }
</style>
