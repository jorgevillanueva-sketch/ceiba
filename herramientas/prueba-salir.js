/* Prueba del aviso antes de salir (salir.js) en las tres apps, con «Atrás» de verdad en un navegador.
   Uso, desde la raíz: node herramientas/prueba-salir.js [carpeta para las fotos]. Necesita Playwright con Chromium. */
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), R = process.cwd(), FOTOS = process.argv[2];
const T = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json'};
const srv = http.createServer((q, r) => { let f = path.join(R, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, {'Content-Type': T[path.extname(f)] || 'application/octet-stream'}); r.end(d); }); });
let mal = 0;
(async () => {
  await new Promise(k => srv.listen(0, k)); const U = `http://localhost:${srv.address().port}/`, b = await chromium.launch({ args: ["--no-proxy-server", "--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost"] });
  const APPS = [
    ['Saray', '', '#nav [data-tab=biblio]', '#nav [data-tab=home][aria-current]', async p => { await p.evaluate(() => document.querySelector('#go').click()); }, '#quit'],
    ['Lucerna', 'lucerna/', '#nav [data-tab=ego]', '#nav [data-tab=via][aria-current]', async p => { await p.evaluate(() => document.querySelector('#app [data-ir]').click()); }, '.lcab [data-act=sal]'],
    ['Arjé', 'arje/', '#nav [data-tab=textos]', '#nav [data-tab=viaje][aria-current]', async p => { await p.evaluate(() => document.querySelector('#screen [data-go]').click()); }, '#quit'],
    ['Arjé relámpago', 'arje/', '#nav [data-tab=textos]', '#nav [data-tab=viaje][aria-current]', async p => { await p.evaluate(() => document.querySelector('#relam').click()); }, '#jt']];
  await Promise.all(APPS.map(async ([n, d, tab, inicio, entra, dentro]) => {
    const ok = (c, t) => { console.log(c ? '  bien ' : '  FALLA', n + ':', t); if (!c) mal++; }, x = await b.newContext({viewport: {width: 390, height: 760}, deviceScaleFactor: FOTOS ? 2 : 1, hasTouch: true, serviceWorkers: 'block', reducedMotion: 'reduce'}), p = await x.newPage(); p.setDefaultTimeout(6000);
    await x.route(u => !u.href.startsWith(U), r => r.abort()); // nada sale a la hoja real
    p.on('pageerror', e => ok(false, 'error de código: ' + e.message));
    const atras = async () => { await p.evaluate(() => history.back()); await p.waitForTimeout(250); }, tit = () => p.evaluate(() => document.querySelector('#salir h2')?.textContent || '');
    await p.goto('about:blank'); await p.goto(U + d); await p.waitForSelector(tab);
    for (let k = 0; k < 4; k++) if (await p.locator('.sheet').count()) await p.evaluate(() => document.querySelector('.sheet').click());
    await p.click(tab); await atras(); ok(await p.locator(inicio).count() && !await tit(), 'desde otra sección vuelve al inicio');
    await atras(); ok(/^¿Quieres salir de/.test(await tit()), 'en el inicio pregunta: ' + await tit()); if (FOTOS) await p.screenshot({path: `${FOTOS}/${n}.png`});
    await p.click('#salir .si'); ok(!await tit() && p.url().startsWith(U), '«Seguir aquí» se queda');
    await entra(p); await p.waitForSelector(dentro); await atras(); ok(/dejar esta actividad/.test(await tit()), 'en una actividad pregunta'); if (FOTOS) await p.screenshot({path: `${FOTOS}/${n}-actividad.png`});
    await atras(); ok(!await tit() && await p.locator(dentro).count(), 'Atrás otra vez: sigue en la actividad');
    await atras(); await p.click('#salir .no'); await p.waitForTimeout(200); ok(!await p.locator(dentro).count() && await p.locator('#nav').isVisible(), '«Dejarla» vuelve al menú');
    await p.reload(); await p.waitForSelector(tab); await p.click(tab); await atras(); await atras(); ok(/^¿Quieres salir/.test(await tit()), 'tras recargar sigue avisando');
    await p.click('#salir .no'); await p.waitForTimeout(700); ok(!p.url().startsWith(U), '«Salir» sale');
    const q = await x.newPage(); await q.goto(U + d); await q.waitForSelector(tab); await q.evaluate(() => { history.back = () => {}; window.close = () => {}; }); await q.click(tab); // como app instalada: nada detrás
    await q.goBack(); await q.waitForTimeout(250); await q.goBack(); await q.waitForTimeout(250); await q.click('#salir .no'); await q.waitForTimeout(700); ok(/hasta pronto/.test(await q.evaluate(() => document.querySelector('#salir h2')?.textContent || '')), 'instalada: explica cómo terminar de salir');
    await x.close();
  }));
  await b.close(); srv.close(); console.log(mal ? mal + ' fallas' : 'Todo bien'); process.exit(mal ? 1 : 0);
})();
