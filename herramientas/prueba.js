/* Saray · robot de prueba: juega la app completa en un navegador real, como lo haría un estudiante.
   Recorre los 75 vuelos de las 25 unidades (fallando a propósito una de cada cinco), la prueba de ubicación,
   los cinco retos, el simulacro, el riego, el cuaderno, el álbum, las hojas de instalar y compartir,
   la reanudación de un vuelo a medias, el paso desde la versión anterior y el uso sin internet.
   Uso: node herramientas/prueba.js . [ancho] [claro|noche] [unidades separadas por coma, o «resto» para todo menos las unidades]
   (necesita Playwright con Chromium) */
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const [, , DIR = '.', ANCHO = '390', TEMA = 'claro', SOLO = ''] = process.argv, ROOT = path.resolve(DIR);
const T = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, {'Content-Type': T[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r); });
const bad = []; const fail = (w, m) => { bad.push(w + ': ' + m); console.log('  FALLA', w, m); };
/* Audio simulado: anota qué archivo pide la app y avisa que terminó */
const STUB = () => { window.__src = []; HTMLMediaElement.prototype.play = function() { window.__src.push(this.src.split('/').slice(-2).join('/')); setTimeout(() => this.onended && this.onended(), 5); return Promise.resolve(); }; };
(async () => {
  await new Promise(k => srv.listen(0, k));
  const base = `http://localhost:${srv.address().port}/index.html?prueba`, b = await chromium.launch();
  const ctx = await b.newContext({viewport: {width: +ANCHO, height: +ANCHO > 700 ? 860 : 740}, reducedMotion: 'reduce', serviceWorkers: 'block'});
  await ctx.addInitScript(STUB); await ctx.addInitScript(t => { if (!localStorage.getItem('ceiba')) localStorage.setItem('ceiba', JSON.stringify({theme: t === 'noche' ? 'dark' : 'light', sfx: false})); }, TEMA);
  const p = await ctx.newPage(); p.setDefaultTimeout(5000);
  let where = 'inicio';
  p.on('pageerror', e => fail(where, 'error de código: ' + e.message)); p.on('response', r => r.status() >= 400 && !/favicon/.test(r.url()) && fail(where, 'no existe ' + r.url().split('/').slice(-2).join('/')));
  const E = (f, a) => p.evaluate(f, a), cur = () => E(() => { const c = __ceiba.cur; return {t: c.t, a: c.a, n: c.words && c.words.length, acc: c.acc, round: c.round, from: c.from, to: c.to, view: __ceiba.S.view, i: __ceiba.S.i, blind: !!c.blind}; });
  /* Nada se sale de la pantalla, el botón principal se ve completo y no hay textos «undefined» */
  const layout = async w => { const r = await E(() => { const W = innerWidth, out = []; if (document.documentElement.scrollWidth > W + 1) out.push('la página se desborda a lo ancho'); const s = document.querySelector('.sheet .in, .sheet > div') || document.querySelector('#screen'); if (s.scrollWidth > s.clientWidth + 2) out.push('desborde horizontal'); document.querySelectorAll('#foot .btn').forEach(x => { const q = x.getBoundingClientRect(); if (q.bottom > innerHeight + 1 || q.right > W + 1 || x.scrollWidth > x.clientWidth + 2) out.push('botón cortado: ' + x.textContent); }); if (/undefined|\[object|NaN/.test(document.body.innerText)) out.push('texto roto'); return out; }); r.forEach(m => fail(w, m)); };
  let N = 0;
  async function item(test, forceOk) {
    const c = await cur(), ok = forceOk || (++N % 5 !== 0), clickOpt = k => p.click(`#screen .opt[data-k="${k}"]`);
    await layout(where + ' #' + c.i + ' ' + c.t);
    if (['mc', 'cloze'].includes(c.t)) { const n = await p.locator('#screen .opt').count(); await clickOpt(ok ? c.a : (c.a + 1) % n); await p.click('#chk'); }
    else if (['type', 'dict', 'kwt', 'wf'].includes(c.t)) { await p.fill('#ans', ok ? c.acc[0] : 'zzz'); await p.click('#chk'); }
    else if (c.t === 'order') { const o = [...Array(c.n).keys()]; if (!ok) o.reverse(); for (const k of o) await p.click(`.bank [data-k="${k}"]`); await p.click('#chk'); }
    else if (c.t === 'match') { for (let k = c.from; k < c.to; k++) { await p.click(`#par [data-e="${k}"]`); await p.click(`#par [data-s="${k}"]`); } }
    else if (c.t === 'pair') { for (let k = 0; k < 6; k++) { const r = (await cur()).round; await p.click(`.duo [data-j="${r.a}"]`); if (k < 5) await p.click('#next'); } }
    else if (c.t === 'write') { const m = await E(() => { const d = document.createElement('div'); d.innerHTML = __ceiba.U.x.write.model; return d.textContent.replace(/\*\*|__/g, ''); }); await p.fill('#txt', m); await p.click('#rev'); await layout(where + ' escritura'); if (!/Cumpliste la tarea/.test(await p.textContent('#wr'))) fail(where, 'el texto modelo no cumple su propia tarea'); }
    else if (c.t === 'chat') { for (let k = 0; k < 3; k++) { if (k === 1) { await p.fill('#said', 'I am agree with you'); await p.click('#send'); } else { if (!(await p.locator('.sug .opt').first().isVisible())) await p.locator('.sug summary').first().click(); await p.locator('.sug .opt').first().click(); } await p.waitForFunction(k => __ceiba.chat.k > k && !__ceiba.chat.busy, k); await layout(where + ' misión'); } }
    else if (c.t === 'cando') await p.locator('.cando input').first().check();
    if (!test) { await layout(where + ' #' + c.i + ' respuesta'); await p.waitForSelector('#next:not([disabled])'); await p.click('#next'); }
    else await p.waitForFunction(i => __ceiba.S.i !== i || __ceiba.S.view === 'done', c.i);
  }
  async function run(test, forceOk) { let g = 0; while ((await cur()).view === 'lesson') { if (++g > 80) { fail(where, 'no termina'); break; } try { await item(test, forceOk); } catch (e) { fail(where, JSON.stringify(await cur()).slice(0, 160) + ' ' + e.message.split('\n')[0]); break; } } await layout(where + ' final'); return g; }
  await p.goto(base); await p.waitForFunction(() => window.__ceiba); await layout('inicio');

  const ids = await E(() => Object.keys(CEIBA.UNITS)), list = SOLO === 'resto' ? ['a1u1'] : SOLO ? SOLO.split(',') : ids, TODO = !SOLO || SOLO === 'resto'; let steps = 0;
  if (TODO) { where = 'ubicación'; await E(() => __ceiba.startTest('place')); await run(true, true); const lv = await E(() => __ceiba.S.placed); if (lv !== 'C1') fail(where, 'todo correcto debía dar C1 y dio ' + lv); }
  for (const id of list) for (let f = 0; f < 3; f++) { where = id + ' vuelo ' + (f + 1); await E(([i, f]) => __ceiba.start(i, f), [id, f]); steps += await run(false); }
  console.log('vuelos', list.length * 3, 'pasos', steps);
  for (const id of list) if (!(await E(i => __ceiba.S.units[i] && __ceiba.S.units[i].done, id))) fail(id, 'no quedó completa');
  if (TODO) {
    for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) for (const ok of [true, false]) { where = 'reto ' + lv; await E(l => __ceiba.startTest('test', l), lv); const n = await run(true, ok); if (n !== 15) fail(where, 'salieron ' + n + ' preguntas'); }
    for (const ok of [true, false]) { where = 'simulacro'; await E(() => __ceiba.startTest('saber')); await run(true, ok); }
    where = 'riego'; await E(() => { Object.values(__ceiba.S.cards).forEach((c, i) => { c[1] -= 40; c[3] = 0; c[0] = 1 + i % 5; }); }); for (let k = 0; k < 6; k++) { await E(() => __ceiba.startReview()); await run(false); }
  }
  /* Pestañas, hojas y álbum */
  await p.goto(base); for (const t of ['riego', 'cuaderno', 'album', 'home']) { where = 'pestaña ' + t; await p.click(`#nav [data-tab="${t}"]`); await layout(where); if (t === 'cuaderno') { for (const s of await p.locator('#screen summary').all()) await s.click(); await layout(where + ' abierto'); } }
  where = 'ajustes'; await p.click('#cfg'); await p.waitForSelector('.sheet'); await layout(where); await p.keyboard.press('Escape'); if (await p.locator('.sheet').count()) fail(where, 'Escape no cierra la hoja');
  where = 'instalar'; await p.click('#ibar'); for (const t of await p.locator('.sheet .seg button, .sheet [data-os]').all()) { await t.click().catch(() => {}); await layout(where); } 
  /* Reanudar un vuelo a medias */
  where = 'reanudar'; await p.goto(base); await E(() => __ceiba.start('a2u4', 1)); for (let k = 0; k < 4; k++) await item(false, true); const i0 = (await cur()).i; await p.goto(base); await E(() => __ceiba.start('a2u4', 1)); if ((await cur()).i !== i0) fail(where, `quedó en ${(await cur()).i}, debía ser ${i0}`);
  /* Audio: todo lo que la app pidió existe en la lista de grabaciones y en la carpeta */
  where = 'audio'; const miss = await E(() => { const s = new Set(CEIBA.clips().map(c => c.file)); return window.__src.filter(x => x.startsWith('audio/') && !s.has(x)); }); if (miss.length) fail(where, 'audios fuera de lista: ' + miss.slice(0, 3));
  await ctx.close();
  /* Avance de la versión anterior */
  { where = 'versión anterior'; const c = await b.newContext({viewport: {width: 390, height: 740}, serviceWorkers: 'block'}); await c.addInitScript(() => localStorage.getItem('x') || (localStorage.setItem('x', 1), localStorage.setItem('ceiba', JSON.stringify({nectar: 320, streak: 4, day: '2026-1-1', mastery: {'b1u1.since': 3, 'a1u1.be': 2}, units: {a1u1: {done: true, best: 80, n: 1}}, badges: {A1: 73}, placed: 'B1', lvl: 'B1', audio: 'auto', rate: 1, sfx: true})))); const q = await c.newPage(); q.on('pageerror', e => fail(where, e.message)); await q.goto(base); const s = await q.evaluate(() => __ceiba.S); if (s.nectar !== 320 || !s.units.a1u1 || s.badges.A1 !== 73) fail(where, 'se perdió avance'); if (Object.keys(s.cards).length !== 2) fail(where, 'las flores no pasaron al riego: ' + JSON.stringify(s.cards)); await c.close(); }
  /* Sin internet: se abre una vez con conexión, se corta y se vuelve a abrir */
  if (TODO) { where = 'sin internet'; const c = await b.newContext({viewport: {width: 390, height: 740}}); const q = await c.newPage(); q.on('pageerror', e => fail(where, e.message)); await q.goto(base); await q.evaluate(() => navigator.serviceWorker.ready); await q.waitForTimeout(2500); await c.setOffline(true); await q.reload(); if (!(await q.evaluate(() => !!window.__ceiba && document.fonts.check('16px Atkinson') && !!document.querySelector('#nav button')))) fail(where, 'la app no abre'); await c.close(); }
  await b.close(); srv.close(); console.log(bad.length ? `\n${bad.length} FALLAS` : '\nTODO BIEN'); process.exitCode = bad.length ? 1 : 0;
})();
