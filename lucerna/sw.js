/* Lucerna · service worker: la app abre sin internet y se actualiza sola cuando hay conexión. */
const VERSION = 'lucerna-vaea6b0aa';
const AUDIO = 'lucerna-audio-2542c034';   // aparte, para no volver a descargar la voz con cada mejora de la app
const CORE = [
  "./",
  "index.html",
  "estilo.css",
  "app.js",
  "data.js",
  "audio.js",
  "manifest.webmanifest",
  "plus.js",
  "verba.js",
  "aenigmata.js",
  "scribe.js",
  "bibliotheca.js",
  "paisajes.js",
  "notae.js",
  "salir.js",
  "fontes/alegreya-latin-400-italic.woff2",
  "fontes/alegreya-latin-400-normal.woff2",
  "fontes/alegreya-latin-700-normal.woff2",
  "fontes/alegreya-latin-ext-400-italic.woff2",
  "fontes/alegreya-latin-ext-400-normal.woff2",
  "fontes/alegreya-latin-ext-700-normal.woff2",
  "fontes/alegreya-sans-latin-400-normal.woff2",
  "fontes/alegreya-sans-latin-500-normal.woff2",
  "fontes/alegreya-sans-latin-800-normal.woff2",
  "fontes/alegreya-sans-latin-ext-400-normal.woff2",
  "fontes/alegreya-sans-latin-ext-500-normal.woff2",
  "fontes/alegreya-sans-latin-ext-800-normal.woff2",
  "fontes/cinzel-latin-700-normal.woff2",
  "fontes/cinzel-latin-ext-700-normal.woff2",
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
const CINE = ["cine/cine.js", "cine/escenas.js", "cine/gente.js", "cine/kit.js", "cine/three.module.min.js", "cine/carteles/c1.webp", "cine/carteles/c10.webp", "cine/carteles/c11.webp", "cine/carteles/c12.webp", "cine/carteles/c13.webp", "cine/carteles/c14.webp", "cine/carteles/c15.webp", "cine/carteles/c16.webp", "cine/carteles/c17.webp", "cine/carteles/c18.webp", "cine/carteles/c19.webp", "cine/carteles/c2.webp", "cine/carteles/c20.webp", "cine/carteles/c21.webp", "cine/carteles/c22.webp", "cine/carteles/c23.webp", "cine/carteles/c24.webp", "cine/carteles/c25.webp", "cine/carteles/c26.webp", "cine/carteles/c27.webp", "cine/carteles/c28.webp", "cine/carteles/c29.webp", "cine/carteles/c3.webp", "cine/carteles/c30.webp", "cine/carteles/c31.webp", "cine/carteles/c32.webp", "cine/carteles/c4.webp", "cine/carteles/c5.webp", "cine/carteles/c6.webp", "cine/carteles/c7.webp", "cine/carteles/c8.webp", "cine/carteles/c9.webp", "cine/carteles/p1.webp", "cine/carteles/p2.webp", "cine/carteles/p3.webp", "cine/carteles/p4.webp"];   // escenas en 3D: se guardan en segundo plano, sin hacer esperar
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
