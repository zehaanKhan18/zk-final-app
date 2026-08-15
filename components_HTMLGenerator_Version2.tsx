import { useState } from 'react'
import axios from 'axios'

export default function HTMLGenerator() {
  const [prompt, setPrompt] = useState('Create a simple landing page for zk ai with hero, features, and CTA.')
  const [html, setHtml] = useState('')
  const [loading, setLoading] = useState(false)

  async function generate() {
    setLoading(true)
    try {
      const resp = await axios.post('/api/openai', {
        prompt: `Generate a single-file HTML (with inline CSS) for: ${prompt}. Respond ONLY with the HTML.`,
        max_tokens: 800,
      })
      const out = resp.data.choices?.[0]?.message?.content || resp.data.choices?.[0]?.text || ''
      setHtml(out)
    } catch (err: any) {
      alert('Error: ' + (err.message || err))
    } finally {
      setLoading(false)
    }
  }

  function download() {
    const blob = new Blob([html], { type: 'text/html' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'zk-ai-landing.html'
    a.click()
  }

  return (
    <div>
      <textarea value={prompt} onChange={e => setPrompt(e.target.value)} className="w-full p-2 bg-neutral-800 border rounded" />
      <div className="mt-2 flex gap-2">
        <button onClick={generate} className="px-4 py-2 bg-indigo-600 rounded">{loading ? '...' : 'Generate HTML'}</button>
        <button onClick={download} className="px-4 py-2 bg-emerald-500 rounded" disabled={!html}>Download HTML</button>
      </div>

      {html ? (
        <div className="mt-4 border border-neutral-700">
          <iframe title="preview" srcDoc={html} style={{ width: '100%', height: 240 }} />
        </div>
      ) : null}
    </div>
  )
}