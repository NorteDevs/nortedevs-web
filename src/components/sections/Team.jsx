import { Link } from 'react-router-dom'

function Team() {
  return (
    <section id="team" className="section">
      <h2>Equipo</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/proyecto/equipo">Equipo</Link></li>
      </ul>
    </section>
  )
}

export default Team
