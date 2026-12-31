// Kelime Bekçileri: önce ağ, ağ yoksa son kaydedilen kopya (oyun çevrimdışı da açılır).
const KASA = 'kelime-bekcileri-v88';
const DOSYALAR = ['./', './index.html', './playgama-bridge.js', './playgama-bridge-config.json', './manifest.webmanifest', './ikon-192.png', './ikon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(KASA).then((k) => k.addAll(DOSYALAR)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ad) => Promise.all(ad.filter((x) => x !== KASA).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then((c) => { const k = c.clone(); caches.open(KASA).then((x) => x.put(e.request, k)); return c; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
