/* Lucerna · service worker: la app abre sin internet y se actualiza sola cuando hay conexión. */
const VERSION = 'lucerna-v__VERSION__';
const AUDIO = 'lucerna-audio-__AUDIO__';   // aparte, para no volver a descargar la voz con cada mejora de la app
const CORE = [
  __FILES__
];
const CINE = [__CINE__];   // escenas en 3D: se guardan en segundo plano, sin hacer esperar
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== AUDIO && k.startsWith('lucerna-')).map(k => caches.delete(k)))).then(() => self.clients.claim()));
  caches.open(VERSION).then(c => Promise.all(CINE.map(f => c.match(f).then(h => h || c.add(f)).catch(() => {}))));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Audio, íconos, letras y el motor 3D: primero la copia guardada
  if (/\/(audio|icons|fontes|carteles)\/|three\.module/.test(url.pathname)) {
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
