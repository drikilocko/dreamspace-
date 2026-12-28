<template>
  <!-- Bandeau d'appel à l'action, en fin de page -->
  <section class="section">
    <div class="wrap">
      <div class="band" v-reveal>
        <div>
          <h2 class="h2">{{ title || t.similar }}</h2>
          <p class="lead muted">{{ text || t.similarText }}</p>
        </div>
        <div class="ctas">
          <NuxtLink to="/contact" class="btn btn-primary">{{ t.book }} <span class="arrow">→</span></NuxtLink>
          <a :href="whatsapp" target="_blank" rel="noopener" class="btn btn-ghost">{{ t.whatsapp }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { whatsappLink } from '~/composables/useLang'
defineProps({ title: { type: String, default: '' }, text: { type: String, default: '' } })
const { contactPhone } = useRuntimeConfig().public
const { t } = useLang()
const whatsapp = computed(() => whatsappLink(contactPhone, t.value.talkMessage))
</script>

<style scoped>
.band {
  display: grid; grid-template-columns: 1.4fr 1fr; gap: 40px; align-items: end;
  padding: clamp(32px, 5vw, 72px); border-radius: 16px; background: var(--accent-soft);
}
.band .lead { margin-top: 16px; max-width: 46ch; }
.ctas { display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end; }
@media (max-width: 860px) {
  .band { grid-template-columns: 1fr; }
  .ctas { justify-content: flex-start; }
}
</style>
