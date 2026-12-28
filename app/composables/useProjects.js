import { projects as localProjects } from '~/data/projects.js'
import { projectOrder, sectors, hiddenProjects } from '~/data/site.js'

// Projets dans l'ordre voulu (références corporate d'abord), les autres à la suite
const rank = slug => {
  const i = projectOrder.indexOf(slug)
  return i < 0 ? projectOrder.length : i
}
const ordered = localProjects.filter(p => !hiddenProjects.includes(p.slug)).sort((a, b) => rank(a.slug) - rank(b.slug))

// secteur de chaque projet (d'après data/site.js)
export const sectorOf = slug => sectors.find(s => s.cases.includes(slug)) || null

export const useProjects = () => {
  const projects = useState('projects', () => ordered)
  return { projects }
}
