/* Arjé · service worker: la app abre sin internet y se actualiza sola cuando hay conexión. */
const VERSION = 'arje-v647bfd30';
const AUDIO = 'arje-voz-2'; // voz natural (Kokoro). Si se vuelve a grabar, cambia este nombre y el comienzo de los archivos de audio
const CORE = [
  './',
  'app.js',
  'audio.js',
  'capitulos/c10.js',
  'capitulos/c11.js',
  'capitulos/c12.js',
  'capitulos/c13.js',
  'capitulos/c14.js',
  'capitulos/c15.js',
  'capitulos/c16.js',
  'capitulos/c17.js',
  'capitulos/c18.js',
  'capitulos/c19.js',
  'capitulos/c2.js',
  'capitulos/c20.js',
  'capitulos/c21.js',
  'capitulos/c22.js',
  'capitulos/c23.js',
  'capitulos/c24.js',
  'capitulos/c25.js',
  'capitulos/c26.js',
  'capitulos/c27.js',
  'capitulos/c28.js',
  'capitulos/c29.js',
  'capitulos/c3.js',
  'capitulos/c30.js',
  'capitulos/c31.js',
  'capitulos/c32.js',
  'capitulos/c4.js',
  'capitulos/c5.js',
  'capitulos/c6.js',
  'capitulos/c7.js',
  'capitulos/c8.js',
  'capitulos/c9.js',
  'capitulos/z-comunes.js',
  'capitulos/zz-formas.js',
  'cine/cartel/c1.webp',
  'cine/cartel/c10.webp',
  'cine/cartel/c11.webp',
  'cine/cartel/c12.webp',
  'cine/cartel/c13.webp',
  'cine/cartel/c14.webp',
  'cine/cartel/c15.webp',
  'cine/cartel/c16.webp',
  'cine/cartel/c17.webp',
  'cine/cartel/c18.webp',
  'cine/cartel/c19.webp',
  'cine/cartel/c2.webp',
  'cine/cartel/c20.webp',
  'cine/cartel/c21.webp',
  'cine/cartel/c22.webp',
  'cine/cartel/c23.webp',
  'cine/cartel/c24.webp',
  'cine/cartel/c25.webp',
  'cine/cartel/c26.webp',
  'cine/cartel/c27.webp',
  'cine/cartel/c28.webp',
  'cine/cartel/c29.webp',
  'cine/cartel/c3.webp',
  'cine/cartel/c30.webp',
  'cine/cartel/c31.webp',
  'cine/cartel/c32.webp',
  'cine/cartel/c4.webp',
  'cine/cartel/c5.webp',
  'cine/cartel/c6.webp',
  'cine/cartel/c7.webp',
  'cine/cartel/c8.webp',
  'cine/cartel/c9.webp',
  'cine/cine.js',
  'cine/escenas.js',
  'cine/gente.js',
  'cine/kit.js',
  'cine/three.module.min.js',
  'config.js',
  'contenido/animo.js',
  'data.js',
  'docente.js',
  'estilo.css',
  'fuentes/alegreya-greek-800.woff2',
  'fuentes/alegreya-greek-ext-800.woff2',
  'fuentes/alegreya-latin-800.woff2',
  'fuentes/alegreya-latin-ext-800.woff2',
  'fuentes/alegreya-sans-greek-500.woff2',
  'fuentes/alegreya-sans-greek-700.woff2',
  'fuentes/alegreya-sans-greek-800.woff2',
  'fuentes/alegreya-sans-greek-ext-500.woff2',
  'fuentes/alegreya-sans-greek-ext-700.woff2',
  'fuentes/alegreya-sans-greek-ext-800.woff2',
  'fuentes/alegreya-sans-latin-500.woff2',
  'fuentes/alegreya-sans-latin-700.woff2',
  'fuentes/alegreya-sans-latin-800.woff2',
  'fuentes/alegreya-sans-latin-ext-500.woff2',
  'fuentes/alegreya-sans-latin-ext-700.woff2',
  'fuentes/gfs-neohellenic-greek-400.woff2',
  'fuentes/gfs-neohellenic-greek-700.woff2',
  'fuentes/gfs-neohellenic-greek-ext-400.woff2',
  'fuentes/gfs-neohellenic-greek-ext-700.woff2',
  'fuentes/gfs-neohellenic-latin-400.woff2',
  'fuentes/gfs-neohellenic-latin-700.woff2',
  'gramatica.js',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'index.html',
  'lecturas.js',
  'lexico.js',
  'manifest.webmanifest',
  'mapa.js',
  'salir.js',
  'viaje.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
// Al cambiar de versión se borran las cajas viejas de Arjé (también la de la voz anterior). Las de Saray y Lucerna no se tocan
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('arje-') && k !== VERSION && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const esAudio = u => /\/audio\/[^/]+\.mp3$/.test(u.pathname), fijo = u => /\/(fuentes|icons|cine\/cartel)\//.test(u.pathname) || u.pathname.endsWith('/three.module.min.js');
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  // Voz, letras, carteles e íconos: primero la copia guardada
  if (esAudio(url) || fijo(url)) {
    e.respondWith(caches.open(esAudio(url) ? AUDIO : VERSION).then(async c => {
      const hit = await c.match(req, {ignoreSearch: true}); if (hit) return hit;
      const res = await fetch(esAudio(url) ? req.url : req); if (res.ok && res.status === 200) c.put(url.pathname, res.clone()); return res;
    }));
    return;
  }
  // Página, contenido y configuración: primero la red (para recibir mejoras); sin internet o muy lenta, la copia guardada
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    try {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
      const res = await fetch(req, {signal: ctl.signal}); clearTimeout(t);
      if (res.ok && res.status === 200) c.put(req, res.clone());
      return res;
    } catch (err) {
      return await c.match(req, {ignoreSearch: true}) || (req.mode === 'navigate' ? await c.match('index.html') : null) || Response.error();
    }
  })());
});
