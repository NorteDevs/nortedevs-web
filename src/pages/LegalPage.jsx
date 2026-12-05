import { Link } from 'react-router-dom'
import { siteConfig } from '../data/siteData.js'

const authors = [
  "Jimmy D'Franco Velandia Orozco",
  'Juan José Vera Arciniegas',
  'William Camilo Igor Cely Urbina',
]

function LegalPage() {
  return (
    <article className="container section legal-page">
      <p className="badge">Aviso legal</p>
      <h1>Propiedad intelectual y licencia de uso</h1>

      <p className="legal-intro">
        Este sitio, su diseño, sus textos, sus imágenes, sus logotipos y su código
        fuente son propiedad de {siteConfig.name} y están protegidos por la
        legislación de derecho de autor. Esta página explica qué puedes hacer con el
        proyecto y bajo qué condiciones.
      </p>

      <section>
        <h2>Titularidad</h2>
        <p>El sitio y su código fueron creados por {siteConfig.name}, conformado por:</p>
        <ul>
          {authors.map((author) => (
            <li key={author}>{author}</li>
          ))}
        </ul>
        <p>© 2026 {siteConfig.name}. Todos los derechos reservados.</p>
      </section>

      <section>
        <h2>Qué puedes hacer</h2>
        <ul>
          <li>Ver, navegar y estudiar el sitio y su código fuente.</li>
          <li>Hacer fork del repositorio y experimentar con el proyecto.</li>
          <li>
            Crear y publicar obras derivadas, incluso con fines comerciales, siempre
            que cumplas las condiciones de esta licencia.
          </li>
        </ul>
      </section>

      <section>
        <h2>Condiciones</h2>
        <ul>
          <li>
            <strong>Crédito visible:</strong> cualquier sitio o producto derivado debe
            mostrar un crédito claro y visible a {siteConfig.name} en su footer o
            página de créditos, con un enlace a{' '}
            <a href={siteConfig.githubOrgUrl} target="_blank" rel="noopener noreferrer">
              {siteConfig.githubOrgUrl}
            </a>
            .
          </li>
          <li>
            <strong>Cambios sustanciales:</strong> la obra derivada debe cambiar de
            forma significativa los textos, las imágenes, la identidad visual y el
            contenido. Cambiar solo el nombre, el logo, los colores o los datos de
            contacto no cuenta como cambio sustancial.
          </li>
          <li>
            <strong>Sin copia literal:</strong> no está permitido publicar, alojar ni
            distribuir este sitio, ni una versión prácticamente idéntica, como si fuera
            propio.
          </li>
          <li>
            <strong>Sin autoría falsa:</strong> no puedes atribuirte la creación del
            diseño, el código o el contenido original, ni sugerir que {siteConfig.name}{' '}
            respalda o patrocina tu proyecto sin autorización previa por escrito.
          </li>
        </ul>
      </section>

      <section>
        <h2>Marca y logotipo</h2>
        <p>
          El nombre {siteConfig.name}, su logotipo y sus elementos de marca no se
          licencian con este proyecto. No pueden usarse sin autorización previa por
          escrito de los autores.
        </p>
      </section>

      <section>
        <h2>Componentes de terceros</h2>
        <p>
          Las fuentes, librerías y demás componentes de terceros incluidos en el
          proyecto conservan sus propias licencias. Esta licencia no concede derechos
          sobre ellos.
        </p>
      </section>

      <section>
        <h2>Terminación</h2>
        <p>
          El incumplimiento de cualquiera de estas condiciones termina automáticamente
          los permisos otorgados. En ese caso debes dejar de usar y distribuir el
          proyecto.
        </p>
      </section>

      <section>
        <h2>Contacto</h2>
        <p>
          Para pedir autorización, reportar una copia no autorizada o resolver dudas
          sobre esta licencia, escríbenos a{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </section>

      <p className="legal-update">Última actualización: diciembre de 2026.</p>

      <p className="project-back">
        <Link to="/">Volver al inicio</Link>
      </p>
    </article>
  )
}

export default LegalPage
