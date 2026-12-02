// api/polish.js — Vercel Serverless Function (Node).
// Receives { prompt } from the app, calls Claude with your secret API key,
// and returns { text }. The API key NEVER reaches the browser.
//
// Set ANTHROPIC_API_KEY in your Vercel project (Settings → Environment Variables).

const MODEL = 'claude-sonnet-5-5';   // fast + high quality; change if you like
const MAX_TOKENS = 300;

// --- Simple in-memory rate limiting -------------------------------------
// Stops casual spam / runaway clicking so a public link can't run up your
// Claude bill. NOTE: the counters live in this serverless instance's memory.
// Vercel may run several instances and recycles them, so the limits are
// APPROXIMATE (a determined abuser could get a bit more through). For exact,
// shared limits, switch to Upstash Redis — see the README. Tune the numbers
// below to taste.
const PER_IP_MAX = 5;               // max polishes...
const PER_IP_WINDOW_MS = 60_000;    // ...per 60 seconds, per visitor (IP)
const DAILY_MAX = 100;              // hard ceiling on Claude calls per UTC day (all visitors)

const ipHits = new Map();           // ip -> array of request timestamps (ms)
let dayKey = '';                    // current UTC date, e.g. "2026-07-04"
let dayCount = 0;                   // Claude calls counted so far today

function clientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff) return xff.split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

// Returns null if the request is allowed (and records it), or a short reason
// string ('daily-cap' | 'per-ip') if it should be blocked.
function checkRateLimit(req) {
  const now = Date.now();

  // Global daily cap — resets at UTC midnight.
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== dayKey) { dayKey = today; dayCount = 0; }
  if (dayCount >= DAILY_MAX) return 'daily-cap';

  // Per-visitor sliding window.
  const ip = clientIp(req);
  const recent = (ipHits.get(ip) || []).filter((t) => now - t < PER_IP_WINDOW_MS);
  if (recent.length >= PER_IP_MAX) { ipHits.set(ip, recent); return 'per-ip'; }

  // Allowed — record the hit against both counters.
  recent.push(now);
  ipHits.set(ip, recent);
  dayCount++;

  // Opportunistic cleanup so the Map can't grow without bound.
  if (ipHits.size > 5000) {
    for (const [k, v] of ipHits) {
      if (!v.length || now - v[v.length - 1] > PER_IP_WINDOW_MS) ipHits.delete(k);
    }
  }
  return null;
}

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

  // Throttle before spending anything on Claude. On a block we return 429;
  // the browser's callAI treats that as a failure and quietly uses its local
  // rewrite, so the teacher still gets text — it just isn't AI-polished.
  const limited = checkRateLimit(req);
  if (limited) {
    res.setHeader('Retry-After', '60');
    return res.status(429).json({ error: 'Rate limited', reason: limited });
  }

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
