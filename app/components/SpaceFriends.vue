<template>
  <!-- 4 : l'astronaute et la soucoupe arrivent ensuite -->
  <div class="reveal-fade pointer-events-none fixed inset-0 z-[15] overflow-hidden" style="--d: .5s" aria-hidden="true">
    <img ref="astroImg" src="/space/astronaut.webp" alt="" class="sprite pixel" draggable="false" />
    <img ref="ufoImg" src="/space/ufo.webp" alt="" class="sprite pixel" draggable="false" />
  </div>
</template>

<script setup>
const props = defineProps({ active: { type: Boolean, default: true } })
// L'astronaute traverse lentement l'écran, comme en apesanteur, en se rapprochant
// un peu de la hauteur du curseur. Arrivé au bord, il sort, reste invisible
// ASTRO_HIDDEN ms (le temps de se retourner), puis revient dans l'autre sens.
// La soucoupe suit le curseur à ~10 cm, avec du retard ; si le curseur ne bouge
// plus pendant IDLE_DELAY ms, elle part rejoindre l'astronaute.
const ASTRO_HIDDEN = 8_000
const IDLE_DELAY = 10_000
const UFO_DISTANCE_CM = 10

const astroEl = useTemplateRef('astroImg')
const ufoEl = useTemplateRef('ufoImg')

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const rand = (a, b) => a + Math.random() * (b - a)

let raf = null
let vw = 0
let vh = 0
let unit = 1
const mouse = { x: 0, y: 0, last: 0, seen: false }

// dir : 1 = vole vers la droite, -1 = vers la gauche
const astro = { x: 0, y: 0, vx: 0, vy: 0, ty: 0, dir: 1, hiddenUntil: 0, nextTy: 0, tilt: 0, w: 0, h: 0 }
const ufo = { x: 0, y: 0, vx: 0, tilt: 0, w: 0, h: 0 }

function measure() {
  vw = window.innerWidth
  vh = window.innerHeight
  // Même unité que --spacing (maquette 1536 px), plus petite sur mobile
  unit = vw >= 768 ? vw / 1536 : (vw / 390) * 0.5
  astro.h = 92 * unit // petit
  astro.w = astro.h * (389 / 500)
  ufo.w = 300 * unit // comme le logo
  ufo.h = ufo.w * (275 / 500)
  for (const [el, s] of [[astroEl.value, astro], [ufoEl.value, ufo]]) {
    if (el) { el.style.width = `${s.w}px`; el.style.height = `${s.h}px` }
  }
}

// Hauteur visée : un point au hasard, attiré vers la hauteur du curseur
function pickHeight(now) {
  const ry = rand(vh * 0.15, vh * 0.85)
  astro.ty = mouse.seen ? ry + (mouse.y - ry) * rand(0.2, 0.5) : ry
  astro.nextTy = now + rand(4000, 8000)
}

function onMove(e) {
  mouse.x = e.clientX
  mouse.y = e.clientY
  mouse.last = performance.now()
  mouse.seen = true
}

