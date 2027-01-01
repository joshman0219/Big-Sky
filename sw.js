/* Big Sky Weather: opens at once and works without a signal. It only ever touches its own saved copies. */
const V = '66', C = 'bigsky-v' + V, Q = '?v=' + V;
const SHELL = ['./', 'world.js' + Q, 'sky.js', 'extras.js' + Q, 'plus.js' + Q, 'icon-180.png', 'icon.png', 'place-home.jpg', 'place-sky.jpg', 'place-memphis.jpg', 'app.webmanifest', 'vendor/three.module.min.js', 'vendor/RoundedBoxGeometry.js', 'vendor/BufferGeometryUtils.js', 'vendor/leaflet.js', 'vendor/leaflet.css', ...['back.jpg', 'house.bin.json', 'house.json', 'lm_lamp.jpg', 'lm_sky.jpg', 'mat.jpg', 'h1.bin.json', 't1.bin.json', 'p1.json', 'm1.jpg', 'n1.jpg', 'w1.jpg', 'h3.bin.json', 't3.bin.json', 'p3.json', 'm3.jpg', 'n3.jpg', 'w3.jpg', 'sky.json'].map((f) => 'a/' + f + Q)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: u === './' ? 'reload' : 'default' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('bigsky-') && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || u.pathname.endsWith('/sw.js')) return;
  /* the page itself: the newest one if it comes quickly, otherwise the saved one */
  if (r.mode === 'navigate') return e.respondWith(caches.open(C).then(async (c) => { const old = await c.match('./'), net = fetch('./', { cache: 'no-cache' }).then((x) => { if (x.ok) c.put('./', x.clone()); return x; }); if (!old) return net; return Promise.race([net.catch(() => old), new Promise((ok) => setTimeout(ok, 2500, old))]); }));
  e.respondWith(caches.open(C).then(async (c) => (await c.match(r)) || fetch(r).then((x) => { if (x.ok) c.put(r, x.clone()); return x; })));
});
