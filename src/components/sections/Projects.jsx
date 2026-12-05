import { Link } from 'react-router-dom'
import { projectsData } from '../../data/siteData.js'

function Projects() {
  return (
    <section id="proyectos" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Proyectos</h2>
          <p>Trabajo real, con código y demos públicas.</p>
        </div>

        <ul className="projects-grid">
          {projectsData.map((project) => (
            <li key={project.slug} className="project-card">
              <p className="project-status">{project.status}</p>
              <h3 className="project-title">
                <Link to={`/proyecto/${project.slug}`}>{project.title}</Link>
              </h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-desc">{project.description}</p>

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
                    className="project-link"
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver demo
                  </a>
                ) : null}
                <a
                  className="project-link"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver código
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Projects
