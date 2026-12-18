// Extrae todos los textos latinos que Lucerna puede pronunciar, agrupados por paquete: [[grupo, quién, texto], …]
// Uso: node herramientas/texts.js .   (lo llama audio.py)
const fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || '.');
global.window = global;
require(path.join(root, 'morph.js'));
require(path.join(root, 'data.js'));
for (const f of fs.readdirSync(path.join(root, 'capitula')).sort()) require(path.join(root, 'capitula', f));
for (const f of ['lectiones.js', 'lexicon.js', 'verba.js', 'grammatica.js', 'rutae.js', 'probationes.js', 'additae.js', 'alterae.js']) if (fs.existsSync(path.join(root, f))) require(path.join(root, f));
const D = window.LUCERNA; D.finish();
const ES = /[¿¡ñáéíóú]|\b(el|la|los|las|que|de|con|del|una|por|para|qué|es|son)\b/i;
const out = new Map();
const key = t => String(t).normalize('NFC').trim();
const add = (g, w, t) => { t = key(t || ''); if (!t) return; const k = w + '|' + t; if (!out.has(k)) out.set(k, [g, w, t]); };
const toks = (g, s) => String(s || '').split(/\s+/).forEach(t => { const m = t.match(/^[^\p{L}]*([\p{L}\p{M}]+)/u); if (m && window.LMORPH.find(D.FORMS, m[1])[0]) add(g, 'N', m[1]); });
const lesson = (g, list, ch) => (list || []).forEach(it => {
  if ((it.t === 'mc' || it.t === 'build') && it.q && !ES.test(it.q)) { add(g, it.w || 'C', it.q); toks(g, it.q); }
  if (it.say) { add(g, 'N', it.say); toks(g, it.say); }
  if (it.t === 'talk') { const w0 = it.turns[0].w || 'C'; it.turns.forEach(t => { add(g, t.w || w0, t.c); toks(g, t.c); add(g, 'Y', t.o[t.a]); t.o.forEach(o => toks(g, o)); }); }
  if (it.t === 'pics') it.items.forEach(([w, o]) => [w, ...o].forEach(x => D.VOCAB[x] && add(g, 'N', D.VOCAB[x].la.split(',')[0])));
  if (it.t === 'cloze') toks(g, it.text.replace('___', it.o[it.a]).replace(/\([^)]*\)/g, ''));
  if (it.t === 'build') toks(g, it.words.join(' '));
  if (it.t === 'pairs') it.pairs.forEach(p => toks(g, p.join(' ')));
  if (it.t === 'meter') it.lines.forEach(l => { add(g, 'N', l[0]); toks(g, l[0]); });
  if (it.t === 'ptext') it.paras.forEach(p => { add(g, 'N', p); toks(g, p); });
});
for (const ch of [...D.CHAPTERS.sort((a, b) => a.n - b.n), ...(D.ADDITAE || [])]) {
  const g = ch.key;
  (ch.story || []).forEach(l => { add(g, l.w, l.la); toks(g, l.la); });
  Object.values(ch.sents || {}).forEach(s => { add(g, 'N', s.la); toks(g, s.la); });
  lesson(g, ch.lesson, ch); lesson(g, ch.pre, ch); lesson(g, ch.extra, ch);
  const r = (D.LECTIONES || []).find(x => x.id === ch.lectio);
  if (r) r.v.forEach(v => { add(g, 'N', v.t.map(x => x[0]).join(' ').replace(/ ([,.;:?!)\]»])/g, '$1').replace(/([(«\[]) /g, '$1')); v.t.forEach(x => /\p{L}/u.test(x[0]) && add(g, 'N', x[0])); });
  Object.values(ch.vocab || {}).forEach(v => add(g, 'N', v.la.split(',')[0]));
  ((D.VERBA || {})[ch.key] || []).forEach(l => add(g, 'N', l));
}
(D.PROBATIONES || []).forEach(p => lesson(p.key, p.lesson));
Object.values(D.RUTAE || {}).flat().forEach(x => { if (x.la) add('viae', 'N', x.la); });
add('c1', 'N', 'Salvē! Ego Noctua sum.');
console.log(JSON.stringify([...out.values()]));
