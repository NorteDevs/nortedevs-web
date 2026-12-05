import { Link } from 'react-router-dom'

function Services() {
  return (
    <section id="services" className="section">
      <h2>Nuestras Servicios</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="#proyectos">Proyectos</Link></li>
        <li><Link to="#equipo">Equipo</Link></li>
      </ul>
    </section>
  )
}

export default Services
