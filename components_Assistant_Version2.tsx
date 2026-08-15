import { useState } from 'react'
import axios from 'axios'

export default function Assistant() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([])
  const [loading, setLoading] = useState(false)

  async function send() {
    if (!input.trim()) return
    const userMsg = input.trim()
    setMessages(m => [...m, { role: 'user', text: userMsg }])
    setInput('')
    setLoading(true)
    try {
      const resp = await axios.post('/api/openai', {
        prompt: userMsg,
        max_tokens: 400,
      })
      const choice = resp.data.choices?.[0]?.message?.content || resp.data.choices?.[0]?.text || resp.data
      const reply = typeof choice === 'string' ? choice : JSON.stringify(choice)
      setMessages(m => [...m, { role: 'assistant', text: reply }])
    } catch (err: any) {
      setMessages(m => [...m, { role: 'assistant', text: 'Error: ' + (err.message || err) }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-72">
      <div className="flex-1 overflow-auto p-2 space-y-2">
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
            <div className={`inline-block p-2 rounded ${m.role === 'user' ? 'bg-indigo-600' : 'bg-neutral-700'}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 p-2 rounded bg-neutral-800 border border-neutral-700"
          placeholder="Message zk..."
          onKeyDown={e => e.key === 'Enter' && send()}
        />
        <button onClick={send} disabled={loading} className="px-4 py-2 bg-emerald-500 rounded">
          {loading ? '...' : 'Send'}
        </button>
      </div>
    </div>
  )
}