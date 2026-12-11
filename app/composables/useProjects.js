import { projects as localProjects } from '~/data/projects.js'

export const useProjects = () => {
  const projects = useState('projects', () => localProjects)
  return { projects }
}
