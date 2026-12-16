// Extrae todos los textos latinos que la app puede pronunciar: [who, text]
const fs = require('fs'), vm = require('vm');
const win = {}; vm.runInNewContext(fs.readFileSync(process.argv[2], 'utf8'), {window: win});
const D = win.LUCERNA, out = new Map();
const add = (w, t) => { if (t) out.set(w + '|' + t, [w, t]); };
D.STORY.forEach(l => { add(l.w, l.la); l.la.split(/\s+/).forEach(tok => { const m = tok.match(/[A-Za-zĀ-ž]+/); if (m && D.FORMS[m[0].normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()]) add('N', m[0]); }); });
D.LESSON.forEach(it => {
  if ((it.t === 'mc' || it.t === 'build') && !/[¿¡ñáéíóú]/.test(it.q)) add('C', it.q);
  if (it.t === 'talk') it.turns.forEach(t => { add('C', t.c); add('Y', t.o[t.a]); });
  if (it.t === 'pics') it.items.forEach(([w]) => add('N', D.VOCAB[w].la.split(',')[0]));
});
const tok = s => s.split(/\s+/).forEach(t => { const m = t.match(/[A-Za-zĀ-ž]+/); if (m && D.FORMS[m[0].normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()]) add('N', m[0]); });
D.LESSON.forEach(it => { if (it.q && !/[¿¡ñáéíóú]/.test(it.q) && (it.t === 'mc' || it.t === 'build')) tok(it.q); if (it.t === 'talk') it.turns.forEach(t => { tok(t.c); t.o.forEach(tok); }); });
add('N', D.SENT.la); tok(D.SENT.la);
add('C', 'Ecce lucerna! Salvē, discipule!');
console.log(JSON.stringify([...out.values()]));
