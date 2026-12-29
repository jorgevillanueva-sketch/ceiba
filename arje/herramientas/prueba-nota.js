/* Prueba del registro de la nota con una hoja simulada. Nunca toca la hoja real: toda salida a Google se intercepta.
   Uso: python3 -m http.server 8123 (en la raíz del repo) y NODE_PATH=$(npm root -g) node arje/herramientas/prueba-nota.js [ancho] */
const {chromium} = require('playwright');
const HOJA = 'https://script.google.com/macros/s/SIMULADA/exec', W = +process.argv[2] || 390, fotos = process.env.FOTOS;
let modo = 'ok', lotes = 0; const filas = new Map(), dobles = [];
let malas = 0; const es = (n, c, x = '') => { if (!c) malas++; console.log(c ? 'bien ' : 'MAL  ', n, x); };
/* la fórmula de la hoja, escrita aparte de la app para comparar */
const nota = () => { const f = [...filas.values()], de = t => f.filter(e => e.tipo === t), E = 12, r = de('respuesta'), ok = r.filter(e => e.correcto === 1).length;
  const v = .5 * Math.min(1, new Set(de('reto').map(e => e.item)).size / E) + .3 * (r.length ? ok / r.length * Math.min(1, r.length / (5 * E)) : 0) + .1 * Math.min(1, new Set(de('reflexion').map(e => e.detalle)).size / 4) + .1 * Math.max(0, ...de('juego').filter(e => e.item === 'examen').map(e => e.puntaje)) / 100;
  return Math.round((1 + 4 * v) * 10) / 10; };
