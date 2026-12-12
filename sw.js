const C = 'jurnal-sala-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== C).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Pagina: întâi rețeaua (ca să vină actualizările), apoi copia salvată când nu e internet.
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r, { cache: 'no-store' }).then(res => {
      const copy = res.clone();
      caches.open(C).then(c => c.put('./index.html', copy));
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // Iconițe și fonturi: din copia salvată, actualizată în fundal.
  if (u.origin === location.origin || u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com') {
    e.respondWith(caches.match(r).then(hit => {
      const net = fetch(r).then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(C).then(c => c.put(r, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    }));
  }
});
