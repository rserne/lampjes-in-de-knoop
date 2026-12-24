// Verhoog het versienummer bij wijzigingen aan lettertypen, iconen of het manifest.
const CACHE = 'lampjes-v1';
const BESTANDEN = ['./', 'manifest.webmanifest', 'fonts/lilita-one.woff2', 'fonts/nunito.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('lampjes-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// De pagina komt van het net als dat binnen drie seconden lukt, anders uit de cache.
async function pagina(req) {
  const c = await caches.open(CACHE);
  try {
    const r = await fetch(req, { signal: AbortSignal.timeout(3000) });
    if (r.ok) await c.put('./', r.clone());
    return r;
  } catch {
    return (await c.match('./')) || Response.error();
  }
}

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  if (request.mode === 'navigate') e.respondWith(pagina(request));
  else e.respondWith(caches.open(CACHE).then(c => c.match(request)).then(r => r || fetch(request)));
});
