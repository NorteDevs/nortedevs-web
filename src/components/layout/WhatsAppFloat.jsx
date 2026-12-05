function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/34XXXXXXXXX"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        background: 'var(--red)',
        color: '#fff',
        padding: '1rem',
        borderRadius: '50%',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        zIndex: 999
      }}
      aria-label="Contactar por WhatsApp"
    >
      💬
    </a>
  )
}

export default WhatsAppFloat
