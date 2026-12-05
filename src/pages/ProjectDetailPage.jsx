import { Link, useParams } from 'react-router-dom'
import { projectsData } from '../data/siteData.js'

const projectsBySlug = new Map(projectsData.map((project) => [project.slug, project]))

function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projectsBySlug.get(slug)

  if (!project) {
    return (
      <div className="container section">
        <h1>Proyecto no encontrado</h1>
        <p>El proyecto que buscas no está disponible. Vuelve al portafolio para ver los que sí lo están.</p>
        <Link className="btn-secondary" to="/">
          Volver al inicio
        </Link>
      </div>
    )
  }

  return (
    <article className="container section project-detail">
      <p className="project-status">{project.status}</p>
      <h1>{project.title}</h1>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-detail-desc">{project.description}</p>

      {project.tags.length > 0 ? (
        <ul className="project-tags">
          {project.tags.map((tag) => (
            <li key={tag} className="project-tag">
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="project-actions">
        {project.demoUrl ? (
          <a
            className="btn-primary"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver demo
          </a>
        ) : null}
        <a
          className="btn-secondary"
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver código
        </a>
      </div>

      <p className="project-back">
        <Link to="/">Volver al inicio</Link>
      </p>
    </article>
  )
}

export default ProjectDetailPage
