import { useParams } from 'react-router-dom'
import { projectsData } from '../data/projectsData.js'

function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projectsData.find((p) => p.slug === slug)

  if (!project) {
    return <div>Proyecto no encontrado</div>
  }

  return (
    <div className="project-detail">
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      {project.url && <a href={project.url}>Ver proyecto</a>}
    </div>
  )
}

export default ProjectDetailPage
