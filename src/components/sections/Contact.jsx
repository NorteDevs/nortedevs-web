import { Link } from 'react-router-dom'

function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contacto</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/proyecto/contacto">WhatsApp</Link></li>
      </ul>
    </section>
  )
}

export default Contact
