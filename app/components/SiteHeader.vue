<template>
  <!-- Sur une page projet (pop-up plein écran), l'en-tête se cache en glissant vers le haut -->
  <header class="site-header" :class="{ 'is-hidden': isProject, 'is-solid': solid || open }">
    <div class="wrap bar">
      <NuxtLink to="/" class="brand" :aria-label="siteName" @click="open = false">
        <img src="/brand/logo-mark-ink.png" alt="" width="480" height="299" class="mark" />
        <span class="name">{{ siteName }}</span>
      </NuxtLink>

      <nav class="links" :aria-label="t.menu">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link">{{ l.label }}</NuxtLink>
      </nav>

      <div class="actions">
        <div class="lang" role="group" :aria-label="t.switchTo">
          <button v-for="l in ['fr', 'en']" :key="l" type="button" :class="{ on: lang === l }" :aria-pressed="lang === l" @click="setLang(l)">{{ l.toUpperCase() }}</button>
        </div>
        <NuxtLink to="/contact" class="btn btn-dark cta">{{ t.book }}</NuxtLink>
        <button type="button" class="burger" :aria-expanded="open" :aria-label="open ? t.close : t.menu" @click="open = !open">
          <span /><span />
        </button>
      </div>
    </div>

    <!-- Menu mobile -->
    <Transition name="drawer">
      <nav v-if="open" class="drawer" :aria-label="t.menu">
        <div class="wrap">
          <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="drawer-link" @click="open = false">{{ l.label }}</NuxtLink>
          <NuxtLink to="/contact" class="btn btn-primary drawer-cta" @click="open = false">{{ t.book }} <span class="arrow">→</span></NuxtLink>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<script setup>
const { siteName } = useRuntimeConfig().public
const { lang, t, setLang } = useLang()
const route = useRoute()
const isProject = computed(() => route.path.startsWith('/projects/'))
const open = ref(false)
const solid = ref(false)

const links = computed(() => [
  { to: '/expertises', label: t.value.nav.expertises },
  { to: '/services', label: t.value.nav.services },
  { to: '/projects', label: t.value.nav.work },
  { to: '/a-propos', label: t.value.nav.about },
  { to: '/confiance', label: t.value.nav.trust },
])

const onScroll = () => { solid.value = window.scrollY > 24 }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.path, () => { open.value = false })
</script>

<style scoped>
.site-header {
  position: fixed; inset: 0 0 auto; z-index: 20;
  transition: transform .6s cubic-bezier(.2,.7,.2,1), opacity .4s ease, background-color .4s, border-color .4s;
  border-bottom: 1px solid transparent;
}
.site-header.is-solid {
  background: color-mix(in srgb, var(--bc) 86%, transparent);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  border-color: var(--line);
}
/* téléphones : pas de flou (recalculé à chaque image du défilement, très coûteux sur Android), fond plein */
@media (max-width: 768px), (pointer: coarse) {
  .site-header.is-solid { backdrop-filter: none; -webkit-backdrop-filter: none; background: var(--bc); }
}
.site-header.is-hidden { transform: translateY(-110%); opacity: 0; pointer-events: none; }

.bar { height: 76px; display: flex; align-items: center; gap: 32px; }

.brand { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-display); font-weight: 600; font-size: 20px; letter-spacing: -.03em; }
.mark { height: 24px; width: auto; transition: transform .6s cubic-bezier(.2,.7,.2,1); }
.brand:hover .mark { transform: rotate(-8deg) scale(1.06); }

.links { display: flex; gap: 28px; margin-left: auto; }
.nav-link { position: relative; font-size: 14px; color: var(--muted); transition: color .25s; }
.nav-link:hover, .nav-link.router-link-active { color: var(--tc); }
.nav-link.router-link-active::after { content: ""; position: absolute; left: 0; right: 0; bottom: -6px; height: 1px; background: var(--accent); }

.actions { display: flex; align-items: center; gap: 14px; }
.lang { display: flex; padding: 3px; border: 1px solid var(--line); border-radius: 999px; }
.lang button { min-width: 36px; padding: 5px 8px; border-radius: 999px; font-size: 12px; font-weight: 500; letter-spacing: .08em; color: var(--muted); cursor: pointer; transition: background-color .25s, color .25s; }
.lang button.on { background: var(--tc); color: var(--bc); }
.cta { height: 44px; padding: 0 20px; font-size: 14px; }

.burger { display: none; width: 44px; height: 44px; border-radius: 999px; border: 1px solid var(--line); position: relative; cursor: pointer; }
.burger span { position: absolute; left: 13px; right: 13px; height: 1.5px; background: var(--tc); transition: transform .3s, top .3s; }
.burger span:first-child { top: 17px; }
.burger span:last-child { top: 25px; }
.burger[aria-expanded="true"] span:first-child { top: 21px; transform: rotate(45deg); }
.burger[aria-expanded="true"] span:last-child { top: 21px; transform: rotate(-45deg); }

.drawer { border-top: 1px solid var(--line); padding: 20px 0 32px; }
.drawer .wrap { display: grid; }
.drawer-link { font-family: var(--font-serif); font-size: 34px; line-height: 1.1; padding: 10px 0; border-bottom: 1px solid var(--line); }
.drawer-cta { margin-top: 24px; }
.drawer-enter-active, .drawer-leave-active { transition: opacity .3s, transform .3s; }
.drawer-enter-from, .drawer-leave-to { opacity: 0; transform: translateY(-8px); }

@media (max-width: 1080px) {
  .links, .cta { display: none; }
  .actions { margin-left: auto; }
  .burger { display: block; }
}
</style>
