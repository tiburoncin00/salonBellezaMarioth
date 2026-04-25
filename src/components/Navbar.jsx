export default function Navbar() {
  const scroll = (id) => document.getElementById(id).scrollIntoView({ behavior: 'smooth' })

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1.5rem 4rem',
      background: 'rgba(15,14,13,0.85)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(201,168,76,0.15)'
    }}>
      <div style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 300, letterSpacing: '0.15em', color: 'var(--gold)' }}>
        Marioth
      </div>
      <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}>
        {['servicios','galeria','equipo','contacto'].map(id => (
          <li key={id}>
            <button onClick={() => scroll(id)} style={{
              background: 'none', border: 'none', color: 'var(--text-muted)',
              fontSize: '0.8rem', letterSpacing: '0.18em', textTransform: 'uppercase',
              cursor: 'pointer', transition: 'color 0.3s', fontFamily: 'var(--sans)'
            }}
            onMouseEnter={e => e.target.style.color = 'var(--gold)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>
              {id}
            </button>
          </li>
        ))}
      </ul>
      <button className="btn-primary" onClick={() => scroll('contacto')}>
        Agendar cita
      </button>
    </nav>
  )
}