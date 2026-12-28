<template>
  <canvas
    ref="canvas"
    class="slider-canvas fixed inset-0 z-0 block h-full w-full touch-pan-y select-none"
    :class="isOpen ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'"
    aria-hidden="true"
  />
</template>

<script>
import { popupScroll } from '~/composables/popupScroll'
import * as THREE from 'three'
import { MOTION_LERP, SLIDE, CURVE } from '~/composables/useConfig'

const vertexShader = /* glsl */ `
  uniform vec2 uPlaneRes;
  uniform float uOffset;   // position de la carte le long du cylindre (px)
  uniform float uCurveR;   // rayon du cylindre (px)
  uniform float uY;
  uniform float uHero;
  uniform float uVelocity;
  varying vec2 vUv;
  varying float vShade;

  void main() {
    vUv = uv;
    float x = uOffset + position.x * uPlaneRes.x;
    float y = position.y * uPlaneRes.y + uY;

    // Enroulement des cartes sur un cylindre vu de l'extérieur
    float th = x / uCurveR;
    vec3 curved = vec3(sin(th) * uCurveR, y, (cos(th) - 1.0) * uCurveR);
    vec3 flatPos = vec3(x, y, 0.0);
    vec3 p = mix(curved, flatPos, uHero);

    // Légère déformation selon la vitesse du slider
    p.z += sin(uv.x * 3.14159265) * uVelocity * (1.0 - uHero);

    // Plus la surface s'éloigne de face, plus elle s'assombrit
    vShade = mix(cos(clamp(th, -1.57, 1.57)), 1.0, uHero);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uImageRes;
  uniform vec2 uPlaneRes;
  uniform vec2 uLight;
  uniform float uActive;
  uniform float uHero;
  uniform float uRadius;
  uniform float uAlpha;
  varying vec2 vUv;
  varying float vShade;

  vec2 coverUv(vec2 uv, vec2 plane, vec2 img) {
    float rp = plane.x / plane.y;
    float ri = img.x / img.y;
    vec2 scale = rp < ri ? vec2(rp / ri, 1.0) : vec2(1.0, ri / rp);
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    float closed = 1.0 - uHero;

    vec2 uv = coverUv(vUv, uPlaneRes, uImageRes);
    uv = (uv - 0.5) * (1.0 - 0.04 * closed) + 0.5;
    uv += uLight * 0.008 * closed;
    vec3 color = texture2D(uTexture, uv).rgb;

    // Cartes latérales : légèrement atténuées (fond clair), carte centrale : pleine lumière
    color *= mix(0.78, 1.0, uActive) * mix(0.6, 1.0, vShade);

    // Reflet doux qui suit la souris
    vec2 lightPos = 0.5 + uLight * 0.55;
    float spec = smoothstep(0.9, 0.0, distance(vUv, lightPos));
    color += pow(spec, 3.0) * 0.08 * uActive * closed;

    // Coins arrondis (en pixels)
    vec2 q = abs(vUv - 0.5) * uPlaneRes - (uPlaneRes * 0.5 - uRadius);
    float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
    float mask = 1.0 - smoothstep(-1.0, 0.5, sd);

    gl_FragColor = vec4(color, uAlpha * mask);
  }
`

