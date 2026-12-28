<template>
  <!-- Vitrine : une fenêtre de navigateur présente les projets un par un (fondu lent + léger zoom),
       la liste à côté indique le projet affiché et le temps restant. Pause au survol. -->
  <div class="showcase" :style="{ '--t': `${interval}ms` }" @mouseenter="paused = true" @mouseleave="paused = false">
    <NuxtLink :to="`/projects/${items[active].slug}`" class="frame" :aria-label="items[active].title">
      <div class="chrome" aria-hidden="true">
        <span class="dot" /><span class="dot" /><span class="dot" />
        <span class="url small">{{ host }}/{{ items[active].slug }}</span>
      </div>
      <div class="screen">
        <img
          v-for="(it, i) in items"
          :key="it.slug"
          :src="it.src"
          :alt="it.title"
          width="1600" height="968"
          :loading="i === 0 ? 'eager' : 'lazy'"
          :fetchpriority="i === 0 ? 'high' : 'auto'"
          decoding="async"
          :class="{ on: i === active, paused }"
        />
        <span class="open small">{{ t.viewCase }} <span aria-hidden="true">→</span></span>
      </div>
    </NuxtLink>

    <ol class="list">
      <li v-for="(it, i) in items" :key="it.slug">
        <button type="button" class="row" :class="{ on: i === active, paused }" @click="go(i)">
          <span class="n small">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="txt">
            <span class="name">{{ it.title }}</span>
            <span class="cat small">{{ it.category }}</span>
          </span>
          <span class="bar" aria-hidden="true"><span :key="`${active}-${i}`" /></span>
        </button>
      </li>
    </ol>
  </div>
</template>

<script setup>
// items : [{ slug, title, category, src }]
const props = defineProps({
  items: { type: Array, required: true },
  interval: { type: Number, default: 6000 },
})
const { t } = useLang()
const host = 'dreamspace'
const active = ref(0)
const paused = ref(false)
let timer = 0
let left = props.interval
let startedAt = 0

function schedule(ms) {
  clearTimeout(timer)
  startedAt = performance.now()
  left = ms
  timer = setTimeout(() => go((active.value + 1) % props.items.length), ms)
}
function go(i) {
  active.value = i
  schedule(props.interval)
}
// pause au survol : on garde le temps restant
watch(paused, p => {
  if (p) { clearTimeout(timer); left -= performance.now() - startedAt }
  else schedule(Math.max(left, 400))
})
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  schedule(props.interval)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<style scoped>
.showcase { display: grid; grid-template-columns: minmax(0, 1fr) clamp(260px, 26vw, 380px); gap: clamp(24px, 3vw, 48px); align-items: center; }

/* Fenêtre */
.frame {
  display: block; border-radius: 14px; overflow: hidden; background: #fff;
  box-shadow: 0 1px 0 rgba(14, 17, 22, .04), 0 30px 60px -20px rgba(14, 17, 22, .28), 0 0 0 1px rgba(14, 17, 22, .06);
  transform: perspective(1600px) rotateY(-4deg) rotateX(2deg);
  transition: transform 1.2s cubic-bezier(.2,.7,.2,1), box-shadow 1.2s;
}
.frame:hover { transform: perspective(1600px) rotateY(0) rotateX(0); box-shadow: 0 40px 80px -24px rgba(14, 17, 22, .32), 0 0 0 1px rgba(14, 17, 22, .06); }
.chrome { height: 38px; display: flex; align-items: center; gap: 7px; padding: 0 14px; background: #F1EFEA; border-bottom: 1px solid var(--line); }
.dot { width: 10px; height: 10px; border-radius: 50%; background: #D9D5CD; }
.url { margin-left: 14px; padding: 4px 14px; border-radius: 999px; background: #fff; color: var(--muted); font-size: 12px; }
.screen { position: relative; aspect-ratio: 16 / 10; background: #E7E3DC; overflow: hidden; }
.screen img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  opacity: 0; transform: scale(1.06);
  transition: opacity 1.6s ease, transform 1.6s ease;
}
.screen img.on { opacity: 1; transform: scale(1); animation: settle calc(var(--t) + 1600ms) cubic-bezier(.2,.6,.3,1) both; }
.screen img.on.paused { animation-play-state: paused; }
@keyframes settle { from { transform: scale(1.07); } to { transform: scale(1); } }
.open {
  position: absolute; right: 16px; bottom: 16px; padding: 10px 16px; border-radius: 999px;
  background: rgba(14, 17, 22, .78); color: #fff; backdrop-filter: blur(8px);
  opacity: 0; transform: translateY(6px); transition: opacity .4s, transform .4s;
}
.frame:hover .open { opacity: 1; transform: none; }

/* Liste */
.list { list-style: none; margin: 0; padding: 0; display: grid; }
.row {
  position: relative; width: 100%; display: grid; grid-template-columns: 36px 1fr; gap: 12px; align-items: baseline;
  padding: 16px 0 18px; text-align: left; cursor: pointer; color: var(--muted);
  border-bottom: 1px solid var(--line); transition: color .4s;
}
.row:hover, .row.on { color: var(--tc); }
.n { font-variant-numeric: tabular-nums; }
.txt { display: grid; gap: 2px; }
.name { font-family: var(--font-display); font-size: clamp(18px, 1.5vw, 22px); font-weight: 500; letter-spacing: -.01em; transition: transform .5s cubic-bezier(.2,.7,.2,1); }
.row.on .name { transform: translateX(4px); }
.cat { max-height: 0; overflow: hidden; opacity: 0; color: var(--accent); transition: max-height .5s, opacity .5s; }
.row.on .cat { max-height: 2em; opacity: 1; }
.bar { position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; overflow: hidden; }
.bar span { display: block; height: 100%; width: 100%; background: var(--accent); transform: scaleX(0); transform-origin: left; }
.row.on .bar span { animation: fill var(--t) linear both; }
.row.on.paused .bar span { animation-play-state: paused; }
@keyframes fill { to { transform: scaleX(1); } }

@media (max-width: 900px) {
  .showcase { grid-template-columns: 1fr; }
  .frame, .frame:hover { transform: none; }
  .list { grid-template-columns: repeat(2, 1fr); column-gap: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .screen img, .screen img.on { transition: opacity .3s; animation: none; transform: none; }
}
</style>
