// Runs the tracker without a server: everything is kept in this browser (IndexedDB).
// window.fitStore is a small document database: doc(path), collection(path), plus backup, restore and save.
(() => {
  const docs = new Map(), listeners = new Set(), bus = 'BroadcastChannel' in window ? new BroadcastChannel('fitness') : null;
  const wrap = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const fail = e => ({ code: e?.name === 'QuotaExceededError' ? 'quota_exceeded' : 'failed', message: String(e) });
  let idb;
  const table = mode => idb.transaction('docs', mode).objectStore('docs');
  const load = async () => {
    const [k, v] = await Promise.all([wrap(table('readonly').getAllKeys()), wrap(table('readonly').getAll())]);
    docs.clear(); k.forEach((x, i) => docs.set(x, v[i]));
  };
  const open = (async () => {
    const r = indexedDB.open('family-fitness', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('docs');
    idb = await wrap(r); await load();
  })();
  const fire = () => listeners.forEach(f => f());
  if (bus) bus.onmessage = () => open.then(load).then(fire);
  const commit = (mode, act) => new Promise((ok, no) => {
    const t = idb.transaction('docs', mode); act(t.objectStore('docs'));
    t.oncomplete = () => { bus?.postMessage(1); fire(); ok(); }; t.onerror = t.onabort = () => no(fail(t.error));
  });
  const merge = (a, b) => {
    const o = { ...a };
    for (const [k, v] of Object.entries(b)) o[k] = v && typeof v === 'object' && !Array.isArray(v) ? merge(o[k] || {}, v) : v;
    return o;
  };
  const doc = path => ({
    // The current value is read inside the transaction, so two open tabs can't overwrite each other.
    async set(x) { await commit('readwrite', s => s.put(x, path).onsuccess = () => docs.set(path, x)); },
    async update(x) {
      let missing = false;
      await commit('readwrite', s => { const g = s.get(path); g.onsuccess = () => {
        if (!g.result) { missing = true; return; }
        const n = merge(g.result, x); s.put(n, path).onsuccess = () => docs.set(path, n);
      }; });
      if (missing) throw { code: 'invalid_argument', message: 'No such document' };
    },
    async delete() { await commit('readwrite', s => s.delete(path).onsuccess = () => docs.delete(path)); }
  });
  const query = (path, o = {}) => {
    const snap = () => {
      let d = [...docs].filter(([k]) => k.startsWith(path + '/') && !k.slice(path.length + 1).includes('/'))
        .map(([k, v]) => ({ id: k.split('/').pop(), exists: true, data: () => v }));
      if (o.by) d.sort((a, b) => (a.data()[o.by] < b.data()[o.by] ? -1 : 1) * (o.dir === 'desc' ? -1 : 1));
      if (o.n) d = d.slice(0, o.n);
      return { docs: d, size: d.length, empty: !d.length, metadata: { fromCache: false, hasPendingWrites: false } };
    };
    return {
      orderBy: (by, dir) => query(path, { ...o, by, dir }), limit: n => query(path, { ...o, n }), get: async () => snap(),
      onSnapshot(next) { const f = () => next(snap()); listeners.add(f); queueMicrotask(f); return () => listeners.delete(f); }
    };
  };
  const saveFile = (filename, data, type = 'text/plain') => {
    if (window.FitNative) { FitNative.save(filename, type, data); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };
  const PATH = /^(people|foods|exercises|meals|friends)\/[\w-]+(\/days\/\d{4}-\d\d-\d\d|\/live\/now)?$/;
  const all = s => Promise.all([wrap(s.getAllKeys()), wrap(s.getAll())]).then(([k, v]) => new Map(k.map((x, i) => [x, v[i]])));
  window.fitStore = {
    valid: p => PATH.test(p), onChange: f => listeners.add(f), all: () => docs,
    // Reads everything, lets plan() decide, and writes the result in one step, so nothing typed meanwhile is lost.
    async merge(plan) {
      let out; const t = idb.transaction('docs', 'readwrite'), s = t.objectStore('docs'), end = new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = () => no(fail(t.error)); }); end.catch(() => {});
      const now = await all(s); try { out = plan(now); } catch (e) { t.abort(); throw e; }
      out.put.forEach(([k, v]) => s.put(v, k)); out.del.forEach(k => s.delete(k)); await end;
      if (out.put.length || out.del.length) { out.put.forEach(([k, v]) => docs.set(k, v)); out.del.forEach(k => docs.delete(k)); fire(); bus?.postMessage(1); } return out;
    },
    open, doc, collection: p => query(p), saveFile,
    backup: () => JSON.stringify({ app: 'family-fitness', saved: new Date().toISOString(), docs: [...docs] }),
    // Checks the whole file before writing anything. Throws if it isn't a FitSphere copy.
    async restore(text) {
      const j = JSON.parse(text);
      if (j.app !== 'family-fitness' || !Array.isArray(j.docs) || !j.docs.every(d => Array.isArray(d) && PATH.test(d[0]) && d[1] && typeof d[1] === 'object' && !Array.isArray(d[1]))) throw new Error('format');
      await commit('readwrite', s => j.docs.forEach(([k, v]) => s.put(v, k))); await load(); fire(); bus?.postMessage(1);
      return j.docs.length;
    }
  };
})();
