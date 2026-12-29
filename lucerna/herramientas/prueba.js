/* Robot de pruebas: juega Lucerna completa como un estudiante y falla a propósito una parte.
   Uso: node herramientas/prueba.js [ancho] [dia|nox] [parte/partes] [solo]
   Ejemplo, en cuatro partes a la vez: for i in 1 2 3 4; do node herramientas/prueba.js 390 dia $i/4 & done; wait
   Necesita un servidor en LUC_URL (por defecto http://localhost:8123/lucerna/). */
const {chromium} = require('playwright');
const [w, nox, parte, solo] = [+process.argv[2] || 390, process.argv[3] === 'nox', process.argv[4] || '1/1', process.argv[5]];
const URL0 = process.env.LUC_URL || 'http://localhost:8123/lucerna/';
(async () => {
  const b = await chromium.launch(), c = await b.newContext({viewport: {width: w, height: w > 900 ? 800 : 800}, colorScheme: nox ? 'dark' : 'light', serviceWorkers: 'block', reducedMotion: 'reduce'}), p = await c.newPage();
  const mal = []; let pant = 0, preg = 0;
  p.on('pageerror', e => mal.push('ERROR ' + e.message)); p.on('response', r => r.status() >= 400 && !/carteles|cine\//.test(r.url()) && mal.push('FALTA ' + r.url()));
  await p.addInitScript(() => { HTMLMediaElement.prototype.play = function () { setTimeout(() => this.onended && this.onended(), 5); return Promise.resolve(); }; });
  await p.goto(URL0); await p.waitForFunction(() => window.LUC);
  const [i0, nn] = parte.split('/').map(Number);
  let lista = await p.evaluate(() => LUC.CH.flatMap(c => (c.kind === 'probatio' ? [1] : [1, 2, 3]).map(i => [c.key, i])));
  lista = solo ? lista.filter(x => x[0] === solo) : lista.filter((_, i) => i % nn === i0 - 1);
  const mira = async donde => {
    pant++;
    const r = await p.evaluate(() => {
      const o = [], W = innerWidth; if (document.documentElement.scrollWidth > W) o.push('desborde ' + document.documentElement.scrollWidth);
      document.querySelectorAll('#app .op,#app .btn,#pie .btn,#app .lat,.chip,h1,h2').forEach(e => { const q = e.getBoundingClientRect(); if (q.width && !e.closest('.tsc') && (q.right > W + 1 || q.left < -1)) o.push('fuera: ' + e.className + ' ' + e.textContent.slice(0, 30)); });
      const t = document.querySelector('#app').innerText; if (/undefined|\bNaN\b|\[object|null/.test(t)) o.push('texto roto: ' + t.match(/.{0,30}(undefined|NaN|\[object|null).{0,20}/)[0]);
      return o;
    });
    r.forEach(x => mal.push(donde + ' · ' + x));
  };
  for (const [k, it] of lista) {
    await p.evaluate(([k, it]) => LUC.empieza(k, it), [k, it]);
    let vueltas = 0;
    while (vueltas++ < 90) {
      const st = await p.evaluate(() => LUC.cur && {t: LUC.cur.t, pos: LUC.pos, n: LUC.Q.length});
      if (!st) break;
      const donde = `${k}.${it} #${st.pos} ${st.t}`; await mira(donde);
      const falla = (vueltas * 7 + k.charCodeAt(1)) % 4 === 0; preg++;
      const paso = await p.evaluate(falla => {
        const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], c = LUC.cur, clic = e => { if (!e) throw new Error('no hay qué tocar en ' + c.t); e.click(); };
        const elige = sel => { const o = $$(sel); return falla && o.length > 1 ? o.find(x => +x.dataset.o !== 0) : o.find(x => +x.dataset.o === 0); };
        if (['mc', 'grammar', 'cloze', 'auri', 'auriv', 'pre'].includes(c.t)) { const q = $$('#tj [data-o]'); if (new Set(q.map(x => x.textContent.trim())).size !== q.length) throw new Error('opciones repetidas: ' + q.map(x => x.textContent)); clic(elige('#tj [data-o]')); }
        else if (c.t === 'typa') { $('#in').value = falla ? 'xx' : c.o[0].normalize('NFD').replace(/\u0304/g, ''); $('#in').dispatchEvent(new Event('input', {bubbles: true})); clic($('#chk')); if (!falla && $('#pie').className !== 'bien') throw new Error('typa rechazó la buena'); }
        else if (c.t === 'dict') { $('#in').value = falla ? 'nihil' : c.la.toLowerCase(); $('#in').dispatchEvent(new Event('input', {bubbles: true})); clic($('#chk')); if (!falla && $('#pie').className !== 'bien') throw new Error('dict rechazó la buena'); }
        else if (c.t === 'build' || c.t === 'dictf') { const us = new Set(); for (const a of c.ans) { const i = c.words.findIndex((x, i) => x === a && !us.has(i)); us.add(i); clic($(`[data-f0="${i}"]`)); if (falla) break; } clic($('#chk')); if (!falla && $('#pie').className !== 'bien') throw new Error('build rechazó la buena: ' + c.ans); }
        else if (c.t === 'pairs') { if (falla && c.pairs[0][1] !== c.pairs[1][1]) { clic($('[data-pa="0"]')); clic($('[data-pb="1"]')); } c.pairs.forEach((x, i) => { clic($(`[data-pa="${i}"]`)); clic($(`[data-pb="${i}"]`)); }); }
        else if (c.t === 'ordo') { (falla ? [1, 0, 2, 3] : [0, 1, 2, 3]).forEach(i => clic($(`[data-or="${i}"]`))); clic($('#chk')); if (!falla && $('#pie').className !== 'bien') throw new Error('ordo'); }
        else if (c.t === 'scribe') { $('#in').value = 'Ego sum.'; $('#in').dispatchEvent(new Event('input', {bubbles: true})); clic($('#mdl')); }
        else if (c.t === 'cando') { $$('[data-cd]').filter((_, i) => i % 3 === 1).forEach(clic); }
        else if (c.t === 'talk') { let n = 0; while (LUC.cur === c && $('[data-to]') && n++ < 20) { clic($(`[data-to="${falla ? 1 : 0}"]`) || $('[data-to="0"]')); clic($('#tsig')); } }
        else if (c.t === 'pics') { let n = 0; while (LUC.cur === c && $('[data-pi]') && n++ < 30) { const w = c.items[+$('.kick').textContent.match(/(\d+) de/)[1] - 1][0]; clic($(`[data-pi="${falla ? $$('[data-pi]').find(x => x.dataset.pi !== w).dataset.pi : w}"]`)); clic($('#psig')); } return 'ya'; }
        return 'sig';
      }, falla).catch(e => { mal.push(donde + ' · ' + e.message.split('\n')[0]); return 'mal'; });
      if (paso === 'mal') break;
      if (paso === 'sig') { await mira(donde + ' (respuesta)'); const ok = await p.evaluate(() => { const s = document.querySelector('#sig'); if (!s || s.disabled) return false; s.click(); return true; }); if (!ok) { mal.push(donde + ' · no deja seguir'); break; } }
    }
    if (vueltas >= 90) mal.push(`${k}.${it} no termina`);
    await mira(`${k}.${it} final`);
    if (!(await p.$('.fin1'))) mal.push(`${k}.${it} sin pantalla final`);
  }
  if (parte.startsWith('1/')) {                                      // herramientas y juegos
    for (const v of ['via', 'verba', 'ludi', 'biblio', 'ego']) { await p.evaluate(v => LUC.PAG[v](), v); await mira(v); }
    const ids = await p.evaluate(() => LUCERNA.BIBLIOTHECA.map(x => x.id));
    for (const id of ids) { await p.evaluate(() => LUC.PAG.biblio()); await p.click(`[data-li="${id}"]`); await mira('lib ' + id); await p.evaluate(() => { document.querySelectorAll('[data-an]').forEach((w, i) => { if (i % 9 === 0) { w.click(); if (!document.querySelector('.pop .mut')?.textContent) throw new Error('sin análisis ' + w.textContent); } }); document.querySelector('[data-x]')?.click(); }); await p.click('[data-act=bq]'); for (let i = 0; i < 3; i++) { await p.click(`#tj [data-o="${i % 2}"]`); await p.click('#sig'); } await mira('lib fin ' + id); }
    for (const r of ['ius', 'phil', 'chr']) { await p.evaluate(() => LUC.PAG.biblio()); await p.click(`[data-ru=${r}]`); await mira('ruta ' + r); }
    const gs = await p.evaluate(() => LUCERNA.VERBA.map(x => x.k));
    for (const g of gs) { await p.evaluate(() => LUC.PAG.verba()); await p.click(`[data-gv="${g}"]`); await mira('grupo ' + g); await p.click(`[data-pg="${g}"]`); for (let i = 0; await p.evaluate(() => !!LUC.cur); i++) { const t = await p.evaluate(() => LUC.cur.t); if (t === 'tipv') { await p.fill('#in', await p.evaluate(() => LUC.cur.la)); await p.click('#chk'); } else await p.click(`#tj [data-o="${i % 3 ? 0 : 1}"]`); await mira('repaso ' + g); await p.click('#sig'); } }
    await p.evaluate(() => { for (const k in LUC.S.srs) LUC.S.srs[k] = {b: 5, d: 0}; for (const k in LUC.S.sv) LUC.S.sv[k] = {b: 5, d: 0}; LUC.PAG.verba(); });
    for (let j = 0; j < 4; j++) { await p.evaluate(() => { LUC.PAG.verba(); document.querySelector('[data-act=repaso]').click(); }); while (await p.evaluate(() => !!LUC.cur)) { const t = await p.evaluate(() => LUC.cur.t); if (t === 'tipv') { await p.fill('#in', await p.evaluate(() => LUC.cur.la)); await p.click('#chk'); if (await p.evaluate(() => document.querySelector('#pie').className) !== 'bien') mal.push('tipv rechazó la buena'); } else await p.click('#tj [data-o="0"]'); await mira('repaso'); await p.click('#sig'); } }
    for (const a of ['duelo', 'declina', 'dictado']) { await p.evaluate(a => { LUC.PAG.ludi(); document.querySelector(`[data-act=${a}]`).click(); }, a); let n = 0; while (await p.evaluate(() => !!LUC.cur) && n++ < 15) { await mira(a); if (await p.evaluate(() => LUC.cur.t === 'dict')) { await p.fill('#in', 'titus'); await p.click('#chk'); } else await p.click('#tj [data-o="0"]'); await p.click('#sig'); } await mira(a + ' fin'); }
    await p.evaluate(() => { LUC.PAG.ludi(); document.querySelector('[data-act=fulmen]').click(); }); for (let i = 0; i < 12; i++) { await p.click(`[data-fu="${i % 5 ? 1 : 0}"]`); await p.waitForTimeout(i % 5 ? 220 : 950); await mira('fulmen'); }
    await p.evaluate(() => { LUC.PAG.ludi(); document.querySelector('[data-act=certamen]').click(); }); await p.click('[data-act=cerya]'); for (let i = 0; i < 15; i++) { await mira('certamen'); await p.click(`[data-cq="${i % 2}"]`); await p.click('[data-act=csig]'); } await mira('certamen fin');
    for (const a of ['plan', 'instalar', 'informe', 'borra']) { await p.evaluate(() => LUC.PAG.ego()); await p.click(`[data-act=${a}]`); await mira(a); }
    await p.goto('about:blank'); await p.goto(URL0 + '#duellum=1234.5.7'); await p.waitForSelector('#acep'); await p.click('#acep'); if (!(await p.evaluate(() => LUC.Q && LUC.Q.length === 10))) mal.push('duelo por enlace');
    await p.reload(); const av = await p.evaluate(() => LUC.CH.filter(c => LUC.S.ch[c.key]?.done).length); console.log('avance tras recargar:', av, 'capítulos');
  }
  console.log(`${w}px ${nox ? 'noche' : 'día'} parte ${parte}: ${lista.length} tramos, ${pant} pantallas, ${mal.length} problemas`); [...new Set(mal)].slice(0, 40).forEach(x => console.log('  ' + x));
  await b.close(); process.exit(mal.length ? 1 : 0);
})();
