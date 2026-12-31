// Passes encrypted progress between people who swapped codes. The key never reaches this server, so it can't read what it stores.
// Needs a Redis store with a REST API. Vercel's Upstash integration sets the two variables below.
import { createHash } from 'node:crypto';

const APP = 'https://appassets.androidplatform.net'; // The Android app's own pages
const DAYS = 86400, KEEP = 60 * DAYS, MAX = 90_000;
const url = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, token = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const sha = s => createHash('sha256').update(s).digest('hex');

async function redis(...commands) {
  const r = await fetch(url().replace(/\/$/, '') + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + token(), 'Content-Type': 'application/json' }, body: JSON.stringify(commands), signal: AbortSignal.timeout(6000) });
  if (!r.ok) throw new Error('store ' + r.status);
  return (await r.json()).map(x => { if (x.error) throw new Error('store'); return x.result; });
}

// A quick check that the service is live and its store answers
export async function GET(req) { let store = false; try { if (url() && token()) { await redis(['PING']); store = true; } } catch { /* reported as false */ } return reply(req, 200, { live: true, store }); }
export function OPTIONS(req) { return reply(req, 204); }
export async function POST(req) {
  try {
    if (!url() || !token()) return reply(req, 503, { error: 'setup' });
    const raw = await req.text(); if (raw.length > MAX + 500) return reply(req, 413, { error: 'size' });
    let b; try { b = JSON.parse(raw); } catch { return reply(req, 400, { error: 'format' }); }
    const { op, id, tok, data } = b || {};
    if (!/^[0-9a-f]{32}$/.test(id) || (tok !== undefined && !/^[\w-]{20,80}$/.test(tok)) || (data !== undefined && (typeof data !== 'string' || !/^[\w-]+\.[\w-]+$/.test(data)))) return reply(req, 400, { error: 'format' });
    // At most 90 requests a minute from one address. The counter disappears after a minute.
    const ip = 'rl:' + sha((req.headers.get('x-forwarded-for') || '').split(',')[0] + token()).slice(0, 24), [, n] = await redis(['SET', ip, 0, 'EX', 60, 'NX'], ['INCR', ip]); if (n > 90) return reply(req, 429, { error: 'busy' });
    const S = 'fs:' + id, I = 'in:' + id;
    if (op === 'get') { const [d] = await redis(['HGET', S, 'd']); return d ? reply(req, 200, { data: d }) : reply(req, 404, { error: 'gone' }); }
    if (op === 'hello') { if (!data || data.length > 1500) return reply(req, 400, { error: 'format' }); const [there] = await redis(['EXISTS', S]); if (!there) return reply(req, 404, { error: 'gone' }); await redis(['RPUSH', I, data], ['LTRIM', I, -20, -1], ['EXPIRE', I, 14 * DAYS]); return reply(req, 200, { ok: true }); }
    // Everything below changes or reads the owner's side, so it needs the owner's token.
    if (!tok) return reply(req, 401, { error: 'token' });
    const h = sha(tok);
    if (op === 'put') { if (!data) return reply(req, 400, { error: 'format' }); await redis(['HSETNX', S, 'h', h]); const [was] = await redis(['HGET', S, 'h']); if (was !== h) return reply(req, 403, { error: 'token' }); await redis(['HSET', S, 'd', data], ['EXPIRE', S, KEEP]); return reply(req, 200, { ok: true }); }
    const [was] = await redis(['HGET', S, 'h']); if (was == null) return op === 'inbox' ? reply(req, 200, { items: [] }) : reply(req, 200, { ok: true }); if (was !== h) return reply(req, 403, { error: 'token' });
    if (op === 'drop') { await redis(['DEL', S], ['DEL', I]); return reply(req, 200, { ok: true }); }
    if (op === 'inbox') { const [items] = await redis(['LRANGE', I, 0, -1], ['DEL', I]); return reply(req, 200, { items: items || [] }); }
    return reply(req, 400, { error: 'op' });
  } catch (e) { console.error('share', e?.message); return reply(req, 502, { error: 'store' }); }
}
function reply(req, status, body) {
  const o = req.headers.get('origin'), h = { 'Cache-Control': 'no-store', Vary: 'Origin' };
  if (o === APP) { h['Access-Control-Allow-Origin'] = o; h['Access-Control-Allow-Methods'] = 'POST'; h['Access-Control-Allow-Headers'] = 'content-type'; }
  return body ? Response.json(body, { status, headers: h }) : new Response(null, { status, headers: h });
}
