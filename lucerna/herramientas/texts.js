// Extrae todos los textos latinos que Lucerna puede pronunciar, agrupados en paquetes: [[grupo, voz, texto]].
// Grupos: c1, p1, c2, … (en el orden del curso), rutae (palabras de las tarjetas), lex (lemas de las fichas).
// Cada texto va en el primer grupo donde aparece. Uso: node herramientas/texts.js <carpeta de la app>
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = process.argv[2];
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]).filter(f => f !== 'audio.js' && !/^https?:/.test(f));
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, {filename: f});
const L = ctx.LUCERNA, {VOCAB, CH, RUTAE, plain} = L, out = new Map();
const WRE = /^([^A-Za-zÀ-ɏ]*)([A-Za-zÀ-ɏ]+)(.*)$/s;              // el mismo que usa index.html
const isLat = s => /[āēīōūȳĀĒĪŌŪ]/.test(s) && !/[¿¡ñáéíóú]/.test(s);
let g = 'c1';
const add = (w, t) => { if (t && /[A-Za-zÀ-ɏ]/.test(t) && !out.has(w + '|' + t)) out.set(w + '|' + t, [g, w, t]); };
// Palabras tocables: las que la app convierte en <span data-f> (tienen ficha o glosa de lectura).
const tok = (s, an) => s && String(s).split(/\s+/).forEach(t => {
  const m = t.match(WRE); if (!m) return;
  if (L.find(m[2]) || (an && an[plain(m[2])])) add('N', m[2]);
});
const story = st => (st || []).forEach(l => { add(l.w, l.la); tok(l.la); });
const lesson = its => (its || []).forEach(it => {
  if (it.story) story(it.story);
  if (it.lines) it.lines.forEach(l => { add(it.w || 'N', l.la); tok(l.la, it.an); });
  if ((it.t === 'mc' || it.t === 'build') && it.q && (isLat(it.q) || it.lat || (it.listen && !/[¿¡ñáéíóú]/.test(it.q)))) { add(it.w || 'C', it.q); tok(it.q); }
  if (it.t === 'mc' && it.text) tok(it.text);
  if (it.t === 'talk') it.turns.forEach(t => { add(it.w || 'C', t.c); add('Y', t.o[t.a]); tok(t.c); tok(t.o[t.a]); });
  if (it.t === 'pics') it.items.forEach(([w]) => add('N', VOCAB[w].la.split(',')[0]));
  if (it.sent) { add('N', it.sent.la); tok(it.sent.la); }
});
add('C', 'Ecce lucerna! Salvē, discipule!');
for (const ch of CH) {
  g = ch.key;
  story(ch.story);
  lesson(ch.lesson);
  if (ch.sent) { add('N', ch.sent.la); tok(ch.sent.la); }
}
g = 'rutae';
RUTAE.forEach(r => tok(r.la));
g = 'lex';
Object.values(VOCAB).forEach(v => add('N', v.la.split(',')[0]));
console.log(JSON.stringify([...out.values()]));
