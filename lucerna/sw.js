/* Lucerna · service worker: la app abre sin internet y se actualiza sola cuando hay conexión. */
const VERSION = 'lucerna-v1c83ef20';
const CORE = [
  "./",
  "index.html",
  "data.js",
  "audio.js",
  "manifest.webmanifest",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon.svg",
  "icons/maskable-512.png",
  "audio/e-022e891b15.mp3",
  "audio/e-04973b00d4.mp3",
  "audio/e-04d9cfb2b0.mp3",
  "audio/e-0851eaeca3.mp3",
  "audio/e-08e4661b56.mp3",
  "audio/e-0c2e6a61b2.mp3",
  "audio/e-15fc2cda60.mp3",
  "audio/e-16c5a38a18.mp3",
  "audio/e-16d500b573.mp3",
  "audio/e-1d16d45d2a.mp3",
  "audio/e-1dea50c46b.mp3",
  "audio/e-26facac1da.mp3",
  "audio/e-275dafdcca.mp3",
  "audio/e-294431d022.mp3",
  "audio/e-2c750a05a5.mp3",
  "audio/e-31bf17aba3.mp3",
  "audio/e-349de18aca.mp3",
  "audio/e-38f26c75ba.mp3",
  "audio/e-3b50540015.mp3",
  "audio/e-3cd050b724.mp3",
  "audio/e-3dab666e7e.mp3",
  "audio/e-3e3fc8ef5e.mp3",
  "audio/e-3f418e0d52.mp3",
  "audio/e-4216cb55b6.mp3",
  "audio/e-50af7c57f7.mp3",
  "audio/e-52678f0933.mp3",
  "audio/e-565ae1bc0c.mp3",
  "audio/e-5712a4a978.mp3",
  "audio/e-58a8544ef9.mp3",
  "audio/e-5f6350a142.mp3",
  "audio/e-60b3d9bf80.mp3",
  "audio/e-61375276e9.mp3",
  "audio/e-65afc6f919.mp3",
  "audio/e-65e1a057e8.mp3",
  "audio/e-6a13c963b4.mp3",
  "audio/e-7866b4b701.mp3",
  "audio/e-78c1afcb9c.mp3",
  "audio/e-7a236728c4.mp3",
  "audio/e-7c99d82926.mp3",
  "audio/e-7d7b535e87.mp3",
  "audio/e-809fd99c6b.mp3",
  "audio/e-81e969b6bd.mp3",
  "audio/e-827ecd5b53.mp3",
  "audio/e-86e3d9f349.mp3",
  "audio/e-8908445559.mp3",
  "audio/e-8bd3115f7c.mp3",
  "audio/e-8d46de0385.mp3",
  "audio/e-9376cfc495.mp3",
  "audio/e-9701d96bce.mp3",
  "audio/e-9b85607966.mp3",
  "audio/e-a655493903.mp3",
  "audio/e-a68387a9e2.mp3",
  "audio/e-a6a7942f5c.mp3",
  "audio/e-a8d2e04ee3.mp3",
  "audio/e-abfaa20838.mp3",
  "audio/e-ad908af8bf.mp3",
  "audio/e-aedc8af2b1.mp3",
  "audio/e-b333b4d4ce.mp3",
  "audio/e-b563af951b.mp3",
  "audio/e-ba5e5280ee.mp3",
  "audio/e-bfef7acae7.mp3",
  "audio/e-cfbecc3506.mp3",
  "audio/e-cff6f95a35.mp3",
  "audio/e-d07d111927.mp3",
  "audio/e-d2187c4e11.mp3",
  "audio/e-d2a1d31107.mp3",
  "audio/e-d583a60281.mp3",
  "audio/e-d6b68e2552.mp3",
  "audio/e-d81bee25d5.mp3",
  "audio/e-d8bd9e2a12.mp3",
  "audio/e-da17e0fb9a.mp3",
  "audio/e-dfeb25795a.mp3",
  "audio/e-e3ba75984e.mp3",
  "audio/e-e3c7a2dbc6.mp3",
  "audio/e-e77f664151.mp3",
  "audio/e-ed18415b03.mp3",
  "audio/e-ede4d0b4ec.mp3",
  "audio/e-f062ee08f4.mp3",
  "audio/e-f5a74d2d67.mp3",
  "audio/e-f840a41304.mp3",
  "audio/e-faf2b59df4.mp3",
  "audio/r-0164fb28b7.mp3",
  "audio/r-03b3175f87.mp3",
  "audio/r-04835f4423.mp3",
  "audio/r-0555c4fbe1.mp3",
  "audio/r-070420df00.mp3",
  "audio/r-0c4d3fff01.mp3",
  "audio/r-0c8bc22e49.mp3",
  "audio/r-1ed454d4b2.mp3",
  "audio/r-2af373cdc2.mp3",
  "audio/r-2d163824af.mp3",
  "audio/r-32bda31ac9.mp3",
  "audio/r-35694e11b5.mp3",
  "audio/r-3d54295f3d.mp3",
  "audio/r-3ef011bc63.mp3",
  "audio/r-4041afabba.mp3",
  "audio/r-42743c4147.mp3",
  "audio/r-460368ce9b.mp3",
  "audio/r-4c3b663458.mp3",
  "audio/r-4e066c2b65.mp3",
  "audio/r-4e7797d7c7.mp3",
  "audio/r-567f5e3358.mp3",
  "audio/r-580a828d37.mp3",
  "audio/r-5baf2f4bd6.mp3",
  "audio/r-66c7a94f86.mp3",
  "audio/r-6d4187b6bb.mp3",
  "audio/r-6da34428be.mp3",
  "audio/r-71cc9423c1.mp3",
  "audio/r-788b155a17.mp3",
  "audio/r-78923711db.mp3",
  "audio/r-7896762d93.mp3",
  "audio/r-7909108c8e.mp3",
  "audio/r-793fdd9f9c.mp3",
  "audio/r-7c4b9ad974.mp3",
  "audio/r-82f1f4f7e6.mp3",
  "audio/r-83183b2742.mp3",
  "audio/r-848d48db2b.mp3",
  "audio/r-86705d947a.mp3",
  "audio/r-8b84d7e495.mp3",
  "audio/r-93f23e2068.mp3",
  "audio/r-940dcdbfb0.mp3",
  "audio/r-9603018885.mp3",
  "audio/r-972396b1cb.mp3",
  "audio/r-98e38046f7.mp3",
  "audio/r-a1673e56ee.mp3",
  "audio/r-a3edd61716.mp3",
  "audio/r-a72262b5be.mp3",
  "audio/r-a842b302d6.mp3",
  "audio/r-aaa8013c41.mp3",
  "audio/r-ad3394096c.mp3",
  "audio/r-ad91171def.mp3",
  "audio/r-ae9d53f47d.mp3",
  "audio/r-b071fceaa7.mp3",
  "audio/r-b4074ed18f.mp3",
  "audio/r-b68d67403b.mp3",
  "audio/r-ba32f2ecb4.mp3",
  "audio/r-c524bd0e31.mp3",
  "audio/r-c61874fbdd.mp3",
  "audio/r-c857b56aa6.mp3",
  "audio/r-c96cf0c302.mp3",
  "audio/r-d2a8d1ea97.mp3",
  "audio/r-d370485d91.mp3",
  "audio/r-d684d449bc.mp3",
  "audio/r-d8f26ec367.mp3",
  "audio/r-db1f332adc.mp3",
  "audio/r-db31cc66a9.mp3",
  "audio/r-dc08d893fa.mp3",
  "audio/r-dea2f99adf.mp3",
  "audio/r-deba1ef350.mp3",
  "audio/r-df15f4e94a.mp3",
  "audio/r-e0c988d232.mp3",
  "audio/r-e2cf840d3d.mp3",
  "audio/r-e490a599e2.mp3",
  "audio/r-e50189d076.mp3",
  "audio/r-e5cb56b5a8.mp3",
  "audio/r-ed01c6e549.mp3",
  "audio/r-f1b4f5d150.mp3",
  "audio/r-f1d0da7698.mp3",
  "audio/r-f2f6cba42b.mp3",
  "audio/r-f611df3c04.mp3",
  "audio/r-fb590c2eb2.mp3",
  "audio/r-fd67fadfe7.mp3"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k.startsWith('lucerna-')).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
