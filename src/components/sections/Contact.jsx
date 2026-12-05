import { siteConfig, getWhatsAppUrl } from '../../data/siteData.js'

function Contact() {
  return (
    <section id="contacto" className="section">
      <div className="container">
        <div className="cta-band">
          <h2>Hablemos de tu proyecto</h2>
          <p>
            Cuéntanos qué necesitas y te respondemos con una propuesta clara, sin
            compromiso.
          </p>

          <div className="contact-actions">
            <a
              className="btn-primary"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Cotizar mi proyecto
            </a>
            <a className="btn-secondary" href={`mailto:${siteConfig.email}`}>
              Escribir al correo
            </a>
          </div>

          <p className="contact-meta">
            <span>{siteConfig.location}</span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
