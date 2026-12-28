<template>
  <!-- En-tête des pages intérieures -->
  <section class="page-hero">
    <div class="wrap">
      <p class="eyebrow reveal">{{ eyebrow }}</p>
      <h1 class="display reveal" style="--d: .08s"><slot>{{ title }}</slot></h1>
      <p v-if="lead" class="lead muted reveal" style="--d: .16s">{{ lead }}</p>
    </div>
  </section>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, default: '' },
  lead: { type: String, default: '' },
})
</script>

<style scoped>
.page-hero { padding: calc(76px + clamp(56px, 9vw, 140px)) 0 clamp(48px, 6vw, 96px); }
.display { margin-top: 24px; max-width: 16ch; }
.lead { margin-top: 28px; max-width: 54ch; }
/* apparition à l'arrivée sur la page (CSS seulement : visible même sans JavaScript) */
.reveal { animation: hero-in .9s cubic-bezier(.2,.7,.2,1) var(--d, 0s) both; }
@keyframes hero-in { from { opacity: 0; transform: translateY(18px); } }
@media (prefers-reduced-motion: reduce) { .reveal { animation: none; } }
</style>
