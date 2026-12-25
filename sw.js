// Bij elke nieuwe versie ophogen, hier en in <meta name="versie"> in index.html.
// De app op de telefoon ziet daaraan dat er een update is.
const VERSIE = '6';
const CACHE = 'lampjes-v' + VERSIE;
const BESTANDEN = ['manifest.webmanifest', 'fonts/lilita-one.woff2', 'fonts/nunito.woff2',
  'icons/kerstboom-180.png', 'icons/kerstboom-192.png', 'icons/kerstboom-512.png'];
const vers = url => new Request(url, { cache: 'reload' });

async function installeer() {
  const pagina = await fetch(vers('./'));
  // Loopt de pagina nog achter op dit bestand, dan mislukt de installatie en volgt later een nieuwe poging.
  if (!pagina.ok || !(await pagina.clone().text()).includes(`name="versie" content="${VERSIE}"`)) throw new Error('pagina loopt achter');
  const c = await caches.open(CACHE);
  await c.addAll(BESTANDEN.map(vers));
  await c.put('./', pagina);
}
self.addEventListener('install', e => e.waitUntil(installeer()));

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('lampjes-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('message', e => {
  if (e.data === 'versie') e.ports[0].postMessage(VERSIE);
  if (e.data === 'neem over') self.skipWaiting();
});

// Alles komt uit de cache, zodat de app direct opent en ook zonder internet werkt.
self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const sleutel = request.mode === 'navigate' ? './' : request;
  e.respondWith(caches.open(CACHE).then(c => c.match(sleutel)).then(r => r || fetch(request)));
});
