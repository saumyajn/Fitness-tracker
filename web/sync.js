// Keeps this person's own devices in step, such as the app and the website. Everything is encrypted here first with a key made from
// the sync code. Changes are compared with the last synced version, piece by piece, so two devices can both add things on the same day.
(() => {
  const SITE = 'https://fitsphere-tracker.vercel.app', API = (window.FitNative ? SITE : '') + '/api/sync', AB = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', CONF = 'fit-sync', enc = new TextEncoder(), db = window.fitStore;
  const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const hash = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s))), hex = (u, n) => Array.from(u.slice(0, n), x => x.toString(16).padStart(2, '0')).join('');
  const conf = () => { try { return JSON.parse(localStorage.getItem(CONF)) || null; } catch { return null; } }, setConf = c => { if (c) localStorage.setItem(CONF, JSON.stringify(c)); else localStorage.removeItem(CONF); };
  const parse = t => { const m = String(t).match(/sync=([\w-]+)/i), c = (m ? m[1] : String(t)).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); return c.length === 24 && [...c].every(x => AB.includes(x)) ? c : null; };
  const pretty = c => c.match(/.{1,4}/g).join('-');

  // ---------- Secrets made from the code ----------
  const made = {};
  const keys = c => made[c] ??= (async () => ({ id: hex(await hash('fitsphere-sync-id:' + c), 16), tok: b64((await hash('fitsphere-sync-token:' + c)).slice(0, 24)), key: await crypto.subtle.importKey('raw', await hash('fitsphere-sync-key:' + c), 'AES-GCM', false, ['encrypt', 'decrypt']), names: {} }))();
  const nameId = async (c, n) => { const k = await keys(c); return k.names[n] ??= hex(await hash('fitsphere-sync-block:' + c + ':' + n), 12); };
  const squeeze = async (u, how) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(how)).arrayBuffer());
  const seal = async (c, block, x) => { const k = await keys(c), iv = crypto.getRandomValues(new Uint8Array(12)), raw = enc.encode(JSON.stringify(x)), zip = 'CompressionStream' in window, body = zip ? await squeeze(raw, new CompressionStream('gzip')) : raw, u = new Uint8Array(body.length + 1); u[0] = zip ? 1 : 0; u.set(body, 1); return b64(iv) + '.' + b64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(block) }, k.key, u))); };
  const open = async (c, block, s) => {
    const k = await keys(c), [iv, d] = s.split('.'), u = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un64(iv), additionalData: enc.encode(block) }, k.key, un64(d))); if (u[0] && !('DecompressionStream' in window)) throw { code: 'old' };
    const x = JSON.parse(new TextDecoder().decode(u[0] ? await squeeze(u.subarray(1), new DecompressionStream('gzip')) : u.subarray(1)));
    if (x.v !== 1) throw { code: 'new' }; if (!Object.entries(x.docs).every(([p, y]) => db.valid(p) && y && typeof y === 'object' && !Array.isArray(y))) throw { code: 'failed' }; return x;
  };
  const call = async (c, b) => {
    const k = await keys(c); let r; try { r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ id: k.id, tok: k.tok, ...b }) }); } catch { throw { code: 'offline' }; }
    let j = {}; try { j = await r.json(); } catch { /* not our server's answer */ } if (!r.ok) throw { code: j.error || (r.status === 404 || r.status === 405 ? 'down' : 'failed') }; return j;
  };

  // ---------- The last synced version of each block ----------
  let store = null, base = null;
  const wrap = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const baseDb = () => store ??= (() => { const r = indexedDB.open('fitsphere-sync', 1); r.onupgradeneeded = () => r.result.createObjectStore('base'); return wrap(r); })();
  const readBase = async () => { const s = (await baseDb()).transaction('base').objectStore('base'), [k, v] = await Promise.all([wrap(s.getAllKeys()), wrap(s.getAll())]); return base = new Map(k.map((x, i) => [x, v[i]])); };
  const saveBase = async l => { if (!l.length) return; const t = (await baseDb()).transaction('base', 'readwrite'), s = t.objectStore('base'); l.forEach(([n, x]) => { s.put(x, n); base?.set(n, x); }); await new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); }); };
  const clearBase = async () => { const t = (await baseDb()).transaction('base', 'readwrite'); t.objectStore('base').clear(); await new Promise((ok, no) => { t.oncomplete = ok; t.onerror = () => no(t.error); }); base = new Map(); };

  // ---------- Comparing and merging ----------
  const obj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const eq = (a, b) => { if (a === b) return true; if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false; const k = Object.keys(a).filter(x => a[x] !== undefined), m = Object.keys(b).filter(x => b[x] !== undefined); return k.length === m.length && k.every(x => eq(a[x], b[x])); };
  // b is the last version both sides had. Whichever side changed a value wins. If both did: an edit beats a removal, otherwise this
  // device wins over an older shared value, and the shared value wins when there is no history to compare.
  const merge3 = (b, l, r) => {
    if (eq(l, r)) return l;
    if (obj(l) && obj(r)) { const o = {}; for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) { const v = merge3(obj(b) ? b[k] : undefined, l[k], r[k]); if (v !== undefined) o[k] = v; } return o; }
    if (eq(l, b)) return r; if (eq(r, b)) return l; if (l === undefined) return r; if (r === undefined) return l; return b === undefined ? r : l;
  };
  // Days are grouped by person and month, and everything else goes in one block
  const blockOf = p => { const m = p.match(/^people\/([\w-]+)\/days\/(\d{4}-\d\d)/); return m ? m[1] + '/' + m[2] : 'main'; };
  // Some values belong to one device: whose phone it is, a running workout, and cached data from friends
  const OWN = { people: ['me'], friends: ['data', 'gone', 'hi', 'sent'] };
  const own = p => OWN[/^(people|friends)\/[\w-]+$/.exec(p)?.[1]] || [], clean = (p, x) => { const l = own(p); if (!l.some(k => k in x)) return x; const o = { ...x }; l.forEach(k => delete o[k]); return o; }, back = (p, x, was) => { const o = { ...x }; for (const k of own(p)) if (was && k in was) o[k] = was[k]; return o; };
  const split = docs => { const o = {}; for (const [p, x] of docs) if (!p.endsWith('/live/now') && db.valid(p)) (o[blockOf(p)] ??= {})[p] = clean(p, x); return o; };
  const dirty = () => { const L = split(db.all()); for (const n of new Set([...Object.keys(L), ...base.keys()])) if (!eq(L[n] || {}, base.get(n)?.docs || {})) return true; return false; };

  const fetchBlocks = async (c, want, done) => { const o = {}; for (let i = 0; i < want.length; i += 10) { const { items } = await call(c, { op: 'pull', get: want.slice(i, i + 10) }); for (const x of items) { const y = await open(c, x.c, x.data); o[y.n] = { c: x.c, rev: x.rev, docs: y.docs }; } done?.(Math.min(want.length, i + 10), want.length); } return o; };
  async function pass(c, how = {}) {
    for (let turn = 0; turn < 6; turn++) {
      await readBase(); let idx;
      try { idx = (await call(c, { op: 'index' })).revs; } catch (e) { if (e.code !== 'gone' || how.join) throw e; await call(c, { op: 'start' }); await clearBase(); idx = {}; }
      const byId = new Map([...base].map(([n, x]) => [x.c, x])), want = Object.keys(idx).filter(k => byId.get(k)?.rev !== idx[k]); if (!want.length && !how.join && [...byId.keys()].every(k => idx[k]) && !dirty()) return;
      const got = await fetchBlocks(c, want, (a, b) => b > 20 && say({ text: `Fetching, ${Math.round(a / b * 100)}%` })), send = [], same = [];
      if (!conf() && !how.join) return; // Turned off while waiting
      applying = true;
      try { await db.merge(docs => {
        const L = how.replace ? {} : split(docs), put = [], del = how.replace ? [...docs.keys()].filter(p => !p.endsWith('/live/now')) : [];
        let removed = new Set(); const first = (a, b) => (b === 'main') - (a === 'main'), who = d => Object.keys(d || {}).filter(p => /^people\/[\w-]+$/.test(p)).map(p => p.slice(7));
        for (const n of [...new Set(['main', ...Object.keys(L), ...Object.keys(got), ...base.keys()])].sort(first)) {
          const B = base.get(n), here = got[n] || (B && idx[B.c] === B.rev), R = got[n]?.docs ?? (here ? B.docs : {}), l = L[n] || {}, M = removed.has(n.split('/')[0]) ? {} : merge3(here ? B?.docs : undefined, l, R) || {};
          if (n === 'main') { const left = new Set(who(M)); removed = new Set(who(B?.docs).filter(x => !left.has(x))); } // A deleted person takes their days along
          for (const p of new Set([...Object.keys(l), ...Object.keys(M)])) if (!eq(l[p], M[p])) { if (M[p] === undefined) del.push(p); else put.push([p, back(p, M[p], docs.get(p))]); }
          const snap = structuredClone(M); if (!eq(M, R)) send.push({ n, docs: snap, rev: got[n]?.rev || (here ? B.rev : '') }); else if (got[n]) same.push([n, { ...got[n], docs: snap }]);
        }
        const keep = new Set(put.map(x => x[0])); return { put, del: del.filter(p => !keep.has(p)) };
      }); } finally { applying = false; }
      how.replace = false; if (how.join) { setConf({ code: c, at: Date.now() }); how.join = false; }
      await saveBase(same); let clash = false;
      for (let i = 0; i < send.length;) { const part = []; let size = 0; while (i < send.length && part.length < 10 && size < 2.5e6) { const x = send[i++], id = await nameId(c, x.n), data = await seal(c, id, { v: 1, n: x.n, docs: x.docs }); size += data.length; part.push({ ...x, c: id, data }); }
        const { items } = await call(c, { op: 'push', put: part.map(x => ({ c: x.c, rev: x.rev, data: x.data })) }), ok = []; items.forEach((r, j) => { if (r.rev) ok.push([part[j].n, { c: r.c, rev: r.rev, docs: part[j].docs }]); else clash = true; }); await saveBase(ok); if (send.length > 20) say({ text: `Sending, ${Math.round(i / send.length * 100)}%` }); }
      if (!clash) return;
      await new Promise(r => setTimeout(r, 150 + Math.random() * 500)); // Another device wrote first, so look again and merge
    }
    throw { code: 'busy' };
  }

  // ---------- Running it ----------
  let applying = false, running = null, again = false, timer = 0, listener = () => {}, state = { busy: false, err: null, text: '' };
  const say = x => { state = { ...state, ...x }; listener(state); };
  const alone = f => navigator.locks ? navigator.locks.request('fit-sync', f) : f(); // Two open tabs take turns
  const now = () => {
    const c = conf(); if (!c) return Promise.resolve(); if (running) { again = true; return running; } clearTimeout(timer);
    return running = (async () => { say({ busy: true, text: '' }); try { do { again = false; await alone(() => pass(c.code)); } while (again && conf()); if (conf()?.code === c.code) setConf({ ...conf(), at: Date.now() }); say({ busy: false, err: null, text: '' }); }
      catch (e) { const code = e?.code || 'failed'; if (code === 'ended') { setConf(null); await clearBase(); } say({ busy: false, err: code, text: '' }); } finally { running = null; } })();
  };
  const soon = (ms = 2500) => { if (!conf() || applying) return; clearTimeout(timer); timer = setTimeout(async () => { if (!base) await readBase(); if (running) again = true; else if (dirty()) now(); }, ms); };
  db.onChange(() => soon());
  const wake = () => { if (conf() && !document.hidden) now(); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); else if (timer) soon(0); }); addEventListener('online', wake); setInterval(wake, 30000); db.open.then(wake, () => {});

  window.fitSync = {
    parse, pretty, link: c => `${SITE}/#sync=${c}`, on: f => { listener = f; }, get code() { return conf()?.code || null; }, get at() { return conf()?.at || 0; }, get state() { return state; }, now,
    // Makes a new code and sends what is on this device
    async start() { const c = Array.from(crypto.getRandomValues(new Uint8Array(24)), x => AB[x & 31]).join(''); await call(c, { op: 'start' }); await clearBase(); setConf({ code: c, at: 0 }); await now(); if (state.err) throw { code: state.err }; return c; },
    // Who is in the synced data, so joining can be confirmed first
    async look(c) { const { revs } = await call(c, { op: 'index' }), k = await nameId(c, 'main'); if (!revs[k]) return []; const d = (await fetchBlocks(c, [k])).main?.docs || {}; return Object.entries(d).filter(([p, x]) => /^people\/[\w-]+$/.test(p) && x.name).map(([p, x]) => ({ id: p.slice(7), name: x.name })); },
    async join(c, replace) { if (running) await running; say({ busy: true, err: null }); try { await clearBase(); await alone(() => pass(c, { join: true, replace })); say({ busy: false, err: null, text: '' }); } catch (e) { say({ busy: false, text: '' }); throw e; } },
    async stop() { setConf(null); clearTimeout(timer); if (running) await running; await clearBase(); say({ err: null }); },
    async end() { const c = conf()?.code; if (!c) return; await call(c, { op: 'end' }); await this.stop(); }
  };
})();
