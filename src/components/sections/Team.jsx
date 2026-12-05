import { teamData } from '../../data/siteData.js'

function getInitials(name) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

function Team() {
  return (
    <section id="equipo" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Equipo</h2>
          <p>Tres ingenieros, trato directo.</p>
        </div>

        <ul className="team-list">
          {teamData.map((member) => (
            <li key={member.id} className="team-member">
              <span className="team-monogram" aria-hidden="true">
                {getInitials(member.name)}
              </span>

              <div className="team-content">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
              </div>

              <div className="team-links">
                {member.github ? (
                  <a
                    className="team-link"
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                ) : null}
                {member.linkedin ? (
                  <a
                    className="team-link"
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Team
