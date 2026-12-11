<template>
  <main class="relative z-10 min-h-svh bg-bc px-36 pt-160 pb-80 max-md:px-16 max-md:pt-120">
    <div class="max-w-[calc(var(--spacing)*900)]">
      <h1 class="text-[calc(var(--spacing)*64)] leading-[1.05] font-light tracking-[-0.02em] max-md:text-[calc(var(--spacing)*34)]">
        {{ siteName }} est un studio créatif indépendant qui imagine des expériences web immersives, des identités et des univers visuels.
      </h1>
      <p class="mt-48 text-[calc(var(--spacing)*17)] leading-[1.6] opacity-70 max-md:text-[calc(var(--spacing)*15)]">
        Remplace ce texte par ta présentation : ton parcours, ce que tu fais, et pour qui.
      </p>
      <div class="mt-64 flex gap-32 text-[calc(var(--spacing)*14)]">
        <a :href="`mailto:${contactEmail}`" class="underline underline-offset-4 hover:opacity-60">Me contacter</a>
        <NuxtLink to="/" class="opacity-70 hover:opacity-100">← Projets</NuxtLink>
      </div>
    </div>
  </main>
</template>

<script setup>
const { siteName, contactEmail } = useRuntimeConfig().public
useSeoMeta({ title: `${siteName} - À propos`, description: `${siteName}, studio créatif indépendant.` })
</script>
