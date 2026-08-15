import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const key = process.env.OPENAI_API_KEY
  if (!key) return res.status(200).json({ choices: [{ message: { content: 'Running in local fallback mode. Add OPENAI_API_KEY to enable OpenAI.' } }] })

  try {
    const body = req.body || {}
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: body.model || 'gpt-4o-mini',
        messages: body.messages || [{ role: 'user', content: body.prompt || 'Hello' }],
        max_tokens: body.max_tokens || 800,
        temperature: body.temperature ?? 0.2,
      }),
    })

    const data = await resp.json()
    return res.status(200).json(data)
  } catch (err: any) {
    return res.status(500).json({ error: err.message || String(err) })
  }
}