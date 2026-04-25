export default function Hero() {
  return (
    <section id="inicio" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', position: 'relative', padding: '6rem 4rem 4rem',
      background: 'radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.08) 0%, transparent 60%)'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '820px', animation: 'fadeUp 1.2s ease both' }}>
        <div style={{
          fontSize: '0.7rem', letterSpacing: '0.35em', textTransform: 'uppercase',
          color: 'var(--gold)', marginBottom: '2rem', display: 'flex',
          alignItems: 'center', justifyContent: 'center', gap: '1rem'
        }}>
          <span style={{ width: 40, height: 1, background: 'var(--gold)', opacity: 0.5, display: 'inline-block' }} />
          Salón de Belleza Premium
          <span style={{ width: 40, height: 1, background: 'var(--gold)', opacity: 0.5, display: 'inline-block' }} />
        </div>

        <h1 style={{
          fontFamily: 'var(--serif)', fontSize: 'clamp(3.5rem, 8vw, 7rem)',
          fontWeight: 300, lineHeight: 1.05, marginBottom: '1.5rem'
        }}>
          Donde la belleza<br />se convierte en{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>arte</em>
        </h1>

        <p style={{
          fontSize: '0.9rem', letterSpacing: '0.12em', color: 'var(--text-muted)',
          lineHeight: 1.9, maxWidth: '480px', margin: '0 auto 3rem'
        }}>
          Experiencias de cuidado y estética diseñadas para realzar tu esencia.
          Cada visita, una transformación.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}>
            Reservar ahora
          </button>
          <button className="btn-secondary" onClick={() => document.getElementById('servicios').scrollIntoView({ behavior: 'smooth' })}>
            Ver servicios
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:none; } }
      `}</style>
    </section>
  )
}