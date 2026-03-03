import fs from 'fs'
import path from 'path'
import fetch from 'node-fetch'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({ error:'Method not allowed' })
  const { imageBase64 } = req.body
  if(!imageBase64) return res.status(400).json({ error:'No image provided' })

  // If real API key is configured, you could forward to Calorie Mama / LogMeal here.
  const apiKey = process.env.CALORIEMAMA_API_KEY || ''
  if(apiKey){
    // TODO: implement actual call based on provider docs.
    return res.status(501).json({ error: 'External API integration not implemented in this packaged repo. Set up your own provider.' })
  }

  // Local heuristic mock: save image and return a fake detection
  try{
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
    if(!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive:true })

    // parse base64
    const base64Data = imageBase64.replace(/^data:image\/(png|jpeg|jpg);base64,/, '')
    const fileName = 'food_' + Date.now() + '.jpg'
    const filePath = path.join(uploadsDir, fileName)
    fs.writeFileSync(filePath, base64Data, 'base64')

    // Simple mock detections
    const items = [
      { name: 'Plato mixto (estimado)', calories: 650, confidence: 0.72, image: '/uploads/' + fileName },
      { name: 'Porción de arroz + proteína', calories: 520, confidence: 0.46, image: '/uploads/' + fileName }
    ]

    return res.status(200).json({ success:true, data: { items } })
  }catch(err){
    console.error(err)
    return res.status(500).json({ error: err.message })
  }
}
