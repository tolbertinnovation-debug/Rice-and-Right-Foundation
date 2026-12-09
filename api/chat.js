// Vercel serverless function: POST /api/chat
// Sends a visitor's question to the Grandpa AI API with RRF's knowledge.
// The API key stays on the server (Vercel environment variable), never in the website.
//
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   GRANDPA_API_KEY   the secret key (required)
//   GRANDPA_API_URL   the full chat endpoint, e.g. https://api.example.com/v1/chat/completions (required)
//   GRANDPA_MODEL     the model name (if the API needs one)
//   ALLOWED_ORIGINS   optional, comma-separated extra site addresses allowed to call this API
import { buildContext } from '../src/ai-context.mjs';

let CONTEXT;
const hits = new Map(); // simple per-visitor rate limit (best effort)

function allowed(req) {
  const origin = req.headers.origin;
  if (!origin) return false;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  let oh;
  try { oh = new URL(origin).host; } catch { return false; }
  const extra = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  return oh === host || extra.some((e) => e === origin || e === oh);
}

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 15;
}

function readText(data) {
  return (
    data?.choices?.[0]?.message?.content ??
    data?.choices?.[0]?.text ??
    data?.output_text ??
    data?.content?.[0]?.text ??
    data?.message?.content ??
    data?.reply ?? data?.response ?? data?.text ?? ''
  );
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!allowed(req)) return res.status(403).json({ error: 'origin' });

  const { GRANDPA_API_KEY: key, GRANDPA_API_URL: url, GRANDPA_MODEL: model } = process.env;
  if (!key || !url) return res.status(503).json({ error: 'not_configured' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return res.status(429).json({ error: 'busy' });

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
  if (!messages.length || messages[messages.length - 1].role !== 'user') return res.status(400).json({ error: 'input' });

  CONTEXT ||= buildContext();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20_000);
  try {
    const r = await fetch(url, {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        ...(model ? { model } : {}),
        messages: [{ role: 'system', content: CONTEXT.system }, ...messages],
        max_tokens: 400,
        temperature: 0.3,
      }),
    });
    if (!r.ok) {
      console.error('Grandpa AI error', r.status, (await r.text()).slice(0, 300));
      return res.status(502).json({ error: 'upstream' });
    }
    const text = String(readText(await r.json())).trim();
    if (!text) return res.status(502).json({ error: 'empty' });
    return res.status(200).json({ reply: text.slice(0, 2000) });
  } catch (e) {
    console.error('Grandpa AI request failed', e?.name || e);
    return res.status(504).json({ error: 'timeout' });
  } finally {
    clearTimeout(timer);
  }
}
