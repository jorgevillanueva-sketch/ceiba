// Extrae todos los textos griegos que la app puede pronunciar: [who, text]. Avisa si una palabra del relato no tiene glosa.
const fs = require('fs'), vm = require('vm');
const win = {}; vm.runInNewContext(fs.readFileSync(process.argv[2], 'utf8'), {window: win});
const D = win.ARJE, out = new Map();
const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ς/g, 'σ');
const GR = /[Ͱ-Ͽἀ-῿]/;
const add = (w, t) => { if (t && GR.test(t)) out.set(w + '|' + t, [w, t]); };
const tok = (s, warn) => s.split(/\s+/).forEach(t => {
  const m = t.match(/[\p{L}\p{M}]+/u); if (!m || !GR.test(m[0])) return;
  if (D.FORMS[plain(m[0])]) add('N', m[0]); else if (warn) console.error('sin glosa:', m[0]);
});
D.STORY.forEach(l => { add(l.w, l.gr); tok(l.gr, true); });
for (const L of [D.ALPHA, D.LESSON]) L.forEach(it => {
  if (it.q && (it.t === 'mc' || it.t === 'build')) { add('P', it.q); tok(it.q); }
  if (it.say) [].concat(it.say).forEach(s => add('N', s));
  if (it.o && (it.t === 'mc' || it.t === 'cloze')) it.o.forEach(o => { tok(o); });
  if (it.t === 'build') it.words.forEach(w => tok(w));
  if (it.t === 'cloze') add('N', it.text.replace('___', it.o[it.a]));
  if (it.t === 'talk') it.turns.forEach(t => { add('P', t.c); add('Y', t.o[t.a]); tok(t.c); t.o.forEach(o => tok(o)); });
  if (it.t === 'pics') it.items.forEach(([w]) => add('N', D.VOCAB[w].gr.split(',')[0]));
});
D.LETTERS.forEach(l => add('N', l[2]));
D.ACRO.forEach(a => add('N', a[1]));
add('N', D.ACRO.map(a => a[1]).join(' '));
add('N', D.SENT.gr); tok(D.SENT.gr, true);
add('P', 'Χαῖρε, μαθητά. Ἐν ἀρχῇ ἦν ὁ λόγος.');
console.log(JSON.stringify([...out.values()]));
