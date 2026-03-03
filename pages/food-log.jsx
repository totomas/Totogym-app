import { useState, useEffect } from 'react'
import CameraCapture from '../components/CameraCapture'
import FoodCard from '../components/FoodCard'

export default function FoodLog(){
  const [captured, setCaptured] = useState(null)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState([])
  const [logs, setLogs] = useState([])

  useEffect(()=>{ fetchLogs() },[])

  async function fetchLogs(){
    const res = await fetch('/api/save-food?action=list')
    const data = await res.json()
    setLogs(data.data || [])
  }

  async function onCapture(dataUrl){
    if(!dataUrl){
      // open file picker
      const input = document.createElement('input')
      input.type='file'
      input.accept='image/*'
      input.onchange = async (e)=>{
        const f = e.target.files[0]
        const reader = new FileReader()
        reader.onload = ()=> onCapture(reader.result)
        reader.readAsDataURL(f)
      }
      input.click()
      return
    }
    setCaptured(dataUrl)
    setLoading(true)
    try{
      const r = await fetch('/api/recognize', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ imageBase64: dataUrl })
      })
      const j = await r.json()
      setResults(j.data ? j.data.items || [j.data] : [{ food_name: 'Desconocido', kcal: 500, confidence: 0.5 }])
      setLoading(false)
    }catch(e){
      alert('Error al analizar: '+ e.message)
      setLoading(false)
    }
  }

  async function saveItem(item){
    const payload = {
      date: new Date().toISOString(),
      imageBase64: captured,
      food_name: item.name || item.food_name || 'Comida',
      kcal: item.calories || item.kcal || Math.round((item.confidence||0.5)*500)
    }
    const r = await fetch('/api/save-food', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(payload)
    })
    const j = await r.json()
    if(j.data){
      alert('Guardado')
      setCaptured(null)
      setResults([])
      fetchLogs()
    }else{
      alert('Error al guardar')
    }
  }

  return (
    <div className="container">
      <header className="header">
        <div className="logo">TG</div>
        <div>
          <div style={{fontWeight:700}}>Food Log</div>
          <div className="small">Toma foto, analiza y guarda</div>
        </div>
      </header>

      <main>
        <section className="card">
          <CameraCapture onCapture={onCapture} />
        </section>

        {captured && (
          <section className="card">
            <div style={{marginBottom:8}}><strong>Preview</strong></div>
            <img src={captured} alt="preview" style={{width:'100%',borderRadius:8}} />
            <div style={{marginTop:8}}>
              <h4>Resultados sugeridos</h4>
              {loading ? <div className="small">Analizando...</div> : (
                results.map((it,idx)=>(
                  <div key={idx} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:8}}>
                    <div>
                      <div style={{fontWeight:700}}>{it.name || it.food_name || 'Comida'}</div>
                      <div className="small">{Math.round((it.calories||it.kcal||500))} kcal • confianza {Math.round((it.confidence||0.5)*100)}%</div>
                    </div>
                    <div>
                      <button className="btn" onClick={()=>saveItem(it)}>Guardar</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        <section className="card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <h3 style={{margin:0}}>Historial reciente</h3>
            <a className="btn-ghost" href="#" onClick={async(e)=>{e.preventDefault(); const r=await fetch('/api/summary',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ fromDate: '1970-01-01', toDate: new Date().toISOString() })}); const j=await r.json(); alert(j.summary || JSON.stringify(j)); }}>Resumen</a>
          </div>
          <div style={{marginTop:12}} className="food-grid">
            {logs.map((l)=> <FoodCard key={l.id} item={l} />)}
            {logs.length===0 && <div className="small">No hay registros aún.</div>}
          </div>
        </section>

      </main>
    </div>
  )
}