/* juega una travesía como estudiante; falla una de cada `falla` preguntas */
const jugar = async ([key, ses, falla, texto]) => {
  const A = ARJE_APP, uno = q => document.querySelector(q), esp = ms => new Promise(r => setTimeout(r, ms)); let n = 0, k = 0;
  A.S().free = true; A.start(key, ses);
  while (A.S().view === 'lesson' && n++ < 160) {
    const c = A.cur(); await esp(2);
    if (uno('#note2') && texto) { uno('#note2').value = texto + ' ' + ({c1: 'lámpara', c2: 'camino', c3: 'pan', c4: 'vecino'}[key] || key); uno('#note2').dispatchEvent(new Event('input', {bubbles: true})); }
    if (c.t === 'pred') { uno('[data-pred="1"]').click(); continue; }
    const mal = falla && ++k % falla === 0, o = [...document.querySelectorAll('[data-o]')];
    if (c.t === 'build') { const ans = mal ? [c.ans[0]] : c.ans; for (const w of ans) [...document.querySelectorAll('.chips .tile')].find(t => !t.disabled && !t.classList.contains('used') && t.textContent.trim() === w.trim())?.click(); uno('#check')?.click(); }
    else if (c.t === 'write') { uno('#hoja').value = mal ? 'α' : c.ans1; uno('#hoja').dispatchEvent(new Event('input', {bubbles: true})); uno('#check')?.click(); }
    else if (c.t === 'pairs') { for (const [l, r] of c.pairs) { uno('[data-l="' + CSS.escape(l) + '"]').click(); [...document.querySelectorAll('[data-r]:not(.ok)')].find(x => x.dataset.r === r).click(); } }
    else if (o.length) { const a = c.a ?? c.sh?.indexOf(c.items?.[c.j]?.[0]); o[mal ? (a + 1) % o.length : a ?? 0]?.click(); uno('#check')?.click(); }
    uno('#next')?.click();
  }
  return {view: A.S().view, pasos: n, sc: A.S().sc};
};
(async () => {
  const b = await chromium.launch(), c = await b.newContext({viewport: {width: W, height: 800}, serviceWorkers: 'block', reducedMotion: 'reduce'}), p = await c.newPage(), errores = [];
  p.on('pageerror', e => /decode/.test(e.message) || errores.push(e.stack.split('\n').slice(0, 5).join(' < ')));
  p.on('dialog', d => d.accept());
  await c.route(/^https?:\/\/(?!localhost)/, r => r.request().url() === HOJA ? hoja(r) : r.request().url() === HOJA + '?accion=aula_config' ? r.fulfill({contentType: 'application/json', body: JSON.stringify({calendario: {periodos: [{n: 1, desde: '2020-01-01', hasta: '2099-03-26'}, {n: 2, desde: '', hasta: ''}]}})}) : r.abort());
  const hoja = r => { lotes++; if (modo === 'cae') return r.abort(); if (modo === 'ocupado') return r.fulfill({contentType: 'application/json', body: '{"ok":false,"error":"ocupado"}'});
    const j = JSON.parse(r.request().postData()); es.app = j.app; for (const e of j.eventos) { if (filas.has(e.id)) dobles.push(e.id); filas.set(e.id, e); }
    return modo === 'mudo' ? r.abort() : r.fulfill({contentType: 'application/json', body: JSON.stringify({ok: true, guardados: j.eventos.length})}); };
  await p.route('**/audio/*.mp3', r => r.fulfill({status: 200, body: ''}));
  const cola = () => p.evaluate(() => JSON.parse(localStorage.getItem('arje-cola2') || '[]').length), foto = async n => fotos && p.screenshot({path: `${fotos}/nota-${W}-${n}.png`}), envia = async () => { await p.evaluate(() => dispatchEvent(new Event('online'))); await p.waitForTimeout(500); };
  const U = 'http://localhost:8123/arje/?hoja=' + encodeURIComponent(HOJA);
  await p.goto(U); await p.waitForTimeout(600); await foto('inicio');
  /* trabaja antes de registrarse */
  await p.evaluate(jugar, ['alpha', 1, 0]); es('sin registro no sale nada', lotes === 0 && await cola() > 0, await cola()); await foto('fin');
  await p.click('[data-reg]'); await p.waitForTimeout(200);
  await p.click('[data-doc=join]'); es('pide el nombre', /apellidos/.test(await p.textContent('#dmsg')));
  await p.fill('#dape', 'Prueba  Ficticia'); await p.fill('#dnom', 'Ana'); await p.click('[data-doc=join]'); es('pide el grupo', /grado/.test(await p.textContent('#dmsg')));
  await p.selectOption('#dgra', '10'); await p.selectOption('#dlet', 'A'); await p.click('[data-doc=join]'); es('pide el aviso', /aviso/.test(await p.textContent('#dmsg'))); await p.locator('.docav summary').click(); await foto('registro');
  await p.check('#dok'); await p.click('[data-doc=join]'); await p.waitForTimeout(600); await foto('ficha');
  es('lo anterior al registro llega', await cola() === 0 && [...filas.values()].some(e => e.item === 'alpha-1'));
  const u = [...filas.values()][0]; es('identidad', es.app === 'griego' && u.nombre === 'Prueba Ficticia Ana' && u.grado === '10' && u.grupo === '10A' && !!u.estudianteId);
  await p.click('#sx');
  /* la hoja falla de tres maneras y nada se pierde */
  for (const [m, k, s] of [['ocupado', 'alpha', 2], ['cae', 'alpha', 3], ['mudo', 'c1', 1]]) { modo = m; const r = await p.evaluate(jugar, [k, s, 5, 'Pienso que esta frase habla de algo que todavía nos importa mucho hoy']); await envia(); es(`${m}: queda en cola`, r.view === 'end' && await cola() > 0, await cola()); }
  modo = 'ok'; await p.reload(); await p.waitForTimeout(900); es('tras recargar llega todo', await cola() === 0); es('lo repetido no duplica', dobles.length > 0, dobles.length + ' descartados por id');
  await p.evaluate(() => { document.dispatchEvent(new Event('x')); }); await c.setOffline(true);
  await p.evaluate(jugar, ['c1', 2, 5]); await p.evaluate(jugar, ['c1', 3, 5, 'La palabra puede crear mundos y también puede destruir la confianza de alguien']); es('sin internet espera', await cola() > 0, await cola());
  await c.setOffline(false); await p.waitForTimeout(800); es('al volver internet sale sola', await cola() === 0);
  const antes = await p.evaluate(() => ARJE_DOC.nota()); const n0 = filas.size;
  await p.evaluate(jugar, ['c1', 1, 2]); await p.evaluate(jugar, ['srs', 0, 2]); await envia(); const tras = await p.evaluate(() => ARJE_DOC.nota());
  es('repetir y repasar no cambia la nota', antes.v === tras.v && antes.n === tras.n && [...filas.values()].slice(n0).every(e => e.tipo === 'tiempo'), antes.v);
  for (const k of ['c2', 'c3', 'c4']) for (const s of [1, 2, 3]) await p.evaluate(jugar, [k, s, 6, 'Escribo una idea distinta sobre este capítulo para mi cuaderno de clase']);
  for (const f of [2, 0]) { const r = await p.evaluate(jugar, ['prueba', 0, f]); es('prueba de 15', r.sc.n === 15 && r.view === 'end', JSON.stringify([r.sc.ok, r.sc.n])); }
  await envia(); const q = await p.evaluate(() => ARJE_DOC.nota()); es('la app y la hoja dan la misma nota', q.v === nota(), `${q.v} y ${nota()} · ${JSON.stringify(q)}`);
  const pr = [...filas.values()].find(e => e.tipo === 'reflexion'); es('la reflexión lleva pregunta y texto', / ⟶ /.test(pr.detalle) && pr.detalle.length > 60);
  await p.evaluate(() => { ARJE_APP.home('tesoro'); }); await p.waitForTimeout(300); await foto('tesoro'); await p.locator('.focus').last().scrollIntoViewIfNeeded(); await foto('cuaderno');
  await p.evaluate(() => ARJE_APP.home('repaso')); await p.locator('#prueba').scrollIntoViewIfNeeded(); await foto('repaso');
  await p.click('#gear'); await p.click('[data-doc=panel]'); await p.waitForTimeout(200); es('entrada del docente', /GRIEGO – Notas/.test(await p.textContent('#docpanel'))); await foto('docente');
  es('sin desborde', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelector('#docpanel').scrollWidth <= innerWidth));
  es('muestra el periodo de la hoja', await p.evaluate(() => /periodo 1.*26 de marzo/s.test(ARJE_DOC.tarjeta())));
  /* quien ya entró al Aula solo confirma el aviso */
  await p.evaluate(() => { localStorage.removeItem('arje-yo2'); localStorage.setItem('aula_sesion', JSON.stringify({usuario: 'ana.prueba', token: 'SECRETO', perfil: {usuario: 'ana.prueba', nombre: 'Prueba Ficticia Ana', grado: '10', grupo: '10A', codigo: ''}})); }); const n1 = filas.size;
  await p.reload(); await p.waitForTimeout(500); await p.click('[data-reg]'); await p.waitForTimeout(150); await p.check('#dok'); await foto('aula'); await p.click('[data-doc=join]'); await p.waitForTimeout(600);
  const au = [...filas.values()].slice(n1); es('identidad del Aula, sin su token', au.length === 1 && au[0].estudianteId === 'aula-ana.prueba' && !JSON.stringify([...filas.values()]).includes('SECRETO'));
  es('sin errores', !errores.length, errores.slice(0, 3).join(' | ')); console.log(malas ? `${malas} MAL` : 'Todo bien', '·', filas.size, 'filas,', lotes, 'envíos'); await b.close(); process.exit(malas ? 1 : 0);
})();
