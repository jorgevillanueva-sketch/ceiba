// Revisa el contenido de Lucerna: estructura de cada lección y palabras latinas sin ficha (no tocables).
// Uso: node herramientas/revisar.js [carpeta de lucerna]   ·   --textos imprime los textos para el audio
const fs = require('fs'), vm = require('vm'), path = require('path');
const APP = process.argv.find((a, i) => i > 1 && !a.startsWith('--')) || path.join(__dirname, '..');
const ctx = {window: {}}; vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), ctx, {filename: f});
load('data.js');
const order = f => { const m = f.match(/^([cp])(\d+)\.js$/); return m ? +m[2] * 10 + (m[1] === 'p' ? 9 : 0) : 999; };
fs.readdirSync(path.join(APP, 'capitula')).filter(f => f.endsWith('.js')).sort((a, b) => order(a) - order(b)).forEach(f => load('capitula/' + f));
if (fs.existsSync(path.join(APP, 'rutae.js'))) load('rutae.js');
const L = ctx.window.LUCERNA, plain = L.plain;
const issues = [], miss = {}, texts = new Map();
const say = (w, t) => { if (t && /[A-Za-z]/.test(t)) texts.set(w + '|' + t, [w, t]); };
const lat = (key, s, who = 'N', sayIt = true) => {
  if (!s) return;
  if (sayIt) say(who, s);
  String(s).split(/[^A-Za-zÀ-ɏ]+/).filter(Boolean).forEach(w => {
    if (/^[IVXLCDM]+$/.test(w)) return;
    if (L.find(w)) { if (sayIt) say('N', w); return; }
    (miss[key] = miss[key] || new Set()).add(w);
  });
};
const isLat = s => /[āēīōūȳĀĒĪŌŪ]/.test(s) && !/[¿¡ñáéíóú]/.test(s);
const keys = new Set();
L.CH.forEach(c => {
  const k = c.key;
  if (keys.has(k)) issues.push(`${k}: clave repetida`); keys.add(k);
  ['title', 'desc', 'lesson', 'gradus', 'order'].forEach(p => { if (c[p] === undefined) issues.push(`${k}: falta ${p}`); });
  (c.story || []).forEach((l, i) => { if (!L.PEOPLE[l.w]) issues.push(`${k} story ${i}: personaje ${l.w}`); if (!L.PIC[l.pic]) issues.push(`${k} story ${i}: dibujo ${l.pic}`); lat(k, l.la, l.w); });
  if (c.sent) lat(k, c.sent.la, 'N');
  (c.mosaic || []).forEach(m => { if (!L.VOCAB[m]) issues.push(`${k}: mosaico sin ficha ${m}`); });
  (c.lesson || []).forEach((it, i) => {
    const at = `${k} #${i} (${it.t})`;
    if (it.step === undefined) issues.push(`${at}: falta step`);
    if (['mc', 'grammar', 'cloze'].includes(it.t)) { if (!it.o || it.a === undefined || it.a >= it.o.length) issues.push(`${at}: respuesta fuera de rango`); if (!it.ex) issues.push(`${at}: sin explicación`); }
    if (it.t === 'mc' && !it.lat && !isLat(it.q) && !/[¿¡ñáéíóú]/.test(it.q)) issues.push(`${at}: pregunta sin marca de idioma (añade lat:1 si es latín)`);
    if (it.t === 'mc') { if (it.lat || isLat(it.q)) lat(k, it.q, it.w || 'C'); if (it.text) lat(k, it.text, 'N'); it.o.forEach(o => isLat(o) && lat(k, o, 'N', false)); }
    if (it.t === 'cloze') { if (!/___/.test(it.text)) issues.push(`${at}: cloze sin ___`); lat(k, it.text.replace('___', it.o[it.a]), 'N'); }
    if (it.t === 'build') { const ws = [...it.words]; it.ans.forEach(a => { const j = ws.indexOf(a); if (j < 0) issues.push(`${at}: «${a}» no está entre las fichas`); else ws.splice(j, 1); }); if (isLat(it.q) || it.lat) lat(k, it.q, 'C'); lat(k, it.ans.join(' '), 'N'); }
    if (it.t === 'pics') it.items.forEach(([w, o]) => { [w, ...o].forEach(x => { if (!L.VOCAB[x] || !L.VOCAB[x].pic) issues.push(`${at}: ${x} sin ficha o sin dibujo`); }); if (!o.includes(w)) issues.push(`${at}: ${w} no está en sus opciones`); say('N', L.VOCAB[w] && L.VOCAB[w].la.split(',')[0]); });
    if (it.t === 'talk') it.turns.forEach(t => { if (t.a >= t.o.length) issues.push(`${at}: turno fuera de rango`); lat(k, t.c, it.w || 'C'); lat(k, t.o[t.a], 'Y'); t.o.forEach(o => lat(k, o, 'Y', false)); });
    if (it.t === 'reading') { if (!it.src) issues.push(`${at}: lectura sin fuente`); it.lines.forEach(l => lat(k, l.la, it.w || 'N')); }
    if (it.t === 'rule' && !(c.rules && c.rules[it.r || 0])) issues.push(`${at}: regla inexistente`);
    if (it.t === 'pairs') it.pairs.forEach(p => p.forEach(x => isLat(x) && lat(k, x, 'N', false)));
    if (it.t === 'sent' && !c.sent) issues.push(`${at}: falta sent`);
    if (it.t === 'cando' && !c.cando) issues.push(`${at}: falta cando`);
    if (it.t === 'story' && !c.story) issues.push(`${at}: falta story`);
  });
});
L.RUTAE.forEach((r, i) => { if (!keys.has(r.at)) issues.push(`ruta ${i}: capítulo ${r.at} no existe`); lat('rutae', r.la, 'N'); });
say('C', 'Ecce lucerna! Salvē, discipule!');
if (process.argv.includes('--textos')) { console.log(JSON.stringify([...texts.values()])); process.exit(0); }
console.log(`${L.CH.length} capítulos · ${Object.keys(L.VOCAB).length} fichas · ${L.RUTAE.length} tarjetas de ruta · ${texts.size} textos con audio`);
issues.forEach(x => console.log('PROBLEMA', x));
Object.entries(miss).forEach(([k, s]) => console.log('SIN FICHA', k + ':', [...s].join(' ')));
if (!issues.length && !Object.keys(miss).length) console.log('Todo en orden');
