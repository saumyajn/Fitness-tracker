// Keeps one person's own devices in step. Devices that know the same code send encrypted blocks here and fetch the ones that changed.
// Neither the code nor the key reaches this server, so it can't read anything it stores. Uses the same Redis store as share.mjs.
import { createHash, randomBytes } from 'node:crypto';

const APP = 'https://appassets.androidplatform.net'; // The Android app's own pages
const DAYS = 86400, KEEP = 180 * DAYS, BLOCK = 300_000, BODY = 3_500_000, BATCH = 10, BLOCKS = 1500;
const url = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, token = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const sha = s => createHash('sha256').update(s).digest('hex');
// Writes a block only if nobody changed it since the sender last read it. Runs as one step inside Redis.
const WRITE = `if redis.call('HGET',KEYS[1],'h')~=ARGV[1] then return 'gone' end
local now=redis.call('HGET',KEYS[1],ARGV[2]) or ''
if now~=ARGV[3] then return 'old' end
if now=='' and redis.call('HLEN',KEYS[1])>tonumber(ARGV[6]) then return 'full' end
redis.call('HSET',KEYS[1],ARGV[2],ARGV[4]) redis.call('HSET',KEYS[2],ARGV[2],ARGV[5]) return 'ok'`;

async function redis(...commands) {
  const r = await fetch(url().replace(/\/$/, '') + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + token(), 'Content-Type': 'application/json' }, body: JSON.stringify(commands), signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error('store ' + r.status);
  return (await r.json()).map(x => { if (x.error) throw new Error('store: ' + String(x.error).slice(0, 80)); return x.result; });
}

export function OPTIONS(req) { return reply(req, 204); }
export async function POST(req) {
  try {
    if (!url() || !token()) return reply(req, 503, { error: 'setup' });
    const raw = await req.text(); if (raw.length > BODY) return reply(req, 413, { error: 'size' });
    let b; try { b = JSON.parse(raw); } catch { return reply(req, 400, { error: 'format' }); }
    const { op, id, tok, get, put } = b || {}, block = c => typeof c === 'string' && /^[0-9a-f]{24}$/.test(c), few = a => Array.isArray(a) && a.length > 0 && a.length <= BATCH;
    if (typeof id !== 'string' || !/^[0-9a-f]{32}$/.test(id) || typeof tok !== 'string' || !/^[\w-]{20,80}$/.test(tok)) return reply(req, 400, { error: 'format' });
    // At most 150 requests a minute from one address. The counter disappears after a minute.
    const ip = 'rs:' + sha((req.headers.get('x-forwarded-for') || '').split(',')[0] + token()).slice(0, 24), R = 'sr:' + id, D = 'sd:' + id, X = 'sx:' + id;
    const [, n, ended, was] = await redis(['SET', ip, 0, 'EX', 60, 'NX'], ['INCR', ip], ['EXISTS', X], ['HGET', R, 'h']), h = sha(tok);
    if (n > 150) return reply(req, 429, { error: 'busy' });
    if (ended) return reply(req, 410, { error: 'ended' });
    if (op === 'start') { const [, now] = await redis(['HSETNX', R, 'h', h], ['HGET', R, 'h'], ['EXPIRE', R, KEEP]); return now === h ? reply(req, 200, { ok: true }) : reply(req, 403, { error: 'token' }); }
    if (was == null) return reply(req, 404, { error: 'gone' });
    if (was !== h) return reply(req, 403, { error: 'token' });
    if (op === 'index') { const [l] = await redis(['HGETALL', R], ['EXPIRE', R, KEEP], ['EXPIRE', D, KEEP]), revs = {}; for (let i = 0; i < l.length; i += 2) if (l[i] !== 'h') revs[l[i]] = l[i + 1]; return reply(req, 200, { revs }); }
    if (op === 'pull') { if (!few(get) || !get.every(block)) return reply(req, 400, { error: 'format' }); const [revs, data] = await redis(['HMGET', R, ...get], ['HMGET', D, ...get]); return reply(req, 200, { items: get.map((c, i) => ({ c, rev: revs[i], data: data[i] })).filter(x => x.rev && x.data) }); }
    if (op === 'push') {
      if (!few(put) || !put.every(x => x && block(x.c) && typeof x.rev === 'string' && /^([0-9a-f]{16})?$/.test(x.rev) && typeof x.data === 'string' && /^[\w-]+\.[\w-]+$/.test(x.data))) return reply(req, 400, { error: 'format' });
      if (put.some(x => x.data.length > BLOCK)) return reply(req, 413, { error: 'size' });
      const rev = put.map(() => randomBytes(8).toString('hex')), r = await redis(...put.map((x, i) => ['EVAL', WRITE, 2, R, D, h, x.c, x.rev, rev[i], x.data, BLOCKS]), ['EXPIRE', R, KEEP], ['EXPIRE', D, KEEP]);
      if (r.includes('gone')) return reply(req, 404, { error: 'gone' }); if (r.includes('full')) return reply(req, 413, { error: 'size' });
      return reply(req, 200, { items: put.map((x, i) => ({ c: x.c, rev: r[i] === 'ok' ? rev[i] : null })) });
    }
    // Deletes the stored copy and tells the other devices to stop rather than start it again
    if (op === 'end') { await redis(['SET', X, 1, 'EX', KEEP], ['DEL', R], ['DEL', D]); return reply(req, 200, { ok: true }); }
    return reply(req, 400, { error: 'op' });
  } catch (e) { console.error('sync', e?.message); return reply(req, 502, { error: 'store' }); }
}
function reply(req, status, body) {
  const o = req.headers.get('origin'), h = { 'Cache-Control': 'no-store', Vary: 'Origin' };
  if (o === APP) { h['Access-Control-Allow-Origin'] = o; h['Access-Control-Allow-Methods'] = 'POST'; h['Access-Control-Allow-Headers'] = 'content-type'; }
  return body ? Response.json(body, { status, headers: h }) : new Response(null, { status, headers: h });
}
