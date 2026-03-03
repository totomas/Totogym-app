import { readAll } from '../../lib/db'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({ error:'Method not allowed' })
  const { user_id, fromDate, toDate } = req.body || {}
  const all = readAll()
  // filter by date if provided
  const filtered = all.filter(it=>{
    const d = new Date(it.date || it.created_at)
    if(fromDate && new Date(fromDate) > d) return false
    if(toDate && new Date(toDate) < d) return false
    return true
  })

  // simple summary
  const totalCalories = filtered.reduce((s,it)=> s + (Number(it.kcal_estimate) || 0), 0)
  const days = Math.max(1, Math.ceil((new Date(toDate || Date.now()) - new Date(fromDate || filtered[filtered.length-1]?.date || Date.now()))/(1000*60*60*24)))
  const avg = Math.round(totalCalories / days)

  const summaryText = `Registros: ${filtered.length}. Total kcal: ${totalCalories}. Promedio diario aprox: ${avg} kcal/día.`

  return res.status(200).json({ summary: summaryText, logs: filtered })
}
