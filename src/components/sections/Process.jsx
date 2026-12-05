import { processData } from '../../data/siteData.js'

function Process() {
  return (
    <section id="proceso" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Proceso</h2>
          <p>Un camino claro, sin sorpresas.</p>
        </div>

        <ol className="process-list">
          {processData.map((step) => (
            <li key={step.step} className="process-step">
              <span className="process-num" aria-hidden="true">
                {step.step}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Process
