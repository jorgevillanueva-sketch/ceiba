/* Ceiba · service worker: la app abre sin internet y se actualiza sola cuando hay conexión. */
const VERSION = 'ceiba-v6';
const AUDIO = 'ceiba-audio-k1'; // voz natural (Kokoro). Los audios se llaman por su huella y no cambian; al cambiar de voz cambia este nombre y se borra la caja vieja
const CORE = [
  './',
  'index.html',
  'data.js',
  'contenido/a1.js',
  'contenido/a2.js',
  'contenido/b1.js',
  'contenido/b2.js',
  'contenido/c1.js',
  'contenido/pruebas.js',
  'config.js',
  'manifest.webmanifest',
  'lib/qrcode.js',
  'icons/icon.svg',
  'icons/favicon-32.png',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png'
];
// El audio de cada unidad se descarga al abrirla y queda guardado para usarlo sin internet.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('ceiba-') && ![VERSION, AUDIO, 'ceiba-fuentes'].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const FONTS = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Fuentes: primero la copia guardada (no cambian)
  if (FONTS.test(req.url)) {
    e.respondWith(caches.open('ceiba-fuentes').then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      const res = await fetch(req); if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res;
    }));
    return;
  }
  if (url.origin !== location.origin) return; // la hoja de Google y lo demás van directo a la red
  // Lucerna y Arjé viven en sus propias carpetas y tienen su propio service worker: no las toca Ceiba
  if (/^(lucerna|arje)\//.test(url.pathname.slice(new URL(self.registration.scope).pathname.length))) return;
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
