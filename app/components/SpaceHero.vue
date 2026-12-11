<template>
  <section ref="root" class="pointer-events-none relative h-svh overflow-hidden" aria-label="Dreamspace">
    <!-- Logo : au centre ; en défilant vers la section 2 il vient se poser dans la barre de navigation -->
    <!-- placé dans <body>, sous tout le reste (z -1) : seul le fond noir est derrière lui -->
    <Teleport to="body">
    <div ref="logoEl" class="logo pointer-events-none fixed will-change-transform top-0 left-0 -z-1 w-[calc(var(--spacing)*170)] max-md:w-[calc(var(--spacing)*95)]" style="aspect-ratio: 520 / 364; transform: translate(calc(50vw - 50%), calc(50svh - 50%))">
      <!-- 1 : le logo -->
      <div class="reveal h-full w-full" style="--d: 0s"><LogoMark priority /></div>
    </div>
    <StarField class="reveal-fade" style="--d: 0s" />
    </Teleport>

    <!-- Lune : coin supérieur gauche, sous le nom du site -->
    <!-- 2 : la lune -->
    <div class="reveal absolute top-[calc(var(--spacing)*120)] left-[calc(var(--spacing)*90)] w-[calc(var(--spacing)*170)] max-md:top-[calc(var(--spacing)*90)] max-md:left-[calc(var(--spacing)*20)] max-md:w-[calc(var(--spacing)*95)]" style="--d: .12s">
      <img
        src="/space/moon.webp"
        alt=""
        width="695"
        height="700"
        fetchpriority="high"
        class="moon block w-full select-none"
        draggable="false"
      />
    </div>

    <!-- Planètes -->
    <div
      v-for="p in planets"
      :key="p.id"
      class="planet absolute -translate-x-1/2 -translate-y-1/2"
      :class="p.state"
      :style="{ left: p.x + '%', top: p.y + '%', '--size': p.size }"
    >
      <!-- 3 : la planète (la première seulement ; les suivantes ont leur propre apparition) -->
      <div :class="{ reveal: p.first }" style="--d: .24s"><img :src="p.src" alt="" width="800" height="502" :fetchpriority="p.first ? 'high' : 'auto'" class="block w-full select-none" draggable="false" /></div>
      <div v-if="p.state === 'dying'" class="explosion">
        <span v-for="i in 14" :key="i" class="debris" :style="debrisStyle(i)" />
      </div>
    </div>

    <!-- Météorite -->
    <img
      v-show="meteor.visible"
      ref="meteorImg"
      src="/space/meteor.webp"
      alt=""
      class="pointer-events-none absolute top-0 left-0 w-[calc(var(--spacing)*240)] select-none max-md:w-[calc(var(--spacing)*120)]"
      draggable="false"
    />
  </section>
</template>

<script setup>
// Une météorite passe (voir METEOR_DELAYS) et détruit la planète ;
// une nouvelle planète réapparaît ensuite ailleurs.
// Délais successifs entre deux passages, en boucle
const METEOR_DELAYS = [30_000, 60_000, 90_000]
// Nouvelle planète 10 s après l'explosion
const RESPAWN_DELAY = 10_000

// Vol du logo : centre de la section 1 -> emplacement [data-nav-logo] de la barre de navigation
const logoEl = useTemplateRef('logoEl')
let flyRaf = 0
let lastFly = ''
const smooth = t => t * t * (3 - 2 * t)
// mesures mises en cache (recalculées seulement si la fenêtre change de taille) ;
// la variable --nav-logo-p est posée sur l'en-tête seul (pas sur <html>, qui recalculerait toute la page)
let geo = null
const queueFly = () => { if (!flyRaf) flyRaf = requestAnimationFrame(flyLogo) }
let lastP = -1
function flyLogo() {
  flyRaf = 0
  const el = logoEl.value
  const vw = innerWidth, vh = innerHeight, y = scrollY
  const key = vw + ',' + vh + ',' + y
  if (!el || key === lastFly) return
  if (!geo || geo.vw !== vw || geo.vh !== vh) {
    const slot = document.querySelector('[data-nav-logo]')
    if (!slot) return
    const r = slot.getBoundingClientRect()
    geo = { vw, vh, w: el.offsetWidth, h: el.offsetHeight, tx: r.left + r.width / 2, ty: r.top + r.height / 2, sw: r.width, header: slot.closest('header') }
    lastP = -1
  }
  lastFly = key
  const p = smooth(Math.min(1, Math.max(0, y / (vh * 0.55))))
  if (p === 1 && lastP === 1) return // déjà posé dans la barre : rien à faire
  const { w, h, tx, ty, sw, header } = geo
  const cx = vw / 2 + (tx - vw / 2) * p
  const cy = vh / 2 - y + (ty - (vh / 2 - y)) * p
  const sc = 1 + (sw / w - 1) * p
  el.style.transform = `translate3d(${(cx - w / 2).toFixed(1)}px, ${(cy - h / 2).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`
  if (p !== lastP) header?.style.setProperty('--nav-logo-p', p.toFixed(3))
  lastP = p
}

