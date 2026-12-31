// Looks up a packaged food by barcode in Open Food Facts and returns it in one simple shape.
// Doing this here means a change in their format can be fixed without updating anyone's phone.
import { createHash } from 'node:crypto';

const APP = 'https://appassets.androidplatform.net', AGENT = 'FitSphere/8.0 (https://github.com/saumyajn/fitness-tracker)', FIELDS = 'code,product_name,product_name_en,generic_name,brands,serving_size,serving_quantity,serving_quantity_unit,product_quantity_unit,nutrition,nutriments,ingredients_analysis_tags';
const num = v => { const n = typeof v === 'string' ? parseFloat(v.replace(',', '.')) : v; return Number.isFinite(n) && n >= 0 ? n : null; };

// At most 40 lookups a minute from one address, when the sharing store is there to count them
async function tooMany(req) {
  const u = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, t = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN; if (!u || !t) return false;
  try { const k = 'rf:' + createHash('sha256').update((req.headers.get('x-forwarded-for') || '').split(',')[0] + t).digest('hex').slice(0, 24), r = await fetch(u.replace(/\/$/, '') + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify([['SET', k, 0, 'EX', 60, 'NX'], ['INCR', k]]), signal: AbortSignal.timeout(2500) }); return (await r.json())[1]?.result > 40; } catch { return false; }
}
// Nutrients per 100 g and per serving, from the current format (nutrition) or the older one (nutriments)
function nutrients(p) {
  const out = { h: {}, s: {} }, take = (o, id, v, unit) => { v = num(v); if (v == null) return; const key = { 'energy-kcal': 'k', proteins: 'p', carbohydrates: 'c', 'carbohydrates-total': 'c', fat: 'f' }[id]; if (key) o[key] ??= v * (key !== 'k' && unit === 'mg' ? .001 : 1); if (id === 'energy-kj' || (id === 'energy' && unit !== 'kcal')) o.kj ??= v; };
  const sets = [p.nutrition?.aggregated_set, ...(Array.isArray(p.nutrition?.input_sets) ? p.nutrition.input_sets : [])].filter(s => s?.nutrients && s.preparation !== 'prepared');
  for (const s of sets) { const o = s.per === 'serving' ? out.s : /^100/.test(s.per || '') ? out.h : null; if (o) for (const [id, x] of Object.entries(s.nutrients)) take(o, id, x?.value ?? x?.value_computed, s === p.nutrition.aggregated_set ? null : x?.unit); }
  const n = p.nutriments || {}; for (const id of ['energy-kcal', 'energy-kj', 'energy', 'proteins', 'carbohydrates', 'carbohydrates-total', 'fat']) { take(out.h, id, n[id + '_100g']); take(out.s, id, n[id + '_serving']); }
  for (const o of [out.h, out.s]) { if (o.k == null && o.kj != null) o.k = o.kj / 4.184; delete o.kj; } return out;
}
export function tidy(p, code) {
  const n = nutrients(p), ok = o => o.k != null && (o.p != null || o.c != null || o.f != null), text = String(p.serving_size || '').trim().slice(0, 60); let g = num(p.serving_quantity); if (g != null && (g < .5 || g > 2000)) g = null;
  const unit = /ml/i.test(p.serving_quantity_unit || p.product_quantity_unit || '') || (/\d\s*(ml|cl|fl)/i.test(text) && !/\d\s*g\b/i.test(text)) ? 'ml' : 'g'; let s;
  if (g && ok(n.h)) s = Object.fromEntries(['k', 'p', 'c', 'f'].map(m => [m, n.h[m] == null ? null : n.h[m] * g / 100])); else if (ok(n.s)) s = n.s; else if (ok(n.h)) { s = n.h; g = 100; } else s = null;
  const T = p.ingredients_analysis_tags || [], d1 = v => v == null ? null : Math.round(v * 10) / 10, own = g === 100 && !num(p.serving_quantity);
  return { code, name: String(p.product_name_en || p.product_name || p.generic_name || '').trim().slice(0, 80), brand: String(p.brands || '').split(',')[0].trim().slice(0, 40), serving: own ? `100 ${unit}` : text || (g ? `${g} ${unit}` : '1 serving'), grams: g, unit, facts: s && { k: Math.round(s.k), p: d1(s.p), c: d1(s.c), f: d1(s.f) }, diet: T.includes('en:vegan') ? 'vegan' : T.includes('en:non-vegetarian') ? 'meat' : T.includes('en:vegetarian') ? 'vegetarian' : null };
}
async function ask(version, code) {
  const r = await fetch(`https://world.openfoodfacts.org/api/${version}/product/${code}.json?fields=${FIELDS}`, { headers: { 'User-Agent': AGENT, Accept: 'application/json' }, signal: AbortSignal.timeout(8000) });
  if (r.status === 404) return null; if (!r.ok) throw Object.assign(new Error('upstream ' + r.status), { busy: r.status === 429 || r.status === 503 }); const j = await r.json(); return j.product && Object.keys(j.product).length > 1 ? j.product : null;
}
export async function GET(req) {
  const code = new URL(req.url, 'http://x').searchParams.get('code') || ''; if (!/^\d{8,14}$/.test(code)) return reply(req, 400, { error: 'code' }); if (await tooMany(req)) return reply(req, 429, { error: 'busy' });
  try {
    let p = await ask('v3.6', code), t = p && tidy(p, code); if (p && !t.facts) { const q = await ask('v2', code).catch(() => null); if (q) t = tidy(q, code); }
    return t && (t.name || t.facts) ? reply(req, 200, t, 86400) : reply(req, 404, { error: 'unknown' }, 600);
  } catch (e) { console.error('food', e?.message); return reply(req, e?.busy ? 429 : 502, { error: e?.busy ? 'busy' : 'upstream' }); }
}
function reply(req, status, body, keep) { const o = req.headers.get('origin'), h = { 'Cache-Control': keep ? `public, max-age=0, s-maxage=${keep}` : 'no-store', Vary: 'Origin' }; if (o === APP) h['Access-Control-Allow-Origin'] = o; return Response.json(body, { status, headers: h }); }
