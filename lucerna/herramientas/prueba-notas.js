/* Prueba el registro de notas de punta a punta, sin tocar la hoja real: un estudiante inventado juega en Lucerna y sus
   registros pasan por el código verdadero del cartero (Code.gs), dentro de una hoja simulada en memoria.
   Uso, con el servidor local en 8123:  node herramientas/prueba-notas.js RUTA/apps-script/Code.gs */
const fs = require('fs'), vm = require('vm'), {chromium} = require('playwright');
const libro = {}, props = {};
const rango = (h, f, c, nf = 1, nc = 1) => {
  const R = {getValues: () => Array.from({length: nf}, (_, i) => Array.from({length: nc}, (_, j) => (h.d[f - 1 + i] || [])[c - 1 + j] ?? '')), getValue: () => (h.d[f - 1] || [])[c - 1] ?? '',
    setValues(v) { v.forEach((r, i) => r.forEach((x, j) => { (h.d[f - 1 + i] = h.d[f - 1 + i] || [])[c - 1 + j] = x; })); return R; }, setValue(x) { return R.setValues([[x]]); },
    clearContent() { for (let i = 0; i < nf; i++) for (let j = 0; j < nc; j++) if (h.d[f - 1 + i]) h.d[f - 1 + i][c - 1 + j] = ''; return R; },
    createTextFinder: t => ({matchEntireCell: () => ({findAll: () => h.d.map((r, i) => [r, i + 1]).filter(([r, i]) => i >= f && String(r[c - 1]) === t).map(([, i]) => ({getRow: () => i}))})})};
  for (const k of ['setFontWeight', 'setBackground', 'setFontColor', 'setNumberFormat', 'setFontStyle']) R[k] = () => R; return R; };
