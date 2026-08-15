import { useState } from 'react'
import PptxGenJS from 'pptxgenjs'
import axios from 'axios'

export default function PPTGenerator() {
  const [prompt, setPrompt] = useState('Create a 3-slide presentation about zk ai, features and demo steps.')
  const [working, setWorking] = useState(false)

  async function generate() {
    setWorking(true)
    try {
      const resp = await axios.post('/api/openai', {
        prompt: `Generate a 3-slide presentation outline. Provide JSON: [{ "title":"...", "bullets":["..."] }, ...] about: ${prompt}`,
        max_tokens: 400,
      })
      const text = resp.data.choices?.[0]?.message?.content || resp.data.choices?.[0]?.text || ''
      let slides: any[] = []
      try {
        slides = JSON.parse(text)
      } catch {
        slides = [{ title: 'zk ai', bullets: [String(text).slice(0, 300)] }]
      }

      const pres = new PptxGenJS()
      pres.author = 'zk ai'
      slides.forEach(s => {
        const slide = pres.addSlide()
        slide.addText(s.title || 'Slide', { x: 0.5, y: 0.3, fontSize: 28, bold: true })
        if (s.bullets && Array.isArray(s.bullets)) {
          slide.addText(s.bullets.map((b: string) => '• ' + b).join('\n'), { x: 0.5, y: 1.1, fontSize: 18 })
        } else {
          slide.addText(String(s.content || ''), { x: 0.5, y: 1.1, fontSize: 18 })
        }
      })

      pres.writeFile({ fileName: 'zk-ai-presentation.pptx' })
    } catch (err: any) {
      alert('Error: ' + (err.message || err))
    } finally {
      setWorking(false)
    }
  }

  return (
    <div>
      <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={4}
        className="w-full p-2 rounded bg-neutral-800 border border-neutral-700" />
      <div className="mt-2 flex gap-2">
        <button onClick={generate} disabled={working} className="px-4 py-2 bg-indigo-600 rounded">
          {working ? 'Generating...' : 'Generate PPT'}
        </button>
      </div>
    </div>
  )
}