// Toutes les images du dossier app/assets/planets, dans l'ordre des noms de fichier.
// Une nouvelle planète apparaît à chaque explosion (la suivante de la liste).
const PLANETS = Object.entries(import.meta.glob('~/assets/planets/*.{webp,png,jpg,jpeg,svg}', { eager: true, import: 'default' }))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src]) => src)
let planetIndex = 0
const nextPlanet = () => PLANETS[planetIndex++ % PLANETS.length]

const { siteName } = useRuntimeConfig().public
const root = ref(null)
const meteorEl = useTemplateRef('meteorImg')
const meteor = reactive({ visible: false })

// Tailles en unités de maquette (--spacing) : les planètes sont les plus grandes
const PLANET_SIZE = 440
const rand = (a, b) => a + Math.random() * (b - a)

// Taille d'une planète en pixels (même échelle que --spacing, réduite sur mobile)
const unitPx = w => (w >= 768 ? w / 1536 : (w / 390) * 0.43)

// Cherche une position libre (en %) : loin du logo, de la lune, des bords et des autres planètes
function findSpot(others, region) {
  const box = root.value.getBoundingClientRect()
  const u = unitPx(box.width)
  const r = (PLANET_SIZE * u) / 2
  const blocked = [
    { x: box.width / 2, y: box.height / 2, r: 170 * u }, // logo
    { x: 175 * u, y: 205 * u, r: 100 * u }, // lune
    ...others.map(p => ({ x: (p.x / 100) * box.width, y: (p.y / 100) * box.height, r: (PLANET_SIZE * u) / 2 })),
  ]
  let best = null
  for (let i = 0; i < 80; i++) {
    const x = region ? region.x() * box.width : rand(r, box.width - r)
    const y = region ? region.y() * box.height : rand(90 * u + r, box.height - r)
    const gap = Math.min(...blocked.map(b => Math.hypot(x - b.x, y - b.y) - b.r - r))
    if (!best || gap > best.gap) best = { x, y, gap }
    if (gap > 20 * u) break
  }
  return { x: (best.x / box.width) * 100, y: (best.y / box.height) * 100 }
}

let uid = 0
const makePlanet = (others, region) => ({
  id: ++uid,
  src: nextPlanet(),
  state: 'spawning',
  size: PLANET_SIZE,
  ...findSpot(others, region),
})

const planets = ref([{ id: 0, first: true, src: nextPlanet(), state: 'alive', size: PLANET_SIZE, x: 84, y: 75 }])

// Une seule planète, toujours en bas à droite (position légèrement variable)
function bottomCorner() {
  return { x: () => rand(0.8, 0.88), y: () => rand(0.72, 0.78) }
}
const debrisStyle = i => {
  const a = (i / 14) * Math.PI * 2 + Math.random() * 0.4
  const d = 80 + Math.random() * 90
  return { '--dx': `${Math.cos(a) * d}%`, '--dy': `${Math.sin(a) * d}%`, '--delay': `${Math.random() * 80}ms` }
}

let timer = null
let raf = null
const timeouts = []
const later = (fn, ms) => timeouts.push(setTimeout(fn, ms))

let inFlight = false

