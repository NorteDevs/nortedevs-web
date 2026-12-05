import { aboutData } from '../../data/siteData.js'

function AboutStack() {
  return (
    <section id="nosotros" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <h2>{aboutData.title}</h2>
          <p>{aboutData.subtitle}</p>
        </div>

        <div className="about-grid">
          <div className="about-paragraphs">
            {aboutData.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="about-side">
            <ul className="about-highlights">
              {aboutData.highlights.map((highlight) => (
                <li key={highlight.label}>
                  <p className="about-highlight-label">{highlight.label}</p>
                  <p className="about-highlight-value">{highlight.value}</p>
                </li>
              ))}
            </ul>

            <div className="stack">
              <h3 className="stack-title">Stack</h3>
              <ul className="stack-group">
                {aboutData.stack.map((item) => (
                  <li key={item.name} className="stack-chip">
                    <span className="stack-chip-name">{item.name}</span>
                    <span className="stack-chip-cat">{item.category}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutStack
