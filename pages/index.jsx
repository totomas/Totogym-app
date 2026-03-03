import Link from 'next/link'

export default function Home(){
  return (
    <div className="container">
      <header className="header">
        <div className="logo">TG</div>
        <div>
          <div style={{fontWeight:700}}>TotoGym</div>
          <div className="small">Reinicio - mobile-first</div>
        </div>
      </header>

      <main>
        <section className="card">
          <h2 style={{marginTop:0}}>Bienvenido, Tomás</h2>
          <p className="small">Registra tus comidas con la cámara y guarda tus entrenamientos.</p>
          <div style={{display:'flex',gap:8,marginTop:8}}>
            <Link href="/food-log"><a className="btn">Ir a Food Log</a></Link>
            <Link href="/history"><a className="btn-ghost">Historial</a></Link>
          </div>
        </section>

        <section className="card">
          <h3 style={{marginTop:0}}>Consejo rápido</h3>
          <p className="small">Entrena a las 9 AM, enfócate en consistencia. Esta app te ayuda a trackear comida y ejercicio.</p>
        </section>
      </main>
    </div>
  )
}
