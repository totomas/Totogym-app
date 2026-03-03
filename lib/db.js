import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

const DATA_DIR = path.join(process.cwd(), 'data')
const FILE = path.join(DATA_DIR, 'food_logs.json')

function ensure(){
  if(!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR)
  if(!fs.existsSync(FILE)) fs.writeFileSync(FILE, JSON.stringify([]))
}

export function readAll(){
  ensure()
  const content = fs.readFileSync(FILE,'utf8')
  try{
    return JSON.parse(content||'[]')
  }catch(e){
    return []
  }
}

export function saveLog(log){
  ensure()
  const all = readAll()
  const entry = { id: uuidv4(), created_at: new Date().toISOString(), ...log }
  all.unshift(entry)
  fs.writeFileSync(FILE, JSON.stringify(all, null, 2))
  return entry
}
