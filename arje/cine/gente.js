/* Arjé · cine: personajes de túnica y manto. Muñecos de proporciones cálidas, con párpados, cejas y boca que se mueven al hablar. */
import * as T from './three.module.min.js';
import {Kit, geo} from './kit.js';
const PIEL = new T.MeshStandardMaterial({vertexColors: true, roughness: .62}), TELA = new T.MeshStandardMaterial({vertexColors: true, roughness: .9});
/* piel, pelo, corte, túnica, manto, alto; coraza y casco para soldados; toga para magistrados. Estilizados: no son un retrato histórico */
export const ROL = {
  A: {piel: '#c98d62', pelo: '#2e1d14', corte: 'corto', ropa: '#f4ead2', manto: '#c8562c', barba: 1, alto: 1.05},
  X: {piel: '#d9a27a', pelo: '#3a2018', corte: 'mono', ropa: '#f7d9e1', manto: '#a03358', alto: .98, larga: 1, cinta: '#f2b134'},
  D: {piel: '#d29a6e', pelo: '#4a2c1a', corte: 'rizos', ropa: '#36a797', manto: '', alto: .8, detalle: '#f2b134'},
  H: {piel: '#d9a27a', pelo: '#2c1a14', corte: 'cola', ropa: '#f08fb4', manto: '', alto: .76, larga: 1, detalle: '#fff3c9'},
  P: {piel: '#a86f47', pelo: '#eee9df', corte: 'calvo', ropa: '#f6f1e4', manto: '#4b4fb5', barba: 2, alto: 1.03, larga: 1},
  L: {piel: '#c08458', pelo: '#3d2a20', corte: 'calvo', ropa: '#efe0bd', manto: '#8a5a14', barba: 2, alto: .99, larga: 1},
  M: {piel: '#b97a50', pelo: '#1f1713', corte: 'rizos', ropa: '#7f9a48', manto: '', barba: 1, alto: 1.06, delantal: '#e9dcc0'},
  K: {piel: '#b98257', pelo: '#241814', corte: 'corto', ropa: '#ded3ee', manto: '#6b3fa0', barba: 1, alto: 1.02},
  Q: {piel: '#cf9668', pelo: '#241814', corte: 'velo', ropa: '#fbe5cf', manto: '#c0562b', alto: .98, larga: 1},
  G: {piel: '#d9a27a', pelo: '#8c8580', corte: 'corto', ropa: '#ffffff', manto: '#ffffff', borde: '#7a1e3a', alto: 1.06, larga: 1},
  T: {piel: '#cf9064', pelo: '#2a1a12', corte: 'corto', ropa: '#cfe3f4', manto: '#c23b4e', alto: 1},
  U: {piel: '#7d4c30', pelo: '#1b1210', corte: 'rapado', ropa: '#ffe2b0', manto: '#d17a1a', barba: 1, alto: 1.08, larga: 1},
  O: {piel: '#a96f48', pelo: '#1d1411', corte: 'rizos', ropa: '#b9a4d6', manto: '', alto: 1},
  B: {piel: '#d9a27a', pelo: '#4a2418', corte: 'melena', ropa: '#f3cfe6', manto: '#8a1f6c', alto: 1, larga: 1, detalle: '#f2b134'},
  E: {piel: '#d29a6e', pelo: '#6b3a20', corte: 'rizos', ropa: '#f0a24b', manto: '', alto: .9},
  I: {piel: '#d9a27a', pelo: '#e4ded2', corte: 'corto', ropa: '#f4f1ea', manto: '#3d5a80', barba: 2, alto: 1.03, larga: 1},
  S: {piel: '#cf9668', pelo: '#3b2618', corte: 'rizos', ropa: '#e8efdd', manto: '#4a6b3a', alto: 1.02},
  C: {piel: '#b97f55', pelo: '#a39b90', corte: 'velo', ropa: '#e3f0f6', manto: '#2f6f8f', barba: 1, alto: 1.02, larga: 1},
  J: {piel: '#b07a50', pelo: '#5b4636', corte: 'velo', ropa: '#f7f0df', manto: '#efe4cb', borde: '#2f5f9b', barba: 2, alto: 1.02, larga: 1},
  R: {piel: '#d29a6e', pelo: '#3a2418', corte: 'nada', ropa: '#f1dfb8', manto: '#b3261e', coraza: '#c9ced6', casco: '#c8562c', alto: 1.07},
  F: {piel: '#d9a27a', pelo: '#5b4636', corte: 'corto', ropa: '#ffffff', manto: '#ffffff', borde: '#6b3fa0', alto: 1.05, larga: 1},
  W: {piel: '#94603c', pelo: '#f2eee6', corte: 'calvo', ropa: '#fff2d2', manto: '#a06b1f', barba: 2, alto: .98, larga: 1},
  V: {piel: '#cf9668', pelo: '#241814', corte: 'nada', ropa: '#f1dfb8', manto: '#8a2436', coraza: '#d8b25a', casco: '#e9e4da', alto: 1.07},
  /* Dión y Helena jóvenes, desde el capítulo IX */
  D2: {piel: '#d29a6e', pelo: '#4a2c1a', corte: 'rizos', ropa: '#eaf6f0', manto: '#1f7a6d', alto: 1, detalle: '#f2b134'}
};
const torso = (() => { const g = new T.LatheGeometry([[.001, 0], [.15, 0], [.168, .06], [.15, .2], [.172, .38], [.176, .47], [.13, .55], [.066, .59], [.058, .66], [.001, .66]].map(p => new T.Vector2(...p)), 22); g.tipo = 'torso'; return g; })();
const casco = new T.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * .56);
const diadema = new T.TorusGeometry(1, .07, 8, 24, Math.PI);
const craneo = (() => { const g = new T.SphereGeometry(1, 32, 24), P = g.attributes.position; for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const t = Math.max(0, -y); x *= .192 * (1 - .16 * t * t); z = z * .188 * (1 - .06 * t) + .012 * t; P.setXYZ(i, x, y * (y < 0 ? .222 : .212), z); } g.computeVertexNormals(); g.tipo = 'craneo'; return g; })();
const sonrisa = new T.TorusGeometry(.058, .0095, 8, 18, Math.PI * .72);
export function persona(id) {
  const r = ROL[id] || ROL.N, root = new T.Group(), cuerpo = new T.Group(); root.add(cuerpo);
  const grupo = (p, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
  const osc = (c, d) => new T.Color(c).offsetHSL(0, 0, d).getStyle();
  /* tronco: túnica ceñida y manto cruzado sobre el hombro izquierdo */
  const pel = grupo(cuerpo, 0, .8, 0), tr = grupo(pel, 0, 0, 0); let k = new Kit();
  k.pon(torso, r.coraza || r.ropa, [0, 0, 0], [1.02, .9, .86]).pon('cil', r.detalle || osc(r.manto || r.ropa, -.16), [0, .1, 0], [.165, .035, .142]);
  if (r.coraza) for (let i = 0; i < 6; i++) { const y = .09 + i * .064, q = [.156, .146, .148, .158, .165, .17][i]; k.pon('cil', osc(r.coraza, i % 2 ? .05 : -.06), [0, y, 0], [q * 1.08, .046, q * .92]); }
  if (r.delantal) k.pon('box', r.delantal, [0, .22, .128], [.2, .24, .03]);
  if (r.manto && !r.coraza) { for (let i = 0; i < 9; i++) { const f = i / 8, x = .125 - f * .27, y = .51 - f * .36; for (let c = 0; c < 4; c++) k.pon('cap', [r.manto, osc(r.manto, .055), osc(r.manto, -.02), osc(r.manto, .035)][c], [x + c * .024 - .006, y - c * .033 + .008, .114 + Math.sin(f * 3.1) * .02 - (c % 2) * .004], [.026, .085, .017], [0, 0, -.62]); k.pon('cap', i % 2 ? osc(r.manto, .03) : r.manto, [x, y, -.13], [.042, .08, .02], [0, 0, .62 - 1.24]); } k.pon('bola', r.manto, [.125, .535, 0], [.075, .042, .125]); if (r.borde) for (let i = 0; i < 9; i++) { const f = i / 8; k.pon('bola', r.borde, [.165 - f * .27, .53 - f * .36 + .012, .133 + Math.sin(f * 3.1) * .02], [.024, .024, .012]); } }
  if (r.coraza) { for (let i = 0; i < 7; i++) k.pon('box', i % 2 ? r.manto : osc(r.manto, .04), [(i - 3) * .062, .04, -.19 - Math.abs(i - 3) * -.006], [.064, 1, .022], [.09, 0, 0]); k.pon('bola', '#f2b134', [.12, .52, .09], .028); }
  tr.add(k.malla(TELA)); k = new Kit().pon('cil', r.piel, [0, .6, 0], [.05, .16, .042]); tr.add(k.malla(PIEL));
  /* falda de la túnica: larga hasta el tobillo o corta hasta la rodilla */
  { const L = r.larga ? .62 : .34, n = 14; k = new Kit().pon('cil', r.ropa, [0, .0, 0], [.158, .1, .136]); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, q = i % 2 ? 1 : .93, w = r.larga ? .2 : .205; k.pon('cap', i % 2 ? r.ropa : osc(r.ropa, -.045), [Math.cos(a) * w * q * .93, -L / 2 + .02, Math.sin(a) * w * q * .8], [r.larga ? .052 : .057, L - .06, r.larga ? .044 : .05], [Math.sin(a) * -.1, 0, Math.cos(a) * .1]); } k.pon('tubo', osc(r.ropa, -.06), [0, -L / 2 + .02, 0], [.205, L, .175]); if (r.coraza) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; k.pon('box', '#8a4a22', [Math.cos(a) * .262, -.1, Math.sin(a) * .23], [.05, .2, .02], [0, -a + Math.PI / 2, 0]); } const f = k.malla(TELA); f.userData.falda = 1; pel.add(f); }
  /* brazos: hombro, codo y muñeca, con mano de cuatro dedos y pulgar */
  const brazo = s => {
    const h = grupo(tr, s * .19, .455, 0), c = grupo(h, 0, -.25, 0), w = grupo(c, 0, -.2, 0), manga = r.ropa;
    k = new Kit().pon('cap', manga, [0, -.1, 0], [.056, .13, .056]).pon('cap', r.piel, [0, -.2, 0], [.04, .06, .04]); h.add(k.malla(TELA));
    k = new Kit().pon('cap', r.piel, [0, -.1, 0], [.037, .13, .037]); c.add(k.malla(PIEL));
    k = new Kit().pon('bola', r.piel, [0, -.042, 0], [.043, .05, .021]).pon('cap', r.piel, [s * -.043, -.042, .006], [.0125, .03, .0125], [0, 0, s * -.55]);
    for (let i = 0; i < 4; i++) k.pon('cap', r.piel, [(i - 1.5) * .0205, -.093 + Math.abs(i - 1.4) * .005, -.004], [.0105, .032, .0105], [.16, 0, (i - 1.5) * .07]); w.add(k.malla(PIEL));
    return {h, c, w, s, p: new T.Vector3(), v: new T.Vector3(), f: new T.Vector3(), b: new T.Vector3(), o: new T.Vector3()};
  };
  const bi = brazo(1), bd = brazo(-1);
  /* piernas */
  const pierna = s => { const h = grupo(pel, s * .085, -.02, 0), c = grupo(h, 0, -.37, 0); k = new Kit().pon('cap', r.piel, [0, -.18, 0], [.062, .25, .066]); h.add(k.malla(PIEL)); k = new Kit().pon('cap', r.piel, [0, -.13, 0], [.05, .16, .052]).pon('dona', '#6b4226', [0, -.2, 0], [.05, .05, .05], [Math.PI / 2, 0, 0]); c.add(k.malla(TELA)); const p = grupo(c, 0, -.35, 0); k = new Kit().pon('cap', r.piel, [0, -.005, .045], [.045, .09, .04], [Math.PI / 2, 0, 0]).pon('box', '#6b4226', [0, -.048, .045], [.095, .02, .2]).pon('box', '#6b4226', [0, .012, .06], [.098, .05, .022]); p.add(k.malla(TELA)); return {h, c, p}; };
  const pi = pierna(1), pd = pierna(-1);
  /* cabeza */
  const cz = grupo(tr, 0, .64, 0), H = grupo(cz, 0, .185, .01); k = new Kit();
  k.pon(craneo, r.piel, [0, 0, 0]);
  for (const s of [-1, 1]) k.pon('bola', r.piel, [s * .19, -.02, -.005], [.03, .046, .036]).pon('bola', new T.Color(r.piel).lerp(new T.Color('#ff5a5a'), .3).getStyle(), [s * .102, -.068, .148], [.034, .024, .016]);
  k.pon('bola', osc(r.piel, -.03), [0, -.032, .192], [.024, .026, .028]);
  const cab = k.malla(PIEL); cab.receiveShadow = false; H.add(cab);
  k = new Kit(); const p = r.pelo, p2 = osc(p, .05);
  const gorra = (e = 1) => k.pon(casco, p, [0, .012, -.016], [.206 * e, .222 * e, .206 * e], [-.42, 0, 0]);
  if (r.corte === 'corto') { gorra(); for (let i = 0; i < 9; i++) k.pon('bola', i % 2 ? p : p2, [(i - 4) * .04, .17 - Math.abs(i - 4) * .012, .115 - Math.abs(i - 4) * .012], [.045, .04, .05], [.4, 0, (i - 4) * .12]); }
  if (r.corte === 'largo' || r.corte === 'melena') { gorra(1.03); const L = r.corte === 'largo' ? .27 : .13; for (let i = 0; i < 11; i++) { const a = Math.PI * (.06 + i / 10 * .88), x = Math.cos(a) * .185, z = -Math.sin(a) * .16 - .005; k.pon('cap', i % 2 ? p : p2, [x, -.08 - L / 2 + .04, z], [.05, L, .05], [.06, 0, x * .5]); } for (const s of [-1, 1]) k.pon('bola', p2, [s * .095, .142, .125], [.1, .046, .05], [.5, s * .5, s * -.55]); }
  if (r.corte === 'mono') { gorra(1.02); k.pon('bola', p2, [0, .2, -.13], [.09, .085, .09]); for (const s of [-1, 1]) k.pon('bola', p, [s * .1, .14, .12], [.1, .045, .05], [.5, s * .5, s * -.55]); }
  if (r.corte === 'cola') { gorra(1.02); for (let i = 0; i < 5; i++) k.pon('bola', i % 2 ? p : p2, [0, .12 - i * .08, -.23 - Math.sin(i * .8) * .04], [.062 - i * .005, .07, .06]); for (let i = 0; i < 6; i++) k.pon('bola', p, [(i - 2.5) * .05, .135, .135], [.036, .055, .03], [.4, 0, 0]); }
  if (r.corte === 'afro') { gorra(1.03); for (let i = 0; i < 44; i++) { const y = 1 - i / 43 * 1.25, q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996, x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .35 && y < .62) continue; k.pon('roca', i % 3 ? p : p2, [x * .225, y * .23 + .045, z * .22 - .035], .078, [a, y, 0]); } k.pon('dona', r.detalle, [0, .085, -.005], [.205, .2, .24], [Math.PI / 2 - .32, 0, 0]); }
  if (r.corte === 'rizos') { gorra(1); for (let i = 0; i < 30; i++) { const y = 1 - i / 29 * .95, q = Math.sqrt(1 - y * y), a = i * 2.39996, x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .5 && y < .55) continue; k.pon('roca', i % 2 ? p : p2, [x * .2, y * .21 + .035, z * .195 - .02], .055, [a, 0, y]); } }
  if (r.corte === 'calvo') for (let i = 0; i < 13; i++) { const a = Math.PI * (.02 + i / 12 * .96); k.pon('bola', i % 2 ? p : p2, [Math.cos(a) * .185, .01, -Math.sin(a) * .16 - .02], [.042, .075, .045]); }
  if (r.corte === 'velo') { gorra(1.02); k.pon(casco, r.manto, [0, .02, -.03], [.225, .24, .226], [-.5, 0, 0]); for (let i = 0; i < 11; i++) { const a = Math.PI * (.05 + i / 10 * .9); k.pon('cap', i % 2 ? r.manto : osc(r.manto, .04), [Math.cos(a) * .2, -.1, -Math.sin(a) * .19 - .02], [.05, .2, .045], [.08, 0, Math.cos(a) * -.12]); } if (r.borde) k.pon(diadema, r.borde, [0, .02, .01], [.222, .235, .3], [-.5, 0, 0]); }
  if (r.casco) { k.pon(casco, r.coraza, [0, .02, -.016], [.22, .235, .222], [-.3, 0, 0]); for (let i = 0; i < 11; i++) { const a = -.9 + i / 10 * 2.5; k.pon('box', i % 2 ? r.casco : osc(r.casco, .06), [0, .02 + Math.cos(a) * .285, -.016 - Math.sin(a) * .275], [.035, .1, .075], [-a, 0, 0]); } for (const s of [-1, 1]) k.pon('bola', r.coraza, [s * .192, -.08, .04], [.018, .075, .055]); }
  if (r.cinta) k.pon(diadema, r.cinta, [0, .012, -.03], [.209, .226, .3], [-.3, 0, 0]);
  if (r.corte === 'rapado') k.pon(casco, p, [0, .008, -.012], [.196, .216, .195], [-.36, 0, 0]);
  if (r.barba) for (let i = 0; i < 13; i++) { const a = (i - 6) / 6 * 1.35, b = r.barba > 1 ? 1.35 : 1; k.pon('bola', i % 2 ? p : p2, [Math.sin(a) * .148, -.135 * (b > 1 ? 1.1 : 1) + Math.abs(a) * .055, .035 + Math.cos(a) * .118], [.036, .046 * b, .03]); }
  if (r.barba > 1) k.pon('bola', p, [0, -.225, .125], [.06, .06, .035]);
  if (r.barba) for (const s of [-1, 1]) k.pon('cap', p, [s * .034, -.08, .182], [.011, .034, .011], [0, 0, s * 1.2]);
  if (r.bigote) for (const s of [-1, 1]) k.pon('cap', p, [s * .036, -.078, .183], [.014, .038, .013], [0, 0, s * 1.25]);
  if (r.sombrero) k.pon('cil', '#f7edd2', [0, .13, -.01], [.34, .018, .32], [-.07, 0, 0]).pon('tubo', '#f7edd2', [0, .22, -.015], [.185, .18, .185], [-.07, 0, 0]).pon('cil', '#26201c', [0, .16, -.012], [.183, .045, .183], [-.07, 0, 0]);
  if (r.gafas) { for (const s of [-1, 1]) k.pon('dona', '#2b2b38', [s * .074, .012, .192], [.044, .044, .03]).pon('box', '#2b2b38', [s * .162, .015, .1], [.012, .012, .19], [0, s * .28, 0]); k.pon('box', '#2b2b38', [0, .018, .2], [.05, .01, .01]); }
  if (r.corte === 'largo') k.pon(diadema, r.detalle, [0, .012, -.03], [.209, .226, .34], [-.16, 0, 0]);
  H.add(k.malla(TELA));
  /* cara que se mueve */
  const ojos = [-1, 1].map(s => { const g = grupo(H, s * .072, .012, .168); k = new Kit().pon('bola', '#ffffff', [0, 0, 0], [.033, .038, .02]); g.add(k.malla(PIEL, false)); const m = grupo(g, 0, 0, .012); k = new Kit().pon('bola', '#4a2a1a', [0, 0, 0], [.02, .023, .012]).pon('bola', '#120c0a', [0, 0, .005], [.011, .013, .01]).pon('bola', '#ffffff', [.007, .009, .012], .0052); m.add(k.malla(PIEL, false)); return {g, m}; });
  const cejas = [-1, 1].map(s => { const g = grupo(H, s * .074, .075, .177); k = new Kit().pon('cap', r.corte === 'rapado' ? '#241a18' : osc(p, -.04), [0, 0, 0], [.0085, .042, .0085], [0, 0, Math.PI / 2 + s * -.1]); g.add(k.malla(TELA, false)); return g; });
  const boca = grupo(H, 0, -.112, .166); k = new Kit().pon(sonrisa, '#a43b44', [0, .034, 0], [1, .8, 1], [.12, 0, Math.PI * 1.14]); const ris = k.malla(PIEL, false); boca.add(ris);
  k = new Kit().pon('bola', '#5d1720', [0, 0, 0], [.041, .034, .012]).pon('bola', '#ff8c94', [0, -.015, .006], [.025, .014, .01]).pon('box', '#ffffff', [0, .021, .009], [.045, .011, .006]); const abre = k.malla(PIEL, false); boca.add(abre); abre.visible = false;
  root.scale.setScalar(r.alto);
  const o = {id, ancho: !!r.manto, moch: null, root, cuerpo, pel, tr, cz, H, bi, bd, pi, pd, ojos, cejas, abre, ris, alto: r.alto, habla: 0, fase: id.charCodeAt(0) * 1.7 + id.length, gesto: '', gt: 0, mira: null, sit: false, tel: null, amp: 0};
  return o;
}
const V = (x, y, z) => new T.Vector3(x, y, z);
let SOMBRA = null;
function sombra() { if (SOMBRA) return SOMBRA; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, 'rgba(20,14,30,.62)'); q.addColorStop(.55, 'rgba(20,14,30,.3)'); q.addColorStop(1, 'rgba(20,14,30,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return SOMBRA = new T.CanvasTexture(c); }
/* Postura base: de pie, o sentado con el muslo sobre el asiento y la planta en el suelo. Con teléfono en la mano si es una llamada.
   pl.apoyos: mesas y atriles cercanos {x, z, w, d, h, ry}; h es la altura de la tapa. Las manos descansan encima y nunca la cruzan. */
export function posar(o, m, pl = {}) {
  o.root.position.set(m.x, m.y || 0, m.z); o.root.rotation.y = m.ry || 0; o.sit = !!m.sit; o.ry = m.ry || 0; o.caja = o.sit ? BAJA : 0; o.cadera = !!m.cadera;
  o.cuerpo.position.y = o.caja; o.cara = V(m.x, (m.y || 0) + (1.6 + o.caja) * o.alto, m.z);
  for (const p of [o.pi, o.pd]) { p.h.rotation.x = o.sit ? -1.5 : 0; p.c.rotation.x = o.sit ? 1.5 : 0; }
  o.apoyos = (m.zona ? [] : pl.apoyos || []).filter(a => Math.hypot(a.x - m.x, a.z - m.z) < Math.hypot(a.w, a.d) / 2 + .7); o.mesa = m.apoya === 0 ? null : o.apoyos[0] || null;
  const g = new T.Mesh(new T.CircleGeometry(1, 24), new T.MeshBasicMaterial({map: sombra(), transparent: true, depthWrite: false, toneMapped: false})); g.rotation.x = -Math.PI / 2; g.scale.set(.3, o.sit ? .42 : .27, 1); g.position.set(0, .014, o.sit ? .2 : .03); g.renderOrder = 1; o.root.add(g);
  if (m.tel) { const k = new Kit().pon('box', '#20242c', [0, 0, 0], [.085, .165, .012]).pon('box', '#7fd6ff', [0, 0, .008], [.074, .145, .004]); o.tel = k.malla(TELA); o.cuerpo.add(o.tel); }
  if (o.moch) o.moch.visible = !o.sit;
  o.nueva = true;
}
const BAJA = -.35;
const E = (a, b, k) => a + (b - a) * k;
/* Un paso de animación. t en segundos, dt desde el cuadro anterior */
export function mover(o, t, dt, calma) {
  const f = t + o.fase, k = Math.min(1, dt * 7), v = calma ? .35 : 1, H = o.habla;
  o.amp = E(o.amp, H, Math.min(1, dt * 14));
  o.tr.scale.y = 1 + Math.sin(f * 1.7) * .006; o.tr.rotation.z = Math.sin(f * .55) * .02 * v; o.tr.rotation.x = E(o.tr.rotation.x, (H ? .035 : 0) + (o.sit ? .02 : 0), k); if (!o.sit) { const dx = Math.sin(f * .55) * .014 * v, fl = o.flex = E(o.flex || 0, o.gesto === 'alegre' && o.gt > 0 ? (.5 + .5 * Math.sin(f * 7)) * .2 * v : 0, k); o.pel.position.x = dx; o.cuerpo.position.y = -(1 - Math.cos(fl)) * .74; for (const p of [o.pi, o.pd]) { p.h.rotation.set(-fl, 0, -dx / .77); p.c.rotation.x = fl * 2; p.p.rotation.x = -fl; } }
  /* parpadeo */
  const b = f % 3.7, cierra = b < .13 ? Math.abs(b - .065) / .065 : 1; o.ojos.forEach(e => { e.g.scale.y = .1 + .9 * cierra; });
  /* mirar a quien habla */
  let yaw = 0, pit = 0; if (o.mira) { const dx = o.mira.x - o.root.position.x, dz = o.mira.z - o.root.position.z; yaw = Math.atan2(dx, dz) - o.ry; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); pit = -Math.atan2((o.mira.y || 1.6) - (1.6 + o.caja) * o.alto - o.root.position.y, Math.hypot(dx, dz)) * .7; }
  yaw = Math.max(-1.15, Math.min(1.15, yaw)); o.tr.rotation.y = E(o.tr.rotation.y, yaw * (o.sit ? .12 : .2), k * .35);
  /* quien habla aparta la vista un instante al pensar, como en una charla de verdad */
  const piensa = H && f % 5.3 > 4.5 ? 1 : 0, dy = yaw + piensa * (o.fase % 2 > 1 ? .28 : -.28) * v;
  o.cz.rotation.y = E(o.cz.rotation.y, dy * .6 + (o.niega && H ? Math.sin(f * 8.5) * .13 * v * Math.max(0, 1 - (o.th - .2) / 1.3) : 0) + (H ? Math.sin(f * 2.1) * .06 * v : 0), k * .6); o.cz.rotation.x = E(o.cz.rotation.x, pit + (H ? Math.sin(f * 4.3) * .045 * v : Math.sin(f * 1.1) * .015) + (o.asiente < 0 && o.asiente > -.9 && !H ? Math.max(0, Math.sin(-o.asiente * 10.5)) * .11 * v : 0), k); if (o.asiente > -1) o.asiente -= dt; o.cz.rotation.z = E(o.cz.rotation.z, o.gesto === 'duda' ? .16 : Math.sin(f * .8) * .025, k);
  o.ojos.forEach(e => { e.m.position.x = E(e.m.position.x, Math.max(-.01, Math.min(.01, dy * .014 + Math.sin(Math.floor(f * 1.3) * 12.9) * .0022)), Math.min(1, dt * 16)); e.m.position.y = E(e.m.position.y, piensa * .007, k); });
  /* boca y cejas */
  /* los labios siguen las letras de la frase al paso del audio: m, b y p los cierran; a los abre; o y u los redondean */
  if (H) o.th = (o.th || 0) + dt; let ab = 0, an = 1; if (H && o.labios) { const q = o.voz ? o.voz() : null, x = q == null ? o.th * 13 : q * o.labios.length, L = o.labios[Math.min(o.labios.length - 1, Math.max(0, Math.floor(x)))]; if (x < o.labios.length) { ab = L[0]; an = L[1]; } }
  o.ab = E(o.ab || 0, ab, Math.min(1, dt * 26)); o.an = E(o.an || 1, an, Math.min(1, dt * 20)); o.abre.visible = o.ab > .07; o.ris.visible = !o.abre.visible; o.abre.scale.set(o.an, .2 + o.ab * .95, 1);
  o.cejas.forEach((c, i) => { c.position.y = E(c.position.y, .075 + (o.gesto === 'duda' || o.gesto === 'pide' ? (i ? .022 : .004) : o.gesto === 'alegre' ? .016 : 0) + (H ? Math.max(0, Math.sin(f * 2.3)) * .009 : 0), k); });
  /* manos: cada gesto dice dónde va la mano; el codo y el hombro la siguen */
  o.gt -= dt; const kb = Math.min(1, dt * 6); o.tr.updateMatrix(); INV.makeTranslation(o.pel.position.x, 0, 0).multiply(o.tr.matrix).invert();
  for (const b of [o.bd, o.bi]) {
    meta(o, b, f, v); if (o.nueva) { b.p.copy(G.p); b.f.copy(G.f); b.b.copy(G.b); b.o.copy(G.o); } else {
      /* muelle amortiguado: la mano arranca y frena con suavidad, una un poco después de la otra */
      const w = b.s > 0 ? 9.5 : 8.2, n = Math.max(1, Math.ceil(dt / .02)), h = dt / n; for (let i = 0; i < n; i++) { D.subVectors(G.p, b.p).multiplyScalar(w * w).addScaledVector(b.v, -2 * w); b.v.addScaledVector(D, h); b.p.addScaledVector(b.v, h); }
      b.f.lerp(G.f, kb); b.b.lerp(G.b, kb); b.o.lerp(G.o, kb); }
    /* la mano rodea el cuerpo, nunca lo atraviesa */
    if (b.p.y > -.02 && b.p.y < .56) { const gx = o.ancho ? .29 : .252, gz = o.ancho ? .3 : .235, e = Math.hypot(b.p.x / gx, b.p.z / gz); if (e < 1 && e > .01) { b.p.x /= e; b.p.z /= e; } }
    for (const a of o.apoyos) sobre(o, a, b.p, .03 + Math.max(0, -b.f.y) * .1);
    alcanza(b);
  }
  if (o.tel) { const h = o.bd; o.tel.position.set(h.p.x, h.p.y + .8 + .06, h.p.z + .03); o.tel.lookAt(o.cuerpo.localToWorld(PT.set(0, 1.62, .1))); }
  o.nueva = false;
}
const INV = new T.Matrix4(), PT = new T.Vector3(), G = {p: V(0, 0, 0), f: V(0, 0, 0), b: V(0, 0, 0), o: V(0, 0, 0)};
/* Paso entre el mundo y el cuerpo del personaje; el origen es la cadera */
const alCuerpo = (o, x, y, z, r) => { const dx = (x - o.root.position.x) / o.alto, dz = (z - o.root.position.z) / o.alto, c = Math.cos(o.ry), s = Math.sin(o.ry); return r.set(dx * c - dz * s, (y - o.root.position.y) / o.alto - .8 - o.cuerpo.position.y, dx * s + dz * c); };
const alMundo = (o, p, r) => { const c = Math.cos(o.ry), s = Math.sin(o.ry); return r.set(o.root.position.x + (p.x * c + p.z * s) * o.alto, o.root.position.y + (p.y + .8 + o.cuerpo.position.y) * o.alto, o.root.position.z + (p.z * c - p.x * s) * o.alto); };
/* Si la mano está sobre la mesa, no baja de la tapa. Con fija, además la lleva al borde más cercano de la tapa */
function sobre(o, a, p, aire, fija) {
  alMundo(o, p, PT); const c = Math.cos(a.ry || 0), s = Math.sin(a.ry || 0); let x = (PT.x - a.x) * c - (PT.z - a.z) * s, z = (PT.x - a.x) * s + (PT.z - a.z) * c, y = PT.y; const w = a.w / 2, d = a.d / 2;
  if (fija) { x = Math.max(-w + .07, Math.min(w - .07, x)); z = Math.max(-d + .06, Math.min(d - .06, z)); y = a.h + aire; } else if (Math.abs(x) < w + .06 && Math.abs(z) < d + .06) { if (y >= a.h + aire) return; y = a.h + aire; } else return;
  alCuerpo(o, a.x + x * c + z * s, y, a.z + z * c - x * s, p);
}
function meta(o, b, f, v) {
  const s = b.s, H = o.habla, g = o.gt > 0 ? o.gesto : '', izq = s > 0, a = Math.sin(f * 2.6 + (izq ? 0 : .5)), c = Math.sin(f * 3.4 + 1), lat = Math.abs(o.ry) > .3 ? Math.sign(o.ry) : 0; G.o.set(s * .5, -.55, -.5);
  if (o.tel && !izq) { G.p.set(-.2, .4 + a * .004, .3); G.f.set(.1, 1, .1); G.b.set(-.35, 0, 1); G.o.set(-.45, -.8, -.1); return; }
  if (izq && g === 'hola') { const q = Math.sin(f * 10); G.p.set(.37 + q * .025, .66, .1); G.f.set(q * .42, 1, .05); G.b.set(0, 0, -1); G.o.set(.8, -.7, 0); return; }
  if (g === 'yo') { if (izq) { G.p.set(.045, .33, o.ancho ? .298 : .234); G.f.set(-1, .22, .1); G.b.set(.1, .1, 1); G.o.set(.9, -.5, -.05); return; } }
  if (g === 'tu' && izq !== lat < 0) { G.p.set(s * .17, .27, .37); G.f.set(s * -.1, .12, 1); G.b.set(s * .3, -.9, 0); G.o.set(s * .6, -.8, -.1); if (o.mesa) G.p.y += .06; return; }
  if (g === 'pide') { G.p.set(s * .27, .25 + a * .012 * v, .3); G.f.set(s * .35, .15, .9); G.b.set(s * .25, -.95, 0); G.o.set(s * .55, -.75, -.3); if (o.mesa) { G.p.y += .08; G.o.set(s, -.1, -.2); } return; }
  if (izq && g === 'duda') { G.p.set(.075, .5, .235); G.f.set(-.45, .85, -.12); G.b.set(.3, .1, 1); G.o.set(.35, -.9, .1); return; }
  if (g === 'alegre') { G.p.set(s * .27, .44 + a * .03 * v, .27); G.f.set(s * .25, .95, .2); G.b.set(s * .2, .1, -1); G.o.set(s * .8, -.6, -.1); return; }
  /* al hablar: las dos manos, una sola, o la mano que marca cada idea */
  if (H && (o.est === 0 || (o.est === 1) === izq || (o.est === 2 && izq))) { const q = o.est === 2 ? Math.max(0, Math.sin(f * 4.2)) * .05 : 0; G.p.set(s * (.2 + c * .02 * v), .27 + a * .035 * v - q, .28 + c * .03 * v); G.f.set(s * -.12 + c * .12 * v, .5 + a * .2 * v, .8); G.b.set(s * .75, -.5, .3); G.o.set(s * .65, -.6, -.4); if (o.mesa) { G.p.y += .07; G.o.set(s, -.05, -.25); } return; }
  if (o.mesa) { G.p.set(s * .15, .2, .275); sobre(o, o.mesa, G.p, .046, 1); G.p.y += Math.max(0, Math.sin(f * .9 + s) - .93) * .12; G.f.set(s * -.5, -.24, .85); G.b.set(0, 1, 0); G.o.set(s, .05, -.3); return; }
  if (o.sit) { G.p.set(s * .1, .1, .25); G.f.set(s * -.22, -.12, 1); G.b.set(0, 1, 0); G.o.set(s * .8, -.35, -.6); return; }
  if (o.cadera && izq) { G.p.set(.205, .06, .07); G.f.set(-.45, -.35, .75); G.b.set(.75, .35, .45); G.o.set(1, .1, -.75); return; }
  G.p.set(s * (.285 + Math.sin(f * .55) * .004), .055, .035 + Math.sin(f * .9 + s) * .006); G.f.set(s * -.06, -1, .12); G.b.set(s, 0, .1); G.o.set(s * .35, 0, -1);
}
/* Cinemática inversa de dos huesos: dado el punto de la palma, calcula hombro, codo y muñeca */
const L1 = .25, L2 = .2, D = V(0, 0, 0), U = V(0, 0, 0), W = V(0, 0, 0), X = V(0, 0, 0), M1 = new T.Matrix4(), M2 = new T.Matrix4(), Q1 = new T.Quaternion(), Q2 = new T.Quaternion(), EJE = V(1, 0, 0);
function alcanza(b) {
  D.copy(b.f).normalize().multiplyScalar(-.045).add(b.p).applyMatrix4(INV); D.x -= b.s * .19; D.y -= .455;
  const l = Math.max(.12, Math.min(.446, D.length())), g = Math.acos(Math.max(-1, Math.min(1, (l * l - L1 * L1 - L2 * L2) / (2 * L1 * L2)))), sg = Math.sin(g), cg = Math.cos(g);
  U.set(0, -L1 - L2 * cg, L2 * sg).normalize(); W.set(0, -1, 0).addScaledVector(U, U.y).normalize(); X.crossVectors(U, W); M1.makeBasis(U, W, X);
  U.copy(D).normalize(); W.copy(b.o).addScaledVector(U, -b.o.dot(U)).normalize(); X.crossVectors(U, W); M2.makeBasis(U, W, X);
  b.h.quaternion.setFromRotationMatrix(M2.multiply(M1.transpose())); b.c.rotation.set(-g, 0, 0);
  U.copy(b.f).normalize().negate(); W.copy(b.b).addScaledVector(U, -b.b.dot(U)).normalize(); X.crossVectors(U, W); M2.makeBasis(X, U, W);
  Q1.copy(b.h.quaternion).multiply(Q2.setFromAxisAngle(EJE, -g)).invert(); b.w.quaternion.copy(Q1.multiply(Q2.setFromRotationMatrix(M2)));
}

