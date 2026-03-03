import { useEffect, useState } from 'react'
import FoodCard from '../components/FoodCard'

export default function History(){
  const [logs,setLogs] = useState([])
  useEffect(()=>{ fetch('/api/save-food?action=list').then(r=>r.json()).then(j=>setLogs(j.data||[])) },[])
  return (
    <div className="container">
      <header className="header">
        <div className="logo">TG</div>
        <div>
          <div style={{fontWeight:700}}>Historial</div>
          <div className="small">Todos tus registros</div>
        </div>
      </header>
      <main>
        <section className="card">
          {logs.map(l=> <FoodCard key={l.id} item={l} />)}
          {logs.length===0 && <div className="small">No hay registros todavía.</div>}
        </section>
      </main>
    </div>
  )
}
