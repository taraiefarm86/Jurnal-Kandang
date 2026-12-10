/* Service worker Jurnal Kandang Tarai Efarm.
   - Halaman aplikasi: ambil dari jaringan dulu (agar pembaruan langsung terlihat), cadangan dari cache.
   - Pustaka PDF/Supabase dari CDN: cache lebih dulu.
   - Data Supabase TIDAK disimpan di cache (selalu langsung ke server). */
const VERSI = 'tarai-v1';
const INTI = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const CDN = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSI)
      .then(c => Promise.all(INTI.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);

  if (u.origin === location.origin) {
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const salin = res.clone();
            caches.open(VERSI).then(c => c.put(req, salin));
          }
          return res;
        })
        .catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined)))
    );
    return;
  }

  if (CDN.includes(u.hostname)) {
    e.respondWith(
      caches.match(req).then(r => r || fetch(req).then(res => {
        if (res && res.status === 200) {
          const salin = res.clone();
          caches.open(VERSI).then(c => c.put(req, salin));
        }
        return res;
      }))
    );
  }
  /* alamat lain (termasuk supabase.co) tidak disentuh */
});
