<template>
  <div class="hidden"><!-- Le contenu de l'accueil est dans HomeScene (app.vue), toujours monté --></div>
</template>

<script setup>
const { siteName } = useRuntimeConfig().public
useSeoMeta({
  title: `${siteName} - Portfolio`,
  description: 'Dreamspace, portfolio de projets créatifs.',
})
</script>
