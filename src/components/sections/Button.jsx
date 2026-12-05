import { useState } from 'react'

function Button() {
  const [open, setOpen] = useState(false)

  return (
    <button
      onClick={() => setOpen(!open)}
      className={`btn btn-primary ${open ? 'btn-primary:hover' : ''}`}
      aria-label="Acción"
    >
      {open ? 'Cerrar' : 'Abrir'}
    </button>
  )
}

export default Button
