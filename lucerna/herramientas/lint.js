/* Revisa el contenido: cada palabra latina de los capítulos debe reconocerse (tocable y analizable).
   Uso: node herramientas/lint.js .   (muestra las palabras que el motor no reconoce, por capítulo) */
const fs = require('fs'), path = require('path');
const root = process.argv[2] || '.';
global.window = global;
require(path.resolve(root, 'morph.js'));
require(path.resolve(root, 'data.js'));
for (const f of fs.readdirSync(path.join(root, 'capitula')).sort()) require(path.resolve(root, 'capitula', f));
for (const f of ['lectiones.js', 'lexicon.js', 'verba.js', 'grammatica.js', 'rutae.js', 'probationes.js', 'additae.js', 'alterae.js']) if (fs.existsSync(path.join(root, f))) require(path.resolve(root, f));
const D = window.LUCERNA; D.finish();
const P = window.LMORPH.plain;
const ES = /[¿¡ñáéíóú]|\b(el|la|los|las|que|de|con|del|una|por|para|qué|es|son)\b/i;
let bad = 0, total = 0;
const only = process.argv[3];
const ALL = [...D.CHAPTERS.sort((a, b) => a.n - b.n), ...(D.ADDITAE || []), ...(D.PROBATIONES || []).map(p => ({key: p.key, title: p.title, lesson: p.lesson}))];
for (const ch of ALL) {
  if (only && ch.key !== only) continue;
  const miss = {}, probs = [];
  const chk = (s, where) => { if (!s) return; String(s).split(/\s+/).forEach(w => { const x = w.replace(/[^\p{L}\p{M}]/gu, ''); if (!x || /^[A-ZĀĒĪŌŪ]{1,4}$/.test(x) && x.length < 2 || /^[IVXLCDM]+$/.test(x)) return; total++; if (!window.LMORPH.find(D.FORMS, x)[0]) { (miss[x] = miss[x] || new Set()).add(where); bad++; } }); };
  (ch.story || []).forEach((l, i) => { chk(l.la, 's' + i); if (!D.PEOPLE[l.w]) probs.push('personaje ' + l.w); if (l.pic && !D.PICS[l.pic]) probs.push('dibujo ' + l.pic); });
  Object.values(ch.sents || {}).forEach(s => chk(s.la, 'sent'));
  (ch.lesson || []).forEach((it, i) => {
    const w = it.t + i;
    if (it.t === 'ptext') it.paras.forEach(x => chk(x, w));
    if (it.t === 'talk') it.turns.forEach(t => { chk(t.c, w); t.o.forEach(o => chk(o, w)); if (t.w && !D.PEOPLE[t.w]) probs.push('personaje ' + t.w); });
    if (it.t === 'build') { chk(it.words.join(' '), w); if (!ES.test(it.q)) chk(it.q, w); it.ans.forEach(a => { if (!it.words.includes(a)) probs.push(w + ': respuesta fuera de las fichas ' + a); }); }
    if (it.t === 'cloze') { chk(it.text.replace('___', it.o[it.a]).replace(/\([^)]*\)/g, ''), w); if (it.a >= it.o.length) probs.push(w + ' a fuera'); }
    if (it.t === 'mc') { if (!ES.test(it.q)) chk(it.q, w); if (it.a >= it.o.length || it.a < 0) probs.push(w + ' a fuera'); if (it.pic && !D.PICS[it.pic]) probs.push('dibujo ' + it.pic); }
    if (it.t === 'pics') it.items.forEach(([k, o]) => { [k, ...o].forEach(x => { if (!D.VOCAB[x]) probs.push(w + ' pics vocab ' + x); else if (!D.VOCAB[x].pic || !D.PICS[D.VOCAB[x].pic]) probs.push(w + ' sin dibujo ' + x); }); });
    if (it.t === 'pairs') it.pairs.forEach(p => { chk(p[0], w); if (!ES.test(p[1]) && !/^(a|en|para|yo|tú) /.test(p[1]) && (/[āēīōū]/.test(p[1]) || window.LMORPH.find(D.FORMS, p[1].split(' ')[0].replace(/[^\p{L}]/gu, ''))[0])) chk(p[1], w); });
    if (it.t === 'rule' && !(ch.rules || {})[it.rule]) probs.push(w + ' regla ' + it.rule);
    if (it.t === 'sent' && !(ch.sents || {})[it.sent]) probs.push(w + ' sent ' + it.sent);
    if (it.t === 'cando' && !it.cando) probs.push(w + ' sin cando');
  });
  (ch.mosaic || []).forEach(k => { if (!D.VOCAB[k]) probs.push('mosaico ' + k); });
  Object.entries(ch.vocab || {}).forEach(([k, v]) => { if (v.pic && !D.PICS[v.pic]) probs.push('vocab dibujo ' + k + ':' + v.pic); });
  const m = Object.keys(miss);
  console.log(`${ch.key} ${ch.title}: ${(ch.story || []).length} líneas, ${Object.keys(ch.vocab || {}).length} palabras, ${(ch.lesson || []).length} ítems${m.length ? ' · NO RECONOCIDAS: ' + m.map(x => `${x}(${[...miss[x]].join(',')})`).join(' ') : ''}${probs.length ? ' · PROBLEMAS: ' + [...new Set(probs)].join('; ') : ''}`);
}
console.log(`\n${total} palabras revisadas, ${bad} sin reconocer. Formas generadas: ${Object.keys(D.FORMS).length}.`);
