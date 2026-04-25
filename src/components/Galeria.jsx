const fotos = [
  { label: 'Coloración', bg: 'linear-gradient(135deg,#1e1b16,#2a2318)' },
  { label: 'Corte & Estilo', bg: 'linear-gradient(135deg,#1a1815,#231f19)' },
  { label: 'Establecimiento', bg: 'linear-gradient(135deg,#16181a,#1d2022)' },
  { label: 'Tratamientos', bg: 'linear-gradient(135deg,#1b1a15,#252318)' },
]

export default function Galeria() {
  return (
    <section id="galeria" className="reveal" style={{ padding: '6rem 0', background: 'var(--dark)' }}>
      <div style={{ padding: '0 4rem 3rem' }}>
        <div className="section-label">Nuestro trabajo</div>
        <h2 className="section-title">Galería</h2>
        <div className="section-line" />
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridTemplateRows: '280px 280px',
        gap: '4px'
      }}>
        {fotos.map((f, i) => (
          <div key={i} style={{
            background: f.bg, display: 'flex', alignItems: 'center',
            justifyContent: 'center', flexDirection: 'column', gap: '0.5rem',
            overflow: 'hidden', cursor: 'pointer',
            gridRow: i === 0 ? '1 / 3' : 'auto',
            gridColumn: i === 3 ? '2 / 4' : 'auto',
          }}>
            <div style={{ width: 40, height: 40, border: '1px solid rgba(201,168,76,0.3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{f.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}