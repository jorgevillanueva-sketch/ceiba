// Lista las palabras griegas de los capítulos que no tienen glosa propia (ni en FORMS ni en EXACT).
// Uso: node herramientas/palabras.js <carpeta de la app>   → JSON [[palabra, capítulo], …]
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = process.argv[2];
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
const files = ['data.js', ...fs.readdirSync(path.join(dir, 'capitulos')).filter(f => f.endsWith('.js') && !f.startsWith('zz-')).sort((a, b) => a.localeCompare(b, 'en', {numeric: true})).map(f => 'capitulos/' + f)];
for (const f of files) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, {filename: f});
const D = ctx.ARJE;
const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ς/g, 'σ');
const exactKey = w => w.normalize('NFD').toLowerCase().replace(/\u0300/g, '\u0301').normalize('NFC');
const GR = /[Ͱ-Ͽἀ-῿]/;
const out = new Map(), lx = [];
const HINT = new Set(); for (const ch of D.CHAPTERS) for (const [f, v] of Object.entries(ch.lx || {})) { HINT.add(exactKey(f)); lx.push([f, v[0], v[1] || '', ch.key]); }
const scan = (s, ch) => { if (!s || !GR.test(s)) return; for (const t of s.split(/\s+/)) { const m = t.match(/[\p{L}\p{M}]+(’)?/u); if (!m || !GR.test(m[0])) continue; const w = m[0]; if (D.EXACT[exactKey(w)] || D.FORMS[plain(w)] || HINT.has(exactKey(w))) continue; if (!out.has(exactKey(w))) out.set(exactKey(w), [w, ch]); } };
const lessonTexts = (L, ch) => L.forEach(it => {
  if (it.q) scan(it.q, ch); if (it.o) it.o.forEach(o => scan(o, ch)); if (it.words) it.words.forEach(w => scan(w, ch));
  if (it.text) scan(it.text.replace('___', it.o[it.a]), ch); if (it.turns) it.turns.forEach(t => { scan(t.c, ch); t.o.forEach(o => scan(o, ch)); });
});
for (const ch of D.CHAPTERS) { ch.story.forEach(l => scan(l.gr, ch.key)); lessonTexts(ch.lesson, ch.key); Object.values(ch.sents || {}).forEach(s => scan(s.gr, ch.key)); }
console.log(JSON.stringify({words: [...out.values()], lx}));