let prev = 0
function tick(now) {
  const dt = Math.min(3, (now - prev) / 16.67 || 1)
  prev = now
  const t = now / 1000
  const el = astroEl.value

  // ---- Astronaute ----
  const margin = astro.w * 1.5
  if (astro.hiddenUntil) {
    // Caché hors de l'écran : il se retourne puis revient par le même bord
    if (now >= astro.hiddenUntil) {
      astro.hiddenUntil = 0
      astro.dir = -astro.dir
      astro.x = astro.dir > 0 ? -margin : vw + margin
      astro.y = rand(vh * 0.2, vh * 0.8)
      astro.vx = 0
      astro.vy = 0
      astro.tilt = 0
      pickHeight(now)
      el.style.visibility = 'visible'
    }
  } else {
    if (now > astro.nextTy) pickHeight(now)
    // Apesanteur : vitesse lente, changements très doux
    const speed = 0.7 * Math.max(unit, 0.6)
    astro.vx += (astro.dir * speed - astro.vx) * 0.01 * dt
    astro.vy += (clamp((astro.ty - astro.y) * 0.004, -0.35, 0.35) - astro.vy) * 0.01 * dt
    astro.x += astro.vx * dt
    astro.y += astro.vy * dt

    // Sorti de l'écran : il disparaît pendant ASTRO_HIDDEN ms
    if ((astro.dir > 0 && astro.x > vw + margin) || (astro.dir < 0 && astro.x < -margin)) {
      astro.hiddenUntil = now + ASTRO_HIDDEN
      el.style.visibility = 'hidden'
    }
  }

  if (!astro.hiddenUntil) {
    // L'image regarde vers la gauche : on la retourne quand il vole vers la droite
    const flip = astro.dir > 0 ? -1 : 1
    // Tête légèrement penchée vers l'avant et selon la montée / descente
    const targetTilt = astro.dir * 8 + astro.vy * 25 * astro.dir
    astro.tilt += (targetTilt - astro.tilt) * 0.02 * dt
    const bob = Math.sin(t * 0.7) * 5 * unit
    const wobble = Math.sin(t * 0.45) * 5
    el.style.transform =
      `translate3d(${astro.x - astro.w / 2}px, ${astro.y - astro.h / 2 + bob}px, 0) rotate(${astro.tilt + wobble}deg) scaleX(${flip})`
  }

  // ---- Soucoupe : à ~10 cm du curseur, réagit lentement ----
  const idle = !mouse.seen || now - mouse.last > IDLE_DELAY
  const prevX = ufo.x
  let tx, ty, ease
  if (idle) {
    // Rejoint l'astronaute (ou l'attend au bord de l'écran quand il est caché)
    const ax = clamp(astro.x, ufo.w, vw - ufo.w)
    const ay = clamp(astro.y, ufo.h, vh - ufo.h)
    tx = ax + Math.cos(t * 0.7) * (astro.w * 1.4 + ufo.w * 0.35)
    ty = ay - astro.h * 0.9 + Math.sin(t * 0.7) * astro.h * 0.4
    ease = 0.018
  } else {
    // 10 cm ≈ 378 px CSS, réduit sur les petits écrans
    const dist = Math.min(UFO_DISTANCE_CM * 37.8, vw * 0.28)
    const dx = ufo.x - mouse.x
    const dy = ufo.y - mouse.y
    const len = Math.hypot(dx, dy) || 1
    tx = mouse.x + (dx / len) * dist
    ty = mouse.y + (dy / len) * dist
    ease = 0.025
  }
  tx = clamp(tx, ufo.w / 2, vw - ufo.w / 2)
  ty = clamp(ty, ufo.h / 2, vh - ufo.h / 2)
  ufo.x += (tx - ufo.x) * ease * dt
  ufo.y += (ty - ufo.y) * ease * dt
  ufo.vx += ((ufo.x - prevX) / dt - ufo.vx) * 0.1
  ufo.tilt += (clamp(ufo.vx * 4, -22, 22) - ufo.tilt) * 0.08 * dt
  const hover = Math.sin(t * 2.1) * 5 * unit
  ufoEl.value.style.transform =
    `translate3d(${ufo.x - ufo.w / 2}px, ${ufo.y - ufo.h / 2 + hover}px, 0) rotate(${ufo.tilt}deg)`

  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  measure()
  astro.dir = Math.random() < 0.5 ? 1 : -1
  astro.x = vw * (astro.dir > 0 ? 0.25 : 0.75)
  astro.y = vh * 0.6
  pickHeight(performance.now())
  ufo.x = vw * 0.75
  ufo.y = vh * 0.3
  mouse.x = vw / 2
  mouse.y = vh / 2
  window.addEventListener('resize', measure)
  window.addEventListener('pointermove', onMove, { passive: true })
  if (props.active) raf = requestAnimationFrame(tick)
})
// en pause quand l'accueil est caché (page projet ouverte) : aucun calcul inutile
watch(() => props.active, on => {
  cancelAnimationFrame(raf)
  if (on) { prev = 0; raf = requestAnimationFrame(tick) }
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', measure)
  window.removeEventListener('pointermove', onMove)
})
</script>

<style scoped>
.sprite {
  position: absolute;
  top: 0;
  left: 0;
  max-width: none;
  will-change: transform;
  user-select: none;
}
/* Garde les pixels nets pour les sprites en pixel art */
.pixel { image-rendering: pixelated; }
</style>
