const FONT_CSS = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Space+Grotesk:wght@400;500;600;700&display=swap'
import tailwindcss from '@tailwindcss/vite'
import { projects as localProjects } from './app/data/projects.js'
import { sectors, hiddenProjects } from './app/data/site.js'

// Optionnel : renseigne ces variables (.env) pour charger tes projets depuis Sanity.
const projectId = process.env.NUXT_PUBLIC_SANITY_PROJECT_ID || ''
const dataset = process.env.NUXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = process.env.NUXT_PUBLIC_SANITY_API_VERSION || '2024-01-01'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  experimental: { viewTransition: true },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  runtimeConfig: {
    public: {
      siteName: 'Dreamspace',
      tagline: 'Studio digital corporate',
      contactEmail: process.env.NUXT_PUBLIC_CONTACT_EMAIL || 'contact@exemple.com',
      // numéro WhatsApp du bouton « Parlons-en / Let's talk »
      contactPhone: process.env.NUXT_PUBLIC_CONTACT_PHONE || '+22890290081',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || '',
      sanity: { projectId, dataset, apiVersion },
    },
  },

  app: {
    // transitions entre pages : View Transitions (fondu, et l'image d'une carte qui s'agrandit en image du projet)
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        // favicon : logo blanc avec contour noir (lisible sur onglet clair ou sombre)
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon-180.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        // polices (display=swap : le texte s'affiche tout de suite, puis passe en Space Grotesk (titres) / IBM Plex Mono (textes), les polices de l'app Vitola).
        // Le chargement « media=print + onload » ne marchait pas : l'onload est perdu à l'hydratation.
        { rel: 'preload', as: 'style', href: FONT_CSS },
        { rel: 'stylesheet', href: FONT_CSS },
      ],
    },
  },

  // compressPublicAssets : fichiers .gz et .br pré-générés (servis compressés par l'hébergeur)
  nitro: { compressPublicAssets: true, prerender: { crawlLinks: true, routes: ['/', '/services', '/expertises', '/projects', '/a-propos', '/confiance', '/contact'] } },

  hooks: {
    async 'prerender:routes'({ routes }) {
      let slugs = localProjects.filter(p => !hiddenProjects.includes(p.slug)).map(p => p.slug)
      if (projectId) {
        const query = encodeURIComponent('*[_type == "project" && defined(slug.current)].slug.current')
        const res = await fetch(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}`)
        const { result } = await res.json()
        slugs = result
      }
      for (const slug of slugs) routes.add(`/projects/${slug}`)
      for (const s of sectors) routes.add(`/expertises/${s.slug}`)
    },
  },
})
