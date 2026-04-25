export default function Footer() {
  return (
    <footer style={{
      background: 'var(--dark)', borderTop: '1px solid rgba(201,168,76,0.1)',
      padding: '2.5rem 4rem', display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', flexWrap: 'wrap', gap: '1rem'
    }}>
      <div style={{ fontFamily: 'var(--serif)', fontSize: '1.2rem', fontWeight: 300, color: 'var(--gold)', letterSpacing: '0.1em' }}>Sala de Belleza Marioth</div>
      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>© 2026 Ing. Marioth Pinto Mena</div>
      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>Hecho con React</div>
    </footer>
  )
}