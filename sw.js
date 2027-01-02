/* Saray · service worker: la app abre sin internet y se actualiza sola cuando hay conexión. */
const VERSION = 'ceiba-v14';
const AUDIO = 'ceiba-audio-k2'; // voz natural (Kokoro). Los audios se llaman por su huella y no cambian; al cambiar de voz cambia este nombre y se borra la caja vieja
const CORE = [
  './',
  'index.html',
  'estilo.css',
  'data.js',
  'contenido/a1.js',
  'contenido/a2.js',
  'contenido/b1.js',
  'contenido/b2.js',
  'contenido/c1.js',
  'contenido/pruebas.js',
  'contenido/taller-a.js',
  'contenido/taller-b.js',
  'contenido/taller-c.js',
  'contenido/aves.js',
  'contenido/errores.js',
  'contenido/saber.js',
  'contenido/vocab-a1.js',
  'contenido/vocab-a2.js',
  'contenido/vocab-b1.js',
  'contenido/vocab-b2.js',
  'contenido/vocab-c1.js',
  'contenido/vocab-mas.js',
  'contenido/gramatica-1.js',
  'contenido/gramatica-2.js',
  'contenido/lecturas-1.js',
  'contenido/lecturas-2.js',
  'contenido/enigmas.js',
  'contenido/visitas.js',
  'animo.js',
  'dibujos.js',
  'paisaje.js',
  'app.js',
  'salir.js',
  'fuentes/bricolage-grotesque-latin-wght-normal.woff2',
  'fuentes/atkinson-hyperlegible-latin-400-normal.woff2',
  'fuentes/atkinson-hyperlegible-latin-700-normal.woff2',
  'fuentes/atkinson-hyperlegible-latin-400-italic.woff2',
  'config.js',
  'registro.js',
  'manifest.webmanifest',
  'cine/cine.js',
  'cine/escenas.js',
  'cine/gente.js',
  'cine/kit.js',
  'cine/three.module.min.js',
  'cine/fotos/cara-V.webp',
  'cine/fotos/cara-A.webp',
  'cine/fotos/cara-T.webp',
  'cine/fotos/cara-M.webp',
  'cine/fotos/cara-F.webp',
  'cine/fotos/cara-S.webp',
  'cine/fotos/cara-G.webp',
  'cine/fotos/cara-K.webp',
  'cine/fotos/cara-O.webp',
  'cine/fotos/cara-D.webp',
  'cine/fotos/cara-R.webp',
  'cine/fotos/a1u1.webp',
  'cine/fotos/a1u2.webp',
  'cine/fotos/a1u3.webp',
  'cine/fotos/a1u4.webp',
  'cine/fotos/a1u5.webp',
  'cine/fotos/a2u1.webp',
  'cine/fotos/a2u2.webp',
  'cine/fotos/a2u3.webp',
  'cine/fotos/a2u4.webp',
  'cine/fotos/a2u5.webp',
  'cine/fotos/b1u1.webp',
  'cine/fotos/b1u2.webp',
  'cine/fotos/b1u3.webp',
  'cine/fotos/b1u4.webp',
  'cine/fotos/b1u5.webp',
  'cine/fotos/b2u1.webp',
  'cine/fotos/b2u2.webp',
  'cine/fotos/b2u3.webp',
  'cine/fotos/b2u4.webp',
  'cine/fotos/b2u5.webp',
  'cine/fotos/c1u1.webp',
  'cine/fotos/c1u2.webp',
  'cine/fotos/c1u3.webp',
  'cine/fotos/c1u4.webp',
  'cine/fotos/c1u5.webp',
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
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('ceiba-') && ![VERSION, AUDIO].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // la hoja de Google y lo demás van directo a la red
  // Lucerna y Arjé viven en sus propias carpetas y tienen su propio service worker: no las toca Saray
  if (/^(lucerna|arje)\//.test(url.pathname.slice(new URL(self.registration.scope).pathname.length))) return;
  // Audio, íconos y letras: primero la copia guardada
  if (/\/(audio|icons|fuentes|fotos)\//.test(url.pathname)) {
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
