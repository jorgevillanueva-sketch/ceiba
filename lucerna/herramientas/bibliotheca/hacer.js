/* Genera ../../bibliotheca.js: textos de autores con análisis palabra por palabra.
   Uso: node hacer.js <carpeta con lectiones.js y lexicon.js (rama del curso de 48 capítulos)>
   Las cantidades vocálicas (macrones) y las preguntas son de Lucerna; el análisis viene del
   Latin Dependency Treebank 2.1 (Perseus, CC BY-SA 3.0) o se hizo a mano (se dice en cada texto). */
const fs = require('fs'), path = require('path');
global.window = global; global.LUCERNA = {addWords() {}};
const src = process.argv[2];
for (const f of ['lectiones.js', 'lexicon.js']) (0, eval)(fs.readFileSync(path.join(src, f), 'utf8'));
const L = LUCERNA, T = {};
let cur = null;
for (const l of fs.readFileSync(path.join(__dirname, 'textus.txt'), 'utf8').split('\n')) {
  if (l[0] === '#') { const [id, at] = l.slice(1).split(' '); T[id] = cur = {id, at, v: [], q: [], no: []}; }
  else if (l[0] === '-') cur.no.push(l.slice(1).trim());
  else if (l[0] === '?') { const p = l.slice(1).split('|').map(x => x.trim()); cur.q.push({q: p[0], o: p.slice(1, 4), ex: p[4] || ''}); }
  else if (/^\d+ /.test(l)) { const m = l.match(/^(\d+) (.*)$/); cur.v.push([+m[1], m[2].trim().split(' ')]); }
}
const plano = s => s.normalize('NFD').replace(/\u0304/g, '').normalize('NFC');
const G = {}; // glosas propias de Lucerna para los lemas de estos textos
if (fs.existsSync(path.join(__dirname, 'glosas.txt'))) for (const l of fs.readFileSync(path.join(__dirname, 'glosas.txt'), 'utf8').split('\n')) { const [a, b] = l.split('|'); if (b) G[a.trim()] = b.trim(); }
// Los textos vienen del curso de 48 capítulos: se quitan las referencias a sus capítulos y se ajustan algunas notas.
const limpio = s => s && s
  .replace(/ ?\(capítulos? [IVXLC]+[^)]*\)/g, '').replace(/, capítulo [IVXLC]+\)/g, ')').replace(/,? ?capítulo [IVXLC]+(?=[.,])/g, '')
  .replace(' Repasa el futuro de las dos series (-bō / -am, -ēs) del capítulo XVI.', ' Hay dos series: -bō, -bis… y -am, -ēs…')
  .replace('la construcción del capítulo XXX en un documento oficial', 'la construcción más romana en un documento oficial')
  .replace(', la tienda de los capítulos de Emerita', ', la tienda o el taller de los romanos')
  .replace(' Lo practicarás en el ejercicio de métrica.', '').replace('Lectura añadida. ', '')
  .replace('Has llegado al final de Lucerna con la definición que estudian todos los abogados de tradición romana.', 'Esta es la definición que estudian los abogados de tradición romana.')
  .replace('El poema 5 es una invitación a vivir y a amar; el 85, dos versos que caben en un suspiro.', 'El poema 5 es una invitación a vivir y a amar.')
  .replace(', dominio público en su forma antigua', '');
const PREG = {catullus1: 'Catulo opone los soles, que vuelven, a nuestra única luz breve. ¿Saber que la vida es corta invita a disfrutar, a esforzarse o a las dos cosas? Compara su respuesta con la de Horacio (carpe diem) y la de Séneca (vindicā tē tibi).'};
const out = [], lex = [], idx = {}, sin = [];
const lem = i => {
  const l = L.LEMMAS[i];
  if (idx[l] == null) { const g = G[l] || (L.LEX[l] || [''])[0]; if (!g) sin.push(l); idx[l] = lex.length; lex.push([l, g]); }
  return idx[l];
};
let mal = 0;
for (const id in T) {
  const o = L.LECTIONES.find(x => x.id === id), t = T[id];
  const v = t.v.map(([i, w]) => {
    const u = o.v[i];
    if (u.t.length !== w.length) { console.log('LARGO', id, i, u.t.length, w.length); mal++; }
    return {r: u.r, es: u.es, t: w.map((x, k) => { if (plano(x) !== plano(u.t[k][0])) { console.log('DISTINTA', id, i, x, u.t[k][0]); mal++; } return /^\W$/.test(x) && x !== 'Ō' ? [x] : [x, lem(u.t[k][1]), u.t[k][2]]; })};
  });
  out.push({id, at: t.at, la: o.la, ref: o.ref, intro: limpio(o.intro), focus: o.focus.filter(f => !t.no.includes(f[0])).map(f => f.map(limpio)), ask: limpio(PREG[id] || o.ask), lic: o.lic, verse: o.verse ? 1 : undefined, v, q: t.q});
}
if (sin.length) console.log('SIN GLOSA', sin.join(' '));
if (mal) process.exit(1);
fs.writeFileSync(path.join(__dirname, '../../bibliotheca.js'), '/* Bibliothēca: textos auténticos. Generado por herramientas/bibliotheca/hacer.js: no editar a mano. */\n(function (L) {\nL.BIB_LEX = ' + JSON.stringify(lex) + ';\nL.BIBLIOTHECA = [\n' + out.map(x => JSON.stringify(x)).join(',\n') + '\n];\n})(window.LUCERNA = window.LUCERNA || {});\n');
console.log(out.length, 'textos,', out.reduce((n, x) => n + x.v.reduce((a, v) => a + v.t.filter(z => z[2]).length, 0), 0), 'palabras,', lex.length, 'lemas');
