import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'
import { siteConfig } from '../../data/siteData.js'

const base = import.meta.env.BASE_URL

const navLinks = [
  { href: `${base}#servicios`, label: 'Servicios' },
  { href: `${base}#proyectos`, label: 'Proyectos' },
  { href: `${base}#proceso`, label: 'Proceso' },
  { href: `${base}#equipo`, label: 'Equipo' },
]

function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          {siteConfig.name}
        </Link>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a className="nav-link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <a className="btn-primary navbar-cta" href={`${base}#contacto`}>
            Cotizar
          </a>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
