import tailwindcss from '@tailwindcss/vite'
import { projects as localProjects } from './app/data/projects.js'
import { sectors, hiddenProjects } from './app/data/site.js'

// Optionnel : renseigne ces variables (.env) pour charger tes projets depuis Sanity.
const projectId = process.env.NUXT_PUBLIC_SANITY_PROJECT_ID || ''
const dataset = process.env.NUXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = process.env.NUXT_PUBLIC_SANITY_API_VERSION || '2024-01-01'

// Application des cartes (projet Vercel séparé), servie en cachette sous /cartes du domaine.
// CARDS_ORIGIN = adresse Vercel de l'app des cartes (lue au moment du build). Le préfixe /cartes est gardé.
const cardsOrigin = (process.env.CARDS_ORIGIN || 'https://card-dreamspace.vercel.app').replace(/\/+$/, '')
const noindex = { 'x-robots-tag': 'noindex, nofollow' }

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  experimental: { viewTransition: true },
  // Polices hébergées sur le site (plus de requête à Google) + polices de secours aux mêmes dimensions :
  // le texte s'affiche tout de suite et ne « saute » pas quand la vraie police arrive.
  modules: ['@nuxt/fonts'],
  fonts: {
    defaults: { styles: ['normal'], subsets: ['latin', 'latin-ext'] },
    families: [
      { name: 'Space Grotesk', provider: 'google', weights: [400, 500, 600, 700], global: true },
      { name: 'IBM Plex Mono', provider: 'google', weights: [400, 500, 600], global: true },
    ],
  },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  runtimeConfig: {
    public: {
      siteName: 'Dreamspace',
      tagline: 'Studio digital corporate',
      contactEmail: process.env.NUXT_PUBLIC_CONTACT_EMAIL || 'contact@exemple.com',
      // numéro WhatsApp du bouton « Parlons-en / Let's talk »
      contactPhone: process.env.NUXT_PUBLIC_CONTACT_PHONE || '+22890290081',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.dreamyyspace.com',
      sanity: { projectId, dataset, apiVersion },
    },
  },

  app: {
    // transitions entre pages : View Transitions (fondu, et l'image d'une carte qui s'agrandit en image du projet)
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0E1116' },
      ],
      link: [
        // favicon : logo blanc sur carré encre (lisible sur fond clair ou sombre, et dans le rond de Google).
        // Google veut une taille multiple de 48 px : favicon-48 / favicon-192, plus /favicon.ico (16, 32, 48).
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon-180.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },

  // compressPublicAssets : fichiers .gz et .br pré-générés (servis compressés par l'hébergeur)
  // Images, vidéo et favicons gardés 7 jours par le navigateur (avant : revérifiés à chaque visite).
  // Si tu remplaces une image sans changer son nom, change le nom (ou ajoute ?v=2) pour la voir tout de suite.
  routeRules: {
    '/images/**': { headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' } },
    '/space/**': { headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' } },
    '/brand/**': { headers: { 'cache-control': 'public, max-age=604800, stale-while-revalidate=86400' } },
    '/favicon-*': { headers: { 'cache-control': 'public, max-age=604800' } },
    '/favicon.ico': { headers: { 'cache-control': 'public, max-age=604800' } },
    // proxy pour `nuxt dev` / `nuxt preview` ; sur Vercel c'est la réécriture de nitro.vercel ci-dessous qui répond
    '/cartes': { proxy: { to: `${cardsOrigin}/cartes`, fetchOptions: { redirect: 'manual' } }, headers: noindex },
    '/cartes/**': { proxy: { to: `${cardsOrigin}/cartes/**`, fetchOptions: { redirect: 'manual' } }, headers: noindex },
  },

  nitro: {
    compressPublicAssets: true,
    prerender: { crawlLinks: true, ignore: ['/cartes'], routes: ['/', '/services', '/expertises', '/projects', '/a-propos', '/confiance', '/contact'] },
    // Vercel : réécriture directe vers l'app des cartes, au niveau du réseau Vercel (pas de fonction serveur au milieu).
    // Méthode, corps (POST), en-têtes (Authorization, Content-Type .pkpass) et redirections passent tels quels.
    vercel: { config: { routes: [{ src: '^/cartes(/.*)?$', dest: `${cardsOrigin}/cartes$1`, headers: noindex }] } },
  },

  hooks: {
    // robots.txt + sitemap.xml écrits dans le site final : Google trouve et relit toutes les pages.
    async 'nitro:build:public-assets'(nitro) {
      const { writeFile } = await import('node:fs/promises')
      const { join } = await import('node:path')
      const base = 'https://www.dreamyyspace.com'
      const pages = ['/', '/services', '/expertises', '/projects', '/a-propos', '/confiance', '/contact',
        ...localProjects.filter(p => !hiddenProjects.includes(p.slug)).map(p => `/projects/${p.slug}`),
        ...sectors.map(s => `/expertises/${s.slug}`)]
      const dir = nitro.options.output.publicDir
      await writeFile(join(dir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /cartes\n\nSitemap: ${base}/sitemap.xml\n`)
      // lastmod = date du build (le site est régénéré à chaque mise en ligne)
      const lastmod = new Date().toISOString().slice(0, 10)
      const loc = u => (u === '/' ? `${base}/` : `${base}${u}`)
      await writeFile(join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(u => `  <url><loc>${loc(u)}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`)
    },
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
