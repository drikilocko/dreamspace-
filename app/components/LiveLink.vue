<template>
  <!-- Lien vers le site en ligne : nom du site souligné (sans http, www ni .com / .org…) + pastille « Live » qui clignote -->
  <a :href="url" target="_blank" rel="noopener" class="live-link pointer-events-auto inline-flex items-center gap-12">
    <span class="name underline decoration-1 underline-offset-[0.25em]">{{ siteLabel(url) }}</span>
    <span class="live inline-flex items-center gap-6 rounded-full border border-[#ff3b3b]/50 px-8 py-[calc(var(--spacing)*3)] text-[0.7em] font-medium uppercase tracking-[0.15em] text-[#ff5a5a]">
      <span class="dot" aria-hidden="true" />
      Live
    </span>
  </a>
</template>

<script setup>
defineProps({ url: { type: String, required: true } })

// https://www.artechmarbrerieafrica.com/ -> artechmarbrerieafrica ; madeinlo.vercel.app -> madeinlo
const HOSTS = /\.(vercel\.app|netlify\.app|github\.io|pages\.dev)$/
function siteLabel(url) {
  let host = url.replace(/^https?:\/\//, '').split('/')[0].replace(/^www\./, '')
  if (HOSTS.test(host)) return host.replace(HOSTS, '').split('.').pop()
  const parts = host.split('.')
  return parts.length > 1 ? parts[parts.length - 2] : host
}
</script>

<style scoped>
.dot { width: 0.55em; height: 0.55em; border-radius: 50%; background: #ff3b3b; box-shadow: 0 0 0.6em #ff3b3b; animation: blink 1.2s ease-in-out infinite; }
@keyframes blink { 50% { opacity: 0.15; } }
.live-link .name { transition: opacity 0.3s; }
.live-link:hover .name { opacity: 0.6; }
@media (prefers-reduced-motion: reduce) { .dot { animation: none; } }
</style>
