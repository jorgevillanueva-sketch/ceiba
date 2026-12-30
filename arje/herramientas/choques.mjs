/* Arjé · auditoría del cine: mide si brazos, cuerpos o pies atraviesan muebles, objetos o a otras personas.
   Uso: node herramientas/choques.mjs [capítulos…]   Recorre cada frase con los gestos reales y revisa todos los vértices de cada personaje. */
import {readFileSync} from 'fs';
const ctx = new Proxy({}, {get: (o, k) => k === 'createRadialGradient' ? () => ({addColorStop() {}}) : () => {}, set: () => true}); globalThis.document = {createElement: () => ({getContext: () => ctx})};
const raiz = new URL('..', import.meta.url); globalThis.window = globalThis;
for (const f of [...readFileSync(new URL('index.html', raiz), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => /^(data|capitulos\/c\d+)\.js/.test(f))) (0, eval)(readFileSync(new URL(f, raiz), 'utf8'));
const C = globalThis.ARJE;
const T = await import('../cine/three.module.min.js'), {Kit} = await import('../cine/kit.js'); Kit.graba = true;
const {montar, PLANOS} = await import('../cine/escenas.js'), {persona, posar, mover, actuar} = await import('../cine/gente.js');
const v = new T.Vector3(), q = new T.Vector3(), TOL = .016;
/* Profundidad, en metros, a la que un punto está dentro de una pieza (0 = fuera) */
function hondo(p, z) {
  q.copy(p).applyMatrix4(z.inv); const [a, b, c] = z.s, r = Math.hypot(q.x, q.z), m = Math.min(a, c), y = Math.abs(q.y);
  switch (z.k) {
    case 'box': return Math.min((.5 - Math.abs(q.x)) * a, (.5 - y) * b, (.5 - Math.abs(q.z)) * c);
    case 'cil': return Math.min((1 - r) * m, (.5 - y) * b);
    case 'tubo': return Math.min((1 - .25 * (q.y + .5) - r) * m, (.5 - y) * b);
    case 'cono': return Math.min((.5 - q.y - r) * m, (.5 - y) * b);
    case 'craneo': return (1 - Math.hypot(q.x / .19, q.y / .217, q.z / .188)) * .188 * a;
    case 'bola': return (1 - q.length()) * Math.min(a, b, c);
    case 'roca': case 'hoja': return (.93 - q.length()) * Math.min(a, b, c);
    case 'cap': return (1 - Math.hypot(q.x, Math.max(0, y - .5), q.z)) * Math.min(a, b, c);
    case 'dona': return (.16 - Math.hypot(Math.hypot(q.x, q.y) - 1, q.z)) * Math.min(a, b);
    case "torso": { if (q.y < 0 || q.y > .6) return -1; const P = [[0, .15], [.06, .168], [.2, .15], [.38, .172], [.47, .176], [.55, .13], [.6, .066]]; let i = 0; while (q.y > P[i + 1][0]) i++; const f = (q.y - P[i][0]) / (P[i + 1][0] - P[i][0]); return (P[i][1] + f * (P[i + 1][1] - P[i][1]) - r) * m; }
  } return -1;
}
const mundo = m => (m.userData.z || []).map(z => { const w = z.m.clone().premultiply(m.matrixWorld), s = new T.Vector3().setFromMatrixScale(w), R = Math.max(s.x, s.y, s.z) * (z.k === 'box' ? .87 : 1.5); return {k: z.k, inv: w.clone().invert(), s: s.toArray(), c: new T.Vector3().setFromMatrixPosition(w), R, col: z.col}; });
const puntos = m => { const P = m.geometry.attributes.position, r = [], n = Math.max(1, Math.floor(P.count / 700)); for (let i = 0; i < P.count; i += n) r.push(new T.Vector3().fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld)); return r; };
const mallas = (g, alto = []) => { const r = [], f = x => { if (alto.includes(x)) return; if (x.isMesh && x.visible && x.userData.z) r.push(x); x.children.forEach(f); }; f(g); return r; };
let total = 0;
const us = process.argv.slice(2).map(Number);
for (const u of C.CHAPTERS.filter(u => !us.length || us.includes(u.n))) for (let j = 0; j < PLANOS[u.n].length; j++) {
  const story = u.story.map(l => [l.w, l.gr, l.es]), M = montar(u.n, j), R = {}, res = {}, cuenta = (k, h, i) => { if (!res[k] || res[k].h < h) res[k] = {h, i}; };
  const ini = PLANOS[u.n][j][0], fin = PLANOS[u.n][j + 1] ? PLANOS[u.n][j + 1][0] : story.length;
  for (const id in M.pl.marcas) { const o = persona(id === 'D' && u.n > 8 ? 'D2' : id); o.id = id; posar(o, M.pl.marcas[id], M.pl); o.zona = 0; o.root.userData.p = 1; M.grupo.add(o.root); R[id] = o; }
  M.grupo.updateMatrixWorld(true); const fijo = [M.grupo.children.filter(m => !m.userData.p).flatMap(m => { const r = []; m.traverse(x => { if (x.isMesh && x.userData.z) r.push(...mundo(x)); }); return r; })];
  let t = 0; const ids = Object.keys(R);
  for (let i = ini; i < fin; i++) {
    actuar(R, story, i, false);
    for (let n = 0; n < 48; n++) {
      if (n === 40) for (const k of ids) R[k].habla = 0;
      t += .05; for (const k of ids) mover(R[k], t, .05); if (n % 4 !== 3) continue; M.grupo.updateMatrixWorld(true);
      for (const k of ids) {
        const o = R[k], partes = {brazos: [...mallas(o.bi.h), ...mallas(o.bd.h)], tronco: mallas(o.tr, [o.bi.h, o.bd.h, o.cz]), cabeza: mallas(o.cz), piernas: [...mallas(o.pi.h), ...mallas(o.pd.h)]};
        const cerca = fijo[o.zona].filter(z => z.c.distanceTo(o.root.getWorldPosition(v)) < z.R + 1.6), otros = ids.filter(j => j !== k && R[j].zona === o.zona).flatMap(j => mallas(R[j].root).flatMap(mundo).map(z => (z.q = j, z)));
        const propio = [...partes.tronco, ...partes.cabeza].flatMap(mundo), muslos = partes.piernas.flatMap(mundo);
        for (const pa in partes) for (const m of partes[pa]) { const pts = puntos(m), antebrazo = pa === 'brazos' && m.parent !== o.bi.h && m.parent !== o.bd.h;
          const prueba = (L, nom) => { for (const z of L) for (const p of pts) { if (p.distanceTo(z.c) > z.R) continue; const h = hondo(p, z); if (h > TOL + (/asiento|piernas/.test(nom + pa) && z.k === 'box' ? .02 : 0)) { cuenta(`${k} ${pa}${pa === 'brazos' ? (m.parent === o.bi.w || m.parent === o.bd.w ? ' (mano)' : antebrazo ? ' (antebrazo)' : '') : ''} / ${nom}${z.q ? ' ' + z.q : ''} ${z.k} ${z.col}${nom === 'escena' ? ' [' + z.c.toArray().map(x => x.toFixed(2)) + ']' : ''}`, h, i); break; } } };
          prueba(cerca, 'escena'); prueba(otros, 'persona'); if (antebrazo) { prueba(propio, 'su cuerpo'); prueba(muslos, 'sus piernas'); } }
        /* pies en el suelo */
        if (n === 47) for (const p of [o.pi, o.pd]) { const w = p.c.localToWorld(new T.Vector3(0, -.4, .045)); let s = -9; for (const z of cerca) if (z.k === 'box') { q.copy(w).applyMatrix4(z.inv); if (Math.abs(q.x) < .5 && Math.abs(q.z) < .5) { const top = z.c.y + z.s[1] / 2; if (top < w.y + .12) s = Math.max(s, top); } } if (Math.abs(w.y - s) > .035 && !M.pl.marcas[k].cuelga) cuenta(`${k} pie a ${((w.y - s) * 100).toFixed(0)} cm del suelo`, Math.abs(w.y - s), i); }
      }
    }
  }
  const L = Object.entries(res).sort((a, b) => b[1].h - a[1].h); total += L.length; console.log(u.n, PLANOS[u.n][j][1], L.length ? L.length + ' choques' : 'limpio'); for (const [k, r] of L.slice(0, us.length ? 40 : 6)) console.log('   ', (r.h * 100).toFixed(1) + ' cm', k, 'frase', r.i);
}
console.log('TOTAL', total); process.exitCode = total ? 1 : 0;