function strike() {
  // Une seule météorite à la fois, et jamais quand l'onglet est caché (le rAF y est en pause)
  if (inFlight || document.hidden) return
  const alive = planets.value.filter(p => p.state === 'alive')
  const el = meteorEl.value
  const box = root.value?.getBoundingClientRect()
  if (!alive.length || !el || !box) return
  const target = alive[Math.floor(Math.random() * alive.length)]

  // Trajectoire : part du haut, hors écran, du côté opposé à la planète
  const tx = (target.x / 100) * box.width
  const ty = (target.y / 100) * box.height
  const fromRight = tx < box.width / 2
  const sx = fromRight ? box.width + 300 : -300
  const sy = -300 - Math.random() * 200
  // La tête de la météorite pointe naturellement vers le bas à gauche (~155°)
  const angle = (Math.atan2(ty - sy, tx - sx) * 180) / Math.PI - 155
  const w = el.offsetWidth || 240
  const h = el.offsetHeight || 130

  inFlight = true
  meteor.visible = true
  const duration = 1500
  const start = performance.now()
  const step = now => {
    const t = Math.min(1, (now - start) / duration)
    const e = t * t // accélère jusqu'à l'impact
    // La tête de l'image se trouve vers 20 % de la largeur, 70 % de la hauteur
    const x = sx + (tx - sx) * e - w * 0.2
    const y = sy + (ty - sy) * e - h * 0.7
    el.style.transformOrigin = '20% 70%'
    el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`
    if (t < 1) raf = requestAnimationFrame(step)
    else impact(target)
  }
  raf = requestAnimationFrame(step)
}

function impact(target) {
  meteor.visible = false
  inFlight = false
  if (target.state !== 'alive') return
  target.state = 'dying'
  later(() => {
    // Toujours une seule planète à l'écran : la nouvelle remplace l'ancienne
    planets.value = [makePlanet([], bottomCorner())]
    // passer par le tableau réactif (et non l'objet brut) pour que le changement d'état soit suivi
    const planet = planets.value.at(-1)
    later(() => (planet.state = 'alive'), 900)
  }, RESPAWN_DELAY)
}

onMounted(() => {
  flyLogo()
  window.addEventListener('scroll', queueFly, { passive: true })
  window.addEventListener('resize', queueFly)
  let step = 0
  const schedule = () => {
    timer = setTimeout(() => { strike(); schedule() }, METEOR_DELAYS[step++ % METEOR_DELAYS.length])
  }
  schedule()
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  cancelAnimationFrame(flyRaf)
  window.removeEventListener('scroll', queueFly)
  window.removeEventListener('resize', queueFly)
  geo?.header?.style.removeProperty('--nav-logo-p')
  cancelAnimationFrame(raf)
  timeouts.forEach(clearTimeout)
})
</script>

<style scoped>
.planet {
  width: calc(var(--spacing) * var(--size));
  will-change: transform;
}
@media (max-width: 767px) {
  .planet { width: calc(var(--spacing) * var(--size) * 0.43); }
}
.planet img { animation: drift 9s ease-in-out infinite; }
.planet.spawning img { animation: pop 0.9s cubic-bezier(.2, 1.6, .4, 1) both; }
.planet.dying img { animation: blast 0.8s ease-in forwards; }

.moon { animation: drift 12s ease-in-out infinite; scale: -1 1; }

@keyframes drift {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-3%) rotate(2deg); }
}
@keyframes pop {
  from { transform: scale(0); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
@keyframes blast {
  0% { transform: scale(1); filter: brightness(1); }
  25% { transform: scale(1.12); filter: brightness(2.2); }
  100% { transform: scale(0.2); opacity: 0; filter: brightness(3); }
}

/* Explosion : flash + débris */
.explosion {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.explosion::before {
  content: '';
  position: absolute;
  inset: -20%;
  border-radius: 50%;
  background: radial-gradient(circle, #fff7c2 0%, #ffb13b 30%, #ff5a1f 55%, transparent 70%);
  animation: flash 1.2s ease-out forwards;
}
.debris {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6%;
  aspect-ratio: 1;
  border-radius: 40%;
  background: #ff7a2f;
  box-shadow: 0 0 10px #ffb13b;
  animation: debris 1.4s cubic-bezier(.1, .7, .3, 1) var(--delay) forwards;
}
.debris:nth-child(3n) { background: #8a4b2a; box-shadow: none; }
@keyframes flash {
  0% { transform: scale(0.2); opacity: 1; }
  100% { transform: scale(1.6); opacity: 0; }
}
@keyframes debris {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
  100% { transform: translate(calc(-50% + var(--dx) * 4), calc(-50% + var(--dy) * 4)) scale(0.3) rotate(220deg); opacity: 0; }
}
</style>
