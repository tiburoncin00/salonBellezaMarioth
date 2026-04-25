const servicios = [
  { num: '01', nombre: 'Corte & Estilo', desc: 'Cortes personalizados según tu estructura facial y estilo de vida.', precio: 'Desde $15.000 COP' },
  { num: '02', nombre: 'Coloración', desc: 'Balayage, mechas, color plano y técnicas avanzadas con productos premium.', precio: 'Desde $160.000 COP' },
  { num: '03', nombre: 'Tratamientos', desc: 'Hidratación profunda, keratina y botox capilar para cabello dañado.', precio: 'Desde $50.000 COP' },
  { num: '04', nombre: 'Maquillaje', desc: 'Social, novias y editorial. Tu mirada perfecta para cada ocasión.', precio: 'Desde $90.000 COP' },
  { num: '05', nombre: 'Depilación', desc: 'Cera y técnicas de larga duración para una piel suave en todo momento.', precio: 'Desde $15.000 COP' },
  { num: '06', nombre: 'El precio', desc: 'Es un basico ya que depende lo que desea realizar.', precio: 'Consultar' },
]

export default function Servicios() {
  return (
    <section id="servicios" className="reveal" style={{ padding: '6rem 4rem', background: 'var(--dark2)' }}>
      <div className="section-label">Lo que ofrecemos</div>
      <h2 className="section-title">Nuestros servicios</h2>
      <div className="section-line" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1px', background: 'rgba(201,168,76,0.1)' }}>
        {servicios.map((s) => (
          <div key={s.num} style={{ background: 'var(--dark2)', padding: '2.5rem 2rem', borderBottom: '2px solid transparent', transition: 'all 0.3s', cursor: 'default' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--dark3)'; e.currentTarget.style.borderBottomColor = 'var(--gold)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--dark2)'; e.currentTarget.style.borderBottomColor = 'transparent' }}>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '3rem', fontWeight: 300, color: 'rgba(201,168,76,0.15)', lineHeight: 1, marginBottom: '1rem' }}>{s.num}</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', fontWeight: 300, marginBottom: '0.75rem' }}>{s.nombre}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>{s.desc}</div>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--gold)' }}>{s.precio}</div>
          </div>
        ))}
      </div>
    </section>
  )
}