// Visuel de remplacement qui imite la capture d'un site : dégradé, titre, bouton.
function drawPlaceholder(canvas, project, seed) {
  const w = canvas.width
  const h = canvas.height
  const ctx = canvas.getContext('2d')
  const [a, b, d] = project.colors || ['#111', '#333', '#999']

  let s = seed * 9301 + 49297
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280)

  ctx.globalCompositeOperation = 'source-over'
  ctx.globalAlpha = 1
  const g = ctx.createLinearGradient(0, 0, w, h)
  g.addColorStop(0, a)
  g.addColorStop(1, b)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)

  ctx.globalCompositeOperation = 'screen'
  for (let i = 0; i < 6; i++) {
    const x = rand() * w
    const y = rand() * h
    const r = 260 + rand() * 600
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r)
    rg.addColorStop(0, i % 2 ? d : b)
    rg.addColorStop(1, 'transparent')
    ctx.globalAlpha = 0.3 + rand() * 0.35
    ctx.fillStyle = rg
    ctx.fillRect(0, 0, w, h)
  }

  // Assombrit la gauche pour la lisibilité du texte
  ctx.globalCompositeOperation = 'source-over'
  ctx.globalAlpha = 1
  const shade = ctx.createLinearGradient(0, 0, w * 0.75, 0)
  shade.addColorStop(0, 'rgba(0,0,0,0.45)')
  shade.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, w, h)

  const font = '"Inter Tight", system-ui, sans-serif'
  const left = w * 0.07

  // Fausse barre de navigation
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.font = `600 26px ${font}`
  ctx.textBaseline = 'middle'
  ctx.fillText(project.title.toUpperCase(), left, 64)
  ctx.font = `400 24px ${font}`
  ctx.textAlign = 'right'
  ctx.fillText('Menu', w - left, 64)
  ctx.textAlign = 'left'

  // Titre principal
  ctx.fillStyle = '#fff'
  ctx.textBaseline = 'alphabetic'
  ctx.font = `600 104px ${font}`
  const words = (project.summary || project.title).split(' ')
  const lines = []
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > w * 0.62 && line) {
      lines.push(line)
      line = word
    } else line = test
  }
  lines.push(line)
  const lh = 112
  const top = h * 0.5 - ((lines.length - 1) * lh) / 2 - 30
  lines.slice(0, 4).forEach((l, i) => ctx.fillText(l, left, top + i * lh))

  // Bouton
  const by = top + Math.min(lines.length, 4) * lh + 10
  ctx.font = `500 28px ${font}`
  const label = 'Voir le projet'
  const bw = ctx.measureText(label).width + 72
  ctx.beginPath()
  ctx.roundRect(left, by - 4, bw, 72, 36)
  ctx.fillStyle = '#fff'
  ctx.fill()
  ctx.fillStyle = '#111'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, left + 36, by + 32)

  // Grain
  const img = ctx.getImageData(0, 0, w, h)
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 16
    img.data[i] += n
    img.data[i + 1] += n
    img.data[i + 2] += n
  }
  ctx.putImageData(img, 0, 0)
}

// Texture d'attente minuscule (noire) pendant le chargement d'une vraie image
function createBlankTexture() {
  const texture = new THREE.DataTexture(new Uint8Array([10, 10, 10, 255]), 1, 1)
  texture.needsUpdate = true
  return { texture, width: 16, height: 10 }
}

function createPlaceholderTexture(project, seed) {
  const canvas = document.createElement('canvas')
  canvas.width = 1600
  canvas.height = 968
  drawPlaceholder(canvas, project, seed)
  const texture = new THREE.CanvasTexture(canvas)
  texture.minFilter = THREE.LinearFilter
  // Redessine une fois la police chargée
  document.fonts?.ready.then(() => {
    drawPlaceholder(canvas, project, seed)
    texture.needsUpdate = true
    forceRender = true
  })
  return { texture, width: canvas.width, height: canvas.height }
}

// Passe à true quand une texture change : force un nouveau rendu
let forceRender = true

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
const lerp = (a, b, t) => a + (b - a) * t
const mod = (a, n) => ((a % n) + n) % n
// Ramène un écart d'index dans [-n/2, n/2[ pour une boucle infinie
const wrap = (d, n) => mod(d + n / 2, n) - n / 2

