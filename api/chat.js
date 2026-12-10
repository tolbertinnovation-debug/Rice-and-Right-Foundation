// Vercel serverless function: POST /api/chat
// Sends a visitor's question to the Grandpa AI API with RRF's knowledge.
// The API key stays on the server (Vercel environment variable), never in the website.
//
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   GRANDPA_API_KEY   the secret key (required)
//   GRANDPA_API_URL   the full chat endpoint, e.g. https://api.example.com/v1/chat/completions (required)
//   GRANDPA_MODEL     the model name (if the API needs one)
//   ALLOWED_ORIGINS   optional, comma-separated extra site addresses allowed to call this API
//   GRANDPA_AUTH_HEADER  optional, the header the key goes in if not "Authorization" (e.g. x-api-key)
//   GRANDPA_AUTH_PREFIX  optional, the word before the key (default "Bearer" for Authorization, none otherwise)
//
// Health check: open /api/chat?check=1 in a browser. It shows which settings are present (never their
// values), sends one short test question and reports the AI service's answer or its error code.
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

function authHeaders(key) {
  const name = (process.env.GRANDPA_AUTH_HEADER || 'Authorization').trim();
  const prefix = process.env.GRANDPA_AUTH_PREFIX ?? (name.toLowerCase() === 'authorization' ? 'Bearer' : '');
  return { [name]: prefix ? `${prefix} ${key}` : key };
}

// Grandpa AI accepts at most 8000 characters per message, so long instructions are sent as
// several system messages, split at line breaks.
const MAX_MSG = 7500;
function systemMessages(text) {
  const parts = [];
  let cur = '';
  for (const line of String(text).split('\n')) {
    const add = cur ? `${cur}\n${line}` : line;
    if (add.length <= MAX_MSG) { cur = add; continue; }
    if (cur) parts.push(cur);
    cur = line.slice(0, MAX_MSG);
  }
  if (cur) parts.push(cur);
  return parts.map((content) => ({ role: 'system', content }));
}

// Note: Grandpa AI returns an empty answer when max_tokens is too small (400 was not enough), so 1500 is used.
// Accept a base address like https://example.com/v1 and add the standard chat path.
function chatUrl(url) {
  const u = String(url || '').trim();
  return /\/v\d+\/?$/.test(u) ? `${u.replace(/\/$/, '')}/chat/completions` : u;
}

async function callAI({ key, url, model, messages, opts = {} }, signal) {
  return fetch(chatUrl(url), {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...authHeaders(key) },
    body: JSON.stringify({ ...(model ? { model } : {}), messages, ...(opts.maxTokens === 0 ? {} : { max_tokens: opts.maxTokens || 1500 }), temperature: opts.temperature ?? 0.3 }),
  });
}

const redact = (text, key) => String(text || '').split(key).join('[key]').replace(/\s+/g, ' ').slice(0, 300);

async function healthCheck(res, full = false, question = '', q = {}) {
  const { GRANDPA_API_KEY: key, GRANDPA_API_URL: url, GRANDPA_MODEL: model } = process.env;
  const out = {
    settings: { GRANDPA_API_KEY: key ? `set (${key.length} characters)` : 'MISSING', GRANDPA_API_URL: url ? 'set' : 'MISSING', GRANDPA_MODEL: model ? `set: ${model}` : 'not set', auth_header: process.env.GRANDPA_AUTH_HEADER || 'Authorization (default)' },
  };
  try { out.settings.api_address = url ? `${new URL(chatUrl(url)).origin}${new URL(chatUrl(url)).pathname}` : ''; } catch { out.settings.api_address = 'NOT A VALID WEB ADDRESS'; }
  try { buildContext(); out.knowledge = 'ok'; } catch (e) { out.knowledge = `failed: ${e?.message || e}`.slice(0, 200); }
  if (!key || !url) { out.result = 'Not configured: add the missing settings in Vercel, then redeploy.'; return res.status(200).json(out); }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20_000);
  try {
    const test = [{ role: 'user', content: full ? (question || 'What does RRF do? Answer in one sentence.') : 'Reply with the single word: ready' }];
    if (full) { CONTEXT ||= buildContext(); out.test = `full question with RRF knowledge (${CONTEXT.system.length} characters)`; }
    let msgs = full ? [...systemMessages(CONTEXT.system), ...test] : test;
    // Test switches: place=user sends the knowledge as earlier user/assistant turns; place=one keeps only the first part
    if (full && q.place === 'user') msgs = [...systemMessages(CONTEXT.system).flatMap((m) => [{ role: 'user', content: m.content }, { role: 'assistant', content: 'Understood.' }]), ...test];
    if (full && q.place === 'one') msgs = [systemMessages(CONTEXT.system)[0], ...test];
    const opts = { maxTokens: q.mt === undefined ? undefined : Number(q.mt) };
    out.options = { place: q.place || 'system', max_tokens: q.mt ?? 1500 };
    const r = await callAI({ key, url, model, messages: msgs, opts }, ctrl.signal);
    const raw = await r.text();
    out.ai_status = r.status;
    let data = null;
    try { data = JSON.parse(raw); } catch {}
    const text = data ? String(readText(data)).trim() : '';
    if (r.ok && text) out.result = `WORKING. The AI replied: ${text.slice(0, question ? 600 : 80)}`;
    if (question && data) out.ai_shape = redact(JSON.stringify(data, (k, v) => (typeof v === 'string' && v.length > 120 ? `${v.slice(0, 120)}…` : v)), key);
    else if (r.ok) { out.result = 'The AI service answered, but not in a format this site understands.'; out.ai_answer = redact(raw, key); }
    else { out.result = 'The AI service refused the request.'; out.ai_error = redact(raw, key); }
  } catch (e) {
    out.result = e?.name === 'AbortError' ? 'The AI service did not answer within 20 seconds.' : `Could not reach the AI service: ${redact(e?.cause?.code || e?.message || e, key)}`;
  } finally { clearTimeout(timer); }
  return res.status(200).json(out);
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
  if (req.method === 'GET' && ['1', '2'].includes(String(req.query?.check || ''))) {
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
    if (limited(ip)) return res.status(429).json({ error: 'busy' });
    return healthCheck(res, String(req.query.check) === '2', String(req.query.q || '').slice(0, 200), { place: req.query.place, mt: req.query.mt });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!allowed(req)) return res.status(403).json({ error: 'origin' });

  const { GRANDPA_API_KEY: key, GRANDPA_API_URL: url, GRANDPA_MODEL: model } = process.env;
  if (!key || !url) return res.status(503).json({ error: 'not_configured' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return res.status(429).json({ error: 'busy' });

  let body;
  try { body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}; } catch { return res.status(400).json({ error: 'input' }); }
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
  if (!messages.length || messages[messages.length - 1].role !== 'user') return res.status(400).json({ error: 'input' });

  try { CONTEXT ||= buildContext(); } catch (e) {
    console.error('Knowledge files missing', e?.message || e);
    return res.status(500).json({ error: 'knowledge' });
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20_000);
  try {
    const r = await callAI({ key, url, model, messages: [...systemMessages(CONTEXT.system), ...messages] }, ctrl.signal);
    if (!r.ok) {
      console.error('Grandpa AI error', r.status, redact(await r.text(), key));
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
