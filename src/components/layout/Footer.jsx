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

        <p className="footer-copy">
          © {year} {siteConfig.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer
