export default function Contacto() {
  return (
    <section id="contacto" className="reveal" style={{ padding: '6rem 4rem', background: 'var(--dark)' }}>
      <div className="section-label">Encuéntranos</div>
      <h2 className="section-title">Contacto & Ubicación</h2>
      <div className="section-line" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {[
            { label: 'Dirección', value: 'Calle 10 # 35 - 45\nAguachica - Cesar, Colombia' },
            { label: 'Teléfono & WhatsApp', value: '+57 3216679660' },
            { label: 'Horario', value: 'Lunes a Sábado\n8:30 am — 7:00 pm' },
            { label: 'Email', value: 'zhary13m@gmail.com' },
          ].map(item => (
            <div key={item.label} style={{ borderLeft: '1px solid rgba(201,168,76,0.3)', paddingLeft: '1.5rem' }}>
              <div style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem' }}>{item.label}</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{item.value}</div>
            </div>
          ))}
          <button className="btn-primary" style={{ width: 'fit-content' }}>Reservar por WhatsApp</button>
        </div>
        <div style={{ border: '1px solid rgba(201,168,76,0.15)', overflow: 'hidden' }}>
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3947.97146594194!2d-73.6036732893639!3d8.305634191695106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e5d8f6edf32d257%3A0xf43b10ae9a8d2fde!2sSala%20de%20Belleza%20Marioth!5e0!3m2!1ses!2sco!4v1777150876855!5m2!1ses!2sco"
                width="100%"
                height="300"
                style={{ border: 0, display: 'block', filter: 'grayscale(1) invert(0.9) sepia(0.3)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
        </div>
      </div>
    </section>
  )
}