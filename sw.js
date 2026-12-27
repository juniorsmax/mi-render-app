/* sw.js — hace que la app instalada abra sin internet y reciba avisos. Los archivos con número en el nombre no cambian nunca: se guardan una vez. */
const C = 'mi-render-1', KEEP = 400
/** Guarda todas las pantallas de esta versión (archivos.json lo escribe la compilación) y suelta las de versiones anteriores. Así abre sin internet desde la primera visita. */
async function fill() {
  const c = await caches.open(C), r = await fetch('./archivos.json', { cache: 'no-store' }); if (!r.ok) return; const l = await r.json(), have = await c.keys(), in_ = new Set(l.map((x) => new URL(x, self.registration.scope).href))
  await Promise.all(l.map(async (x) => { if (!(await c.match(x))) await c.add(x).catch(() => {}) })); for (const q of have) if (/\/assets\//.test(q.url) && !in_.has(q.url) && !/spark/.test(q.url)) await c.delete(q)
}
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['./', './antiguo.js', './manifest.webmanifest', './icono-192.png'])).then(fill).catch(() => {})) })
self.addEventListener('activate', (e) => e.waitUntil(Promise.all([self.clients.claim(), caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('mi-render-') && x !== C).map((x) => caches.delete(x))))])))
const base = new URL('./', self.location).pathname
async function keep(req, res) { if (res.ok && res.type === 'basic') { const c = await caches.open(C); await c.put(req, res.clone()); const k = await c.keys(); if (k.length > KEEP) for (const x of k.filter((q) => /\/biblioteca\/.*\.(glb|webp)$/.test(q.url)).slice(0, k.length - KEEP)) await c.delete(x) } return res }
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(base) || e.request.headers.has('authorization') || e.request.headers.has('range')) return
  if (e.request.mode === 'navigate') { if (u.pathname !== base && u.pathname !== `${base}index.html`) return; const net = fetch(e.request); e.waitUntil(net.then(async (r) => { const old = await caches.match('./', { cacheName: C }), a = r.clone(); if (old && (await old.text()) !== (await a.text())) await fill() }).catch(() => {})); e.respondWith(net.then((r) => keep(new Request('./'), r.clone())).catch(async () => (await caches.match('./', { cacheName: C })) ?? Response.error())); return }
  const p = u.pathname.slice(base.length)
  if (/^(assets|biblioteca)\//.test(p)) e.respondWith(caches.match(e.request, { cacheName: C }).then((r) => r ?? fetch(e.request).then((x) => keep(e.request, x))))
  else if (/^(precios\/|antiguo\.js|manifest|icon|favicon|ejemplo)/.test(p)) e.respondWith(fetch(e.request).then((x) => keep(e.request, x)).catch(async () => (await caches.match(e.request, { cacheName: C })) ?? Response.error()))
})
self.addEventListener('push', (e) => { let d = {}; try { d = e.data.json() } catch { /* aviso sin texto */ } e.waitUntil(self.registration.showNotification(String(d.title || 'mi-render').slice(0, 120), { body: String(d.body || '').slice(0, 200), icon: './icono-192.png', badge: './icono-aviso.png', data: { url: String(d.url || './') }, tag: d.url && d.url !== './' ? d.url + d.title : undefined })) })
self.addEventListener('notificationclick', (e) => { e.notification.close(); const to = new URL(e.notification.data?.url || './', self.registration.scope); if (to.origin !== self.location.origin) return
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => { const c = l.find((x) => x.url.startsWith(self.registration.scope)); if (c) { c.postMessage({ go: to.hash }); return c.focus() } return self.clients.openWindow(to.href) })) })
