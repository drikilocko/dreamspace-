// Charge les projets depuis Sanity si NUXT_PUBLIC_SANITY_PROJECT_ID est défini.
// Sinon, les projets de app/data/projects.js sont utilisés.
export default defineNuxtPlugin(async () => {
  const { projectId, dataset, apiVersion } = useRuntimeConfig().public.sanity
  if (!projectId) return

  const { projects } = useProjects()
  const { data } = await useAsyncData('sanity-projects', () => {
    const query = encodeURIComponent(`*[_type == "project" && defined(slug.current)] | order(orderRank asc, _createdAt desc){
      "slug": slug.current, title, year, category, summary, description, role, colors,
      "image": image.asset->url
    }`)
    return $fetch(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}`)
  })
  if (data.value?.result?.length) projects.value = data.value.result
})
