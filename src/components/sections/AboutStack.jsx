import { Link } from 'react-router-dom'

function AboutStack() {
  return (
    <section id="aboutstack" className="section">
      <h2>Sobre Nosotros</h2>
      <p>Historia, misión y valores de la marca.</p>
      <Link to="/">Vuelta a la página principal</Link>
    </section>
  )
}

export default AboutStack
