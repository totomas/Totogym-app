import { saveLog, readAll } from '../../lib/db'
import fs from 'fs'
import path from 'path'

export default async function handler(req, res){
  if(req.method === 'GET' || (req.method==='POST' && req.query.action==='list') || (req.method==='POST' && req.method)){
    // list logs
    const all = readAll()
    return res.status(200).json({ data: all })
  }

  if(req.method !== 'POST') return res.status(405).json({ error:'Method not allowed' })

  const { user_id, date, imageBase64, image_url, food_name, kcal } = req.body

  let imagePath = image_url || null
  if(imageBase64){
    // save to public/uploads
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
    if(!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive:true })
    const base64Data = imageBase64.replace(/^data:image\/(png|jpeg|jpg);base64,/, '')
    const fileName = 'food_' + Date.now() + '.jpg'
    const filePath = path.join(uploadsDir, fileName)
    fs.writeFileSync(filePath, base64Data, 'base64')
    imagePath = '/uploads/' + fileName
  }

  const entry = {
    user_id: user_id || 'local-user',
    date: date || new Date().toISOString(),
    image: imagePath,
    food_name: food_name || 'Comida',
    kcal_estimate: kcal || null
  }

  const saved = saveLog(entry)
  return res.status(200).json({ data: saved })
}
