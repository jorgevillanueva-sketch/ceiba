/* Comprueba la regla de las 7 apariciones (Ørberg) en los capítulos narrativos de Lucerna.
   Para cada capítulo con lēctiō altera cuenta cuántas veces aparece cada palabra nueva en todo el
   capítulo (relato, ejercicios, sentencias y lēctiō altera) y verifica que la lēctiō altera solo
   use palabras ya enseñadas (del capítulo o anteriores) que el analizador reconoce.
   Uso: node herramientas/alterae/repete.js .   (sale con código 1 si algo falla) */
const fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || '.'); process.chdir(root);
global.window = global; require(root + '/morph.js'); require(root + '/data.js');
for (const f of fs.readdirSync('capitula').sort()) require(root + '/capitula/' + f);
for (const f of ['lectiones.js', 'lexicon.js', 'alterae.js']) require(root + '/' + f);
const D = window.LUCERNA; D.finish(); const P = LMORPH.plain;
const owner = {}; D.CHAPTERS.forEach(ch => Object.keys(ch.vocab || {}).forEach(k => { if (owner[k] == null || owner[k] > ch.n) owner[k] = ch.n; }));
const ES = /[¿¡ñáéíóú]|\b(el|la|los|las|que|de|con|del|una|por|para|qué|es|son)\b/i;
const toks = s => s.split(/\s+/).map(w => (w.match(/[\p{L}\p{M}]+/u) || [])[0]).filter(Boolean);
let bad = 0, tot = 0, ok = 0;
for (const n of Object.keys(D.ALTERAE).map(Number).sort((a, b) => a - b)) {
  const ch = D.CHAPTERS.find(c => c.n === n), alt = ch.lesson.find(x => x.alt);
  const t = (ch.story || []).map(l => l.la);
  ch.lesson.forEach(it => {
    if (it.t === 'talk') it.turns.forEach(x => { t.push(x.c); t.push(x.o[x.a]); });
    if (it.t === 'cloze') t.push(it.text.replace('___', it.o[it.a]));
    if (it.t === 'build') t.push(it.ans.join(' '));
    if (it.t === 'mc' && it.q && !ES.test(it.q)) t.push(it.q);
    if (it.t === 'ptext') t.push(it.title, ...it.paras);
    (it.ex2 || []).forEach(r => r.forEach(x => t.push(String(x).replace(/<[^>]+>/g, ''))));
  });
  Object.values(ch.sents || {}).forEach(x => t.push(x.la));
  const FS = {}; Object.keys(ch.vocab || {}).forEach(k => { const F = {}; try { LMORPH.build({[k]: D.VOCAB[k]}, F, {}, {}); } catch (e) {} FS[k] = new Set(Object.keys(F)); });
  const cnt = {};
  toks(t.join(' ')).forEach(f => { const lo = P(f).toLowerCase(), c = [lo, f.toLowerCase(), f];
    ['ne', 'que', 've'].forEach(e => { if (lo.endsWith(e) && lo.length > e.length + 1) c.push(lo.slice(0, -e.length)); });
    for (const k in FS) if (c.some(x => FS[k].has(x))) cnt[k] = (cnt[k] || 0) + 1; });
  const late = {};
  toks([alt.title, ...alt.paras].join(' ')).forEach(f => { const k = LMORPH.find(D.FORMS, f)[0]; if (!k) late[f] = '?'; else if ((owner[k] ?? 0) > n) late[f] = owner[k]; });
  const ks = Object.keys(ch.vocab || {}).filter(k => !D.VOCAB[k].nolex && k !== 'ne'), low = ks.filter(k => (cnt[k] || 0) < 7);
  tot += ks.length; ok += ks.length - low.length;
  const err = low.length || Object.keys(late).length; if (err) bad++;
  console.log(`${err ? '✗' : '✓'} cap. ${n}: ${ks.length - low.length}/${ks.length} palabras nuevas ≥7 veces · lēctiō altera de ${toks(alt.paras.join(' ')).length} palabras` +
    (low.length ? `\n   faltan: ${low.map(k => k + ' ' + (cnt[k] || 0)).join(', ')}` : '') +
    (Object.keys(late).length ? `\n   palabras no enseñadas aún: ${Object.entries(late).map(([w, c]) => `${w} (${c === '?' ? 'desconocida' : 'cap. ' + c})`).join(', ')}` : ''));
}
console.log(`\n${ok}/${tot} palabras nuevas aparecen al menos 7 veces en su capítulo; ${bad} capítulo(s) con problemas.`);
process.exit(bad ? 1 : 0);
