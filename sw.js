/* Ceiba · service worker: la app abre sin internet y se actualiza sola cuando hay conexión. */
const VERSION = 'ceiba-v3';
const CORE = [
  './',
  'index.html',
  'data.js',
  'config.js',
  'manifest.webmanifest',
  'lib/qrcode.js',
  'docente/plan.html',
  'icons/icon.svg',
  'icons/favicon-32.png',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'unidades/a1-1.js',
  'unidades/a1-2.js',
  'unidades/a1-3.js',
  'unidades/a1-4.js',
  'unidades/a1-5.js',
  'unidades/a2-1.js',
  'unidades/a2-2.js',
  'unidades/a2-3.js',
  'unidades/a2-4.js',
  'unidades/a2-5.js',
  'unidades/b1-1.js',
  'unidades/b1-2.js',
  'unidades/b1-3.js',
  'unidades/b1-4.js',
  'unidades/b1-5.js',
  'unidades/b2-1.js',
  'unidades/b2-2.js',
  'unidades/b2-3.js',
  'unidades/b2-4.js',
  'unidades/b2-5.js',
  'unidades/c1-1.js',
  'unidades/c1-2.js',
  'unidades/c1-3.js',
  'unidades/c1-4.js',
  'unidades/c1-5.js',
  'audio/0703c19b.mp3',
  'audio/1089ebc6.mp3',
  'audio/1592adf8.mp3',
  'audio/162788be.mp3',
  'audio/185f3b5a.mp3',
  'audio/3179995a.mp3',
  'audio/36832216.mp3',
  'audio/3cebdd1a.mp3',
  'audio/41099ced.mp3',
  'audio/4318e025.mp3',
  'audio/45aca0c9.mp3',
  'audio/4dae2c0e.mp3',
  'audio/5171c86d.mp3',
  'audio/55a652b0.mp3',
  'audio/5d601e5f.mp3',
  'audio/6683107e.mp3',
  'audio/6786c634.mp3',
  'audio/6d72d856.mp3',
  'audio/71a06e47.mp3',
  'audio/7b5d1489.mp3',
  'audio/7cfd37fd.mp3',
  'audio/8816f24a.mp3',
  'audio/8ab6c2b3.mp3',
  'audio/8ce1ff17.mp3',
  'audio/9b1c17aa.mp3',
  'audio/9c1033e1.mp3',
  'audio/a9bc9812.mp3',
  'audio/aeb38628.mp3',
  'audio/b1446c67.mp3',
  'audio/b24b7b84.mp3',
  'audio/b314dc64.mp3',
  'audio/b7cb1eaf.mp3',
  'audio/ba562b56.mp3',
  'audio/be83e348.mp3',
  'audio/c222786a.mp3',
  'audio/e1c009e0.mp3',
  'audio/e1d7efe4.mp3',
  'audio/e672c99e.mp3',
  'audio/f0d03646.mp3',
  'audio/f57b646d.mp3'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k.startsWith('ceiba-')).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
    e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => { if (res.ok && res.status === 200) caches.open(VERSION).then(c => c.put(req, res.clone())); return res; })));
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