const hojaS = n => { const h = {d: [], n}; const lleno = r => (r || []).some(x => x !== '' && x != null); return Object.assign(h, {getLastRow: () => { for (let i = h.d.length; i > 0; i--) if (lleno(h.d[i - 1])) return i; return 0; }, getLastColumn: () => Math.max(1, ...h.d.map(r => (r || []).length)), appendRow: r => h.d.push([...r]), setFrozenRows() {}, getRange: (a, b, c, d) => rango(h, a, b, c, d)}); };
const L = {getSheetByName: n => libro[n] || null, insertSheet: n => (libro[n] = hojaS(n)), getSheets: () => Object.values(libro), deleteSheet() {}};
const G = {console, SpreadsheetApp: {openById: () => L}, LockService: {getScriptLock: () => ({waitLock() {}, releaseLock() {}})}, CacheService: {getScriptCache: () => ({get: () => null, put() {}})}, PropertiesService: {getScriptProperties: () => ({getProperty: k => props[k] ?? null, setProperty: (k, v) => { props[k] = v; }, getProperties: () => props})}, ContentService: {createTextOutput: t => ({setMimeType: () => t}), MimeType: {JSON: 1}}, Utilities: {formatDate: d => d.toISOString()}, Session: {getScriptTimeZone: () => 'America/Bogota'}};
vm.createContext(G); vm.runInContext(fs.readFileSync(process.argv[2], 'utf8'), G);
const CL = 'CAMBIE-ESTA-CLAVE', BASE = 'http://localhost:8123/lucerna/', mal = [], ok = (b, t) => { console.log(b ? 'bien ' : 'MAL  ', t); if (!b) mal.push(t); };
(async () => {
  const nav = await chromium.launch(), cx = await nav.newContext({viewport: {width: 390, height: 844}}); let caido = false, envios = 0;
  await cx.route(u => !/^(127|localhost)/.test(u.hostname), r => { if (!/cartero\.prueba/.test(r.request().url()) || caido) return r.abort(); const q = r.request(), u = new URL(q.url());
    const t = q.method() === 'POST' ? (envios++, G.doPost({postData: {contents: q.postData()}})) : G.doGet({parameter: Object.fromEntries(u.searchParams)}); return r.fulfill({status: 200, headers: {'access-control-allow-origin': '*'}, contentType: 'application/json', body: t}); });
  await cx.addInitScript(() => { window.LUCERNA_CARTERO = 'https://cartero.prueba/exec'; });
  const p = await cx.newPage(); p.on('pageerror', e => mal.push('ERROR ' + e.message));
  const abre = async () => { await p.goto(BASE); await p.waitForFunction(() => window.LUC); };
  const juega = async (k, it, cada) => p.evaluate(async ([k, it, cada]) => {
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], pon = v => { $('#in').value = v; $('#in').dispatchEvent(new Event('input', {bubbles: true})); }; LUC.empieza(k, it);
    for (let n = 1; n < 90 && LUC.cur && !$('.fin1'); n++) {
      const c = LUC.cur, mal = cada && !c.otra && n % cada === 0;
      if ($$('#tj [data-o]').length) $$('#tj [data-o]').find(x => mal ? +x.dataset.o !== 0 : +x.dataset.o === 0).click();
      else if (c.t === 'typa') { pon(mal ? 'xx' : c.o[0]); $('#chk').click(); }
      else if (c.t === 'dict') { pon(mal ? 'nihil' : c.la); $('#chk').click(); }
      else if (c.t === 'build' || c.t === 'dictf') { const us = new Set(); for (const a of c.ans) { const i = c.words.findIndex((x, i) => x === a && !us.has(i)); us.add(i); $(`[data-f0="${i}"]`).click(); if (mal) break; } $('#chk').click(); }
      else if (c.t === 'pairs') c.pairs.forEach((x, i) => { $(`[data-pa="${i}"]`).click(); $(`[data-pb="${i}"]`).click(); });
      else if (c.t === 'ordo') { [0, 1, 2, 3].forEach(i => $(`[data-or="${i}"]`).click()); $('#chk').click(); }
      else if (c.t === 'scribe') { pon('Ego sum Titus et in Hispāniā habitō.'); $('#mdl').click(); }
      else if (c.t === 'sent') pon(`Esta frase del capítulo ${k} me recuerda algo de mi barrio.`);
      else if (c.t === 'talk') while (LUC.cur === c && $('[data-to]')) { $('[data-to="0"]').click(); $('#tsig').click(); }
      else if (c.t === 'pics') { while (LUC.cur === c && $('[data-pi]')) { $(`[data-pi="${c.items[+$('.kick').textContent.match(/(\d+) de/)[1] - 1][0]}"]`).click(); $('#psig').click(); } continue; }
      $('#sig').click(); await new Promise(r => setTimeout(r, 2));
    }
    if (!$('.fin1')) throw new Error(`${k}-${it} no termina`);
  }, [k, it, cada]);
  const cola = () => p.evaluate(() => LUC.reg.N.cola.length), manda = async () => { for (let i = 0; i < 12 && await cola(); i++) { await p.evaluate(() => LUC.reg.envia()); await p.waitForTimeout(60); } };
  const nota = () => { G.doGet({parameter: {app: 'lucerna', clave: CL}}); return (libro['LUCERNA – Notas']?.d || []).slice(1).filter(r => r[1]).map(r => [...r]); };
  await abre();
  await juega('c1', 1, 0); ok(envios === 0 && await cola() > 5, 'antes de registrarse no sale nada del aparato; espera en la cola');
  await p.evaluate(() => { LUC.PAG.via(); document.querySelector('[data-act=registro]').click(); });
  await p.click('[data-act=registrame]'); ok(await p.isVisible('#nm'), 'sin datos ni autorización no deja registrar');
  await p.fill('#nn', 'Prueba Inventada Ana María'); await p.selectOption('#ng', '10'); await p.fill('#nr', 'a'); await p.check('#na'); await p.click('[data-act=registrame]'); await manda();
  const ev = libro['LUCERNA – Eventos'].d; ok(ev.length > 6 && ev[1].length === 16, `la hoja creó sola la pestaña y recibió ${ev.length - 1} registros de 16 columnas`); ok(ev[1][6] === '10A' && ev[1][3] === 'Prueba Inventada Ana María', 'nombre y grupo correctos');
  let n0 = nota()[0]; console.log('      nota tras un tramo:', n0[8]);
  await juega('c1', 2, 3); await juega('c1', 3, 4); await manda(); let n1 = nota()[0]; ok(n1[8] > n0[8] && n1[6] === 1 && /^3 de/.test(n1[4]), `la nota sube con el avance: ${n0[8]} → ${n1[8]}; ${n1[4]} estaciones, ${n1[5]} % aciertos, ${n1[6]} reflexión`);
  caido = true; await juega('c2', 1, 0); await p.evaluate(() => LUC.reg.envia()); const q = await cola(); ok(q > 5, `sin conexión guarda ${q} registros`); await abre(); ok(await cola() >= q, 'siguen ahí al cerrar y abrir'); caido = false; await manda(); ok(await cola() === 0 && /^4 de/.test(nota()[0][4]), 'al volver la conexión llegan todos');
  const antes = nota()[0][4]; await juega('c1', 1, 0); await manda(); ok(nota()[0][4] === antes, 'repetir un tramo no suma otra estación');
  await juega('p1', 1, 5); await manda(); ok(nota()[0][7] >= 60, `la prueba cuenta como examen: ${nota()[0][7]} %`);
  const f = libro['LUCERNA – Eventos'].d.slice(1), ids = f.map(r => r[0]); ok(new Set(ids).size === ids.length, 'ningún registro repetido');
  const nr = f.filter(r => r[8] === 'respuesta').length, cu = await p.evaluate(() => LUC.reg.N.cuenta); ok(nr === cu.resp, `las ${nr} respuestas llegaron todas`); ok(n1[11] === '', 'sin alertas falsas en «revisar»: ' + (n1[11] || 'ninguna'));
  // Segundo aparato con el mismo nombre
  const c2 = await nav.newContext(); await c2.route(u => !/^(127|localhost)/.test(u.hostname), r => r.abort()); const p2 = await c2.newPage(); await p2.goto(BASE); await p2.waitForFunction(() => window.LUC); await p2.evaluate(() => document.querySelector('[data-act=registro]').click()); await p2.fill('#nn', 'ana maria prueba inventada'); await p2.selectOption('#ng', '10'); await p2.fill('#nr', '10-A'); await p2.check('#na'); await p2.click('[data-act=registrame]');
  ok(await p2.evaluate(() => LUC.reg.N.perfil.id) === await p.evaluate(() => LUC.reg.N.perfil.id), 'el mismo estudiante en otro aparato conserva su código');
  // Docente
  await p.goto(BASE + '#docente'); await p.waitForSelector('#cl'); await p.fill('#cl', 'otra'); await p.click('[data-act=entradoc]'); await p.waitForSelector('#cm:not([hidden])'); ok(/no es correcta/.test(await p.textContent('#cm')), 'clave equivocada: avisa');
  await p.fill('#cl', CL); await p.click('[data-act=entradoc]'); await p.waitForSelector('[data-est]'); ok((await p.textContent('#fl')).includes('Prueba Inventada'), 'el panel muestra al estudiante'); await p.fill('#fq', 'zzz'); ok(!(await p.$('[data-est]')), 'la búsqueda filtra'); await p.fill('#fq', 'inventada'); await p.click('[data-est]'); await p.waitForSelector('.hist li'); ok((await p.textContent('#app')).includes('barrio'), 'se lee su reflexión');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'el panel no se sale de la pantalla'); await p.screenshot({path: '/tmp/panel1.png'});
  await nav.close(); mal.length ? (console.log('\nFALLAS:\n' + mal.join('\n')), process.exit(1)) : console.log('\nTodo en orden');
})();
