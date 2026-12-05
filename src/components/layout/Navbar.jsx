import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar" style={{ background: 'var(--nav-bg)', color: 'var(--nav-text)' }}>
      <Link to="/" className="logo" style={{ fontFamily: 'Oswald, sans-serif', textTransform: 'uppercase', fontWeight: 700 }}>
        NorteDevs
      </Link>
      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
        <li><Link to="#servicios" className="nav-link">Servicios</Link></li>
        <li><Link to="#proyectos" className="nav-link">Proyectos</Link></li>
        <li><Link to="#equipo" className="nav-link">Equipo</Link></li>
        <li><Link to="#contacto" className="nav-link">Contacto</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
