import { useProjects } from './useProjects'

export const useActiveProject = () => {
  const route = useRoute()
  const { projects } = useProjects()

  const activeProject = computed(() =>
    projects.value?.find(p => p.slug === route.params.slug) || null
  )

  const activeIndex = computed(() =>
    projects.value?.findIndex(p => p.slug === route.params.slug) ?? -1
  )

  return { activeProject, activeIndex }
}
