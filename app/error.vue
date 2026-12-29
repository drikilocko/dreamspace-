<template>
  <main class="flex h-svh flex-col items-center justify-center gap-24 bg-bc text-tc">
    <p class="text-[calc(var(--spacing)*96)] font-serif font-semibold">{{ error?.statusCode }}</p>
    <p class="opacity-60">{{ error?.statusCode === 404 ? (lang === 'en' ? 'Page not found' : 'Page introuvable') : (lang === 'en' ? 'Something went wrong' : 'Une erreur est survenue') }}</p>
    <button class="rounded-full border border-tc/30 px-24 py-12 uppercase tracking-[0.15em] hover:bg-tc hover:text-bc" @click="clearError({ redirect: '/' })">
      {{ lang === 'en' ? 'Back to home' : 'Retour à l’accueil' }}
    </button>
  </main>
</template>

<script setup>
defineProps({ error: Object })
const { lang } = useLang()
</script>
