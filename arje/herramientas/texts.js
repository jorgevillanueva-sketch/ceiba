// Extrae todos los textos griegos que la app puede pronunciar, agrupados en paquetes: [[grupo, voz, texto]].
// Grupos: alpha, c1…c8 (capítulos), r-<id> (lecturas auténticas), lex (lemas del Λεξιλόγιον).
// Uso: node herramientas/texts.js <carpeta de la app>
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = process.argv[2];
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
const files = ['data.js', ...fs.readdirSync(path.join(dir, 'capitulos')).filter(f => f.endsWith('.js')).sort().map(f => 'capitulos/' + f), 'lexico.js', 'lecturas.js'];
for (const f of files) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, {filename: f});
const D = ctx.ARJE, out = new Map();
const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ς/g, 'σ');
const GR = /[Ͱ-Ͽἀ-῿]/;
const exactKey = w => w.normalize('NFD').toLowerCase().replace(/̀/g, '́').normalize('NFC');
const known = w => D.EXACT[exactKey(w)] || D.FORMS[plain(w)];
let g = 'alpha';
const add = (w, t) => { if (t && GR.test(t) && !out.has(w + '|' + t)) out.set(w + '|' + t, [g, w, t]); };
const tok = (s, warn) => s.split(/\s+/).forEach(t => {
  const m = t.match(/[\p{L}\p{M}]+/u); if (!m || !GR.test(m[0])) return;
  if (known(m[0])) add('N', m[0]); else if (warn) console.error('sin glosa:', m[0]);
});
const lessonTexts = L => L.forEach(it => {
  if (it.q && it.t === 'mc') { if (!/[a-zñáéíóú]/i.test(it.q)) add('P', it.q); tok(it.q); }
  if (it.say) [].concat(it.say).forEach(s => add('N', s));
  if (it.o && (it.t === 'mc' || it.t === 'cloze')) it.o.forEach(o => tok(o));
  if (it.t === 'build') { it.words.forEach(w => tok(w)); add('N', it.ans.join(it.join ?? ' ')); }
  if (it.t === 'pairs') it.pairs.flat().forEach(w => { if (GR.test(w) && !/[a-zñáéíóú]/i.test(w)) add('N', w); });
  if (it.t === 'cloze') { add('N', it.text.replace('___', it.o[it.a])); tok(it.text); }
  if (it.t === 'talk') it.turns.forEach(t => { add(t.w || 'P', t.c); add('Y', t.o[t.a]); tok(t.c); t.o.forEach(o => tok(o)); });
  if (it.t === 'pics') it.items.forEach(([w]) => add('N', D.VOCAB[w].gr.split(',')[0]));
});
// Πρόθυρον
lessonTexts(D.ALPHA);
D.LETTERS.forEach(l => add('N', l[2]));
D.ACRO.forEach(a => add('N', a[1]));
add('N', D.ACRO.map(a => a[1]).join(' '));
add('P', 'Χαῖρε, μαθητά. Ἐν ἀρχῇ ἦν ὁ λόγος.');
// Capítulos
for (const ch of D.CHAPTERS) {
  g = ch.key;
  ch.story.forEach(l => { add(l.w, l.gr); tok(l.gr, true); });
  lessonTexts(ch.lesson);
  Object.values(ch.sents).forEach(s => { add('N', s.gr); tok(s.gr, true); });
}
// Lecturas: cada versículo y cada forma
const clean = f => f.replace(/[^\p{L}\p{M}’]/gu, '');
for (const r of D.READINGS) {
  g = 'r-' + r.id;
  r.v.forEach(v => { add('N', v.t.map(x => x[0]).join(' ')); v.t.forEach(x => add('N', clean(x[0]))); });
}
// Lemas del Λεξιλόγιον (los más frecuentes del NT y los de las lecturas)
g = 'lex';
const label = l => l.replace('(ς)', 'ς').replace('(ν)', 'ν');
[...new Set([...D.TOP, ...D.LEMMAS])].forEach(l => { if (D.LEX[l]) add('N', label(l)); });
console.log(JSON.stringify([...out.values()]));