export default {
  name: 'Slider',

  props: {
    projects: { type: Array, required: true },
    activeIndex: { type: Number, default: -1 },
    // Position verticale du carrousel dans la page, en hauteurs d'écran
    anchor: { type: Number, default: 0 },
    // Le carrousel réagit à la molette et au clavier (page d'accueil)
    enabled: { type: Boolean, default: true },
  },

  emits: ['change', 'progress', 'open'],

  computed: {
    isOpen() {
      return this.activeIndex >= 0
    },
  },

  watch: {
    enabled() {
      forceRender = true
    },
    activeIndex(index) {
      if (index >= 0) this.goToIndex(index)
      this.heroOpenTarget = index >= 0 ? 1 : 0
    },
  },

  created() {
    // État d'animation volontairement non réactif (mis à jour à chaque frame)
    this.pos = 0
    this.target = 0
    this.prevPos = 0
    this.velocity = 0
    this.tiltTargetX = 0
    this.tiltTargetY = 0
    this.tiltCurrentX = 0
    this.tiltCurrentY = 0
    this.lightTargetX = 0
    this.lightTargetY = 0
    this.lightCurrentX = 0
    this.lightCurrentY = 0
    this.heroOpenAmount = 0
    this.heroOpenTarget = 0
    this.scrollCurrent = 0
    this.lastIndex = -1
    this.lastProgress = -1
    this.drag = null
    this.wheelBase = null
    this.snapTimer = null
    this.rafId = null
    this.mouse = null
    this.anchorShift = 0
  },

  mounted() {
    this.tick = this.tick.bind(this)
    this.initScene()

    if (this.activeIndex >= 0) {
      this.pos = this.target = this.prevPos = this.activeIndex
      this.heroOpenAmount = this.heroOpenTarget = 1
    }
    this.emitChange()

    this.onResize = this.onResize.bind(this)
    this.onWheel = this.onWheel.bind(this)
    this.onPointerDown = this.onPointerDown.bind(this)
    this.onPointerMove = this.onPointerMove.bind(this)
    this.onPointerUp = this.onPointerUp.bind(this)
    this.onKey = this.onKey.bind(this)

    window.addEventListener('resize', this.onResize)
    window.addEventListener('wheel', this.onWheel, { passive: false })
    window.addEventListener('pointermove', this.onPointerMove)
    window.addEventListener('pointerup', this.onPointerUp)
    window.addEventListener('keydown', this.onKey)
    this.$refs.canvas.addEventListener('pointerdown', this.onPointerDown)

    this.onRefresh = () => { forceRender = true }
    document.addEventListener('visibilitychange', this.onRefresh)
    window.addEventListener('pageshow', this.onRefresh)
    window.addEventListener('focus', this.onRefresh)
    this.$refs.canvas.addEventListener('webglcontextrestored', this.onRefresh)

    this.onResize()
    this.rafId = requestAnimationFrame(this.tick)
  },

  beforeUnmount() {
    cancelAnimationFrame(this.rafId)
    clearTimeout(this.snapTimer)
    window.removeEventListener('resize', this.onResize)
    window.removeEventListener('wheel', this.onWheel)
    window.removeEventListener('pointermove', this.onPointerMove)
    window.removeEventListener('pointerup', this.onPointerUp)
    window.removeEventListener('keydown', this.onKey)
    document.removeEventListener('visibilitychange', this.onRefresh)
    window.removeEventListener('pageshow', this.onRefresh)
    window.removeEventListener('focus', this.onRefresh)
    this.$refs.canvas?.removeEventListener('pointerdown', this.onPointerDown)
    this.meshes.forEach(m => {
      m.material.uniforms.uTexture.value.dispose()
      m.material.dispose()
      m.userData.video?.pause()
    })
    this.geometry.dispose()
    this.renderer.dispose()
  },

  methods: {
    initScene() {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.$refs.canvas,
        // le lissage des bords coûte cher : inutile sur les écrans à haute densité (déjà nets)
        antialias: window.devicePixelRatio < 1.25,
        alpha: true,
        powerPreference: 'high-performance',
      })
      // résolution plafonnée (le canvas couvre tout l'écran) ; abaissée plus bas si la machine peine
      this.pixelRatio = Math.min(window.devicePixelRatio, 1.25)
      this.renderer.setPixelRatio(this.pixelRatio)
      this.renderer.setClearColor(0x000000, 0)

      this.scene = new THREE.Scene()
      this.camera = new THREE.PerspectiveCamera(45, 1, 1, 20000)
      this.group = new THREE.Group()
      this.scene.add(this.group)
      this.geometry = new THREE.PlaneGeometry(1, 1, 64, 8)
      this.loader = new THREE.TextureLoader()

      this.meshes = this.projects.map((project, i) => {
        // Le visuel généré ne sert qu'aux projets sans image ni vidéo (il coûte cher à dessiner)
        const fallback = project.image || project.video ? createBlankTexture() : createPlaceholderTexture(project, i + 1)
        const material = new THREE.ShaderMaterial({
          vertexShader,
          fragmentShader,
          transparent: true,
          uniforms: {
            uTexture: { value: fallback.texture },
            uImageRes: { value: new THREE.Vector2(fallback.width, fallback.height) },
            uPlaneRes: { value: new THREE.Vector2(1, 1) },
            uOffset: { value: 0 },
            uCurveR: { value: 1000 },
            uY: { value: 0 },
            uLight: { value: new THREE.Vector2() },
            uVelocity: { value: 0 },
            uActive: { value: 0 },
            uHero: { value: 0 },
            uRadius: { value: 0 },
            uAlpha: { value: 1 },
          },
        })

        const mesh = new THREE.Mesh(this.geometry, material)
        mesh.frustumCulled = false // la géométrie est déplacée dans le shader
        mesh.userData.index = i

        const setTexture = (texture, width, height) => {
          texture.minFilter = THREE.LinearFilter
          material.uniforms.uTexture.value.dispose()
          material.uniforms.uTexture.value = texture
          material.uniforms.uImageRes.value.set(width, height)
          forceRender = true
        }

        if (project.video) {
          const video = document.createElement('video')
          Object.assign(video, { src: project.video, muted: true, loop: true, playsInline: true, crossOrigin: 'anonymous' })
          video.addEventListener('loadeddata', () => {
            setTexture(new THREE.VideoTexture(video), video.videoWidth, video.videoHeight)
          }, { once: true })
          video.play().catch(() => {})
          mesh.userData.video = video
        } else if (project.image) {
          this.loader.load(project.image, texture =>
            setTexture(texture, texture.image.width, texture.image.height))
        }

        this.group.add(mesh)
        return mesh
      })
    },

    onResize() {
      const w = window.innerWidth
      const h = window.innerHeight
      this.vw = w
      this.vh = h
      this.isMobile = w < 768
      this.unit = w / (this.isMobile ? 390 : 1536) // = --spacing en pixels

      // Distance caméra telle que 1 unité 3D = 1 pixel CSS à z = 0
      const dist = 1400
      this.camera.position.z = dist
      this.camera.fov = (2 * Math.atan(h / 2 / dist) * 180) / Math.PI
      this.camera.aspect = w / h
      this.camera.updateProjectionMatrix()
      this.renderer.setSize(w, h, false)
      forceRender = true
    },

    // ---- Interaction ---------------------------------------------------

    sizes() {
      const s = SLIDE[this.isMobile ? 'mobile' : 'desktop']
      // Limite la taille pour que la carte tienne dans les écrans peu hauts
      const u = Math.min(this.unit, (this.vh * 0.56) / s.height)
      return { width: s.width * u, height: s.height * u, step: (s.width + s.gap) * u }
    },

    // Index réel (0..n-1) à partir d'une position quelconque
    indexOf(p) {
      return mod(Math.round(p), this.projects.length)
    },

    goTo(position) {
      this.target = position
    },

    // Va vers un projet par le chemin le plus court dans la boucle
    goToIndex(index) {
      const n = this.projects.length
      this.target = Math.round(this.pos) + wrap(index - this.indexOf(this.pos), n)
    },

    // Après un défilement, se cale sur une carte. Un petit mouvement suffit
    // pour passer à la carte suivante dans le sens du défilement.
    scheduleSnap() {
      clearTimeout(this.snapTimer)
      if (this.wheelBase === null) this.wheelBase = Math.round(this.target)
      this.snapTimer = setTimeout(() => {
        const diff = this.target - this.wheelBase
        const steps = Math.abs(diff) > 0.08 ? Math.sign(diff) * Math.max(1, Math.round(Math.abs(diff))) : 0
        this.goTo(this.wheelBase + steps)
        this.wheelBase = null
      }, 160)
    },

    // Seul le glissement horizontal (pavé tactile) fait tourner le carrousel :
    // il le suit en continu, puis se cale sur une carte. Le défilement vertical
    // reste libre et sert à passer d'une section à l'autre.
    onWheel(e) {
      if (!this.enabled || this.heroOpenAmount > 0.5) return
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      this.target += e.deltaX * 0.0022
      this.scheduleSnap()
    },

    onKey(e) {
      if (!this.enabled || this.heroOpenAmount > 0.5) return
      // seulement quand rien d'autre n'a le focus (formulaire, lien, bouton…) et que le carrousel est à l'écran
      if (e.target !== document.body || window.scrollY > this.vh * 0.5) return
      if (e.key === 'ArrowRight') this.goTo(Math.round(this.target) + 1)
      if (e.key === 'ArrowLeft') this.goTo(Math.round(this.target) - 1)
      if (e.key === 'Enter') this.$emit('open', this.projects[this.indexOf(this.target)].slug)
    },

    onPointerDown(e) {
      if (this.heroOpenAmount > 0.5) return
      clearTimeout(this.snapTimer)
      this.wheelBase = null
      this.drag = { x: e.clientX, y: e.clientY, start: this.target, moved: 0 }
    },

    onPointerMove(e) {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      this.mouse = { x: e.clientX, y: e.clientY }

      // Inclinaison du cylindre et position de la lumière suivent le pointeur
      this.tiltTargetX = ny * 0.06
      this.tiltTargetY = nx * 0.08
      this.lightTargetX = nx
      this.lightTargetY = -ny

      if (this.drag) {
        const dx = e.clientX - this.drag.x
        this.drag.moved = Math.max(this.drag.moved, Math.abs(dx), Math.abs(e.clientY - this.drag.y))
        this.target = this.drag.start - (dx * 1.3) / this.sizes().step
      } else if (this.heroOpenAmount < 0.5) {
        this.$refs.canvas.style.cursor = this.hitTest(e.clientX, e.clientY) === 0 ? 'pointer' : ''
      }
    },

    onPointerUp(e) {
      if (!this.drag) return
      const { moved } = this.drag
      this.drag = null

      if (moved < 6) {
        const hit = this.hitTest(e.clientX, e.clientY)
        const current = Math.round(this.pos)
        if (hit === 0) return this.$emit('open', this.projects[this.indexOf(current)].slug)
        if (hit !== null) return this.goTo(current + hit)
      }
      this.goTo(Math.round(this.target))
    },

    // 0 = carte centrale, -1 / 1 = carte voisine, null = rien
    hitTest(x, y) {
      const { width, height } = this.sizes()
      const cx = this.vw / 2
      const cy = this.vh / 2 - this.offsetY() + this.anchorShift
      if (Math.abs(y - cy) > height / 2) return null
      if (Math.abs(x - cx) <= width / 2) return 0
      return x < cx ? -1 : 1
    },

    offsetY() {
      return (this.isMobile ? -10 : -34) * this.unit
    },

    emitChange() {
      const index = this.indexOf(this.target)
      if (index !== this.lastIndex) {
        this.lastIndex = index
        this.$emit('change', index)
      }
      const n = this.projects.length
      const progress = n > 1 ? clamp(mod(this.pos + 0.5, n) - 0.5, 0, n - 1) / (n - 1) : 0
      if (Math.abs(progress - this.lastProgress) > 0.001) {
        this.lastProgress = progress
        this.$emit('progress', progress)
      }
    },

    // ---- Rendu ---------------------------------------------------------

    layout() {
      const hero = this.heroOpenAmount
      const closed = 1 - hero
      const card = this.sizes()
      const step = lerp(card.step, this.vw, hero)
      const width = lerp(card.width, this.vw, hero)
      const height = lerp(card.height, this.vh, hero)
      const curveR = card.step * CURVE
      const velocity = clamp(this.velocity, -0.12, 0.12)

      // Parallaxe au scroll quand le projet est ouvert
      // (défilement du pop-up projet, pas celui de la fenêtre)
      this.scrollCurrent += (popupScroll.y - this.scrollCurrent) * 0.2
      // Décalage du carrousel quand il est placé plus bas dans la page
      this.anchorShift = this.enabled ? this.anchor * this.vh - window.scrollY : 0
      const y = this.offsetY() * closed - this.anchorShift + this.scrollCurrent * 0.45 * hero

      this.group.rotation.x = this.tiltCurrentX
      this.group.rotation.y = this.tiltCurrentY

      this.meshes.forEach((mesh, i) => {
        const offset = wrap(i - this.pos, this.projects.length)
        const dist = Math.abs(offset)
        const u = mesh.material.uniforms
        const arc = offset * step

        u.uPlaneRes.value.set(width, height)
        u.uOffset.value = arc
        u.uCurveR.value = curveR
        u.uY.value = y
        u.uLight.value.set(this.lightCurrentX, this.lightCurrentY)
        u.uVelocity.value = velocity * -700 * this.unit
        u.uActive.value = lerp(clamp(1 - dist, 0, 1), 1, hero)
        u.uHero.value = hero
        u.uRadius.value = 6 * this.unit * closed
        u.uAlpha.value = 1

        // Masque les cartes qui passent derrière le cylindre ou hors écran
        const angle = (Math.abs(arc) - width / 2) / curveR
        mesh.visible = hero > 0.5 ? Math.abs(arc) < this.vw * 1.5 : angle < 1.5

        const video = mesh.userData.video
        if (video) mesh.visible ? video.paused && video.play().catch(() => {}) : video.pause()
      })
    },

    tick(now = performance.now()) {
      this.pos += (this.target - this.pos) * MOTION_LERP
      this.velocity += (this.pos - this.prevPos - this.velocity) * 0.2
      this.prevPos = this.pos
      this.heroOpenAmount += (this.heroOpenTarget - this.heroOpenAmount) * MOTION_LERP

      const tiltTargetXNow = this.heroOpenAmount > 0.5 ? 0 : this.tiltTargetX
      const tiltTargetYNow = this.heroOpenAmount > 0.5 ? 0 : this.tiltTargetY
      this.tiltCurrentX += (tiltTargetXNow - this.tiltCurrentX) * MOTION_LERP
      this.tiltCurrentY += (tiltTargetYNow - this.tiltCurrentY) * MOTION_LERP

      const lightTargetXNow = this.heroOpenAmount > 0.5 ? 0 : this.lightTargetX
      const lightTargetYNow = this.heroOpenAmount > 0.5 ? 0 : this.lightTargetY
      this.lightCurrentX += (lightTargetXNow - this.lightCurrentX) * MOTION_LERP
      this.lightCurrentY += (lightTargetYNow - this.lightCurrentY) * MOTION_LERP

      this.emitChange()

      // Économie : on ne recalcule et ne redessine que si l'image change vraiment
      const state = [this.pos, this.heroOpenAmount, this.tiltCurrentX, this.tiltCurrentY,
        this.lightCurrentX, this.lightCurrentY, this.velocity, window.scrollY, popupScroll.y, this.scrollCurrent]
      const stale = now - (this.lastRenderAt || 0) > 500
      const changed = forceRender || stale || !this.lastState || state.some((v, i) => Math.abs(v - this.lastState[i]) > 0.0002)
      // Carrousel hors de l'écran (plus bas dans la page) : rien à dessiner
      const shift = this.anchor * this.vh - window.scrollY
      const offscreen = this.enabled && (shift >= this.vh || shift <= -this.vh)
      if (changed && !offscreen) {
        this.layout()
        this.renderer.render(this.scene, this.camera)
        this.adaptQuality(now)
        this.lastState = state
        this.lastRenderAt = now
        forceRender = false
      }
      this.rafId = requestAnimationFrame(this.tick)
    },

    // Qualité adaptative : si les images dessinées à la suite prennent trop de temps
    // (machine modeste, écran très grand), on baisse la résolution du canvas, une fois.
    adaptQuality(now) {
      const dt = now - (this.prevRenderAt || 0)
      this.prevRenderAt = now
      if (this.pixelRatio <= 0.85 || dt > 100) return // pause entre deux animations : on ignore
      this.frameTimes = (this.frameTimes || []).concat(dt).slice(-45)
      if (this.frameTimes.length < 45) return
      const avg = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length
      if (avg > 22) {
        this.pixelRatio = this.pixelRatio > 1 ? 1 : 0.85
        this.renderer.setPixelRatio(this.pixelRatio)
        this.renderer.setSize(this.vw, this.vh, false)
        this.frameTimes = []
        forceRender = true
      }
    },
  },
}
</script>

<style scoped>
.slider-canvas { animation: slider-in 1s cubic-bezier(.2,.7,.2,1) .1s both; }
@keyframes slider-in { from { opacity: 0; transform: translateY(6vh); } }
@media (prefers-reduced-motion: reduce) { .slider-canvas { animation: none; } }
</style>
