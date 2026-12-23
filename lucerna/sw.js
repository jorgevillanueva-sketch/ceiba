/* Lucerna · service worker: la app abre sin internet y se actualiza sola cuando hay conexión. */
const VERSION = 'lucerna-vb71012a8';
const AUDIO = 'lucerna-audio-02410798';   // aparte, para no volver a descargar la voz con cada mejora de la app
const CORE = [
  "./",
  "index.html",
  "data.js",
  "audio.js",
  "manifest.webmanifest",
  "capitula/c1.js",
  "capitula/c10.js",
  "capitula/c11.js",
  "capitula/c12.js",
  "capitula/c13.js",
  "capitula/c14.js",
  "capitula/c15.js",
  "capitula/c16.js",
  "capitula/c17.js",
  "capitula/c18.js",
  "capitula/c19.js",
  "capitula/c2.js",
  "capitula/c20.js",
  "capitula/c21.js",
  "capitula/c22.js",
  "capitula/c23.js",
  "capitula/c24.js",
  "capitula/c25.js",
  "capitula/c26.js",
  "capitula/c27.js",
  "capitula/c28.js",
  "capitula/c29.js",
  "capitula/c3.js",
  "capitula/c30.js",
  "capitula/c31.js",
  "capitula/c32.js",
  "capitula/c4.js",
  "capitula/c5.js",
  "capitula/c6.js",
  "capitula/c7.js",
  "capitula/c8.js",
  "capitula/c9.js",
  "capitula/p1.js",
  "capitula/p2.js",
  "capitula/p3.js",
  "capitula/p4.js",
  "rutae.js",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon.svg",
  "icons/maskable-512.png"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== AUDIO && k !== 'lucerna-fuentes' && k.startsWith('lucerna-')).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const FONTS = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Fuentes: primero la copia guardada (no cambian)
  if (FONTS.test(req.url)) {
    e.respondWith(caches.open('lucerna-fuentes').then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      const res = await fetch(req); if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // Audio e íconos: primero la copia guardada
  if (/\/(audio|icons)\//.test(url.pathname)) {
    const box = /\/audio\//.test(url.pathname) ? AUDIO : VERSION;
    e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => { if (res.ok && res.status === 200) { const copy = res.clone(); caches.open(box).then(c => c.put(req, copy)); } return res; })));
    return;
  }
  // Página, contenido y configuración: primero la red (para recibir mejoras); sin internet, la copia guardada
  e.respondWith((async () => {
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
      const res = await fetch(req, {signal: ctl.signal}); clearTimeout(t);
      if (res.ok && res.status === 200) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    } catch (err) {
      const hit = await caches.match(req, {ignoreSearch: true}) || (req.mode === 'navigate' ? await caches.match('index.html') : null);
      return hit || Response.error();
    }
  })());
});
