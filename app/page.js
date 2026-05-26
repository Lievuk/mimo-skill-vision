"use client"
import { useState } from "react"

function analyzeScene(text) {
  const words = text.split(/\s+/).filter(w=>w.length>0)
  const objects = text.match(/\b(person|people|man|woman|child|dog|cat|bird|tree|car|building|house|book|phone|laptop|table|chair|food|water|sky|cloud|sun|moon|star|mountain|ocean|flower|ball|bag|hat|glass|shoe|light|door|window)\b/gi) || []
  const actions = text.match(/\b(running|walking|sitting|standing|eating|drinking|reading|writing|talking|smiling|crying|laughing|playing|working|sleeping|flying|swimming)\b/gi) || []
  const colors = text.match(/\b(red|blue|green|yellow|black|white|purple|orange|pink|brown|gray|gold|silver)\b/gi) || []
  const scenes = text.match(/\b(indoor|outdoor|urban|rural|beach|forest|desert|garden|kitchen|office|bedroom|street|park|school|hospital|store)\b/gi) || []
  const total = objects.length + actions.length + scenes.length + colors.length
  const confidence = Math.min(95, 40 + total * 8 + words.length * 2)
  return { objects:[...new Set(objects)], actions:[...new Set(actions)], colors:[...new Set(colors)], scenes:[...new Set(scenes)], confidence, wordCount:words.length }
}

export default function VisionSkill() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [copyMsg, setCopyMsg] = useState('')

  const handleAnalyze = () => {
    if (!input.trim()) return
    setResult(analyzeScene(input.trim()))
  }

  const copyResult = () => {
    if (!result) return
    const text = `Objects: ${result.objects.join(', ')}\nActions: ${result.actions.join(', ')}\nColors: ${result.colors.join(', ')}\nScene: ${result.scenes.join(', ')}\nConfidence: ${result.confidence}%`
    navigator.clipboard.writeText(text).then(() => { setCopyMsg('Copied!'); setTimeout(()=>setCopyMsg(''), 2000) })
  }

  return (
    <div>
      <div className="card">
        <div className="badge">Image Scene Analyzer</div>
        <textarea rows="4" placeholder="Describe an image in detail..." value={input} onChange={e=>setInput(e.target.value)} />
        <div style={{display:'flex',gap:10,marginTop:12}}>
          <button onClick={handleAnalyze}>Analyze Scene</button>
        </div>
      </div>
      {result && (
        <div className="card">
          <div className="badge">Analysis Results</div>
          <div className="stat">
            <div className="stat-item"><div className="stat-num">{result.wordCount}</div><div className="stat-label">Words</div></div>
            <div className="stat-item"><div className="stat-num">{result.objects.length}</div><div className="stat-label">Objects</div></div>
            <div className="stat-item"><div className="stat-num">{result.actions.length}</div><div className="stat-label">Actions</div></div>
            <div className="stat-item"><div className="stat-num">{result.colors.length}</div><div className="stat-label">Colors</div></div>
          </div>
          <div className="score-bar"><div className="score-fill" style={{width:result.confidence+'%',background:'linear-gradient(90deg,#6366f1,#06b6d4)'}}></div></div>
          <div style={{textAlign:'center',fontSize:13,color:'#888',marginTop:4}}>Scene Understanding: {result.confidence}%</div>
          {result.objects.length>0&&<><div style={{marginTop:16,fontWeight:600,fontSize:14}}>Detected Objects</div><div style={{display:'flex',gap:6,flexWrap:'wrap',marginTop:8}}>{result.objects.map((o,i)=><span key={i} className="badge">{o}</span>)}</div></>}
          {result.actions.length>0&&<><div style={{marginTop:12,fontWeight:600,fontSize:14}}>Observed Actions</div><div style={{display:'flex',gap:6,flexWrap:'wrap',marginTop:8}}>{result.actions.map((a,i)=><span key={i} className="badge" style={{background:'rgba(6,182,212,.15)',color:'#67e8f9'}}>{a}</span>)}</div></>}
          {result.colors.length>0&&<><div style={{marginTop:12,fontWeight:600,fontSize:14}}>Color Palette</div><div style={{display:'flex',gap:6,flexWrap:'wrap',marginTop:8}}>{result.colors.map((c,i)=><span key={i} className="badge" style={{background:'rgba(251,191,36,.15)',color:'#fcd34d'}}>{c}</span>)}</div></>}
          <div style={{marginTop:16}}><button style={{background:'#2a2a40',padding:'8px 16px',fontSize:13}} onClick={copyResult}>{copyMsg||'Copy Results'}</button></div>
        </div>
      )}
    </div>
  )
}