<template>
  <!-- L'image (1re image de la vidéo) s'affiche tout de suite (bon FCP/LCP) ;
       la vidéo prend le relais en fondu dès qu'elle joue. -->
  <div ref="root" class="relative h-full w-full">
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
      :preload="priority ? 'auto' : 'none'"
      aria-hidden="true"
      @playing="onPlaying"
    >
      <source src="/space/logo.mp4" type="video/mp4" />
    </video>
  </div>
</template>

<script setup>
// L'image reste affichée jusqu'à ce que la vidéo joue vraiment, puis la vidéo prend le relais en fondu
// (même sur une connexion lente : plus d'abandon au bout de quelques secondes).
// Rotation à vitesse constante (vidéo à 60 images/s, boucle sans raccord visible).
const RATE = 0.8 // un peu ralentie : rotation douce à l'œil

const props = defineProps({ priority: { type: Boolean, default: false } })
const { siteName } = useRuntimeConfig().public
const useVideo = ref(false)
const playing = ref(false)
const videoEl = useTemplateRef('videoEl')
const root = useTemplateRef('root')
let retryArmed = false
let inView = false
let io = null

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
  // play() tout de suite : sur iPhone, Safari ne télécharge rien avant (pas de préchargement)
  v.play().catch(armRetry)
}

// lecture refusée (ex. mode économie d'énergie sur iPhone) : l'image reste, et on relance la vidéo
// au prochain toucher ou clic sur la page (Safari l'autorise alors)
const retry = () => {
  retryArmed = false
  const v = videoEl.value
  if (v && !playing.value) v.play().catch(armRetry)
}
function armRetry() {
  if (retryArmed) return
  retryArmed = true
  window.addEventListener('pointerdown', retry, { once: true, passive: true })
  window.addEventListener('touchend', retry, { once: true, passive: true })
}

// la vidéo est vraiment en train de jouer : fondu, puis réglage de la vitesse
function onPlaying() {
  const v = videoEl.value
  if (!v || playing.value || !useVideo.value) return
  playing.value = true
  v.playbackRate = RATE
  syncPlayback()
}

// Le logo de l'accueil tourne aussi une fois rangé dans la barre ;
// en pause seulement sous un projet ouvert (la barre est alors cachée) ou dans un onglet caché.
const route = useRoute()
function syncPlayback() {
  const v = videoEl.value
  if (!v || !playing.value) return
  // pied de page : ne tourne que s'il est à l'écran (pas de décodage vidéo pour rien sur mobile)
  const visible = props.priority ? route.path === '/' && !document.hidden : inView && !document.hidden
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
  // pied de page : la vidéo (≈ 0,5 Mo) n'est téléchargée que si on s'en approche
  if (!props.priority && !inView) return
  started = true
  afterCurtain = setTimeout(start, props.priority ? 1500 : 0)
}
watch(preloading, startWhenReady)
onMounted(() => {
  if (!props.priority && root.value) {
    io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      if (inView) startWhenReady()
      queueSync()
    }, { rootMargin: '600px 0px' })
    io.observe(root.value)
  }
  document.addEventListener('visibilitychange', queueSync)
  startWhenReady()
  window.addEventListener('load', startWhenReady, { once: true })
})
onBeforeUnmount(() => {
  clearTimeout(afterCurtain)
  window.removeEventListener('pointerdown', retry)
  window.removeEventListener('touchend', retry)
  io?.disconnect()
  document.removeEventListener('visibilitychange', queueSync)
  window.removeEventListener('load', startWhenReady)
})
</script>
