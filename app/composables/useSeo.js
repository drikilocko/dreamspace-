export const projectSummary = project =>
  project?.summary || 'Dreamspace, portfolio de projets créatifs.'

// siteUrl (optionnel) rend l'URL de l'image absolue pour les partages sociaux.
export const projectShareImage = (project, siteUrl = '') => {
  if (!project?.image) return undefined
  if (/^https?:\/\//.test(project.image)) return project.image
  return `${siteUrl}${project.image}`
}
