<template>
  <!-- L'image (1re image de la vidéo) s'affiche tout de suite (bon FCP/LCP) ;
       la vidéo prend le relais en fondu seulement si elle se charge vite. -->
  <div class="relative h-full w-full">
    <img
      src="/space/logo-poster.webp"
      :alt="siteName"
      width="520"
      height="364"
      :fetchpriority="priority ? 'high' : 'auto'"
      class="block h-full w-full select-none"
      draggable="false"
    />
    <video
      v-if="useVideo"
      ref="videoEl"
      class="absolute inset-0 h-full w-full transition-opacity duration-700"
      :class="playing ? 'opacity-100' : 'opacity-0'"
      muted
      loop
      playsinline
      preload="auto"
      aria-hidden="true"
      @playing="onPlaying"
    >
      <source src="/space/logo.mp4" type="video/mp4" />
    </video>
  </div>
</template>

<script setup>
// La vidéo remplace l'image seulement si elle joue moins de VIDEO_BUDGET ms après son lancement
// (sinon on garde l'image). Vitesse x4 sur les 10 % du début, x3 à partir de 75 %.
const VIDEO_BUDGET = 8_000
const FAST_START = 0.1
const FAST_END = 0.75
const START_RATE = 4 // vitesse des 10 % du début
const END_RATE = 3 // vitesse à partir de 75 %

const props = defineProps({ priority: { type: Boolean, default: false } })
const { siteName } = useRuntimeConfig().public
const useVideo = ref(false)
const playing = ref(false)
const videoEl = useTemplateRef('videoEl')
let giveUp = 0
let raf = 0

async function start() {
  useVideo.value = true
  await nextTick()
  const v = videoEl.value
  if (!v) return
  // lecture automatique sur mobile : la vidéo doit être muette et « inline » dès le départ
  v.muted = true
  v.defaultMuted = true
  v.setAttribute('muted', '')
  v.setAttribute('playsinline', '')
  v.setAttribute('webkit-playsinline', '')
  // trop lent : on abandonne et on garde l'image
  giveUp = setTimeout(() => { if (!playing.value) useVideo.value = false }, VIDEO_BUDGET)
  // play() tout de suite : sur iPhone, Safari ne télécharge rien avant (pas de préchargement)
  v.play().catch(() => {
    // lecture refusée (ex. mode économie d'énergie sur iPhone) : on garde l'image
    clearTimeout(giveUp)
    useVideo.value = false
  })
}

// la vidéo est vraiment en train de jouer : fondu, puis réglage de la vitesse
function onPlaying() {
  const v = videoEl.value
  if (!v || playing.value || !useVideo.value) return
  clearTimeout(giveUp)
  playing.value = true
  syncPlayback()
  const speed = () => {
    const p = v.duration ? v.currentTime / v.duration : 0
    const rate = p < FAST_START ? START_RATE : p >= FAST_END ? END_RATE : 1
    if (v.playbackRate !== rate) v.playbackRate = rate
    raf = requestAnimationFrame(speed)
  }
  speed()
}

// Le logo de l'accueil ne tourne que s'il est visible au centre : en pause quand il est rangé
// dans la barre (on parcourt les réalisations), sous un projet ouvert ou dans un onglet caché.
const route = useRoute()
function syncPlayback() {
  const v = videoEl.value
  if (!v || !playing.value || !props.priority) return
  const visible = route.path === '/' && window.scrollY < window.innerHeight * 0.45 && !document.hidden
  if (visible && v.paused) v.play().catch(() => {})
  else if (!visible && !v.paused) v.pause()
}
let syncQueued = false
const queueSync = () => { if (!syncQueued) { syncQueued = true; requestAnimationFrame(() => { syncQueued = false; syncPlayback() }) } }
watch(() => route.path, queueSync)

// la vidéo ne se télécharge qu'après le chargement de la page (n'affecte pas le LCP)
// et après l'ouverture du préchargeur (l'ouverture du rideau reste fluide)
const preloading = useState('preloading', () => false)
let afterCurtain = null
let started = false
function startWhenReady() {
  if (started || document.readyState !== 'complete') return
  if (preloading.value) return
  started = true
  afterCurtain = setTimeout(start, 1500)
}
watch(preloading, startWhenReady)
onMounted(() => {
  window.addEventListener('scroll', queueSync, { passive: true })
  document.addEventListener('visibilitychange', queueSync)
  startWhenReady()
  window.addEventListener('load', startWhenReady, { once: true })
})
onBeforeUnmount(() => {
  clearTimeout(giveUp)
  cancelAnimationFrame(raf)
  clearTimeout(afterCurtain)
  window.removeEventListener('scroll', queueSync)
  document.removeEventListener('visibilitychange', queueSync)
  window.removeEventListener('load', startWhenReady)
})
</script>
