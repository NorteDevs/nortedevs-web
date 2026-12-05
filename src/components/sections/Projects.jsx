import { Link } from 'react-router-dom'

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Proyectos</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/proyecto/proyecto1">Proyecto 1</Link></li>
        <li><Link to="/proyecto/proyecto2">Proyecto 2</Link></li>
      </ul>
    </section>
  )
}

export default Projects
