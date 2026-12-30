/* Arjé · carteles del cine: toma una foto de cada capítulo y la guarda en cine/cartel/cN.webp.
   Uso: node herramientas/carteles.js http://localhost:8123/arje/ [capítulos…]   (requiere Playwright) */
const {chromium} = require('playwright'), fs = require('fs'), path = require('path'), sal = path.join(__dirname, '../cine/cartel');
const F = {1: 9, 2: 12, 3: 0, 4: 0, 5: 4, 6: 0, 7: 12, 8: 4, 9: 5, 10: 7, 11: 6, 12: 0, 13: 0, 14: 0, 15: 0, 16: 0, 17: 0, 18: 6, 19: 4, 20: 0, 21: 2, 22: 0, 23: 0, 24: 0, 25: 0, 26: 0, 27: 3, 28: 0, 29: 3, 30: 8, 31: 8, 32: 7};
(async () => {
  const [url, ...c] = process.argv.slice(2), L = c.length ? c.map(Number) : Object.keys(F).map(Number); fs.mkdirSync(sal, {recursive: true});
  const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']}), x = await b.newContext({viewport: {width: 640, height: 780}, serviceWorkers: 'block'}), p = await x.newPage();
  p.on('pageerror', e => console.log('ERROR', e.message)); await p.goto(url); await p.waitForTimeout(500); await p.addStyleTag({content: '.cinema .ci-vista{position:fixed!important;left:0;top:0;width:640px!important;height:480px!important}'});
  for (const n of L) {
    const d = await p.evaluate(async ([n, i]) => { const m = await import('./cine/cine.js'), u = ARJE.CHAPTERS.find(q => q.n === n), v = await m.abrir({n, id: 'c' + n, ep: '', scene: '', story: u.story.map(l => [l.w, l.gr, l.es])}, {cast: ARJE.PEOPLE, play() {}, stop() {}, foto: 1, mudo: 1}); await new Promise(r => setTimeout(r, 60)); const cv = v.foto(i, 2.2, 'amplia'), k = document.createElement('canvas'); k.width = 560; k.height = 420; k.getContext('2d').drawImage(cv, 0, 0, 560, 420); const s = k.toDataURL('image/webp', .8); v.cerrar(); return s; }, [n, F[n]]);
    fs.writeFileSync(path.join(sal, `c${n}.webp`), Buffer.from(d.split(',')[1], 'base64'));
  }
  await b.close(); console.log('listo', L.length);
})();
