// api/polish.js — Vercel Serverless Function (Node).
// Receives { prompt } from the app, calls Claude with your secret API key,
// and returns { text }. The API key NEVER reaches the browser.
//
// Set ANTHROPIC_API_KEY in your Vercel project (Settings → Environment Variables).

const MODEL = 'claude-sonnet-4-5';   // fast + high quality; change if you like
const MAX_TOKENS = 300;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Server missing ANTHROPIC_API_KEY' });
  }

  // Body may arrive parsed (Vercel) or as a raw string — handle both.
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const prompt = body && typeof body.prompt === 'string' ? body.prompt.slice(0, 4000) : '';
  if (!prompt) return res.status(400).json({ error: 'Missing prompt' });

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!r.ok) {
      const detail = await r.text();
      return res.status(502).json({ error: 'Claude API error', status: r.status, detail });
    }

    const data = await r.json();
    const text = (data.content || [])
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('')
      .trim();

    return res.status(200).json({ text });
  } catch (err) {
    return res.status(500).json({ error: 'Request failed', detail: String(err) });
  }
}
