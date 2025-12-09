import {useEffect, useState} from 'react'

// Example component that looks for AI assets in /public/ai/
export default function AIBranding(){
  const [colors, setColors] = useState(null)
  useEffect(()=>{
    // load a small colors.json if your AI tool exported one into /public/ai/colors.json
    fetch('/ai/colors.json').then(r=>{
      if(!r.ok) throw new Error('no colors.json')
      return r.json()
    }).then(setColors).catch(()=>setColors(null))
  },[])

  return (
    <section id="branding" className="p-6 border rounded-lg">
      <h2 className="text-2xl font-semibold mb-3">AI-generated branding</h2>
      <p className="text-sm text-slate-600 mb-4">Place your AI-generated logo at <code>/public/ai/logo.svg</code> and a small <code>colors.json</code> describing tokens.</p>
      <div className="flex items-center gap-4">
        <div className="w-24 h-24 bg-white rounded shadow flex items-center justify-center">
          <img src="/ai/logo.svg" alt="AI logo" className="max-h-16 max-w-16" />
        </div>
        {colors ? (
          <div className="flex gap-3">
            {Object.entries(colors).map(([k,v])=>(
              <div key={k} className="p-2 text-xs text-center">
                <div style={{background:v}} className="w-14 h-14 rounded border" />
                <div className="mt-1">{k}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-sm text-slate-500">No `colors.json` found — use Adobe Firefly or Durable to export colors and logo.</div>
        )}
      </div>
    </section>
  )
}
