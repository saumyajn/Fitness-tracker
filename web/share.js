// Sharing between people on different phones. Everything is encrypted here first, and the key is made from the code people swap.
(() => {
  const SITE = 'https://fitsphere-tracker.vercel.app', API = (window.FitNative ? SITE : '') + '/api/share', AB = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', enc = new TextEncoder();
  const b64 = u => btoa(Array.from(new Uint8Array(u), x => String.fromCharCode(x)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const hash = s => crypto.subtle.digest('SHA-256', enc.encode(s));
  const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), x => AB[x & 31]).join(''); // 24 letters, 120 random bits
  const token = () => b64(crypto.getRandomValues(new Uint8Array(24)));
  const pretty = c => c.match(/.{1,4}/g).join('-');
  // Accepts a link or a code typed with spaces, dashes or look-alike letters
  const parse = t => { const m = String(t).match(/join=([\w-]+)/i), c = (m ? m[1] : String(t)).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); return c.length === 24 && [...c].every(x => AB.includes(x)) ? c : null; };
  const idOf = async c => Array.from(new Uint8Array(await hash('fitsphere-id:' + c)).slice(0, 16), x => x.toString(16).padStart(2, '0')).join('');
  const keyOf = async c => crypto.subtle.importKey('raw', await hash('fitsphere-key:' + c), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const seal = async (c, x) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return b64(iv) + '.' + b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await keyOf(c), enc.encode(JSON.stringify(x)))); };
  const open = async (c, s) => { const [iv, d] = s.split('.'); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un64(iv) }, await keyOf(c), un64(d)))); };
  const call = async b => { let r; try { r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(b) }); } catch { if (navigator.onLine === false) throw { code: 'offline' }; let there = false; try { await fetch(API, { mode: 'no-cors', cache: 'no-store' }); there = true; } catch { /* really offline */ } throw { code: there ? 'down' : 'offline' }; } let j = {}; try { j = await r.json(); } catch { /* not our server's answer */ } if (!r.ok) throw { code: j.error || (r.status === 404 ? 'down' : 'failed') }; return j; };
  window.fitShare = {
    newCode, token, pretty, parse, link: c => `${SITE}/#join=${c}`,
    put: async (s, x) => call({ op: 'put', id: await idOf(s.code), tok: s.tok, data: await seal(s.code, x) }),
    get: async c => { const { data } = await call({ op: 'get', id: await idOf(c) }); return open(c, data); },
    drop: async s => call({ op: 'drop', id: await idOf(s.code), tok: s.tok }),
    hello: async (to, x) => call({ op: 'hello', id: await idOf(to), data: await seal(to, x) }),
    inbox: async s => { const { items } = await call({ op: 'inbox', id: await idOf(s.code), tok: s.tok }), o = []; for (const i of items) try { o.push(await open(s.code, i)); } catch { /* not meant for this code */ } return o; }
  };
})();
