import Badge from './Badge.jsx'
import { heroData, teamData, getWhatsAppUrl } from '../../data/siteData.js'

function shortName(name) {
  return name.trim().split(/\s+/).slice(0, 2).join(' ')
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <Badge text={heroData.badge} />
          <h1 className="hero-title">{heroData.title}</h1>
          <p className="hero-subtitle">{heroData.subtitle}</p>
          <div className="hero-actions">
            <a
              className="btn-primary"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              {heroData.primaryCta}
            </a>
            <a className="btn-secondary" href="#proyectos">
              {heroData.secondaryCta}
            </a>
          </div>
        </div>

        <aside className="hero-proof" aria-label="Equipo fundador">
          <p className="hero-proof-title">Hablas directo con quien construye</p>
          <ul className="hero-proof-list">
            {teamData.map((member) => (
              <li key={member.id} className="hero-proof-item">
                <span className="hero-proof-name">{shortName(member.name)}</span>
                <span className="hero-proof-role">
                  {member.role.replace('Co-Founder & ', '')}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}

export default Hero
