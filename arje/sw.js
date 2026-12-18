/* Arjé · service worker: la app abre sin internet y se actualiza sola cuando hay conexión. */
const VERSION = 'arje-v65957377';
const CORE = [
  "./",
  "index.html",
  "config.js",
  "docente.js",
  "data.js",
  "lexico.js",
  "lecturas.js",
  "gramatica.js",
  "audio.js",
  "manifest.webmanifest",
  "capitulos/c10.js",
  "capitulos/c11.js",
  "capitulos/c12.js",
  "capitulos/c13.js",
  "capitulos/c14.js",
  "capitulos/c15.js",
  "capitulos/c16.js",
  "capitulos/c17.js",
  "capitulos/c18.js",
  "capitulos/c19.js",
  "capitulos/c2.js",
  "capitulos/c20.js",
  "capitulos/c21.js",
  "capitulos/c22.js",
  "capitulos/c23.js",
  "capitulos/c24.js",
  "capitulos/c25.js",
  "capitulos/c26.js",
  "capitulos/c27.js",
  "capitulos/c28.js",
  "capitulos/c29.js",
  "capitulos/c3.js",
  "capitulos/c30.js",
  "capitulos/c31.js",
  "capitulos/c32.js",
  "capitulos/c4.js",
  "capitulos/c5.js",
  "capitulos/c6.js",
  "capitulos/c7.js",
  "capitulos/c8.js",
  "capitulos/c9.js",
  "capitulos/z-comunes.js",
  "capitulos/zz-formas.js",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k.startsWith('arje-v')).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const FONTS = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Fuentes: primero la copia guardada (no cambian)
  if (FONTS.test(req.url)) {
    e.respondWith(caches.open('arje-fuentes').then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      const res = await fetch(req); if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // Audio e íconos: primero la copia guardada
  if (/\/(audio|icons)\//.test(url.pathname)) {
    e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => { if (res.ok && res.status === 200) { const copy = res.clone(); caches.open('arje-audio').then(c => c.put(req, copy)); } return res; })));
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