/* El gesto acompaña el sentido: saludar, señalarse al decir «I», ofrecer la mano al decir «you», abrir las palmas o pensar al preguntar */
const gestoDe = (t, i) => { const p = llano(t), tu = /(^| )(συ|σου|σοι|σε|υμεις|υμων|υμιν|υμας)( |$)/.test(p); return /(^| )(χαιρε|χαιρετε|καλωσ ηλθ|ερρωσο)/.test(p) ? 'hola' : /;\s*$/.test(t) ? (i % 3 === 0 ? 'duda' : tu && i % 3 === 1 ? 'tu' : 'pide') : /^(εγω|καγω|εμοι|εμε|ημεις)( |$)/.test(p) ? 'yo' : /!/.test(t) ? 'alegre' : tu ? 'tu' : ''; };
const llano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/[^\p{L} ]/gu, '');
const LETRA = {α: [.95, 1], ε: [.55, 1.12], η: [.62, 1.12], ι: [.42, 1.16], ο: [.8, .72], ω: [.85, .7], υ: [.4, .58], μ: [0, 1], β: [0, 1], π: [0, 1], ψ: [0, 1], φ: [.1, 1], ' ': [.16, 1], ',': [0, 1], '.': [0, 1], ';': [0, 1], '!': [0, 1]};
const labios = t => [...t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()].flatMap(c => /[,.?!:;]/.test(c) ? [[0, 1], [0, 1], [0, 1]] : /["'’]/.test(c) ? [] : [LETRA[c] || [.27, 1.03]]);
/* Quién habla, a quién mira cada uno y con qué gesto acompaña la frase i */
export function actuar(R, S, i, llama, voz) {
  const [q, en] = S[i], o = R[q], ids = Object.keys(R), g = gestoDe(en, i);
  /* narrador: nadie habla en escena; todos miran a la persona o al lugar de que se trata */
  if (!o) { const f = ids[i % ids.length]; for (const k in R) { R[k].habla = 0; R[k].gesto = ''; R[k].gt = 0; R[k].mira = k === f ? null : R[f].cara; R[k].asiente = 0; } return; }
  for (const k in R) { R[k].habla = 0; R[k].gesto = ''; R[k].mira = R[k].zona === o.zona && k !== q ? o.cara : null; }
  const oye = S[i - 1] && S[i - 1][0] !== q && R[S[i - 1][0]] ? R[S[i - 1][0]] : ids.map(k => R[k]).find(x => x !== o && x.zona === o.zona); if (!llama && oye) o.mira = oye.cara;
  /* quien escucha asiente de vez en cuando */
  for (const k in R) if (k !== q) R[k].asiente = (i * 5 + k.charCodeAt(0)) % 3 ? .9 + (k.charCodeAt(0) % 5) * .25 : 0;
  if (llama) for (const k in R) if (k === q || R[k].zona !== o.zona) R[k].mira = new T.Vector3(0, 1.45, 3);
  o.gesto = g; o.gt = {hola: 1.7, duda: 2.2, yo: 1.5, tu: 1.7, pide: 2.4}[g] || 1.1; o.labios = labios(en); o.th = 0; o.voz = voz || null; o.niega = /(^| )(ου|ουκ|ουχ|ουχι|μη|ουδε|ουδεισ|ουδεν|μηδεισ)( |$)/.test(llano(en)); o.habla = 1; o.est = (i * 7 + en.length) % 3;
}

/* Argos, el perro de la familia */
export function argos() {
  const g = new T.Group(), c = '#a8693a', c2 = '#7c4824', cl = '#f0dcc0'; let k = new Kit().pon('cap', c, [0, .36, 0], [.13, .3, .125], [Math.PI / 2, 0, 0]).pon('bola', cl, [0, .31, .2], [.1, .11, .08]);
  for (const x of [-1, 1]) for (const z of [-1, 1]) k.pon('cap', z > 0 ? c : c2, [x * .075, .17, z * .17], [.037, .22, .04]).pon('bola', cl, [x * .075, .035, z * .17 + .02], [.044, .035, .058]);
  g.add(k.malla(TELA)); const h = new T.Group(); h.position.set(0, .5, .25); k = new Kit().pon('bola', c, [0, .06, .03], [.115, .11, .12]).pon('bola', cl, [0, .02, .14], [.06, .05, .08]).pon('bola', '#1d1311', [0, .045, .215], [.024, .019, .017]).pon('cap', '#c03a22', [0, -.055, .01], [.09, .01, .09]);
  for (const x of [-1, 1]) k.pon('bola', '#fff', [x * .05, .09, .12], [.026, .03, .016]).pon('bola', '#1d1311', [x * .05, .092, .134], [.015, .019, .008]).pon('bola', c2, [x * .115, .06, .0], [.032, .088, .055], [0, 0, x * .32]); h.add(k.malla(TELA)); g.add(h);
  const q = new T.Group(); q.position.set(0, .43, -.27); q.add(new Kit().pon('cap', c, [0, .09, -.05], [.026, .16, .026], [-.5, 0, 0]).malla(TELA)); g.add(q);
  g.userData.paso = t => { q.rotation.z = Math.sin(t * 11) * .55; h.rotation.y = Math.sin(t * .7) * .3; h.rotation.x = Math.sin(t * 1.3) * .07; g.children[0].scale.y = 1 + Math.sin(t * 3) * .008; }; return g;
}
