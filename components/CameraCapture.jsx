import { useRef, useState, useEffect } from 'react'

export default function CameraCapture({ onCapture }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(()=> {
    return ()=> {
      // stop tracks on unmount
      if(videoRef.current && videoRef.current.srcObject){
        const tracks = videoRef.current.srcObject.getTracks()
        tracks.forEach(t=>t.stop())
      }
    }
  },[])

  async function start(){
    if(navigator.mediaDevices && navigator.mediaDevices.getUserMedia){
      try{
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        videoRef.current.srcObject = stream
        await videoRef.current.play()
        setStarted(true)
      }catch(e){
        alert('No se pudo acceder a la cámara: ' + e.message)
      }
    }else{
      alert('Tu navegador no soporta cámara.')
    }
  }

  function capture(){
    const video = videoRef.current
    const canvas = canvasRef.current
    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85)
    onCapture(dataUrl)
  }

  return (
    <div>
      {!started ? (
        <div style={{display:'flex',gap:8}}>
          <button className="btn" onClick={start}>Abrir cámara</button>
          <button className="btn-ghost" onClick={()=>onCapture(null)}>Subir imagen</button>
        </div>
      ) : null}
      <div style={{marginTop:8}} className="video-wrap card">
        <video ref={videoRef} style={{width:'100%',height:'100%',objectFit:'cover'}} playsInline />
      </div>
      <canvas ref={canvasRef} style={{display:'none'}} />
      {started && <div style={{marginTop:8}}><button className="btn" onClick={capture}>Tomar foto</button></div>}
    </div>
  )
}
