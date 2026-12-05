import { servicesData } from '../../data/siteData.js'

function Services() {
  return (
    <section id="servicios" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Servicios</h2>
          <p>Elige el punto de partida: visibilidad, operación o ventas.</p>
        </div>

        <ul className="service-list">
          {servicesData.map((service) => (
            <li key={service.id} id={service.id} className="service-row">
              <div className="service-row-intro">
                <h3 className="service-row-title">{service.title}</h3>
                <p className="service-row-lead">{service.shortDesc}</p>
              </div>

              <div className="service-row-body">
                <p className="service-row-desc">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Services
