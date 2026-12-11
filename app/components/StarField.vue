<template>
  <!-- Étoiles discrètes : juste au-dessus du fond et du logo (même z -1, placées après lui), sous tout le reste.
       100 % CSS : 3 calques de points répétés dont seule l'opacité s'anime (aucun calcul JS par image). -->
  <div class="stars pointer-events-none fixed inset-0 -z-1" aria-hidden="true">
    <div v-for="(l, i) in layers" :key="i" class="layer" :style="l" />
    <!-- Quelques grosses étoiles qui brillent : halo + rayons en croix -->
    <span v-for="(b, i) in bright" :key="'b' + i" class="bright" :style="b" />
  </div>
</template>

<script setup>
// générateur pseudo-aléatoire à graine fixe : mêmes étoiles côté serveur et navigateur
function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646 }
const TILE = 560
function layer(seed, count, duration, delay) {
  const r = rng(seed)
  const dots = Array.from({ length: count }, () => {
    const x = Math.round(r() * TILE), y = Math.round(r() * TILE)
    const s = (0.6 + r() * 0.9).toFixed(2)
    const a = (0.35 + r() * 0.5).toFixed(2)
    return `radial-gradient(${s}px ${s}px at ${x}px ${y}px, rgba(255,255,255,${a}), transparent)`
  })
  return { backgroundImage: dots.join(','), animationDuration: duration + 's', animationDelay: delay + 's' }
}
// Grosses étoiles : positions en % de l'écran, taille, durée et décalage du scintillement
const br = rng(2024)
const bright = Array.from({ length: 11 }, () => ({
  left: (4 + br() * 92).toFixed(1) + '%',
  top: (4 + br() * 88).toFixed(1) + '%',
  '--s': (16 + br() * 16).toFixed(0) + 'px',
  animationDuration: (2.6 + br() * 3.4).toFixed(1) + 's',
  animationDelay: (-br() * 6).toFixed(1) + 's',
}))
const layers = [layer(7, 14, 4.2, 0), layer(42, 12, 6.5, -2), layer(1337, 10, 8.3, -5)]
</script>

<style scoped>
.layer {
  position: absolute; inset: 0;
  background-size: 560px 560px;
  background-repeat: repeat;
  animation: twinkle ease-in-out infinite alternate;
  will-change: opacity;
}
.layer:nth-child(2) { background-position: 180px 260px; }
.layer:nth-child(3) { background-position: 370px 90px; }
.bright {
  position: absolute;
  width: var(--s); height: var(--s);
  translate: -50% -50%;
  border-radius: 50%;
  /* cœur blanc + halo bleuté */
  background: radial-gradient(circle, #fff 0 8%, rgba(200,225,255,.55) 18%, rgba(160,200,255,.12) 40%, transparent 68%);
  animation: shine ease-in-out infinite;
  will-change: transform, opacity;
}
/* rayons en croix */
.bright::before, .bright::after {
  content: ; position: absolute; left: 50%; top: 50%;
  width: 260%; height: 1px; translate: -50% -50%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.85), transparent);
}
.bright::after { rotate: 90deg; }
@keyframes shine {
  0%, 100% { opacity: .35; transform: scale(.55) rotate(0deg); }
  45% { opacity: 1; transform: scale(1) rotate(25deg); }
  60% { opacity: .9; transform: scale(.85) rotate(35deg); }
}
@keyframes twinkle { from { opacity: 0.9; } to { opacity: 0.15; } }
@media (prefers-reduced-motion: reduce) { .layer, .bright { animation: none; opacity: 0.6; } }
</style>
