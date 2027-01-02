// Keeps the website working offline. Always tries the network first, so updates show on the next visit.
const CACHE = 'fitsphere-16';
const FILES = ['./', 'styles.css', 'core.js', 'recipes.js', 'paste.js', 'share.js', 'sync.js', 'moves.js', 'app.js', 'local.js', 'gabarito.woff2', 'figtree.woff2', 'icon-192.png', 'manifest.webmanifest', 'privacy.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? caches.match('./') : Response.error())));
});
