import { Link } from 'react-router-dom'
import { siteConfig } from '../../data/siteData.js'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <p className="footer-name">{siteConfig.name}</p>
            <p className="footer-tagline">{siteConfig.tagline}</p>
          </div>

          <ul className="footer-meta">
            <li>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <a href={siteConfig.githubOrgUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>{siteConfig.location}</li>
          </ul>
        </div>

        <div className="footer-legal">
          <p className="footer-copy">
            © {year} {siteConfig.name}. Todos los derechos reservados.
          </p>
          <p className="footer-credits">
            Diseño y desarrollo por {siteConfig.name}. Puedes usar este proyecto como
            referencia con atribución visible y cambios sustanciales; no está permitido
            republicarlo tal cual ni atribuirte su autoría.{' '}
            <Link to="/aviso-legal">Licencia y aviso legal</Link>.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
