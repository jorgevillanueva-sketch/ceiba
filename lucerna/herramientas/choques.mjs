/* Lucerna · auditoría del cine: mide si brazos, cuerpos o pies atraviesan muebles, objetos o a otras personas.
   Uso: node herramientas/choques.mjs [capítulos…]   Recorre cada frase con los gestos reales y revisa los vértices de cada personaje. */
import {readFileSync} from 'fs';
const ctx = new Proxy({}, {get: (o, k) => k === 'createRadialGradient' ? () => ({addColorStop() {}}) : () => {}, set: () => true}); globalThis.document = {createElement: () => ({getContext: () => ctx})};
const raiz = new URL('..', import.meta.url); globalThis.window = globalThis;
for (const f of ['data', ...Array.from({length: 32}, (_, i) => 'capitula/c' + (i + 1)), 'capitula/p1', 'capitula/p2', 'capitula/p3', 'capitula/p4']) (0, eval)(readFileSync(new URL(f + '.js', raiz), 'utf8'));
const T = await import('../cine/three.module.min.js'), {Kit} = await import('../cine/kit.js'); Kit.graba = true;
const {montar, donde} = await import('../cine/escenas.js'), {persona, posar, mover, actuar, perro, posarPerro, moverPerro, foco} = await import('../cine/gente.js');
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
let total = 0; const us = process.argv.slice(2), CH = globalThis.LUCERNA.CH || globalThis.LUCERNA.capitula;
for (const u of CH.filter(u => !us.length || us.includes(u.key))) {
  const M = montar(u.key), res = {}, S = u.story.map(l => [l.w, l.la]), cuenta = (k, h, i) => { if (!res[k] || res[k].h < h) res[k] = {h, i}; };
  const RR = M.zonas.map(({z, grupo, pl}) => { const R = {}; for (const id in z.m) { const m = z.m[id]; let o; if (m.perro) { o = perro(id); posarPerro(o, m); o.mover = moverPerro; } else { o = persona(id, m.rol); posar(o, m, pl); o.mover = mover; o.anda = 0; } o.m = m; o.desde = m.ab || 0; o.desp = m.dormit || 0; grupo.add(o.root); R[id] = o; } return R; });
  M.grupo.updateMatrixWorld(true); const FIJO = M.grupo.children.map(z => z.children.filter(m => m.isMesh && m.userData.z).flatMap(mundo)); let t = 0;
  for (let i = 0; i < S.length; i++) {
    const zi = donde(u.key, i), R = {}; for (const k in RR[zi]) { const o = RR[zi][k]; o.root.visible = o.desde <= i; if (o.desde <= i) R[k] = o; if (o.desp) o.dormit = i < o.desp ? 1 : 0; } const ids = Object.keys(R); actuar(R, S, i, null, foco(S[i][1], ids));
    for (let n = 0; n < 40; n++) {
      if (n === 34) for (const k of ids) R[k].habla = 0; t += .06; for (const k of ids) R[k].mover(R[k], t, .06); if (n % 6 !== 5) continue; M.grupo.updateMatrixWorld(true);
      for (const k of ids) {
        const o = R[k]; if (o.perro) continue; const partes = {brazos: [...mallas(o.bi.h), ...mallas(o.bd.h)], tronco: mallas(o.tr, [o.bi.h, o.bd.h, o.cz, ...(o.alas || [])]), cabeza: mallas(o.cz), piernas: [...mallas(o.pi.h), ...mallas(o.pd.h)]};
        const cerca = FIJO[zi].filter(z => z.c.distanceTo(o.root.getWorldPosition(v)) < z.R + 1.4), otros = ids.filter(j => j !== k).flatMap(j => mallas(R[j].root).flatMap(mundo).map(z => (z.q = j, z)));
        const propio = [...partes.tronco, ...partes.cabeza].flatMap(mundo), muslos = partes.piernas.flatMap(mundo);
        for (const pa in partes) for (const m of partes[pa]) { const pts = puntos(m), antebrazo = pa === 'brazos' && m.parent !== o.bi.h && m.parent !== o.bd.h;
          const prueba = (L, nom) => { for (const z of L) for (const p of pts) { if (p.distanceTo(z.c) > z.R) continue; const h = hondo(p, z); if (h > TOL + (pa === 'piernas' && z.k === 'box' ? .03 : 0)) { cuenta(`${k} ${pa}${pa === 'brazos' ? (m.parent === o.bi.w || m.parent === o.bd.w ? ' (mano)' : antebrazo ? ' (antebrazo)' : '') : ''} / ${nom}${z.q ? ' ' + z.q : ''} ${z.k} ${z.col}${nom === 'escena' ? ' [' + z.c.toArray().map(x => x.toFixed(2)) + ']' : ''}`, h, i); break; } } };
          prueba(cerca, 'escena'); prueba(otros, 'persona'); if (antebrazo) { prueba(propio, 'su cuerpo'); prueba(muslos, 'sus piernas'); } }
        if (n === 35) for (const p of [o.pi, o.pd]) { const w = p.c.localToWorld(new T.Vector3(0, -.4, .045)); let s = -9; for (const z of cerca) if (z.k === 'box') { q.copy(w).applyMatrix4(z.inv); if (Math.abs(q.x) < .5 && Math.abs(q.z) < .5) { const top = z.c.y + z.s[1] / 2; if (top < w.y + .12) s = Math.max(s, top); } } if (Math.abs(w.y - s) > .035 && !o.m.cuelga) cuenta(`${k} pie a ${((w.y - s) * 100).toFixed(0)} cm del suelo en ${M.zonas[zi].z.s}`, Math.abs(w.y - s), i); }
      }
    }
  }
  const L = Object.entries(res).sort((a, b) => b[1].h - a[1].h); total += L.length; console.log(u.key, L.length ? L.length + ' cruces' : 'limpio'); for (const [k, r] of L.slice(0, us.length < 4 && us.length ? 40 : 9)) console.log('   ', (r.h * 100).toFixed(1) + ' cm', k, 'frase', r.i);
}
console.log('TOTAL', total); process.exitCode = total ? 1 : 0;
