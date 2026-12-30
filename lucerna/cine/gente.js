/* Lucerna · cine: personajes. Muñecos animados vestidos a la romana, con párpados, cejas y boca que se mueven al hablar, y el perro Ferōx. */
import * as T from './three.module.min.js';
import {Kit, P as PZ} from './kit.js';
const PIEL = new T.MeshStandardMaterial({vertexColors: true, roughness: .62}), TELA = new T.MeshStandardMaterial({vertexColors: true, roughness: .9, side: T.DoubleSide}), METAL = new T.MeshStandardMaterial({vertexColors: true, roughness: .38, metalness: .35});
/* piel, pelo, corte, túnica, largo de la falda (de la cintura al ruedo), cinto, franjas (clāvī), toga o manto, etc. */
const VIR = {falda: .5, corte: 'corto', pie: '#7a4b2a', cinto: '#7a4b2a'}, FEM = {falda: .79, corte: 'mono', pie: '#a8703f', largo: 1};
export const ROL = {
  L: {...VIR, piel: '#c98a5c', pelo: '#2c1a14', ropa: '#e9b04a', clavi: '#a3301f', alto: 1.04, sombra: 1},
  Lt: {...VIR, piel: '#c98a5c', pelo: '#2c1a14', ropa: '#fff3dc', toga: '#fbf1dc', toga2: '#e8d9ba', falda: .74, alto: 1.04, sombra: 1},
  Lv: {...VIR, piel: '#c98a5c', pelo: '#8d857e', ropa: '#d99a3e', clavi: '#a3301f', alto: 1.03, sombra: 1},
  F: {...FEM, piel: '#e0a67c', pelo: '#5a2f1c', ropa: '#d8475f', palla: '#ffd27a', cinto: '#ffd27a', alto: .99, aretes: 1},
  T: {...VIR, falda: .46, piel: '#d99a6c', pelo: '#4a2a1a', ropa: '#4aa36a', clavi: '#f6ecd6', alto: .82, bulla: 1},
  Tm: {...VIR, piel: '#d99a6c', pelo: '#4a2a1a', ropa: '#4aa36a', clavi: '#f6ecd6', alto: .98},
  Tt: {...VIR, piel: '#d99a6c', pelo: '#4a2a1a', ropa: '#fff3dc', toga: '#fdf6e6', toga2: '#e6dac0', falda: .74, alto: 1.01},
  U: {...FEM, falda: .72, piel: '#dba274', pelo: '#7a4424', corte: 'cola', ropa: '#3f9fc4', cinto: '#ffd27a', alto: .77, cinta: '#ff7f6b'},
  Um: {...FEM, piel: '#dba274', pelo: '#7a4424', corte: 'cola', ropa: '#3f9fc4', palla: '#ffe6ae', cinto: '#ffd27a', alto: .93, cinta: '#ff7f6b'},
  C: {...VIR, falda: .72, piel: '#cf9467', pelo: '#5d4a3c', corte: 'rizos', barba: 1, ropa: '#f3ead6', toga: '#3f7f8c', toga2: '#2f6673', alto: 1.05, largo: 1},
  A: {...FEM, piel: '#d9a582', pelo: '#ece6de', ropa: '#7a4a8f', velo: '#c9a3d6', palla: '#c9a3d6', cinto: '#e9b949', alto: .92, aretes: 1},
  Q: {...VIR, falda: .46, piel: '#e6b48c', pelo: '#b8622a', corte: 'rizos', ropa: '#e2703a', clavi: '#fff0d0', alto: .83, ancho: 1.12, bulla: 1},
  Qm: {...VIR, piel: '#e6b48c', pelo: '#b8622a', corte: 'rizos', ropa: '#e2703a', clavi: '#fff0d0', alto: .97, ancho: 1.12},
  M: {...VIR, piel: '#b97a50', pelo: '#241712', corte: 'rapado', ropa: '#b52a24', cinto: '#6b3f22', lorica: 1, manto: '#9c211d', alto: 1.1, sombra: 1, caligas: 1},
  O: {...VIR, falda: .74, piel: '#d9a07a', pelo: '#e4ddd2', corte: 'calvo', barba: 1, ropa: '#f6eeda', toga: '#8a5a9c', toga2: '#6f4480', alto: 1, largo: 1},
  S: {...FEM, falda: .74, piel: '#8f5636', pelo: '#1f1412', corte: 'afro', ropa: '#3f9a72', cinto: '#ffd27a', alto: .97, cinta: '#ffd23f', aretes: 1},
  H: {...VIR, falda: .76, piel: '#d39a70', pelo: '#5a3a26', corte: 'rizos', barba: 1, ropa: '#fff3e2', toga: '#8c2a6b', toga2: '#e9b949', alto: 1.09, corona: 1, largo: 1},
  E: {...FEM, piel: '#c98d62', pelo: '#2c1a14', ropa: '#2f8f86', palla: '#ff9d6b', cinto: '#ff9d6b', alto: 1, aretes: 1},
  G: {...VIR, falda: .6, piel: '#c08458', pelo: '#6b4a32', corte: 'corto', barba: 1, ropa: '#4a83b5', clavi: '#ffe6b0', alto: 1.04, ancho: 1.14},
  P: {...VIR, piel: '#7a4a30', pelo: '#1d1414', corte: 'afro', ropa: '#fff3dc', toga: '#fdf6e6', toga2: '#e6dac0', falda: .74, alto: 1.03},
  V: {...VIR, falda: .78, piel: '#a86b45', pelo: '#241712', corte: 'corto', barba: 1, ropa: '#e9dcc0', toga: '#7a5a3c', toga2: '#5f452d', alto: 1.06, largo: 1},
  K: {...FEM, piel: '#a87048', pelo: '#4a3a34', ropa: '#5a6f9c', velo: '#eef0f6', palla: '#eef0f6', cinto: '#9fb0d6', alto: .95},
  R: {...VIR, falda: .82, piel: '#e6b48c', pelo: '#8a4a26', corte: 'tonsura', ropa: '#fbf6ea', cinto: '#2a2630', escap: '#fffdf6', manto: '#2f2b38', alto: 1.01, largo: 1},
  X: {...VIR, falda: .82, piel: '#e0a884', pelo: '#4a3426', corte: 'tonsura', ropa: '#fbf6ea', cinto: '#2a2630', escap: '#fffdf6', manto: '#2f2b38', alto: 1.1, ancho: 1.24, largo: 1},
  D: {piel: '#d9a276', pelo: '#3a2a22', corte: 'corto', ropa: '#23406b', bajo: '#1c2a44', pie: '#20242c', alto: 1.05, detalle: '#ffd23f', mangas: 1, sombra: 1},
  Y: {piel: '#a9683f', pelo: '#1d1414', corte: 'rizos', ropa: '#ffc926', bajo: '#2f5fb3', pie: '#ffffff', alto: .98, detalle: '#1f55b5', detalle2: '#d9252a', mochila: 1},
  /* figuras sin texto propio */
  fur: {...VIR, piel: '#b97a50', pelo: '#241712', corte: 'corto', ropa: '#5d5468', alto: 1.02, barba: 1},
  nauta: {...VIR, falda: .42, piel: '#a86b45', pelo: '#5a3a26', corte: 'corto', barba: 1, ropa: '#e8e0cc', clavi: '#2f7fae', alto: 1.05, cinta: '#c8362b'},
  servus: {...VIR, falda: .44, piel: '#b97a50', pelo: '#3a2418', corte: 'corto', ropa: '#a8926b', alto: 1.02},
  miles: {...VIR, piel: '#cf9467', pelo: '#241712', corte: 'rapado', ropa: '#b52a24', cinto: '#6b3f22', lorica: 1, galea: 1, alto: 1.08, caligas: 1},
  sextus: {...VIR, falda: .5, piel: '#d9a582', pelo: '#a35628', corte: 'corto', ropa: '#fff6e6', alto: 1.05, ancho: 1.14},
  lanius: {...VIR, falda: .46, piel: '#d99a6c', pelo: '#2c1a14', corte: 'calvo', barba: 1, ropa: '#c9a878', escap: '#f3ead6', alto: 1.04, ancho: 1.2},
  mercator: {...VIR, falda: .74, piel: '#b97a50', pelo: '#241712', corte: 'rizos', barba: 1, ropa: '#e07a3a', toga: '#2f8f86', toga2: '#256f68', alto: 1, largo: 1, ancho: 1.1},
  dominus: {...VIR, falda: .74, piel: '#d9a582', pelo: '#ece6de', corte: 'calvo', ropa: '#fbf1dc', toga: '#7a4a8f', toga2: '#5f3770', alto: 1, persona: 'senex', largo: 1},
  actor: {...VIR, falda: .44, piel: '#d9a276', pelo: '#c8362b', corte: 'rizos', ropa: '#e8b13f', clavi: '#c8362b', alto: 1, persona: 'servus'},
  praeses: {...VIR, falda: .76, piel: '#d9a582', pelo: '#8d857e', corte: 'corto', ropa: '#fff3e2', toga: '#fdf6e6', toga2: '#a3301f', alto: 1.04, largo: 1},
  legatus: {...VIR, falda: .76, piel: '#c98a5c', pelo: '#4a2a1a', corte: 'corto', ropa: '#fff3e2', toga: '#f6e3b8', toga2: '#2f8f86', alto: 1.03, largo: 1},
  lictor: {...VIR, falda: .5, piel: '#c08458', pelo: '#3a2418', corte: 'corto', ropa: '#c8362b', alto: 1.06},
  Icarus: {...VIR, falda: .44, piel: '#e0a67c', pelo: '#c8892f', corte: 'rizos', ropa: '#fff0d0', alto: .86, alas: 1},
  Daedalus: {...VIR, falda: .5, piel: '#cf9467', pelo: '#cfc7bc', corte: 'corto', barba: 1, ropa: '#4a83b5', alto: 1.02, alas: 1},
  Cicero: {...VIR, piel: '#d9a582', pelo: '#a89f95', corte: 'corto', ropa: '#fff3e2', toga: '#fdf6e6', toga2: '#8c2a6b', falda: .76, alto: 1.03, largo: 1},
  Catilina: {...VIR, piel: '#c98a5c', pelo: '#1f1614', corte: 'corto', ropa: '#fff3e2', toga: '#e9dfca', toga2: '#a3301f', falda: .76, alto: 1.06, largo: 1, sombra: 1},
  Catullus: {...VIR, piel: '#d99a6c', pelo: '#3a2018', corte: 'rizos', ropa: '#4a83b5', toga: '#5f5a78', toga2: '#48435e', falda: .72, alto: 1.02, largo: 1},
  Aeneas: {...VIR, piel: '#cf9467', pelo: '#3a2418', corte: 'corto', barba: 1, ropa: '#c8362b', lorica: 1, manto: '#7a4a8f', alto: 1.08, caligas: 1},
  Hamilcar: {...VIR, piel: '#b97a50', pelo: '#241712', corte: 'rizos', barba: 1, ropa: '#7a4a8f', manto: '#e9b949', falda: .7, alto: 1.08, largo: 1},
  Hannibal: {...VIR, falda: .44, piel: '#b97a50', pelo: '#2c1a14', corte: 'rizos', ropa: '#e8b13f', clavi: '#7a4a8f', alto: .74},
  auriga: {...VIR, falda: .42, piel: '#c98a5c', pelo: '#241712', corte: 'corto', ropa: '#2f9a4a', cinto: '#7a4b2a', galea: 1, alto: 1},
  puer: {...VIR, falda: .44, piel: '#b97a50', pelo: '#2c1a14', corte: 'rizos', ropa: '#f0d79a', alto: .74},
  Albertus: {...VIR, falda: .82, piel: '#e6b48c', pelo: '#ece6de', corte: 'tonsura', ropa: '#fbf6ea', escap: '#fffdf6', manto: '#2f2b38', alto: 1, largo: 1}
};
const torso = (() => { const g = new T.LatheGeometry([[.001, 0], [.15, 0], [.168, .06], [.15, .2], [.172, .38], [.176, .47], [.13, .55], [.066, .59], [.058, .66], [.001, .66]].map(p => new T.Vector2(...p)), 22); g.tipo = 'torso'; return g; })();
/* falda con pliegues: de la cintura (y = 0) al ruedo (y = -1) */
const falda = (() => { const n = 48, m = 6, P = [], I = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, v = j / m, r = (.79 + .21 * Math.pow(v, .8)) * (1 + .045 * v * Math.sin(a * 12)); P.push(Math.cos(a) * r, -v, Math.sin(a) * r); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); g.tipo = 'falda'; return g; })();
/* manto que cae por la espalda */
const manto = (() => { const n = 26, m = 8, P = [], I = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const v = j / m, q = 1.12 + v * .12, a = -Math.PI / 2 + (i / n - .5) * 2 * q, r = (.86 + .3 * v) * (1 + .05 * v * Math.sin(i * 1.45)); P.push(Math.cos(a) * r, -v, Math.sin(a) * r - .12 * v); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); g.tipo = 'manto'; return g; })();
const casco = new T.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * .56);
const craneo = (() => { const g = new T.SphereGeometry(1, 32, 24), P = g.attributes.position; for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const t = Math.max(0, -y); x *= .192 * (1 - .16 * t * t); z = z * .188 * (1 - .06 * t) + .012 * t; P.setXYZ(i, x, y * (y < 0 ? .222 : .212), z); } g.computeVertexNormals(); g.tipo = 'craneo'; return g; })();
const sonrisa = new T.TorusGeometry(.058, .0095, 8, 18, Math.PI * .72);
const osc = (c, d) => new T.Color(c).offsetHSL(0, 0, d).getStyle(), grupo = (p, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
export function persona(id, rol) {
  const r = ROL[rol || id] || ROL.L, root = new T.Group(), cuerpo = new T.Group(), an = r.ancho || 1, roma = !!r.falda; root.add(cuerpo);
  const pel = grupo(cuerpo, 0, .8, 0), tr = grupo(pel, 0, 0, 0); let k = new Kit();
  /* tronco: túnica con cinto y franjas */
  k.pon(torso, r.ropa, [0, 0, 0], [1.02 * an, .9, .86 * an]);
  const rad = y => { const Q = [[0, .15], [.06, .168], [.2, .15], [.38, .172], [.47, .176], [.55, .13]]; let i = 0; while (i < 4 && y > Q[i + 1][0]) i++; const f = (y - Q[i][0]) / (Q[i + 1][0] - Q[i][0]); return Q[i][1] + f * (Q[i + 1][1] - Q[i][1]); };
  if (r.clavi) for (const s of [-1, 1]) for (let i = 0; i < 11; i++) { const y = .07 + i * .04, R = rad(y / .9), x = .082; k.pon('box', r.clavi, [s * x, y, Math.sqrt(R * R - x * x) * .86 * an - .002], [.028, .043, .014], [0, s * .42, 0]); }
  if (r.cinto) k.pon('cil', r.cinto, [0, .055, 0], [.174 * an, .045, .148 * an]).pon('bola', '#e9b949', [0, .055, .148 * an], [.026, .026, .012]);
  if (r.lorica) { for (let i = 0; i < 5; i++) { const y = .1 + i * .072, R = rad(y / .9) + .014; k.pon('cil', i % 2 ? '#aeb8c4' : '#c6cfd8', [0, y, 0], [R * 1.02, .066, R * .87]); } for (let i = 0; i < 3; i++) k.pon('bola', '#e0a83a', [0, .14 + i * .1, .155], [.018, .018, .01]); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.pon('bola', i % 2 ? '#aeb8c4' : '#c6cfd8', [s * (.125 + i * .028), .49 - i * .028, 0], [.075, .038, .1]); k.pon('dona', '#d8433a', [0, .545, .02], [.075, .075, .22], [Math.PI / 2 - .2, 0, 0]); }
  if (r.escap) k.pon('box', r.escap, [0, .27, .152 * an], [.17, .5, .016], [-.03, 0, 0]);
  let man = null; if (r.manto) { man = new Kit().pon(manto, r.manto, [0, 0, .005], [.2 * an, r.falda > .7 ? 1.2 : .95, .17 * an]).malla(TELA); man.position.y = .52; tr.add(man); if (r.escap) k.pon('dona', r.manto, [0, .525, -.01], [.125, .115, .32], [Math.PI / 2 - .25, 0, 0]); else k.pon('bola', '#e9b949', [.13, .5, .1], .026); }
  /* toga o palio: pliegues del hombro izquierdo a la cadera derecha */
  if (r.toga) { const c = r.toga, d = r.toga2; for (let i = 0; i < 5; i++) k.pon('dona', i === 4 ? d : i % 2 ? osc(c, -.035) : c, [.012, .31 - i * .036, 0], [.262 + (i === 2 ? .006 : 0), .176 * an, .2], [Math.PI / 2, -.78, 0]); k.pon('cap', c, [.122, .4, .115 * an], [.05, .2, .032], [-.12, 0, .12]).pon('cap', osc(c, -.035), [.13, .38, -.125], [.055, .3, .036], [.1, 0, .1]); }
  if (r.palla) for (let i = 0; i < 3; i++) k.pon('dona', i % 2 ? osc(r.palla, -.05) : r.palla, [.006, .325 - i * .036, 0], [.25, .168, .17], [Math.PI / 2, -.74, 0]);
  if (r.detalle) k.pon('cil', r.detalle, [0, .25, 0], [.169, .05, .143]); if (r.detalle2) k.pon('cil', r.detalle2, [0, .2, 0], [.166, .04, .141]);
  if (r.bulla) k.pon('bola', '#e9b949', [0, .36, .152], [.026, .03, .014]);
  if (r.aretes) k.pon('dona', '#e9b949', [0, .525, .01], [.082, .07, .1], [Math.PI / 2 - .3, 0, 0]);
  if (r.mochila) for (const s of [-1, 1]) k.pon('cap', '#c8362b', [s * .1, .33, .125], [.018, .13, .018], [.05, 0, 0]);
  tr.add(k.malla(r.lorica ? METAL : TELA)); let moch = null; if (r.mochila) { moch = new Kit().pon('cap', '#c8362b', [0, .3, -.2], [.15, .14, .1]).malla(TELA); tr.add(moch); }
  k = new Kit().pon('cil', r.piel, [0, .6, 0], [.05, .16, .042]); tr.add(k.malla(PIEL));
  if (r.alas) for (const s of [-1, 1]) { const g = grupo(tr, s * .06, .42, -.17); const q = new Kit(); q.pon('cap', '#c98a4a', [s * .3, .06, 0], [.02, .56, .02], [0, 0, s * -1.37]); for (let i = 0; i < 13; i++) q.pon('hoja', i % 3 ? '#fffaf0' : '#ffe2a8', [s * (.08 + i * .058), -.13 - Math.sin(i / 12 * 2.6) * .14 + i * .011, -.01 - (i % 2) * .008], [.042, .19 + Math.sin(i / 12 * 2.8) * .14, .008], [0, 0, s * (.04 + i * .045)]); g.add(q.malla(TELA)); g.userData.s = s; (root.userData.alas = root.userData.alas || []).push(g); }
  const falde = roma ? new Kit().pon(falda, r.toga && r.falda > .7 ? r.toga === '#fbf1dc' || r.toga === '#fdf6e6' ? r.toga : r.ropa : r.ropa, [0, .06, 0], [(r.largo ? .225 : .215) * an, r.falda, (r.largo ? .195 : .185) * an]) : new Kit().pon('cap', r.bajo, [0, -.01, 0], [.155, .07, .13]);
  if (roma && (r.largo || r.toga)) { const B = r.toga2 || osc(r.ropa, -.12), h = r.falda; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; falde.pon('box', B, [Math.cos(a) * .224 * an, .075 - h, Math.sin(a) * .194 * an], [.056, .035, .012], [0, Math.PI / 2 - a, 0]); } }
  if (r.lorica) for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; falde.pon('box', '#7a4526', [Math.cos(a) * .2, -.13, Math.sin(a) * .172], [.05, .24, .014], [0, Math.PI / 2 - a, 0]).pon('bola', '#e9b949', [Math.cos(a) * .206, -.22, Math.sin(a) * .178], .012); }
  if (r.escap && roma) falde.pon('box', r.escap, [0, -.33, .192 * an], [.18, .66, .014], [-.05, 0, 0]);
  const fal = falde.malla(TELA); pel.add(fal);
  /* brazos: hombro, codo y muñeca, con mano de cuatro dedos y pulgar */
  const brazo = s => {
    const h = grupo(tr, s * .19, .455, 0), c = grupo(h, 0, -.25, 0), w = grupo(c, 0, -.2, 0), larga = r.mangas || r.escap, manga = r.ropa;
    k = new Kit().pon('cap', manga, [0, larga ? -.1 : -.07, 0], [.058, larga ? .13 : .07, .058]).pon('cap', larga ? manga : r.piel, [0, -.17, 0], [.042, .1, .042]); h.add(k.malla(TELA));
    k = new Kit().pon('cap', larga ? manga : r.piel, [0, -.1, 0], [larga ? .045 : .037, .13, larga ? .045 : .037]); if (r.aretes) k.pon('dona', '#e9b949', [0, -.17, 0], [.038, .038, .05], [Math.PI / 2, 0, 0]); c.add(k.malla(larga ? TELA : PIEL));
    k = new Kit().pon('bola', r.piel, [0, -.042, 0], [.043, .05, .021]).pon('cap', r.piel, [s * -.043, -.042, .006], [.0125, .03, .0125], [0, 0, s * -.55]);
    for (let i = 0; i < 4; i++) k.pon('cap', r.piel, [(i - 1.5) * .0205, -.093 + Math.abs(i - 1.4) * .005, -.004], [.0105, .032, .0105], [.16, 0, (i - 1.5) * .07]); w.add(k.malla(PIEL));
    return {h, c, w, s, p: new T.Vector3(), v: new T.Vector3(), f: new T.Vector3(), b: new T.Vector3(), o: new T.Vector3()};
  };
  const bi = brazo(1), bd = brazo(-1);
  /* piernas desnudas con sandalias; al sentarse, la túnica cubre los muslos */
  const pierna = s => {
    const h = grupo(pel, s * .085, -.02, 0), c = grupo(h, 0, -.37, 0), col = roma ? r.piel : r.bajo; k = new Kit().pon('cap', col, [0, -.18, 0], [roma ? .062 : .072, .25, roma ? .062 : .076]); h.add(k.malla(TELA));
    const mus = roma ? new Kit().pon('cap', r.ropa, [0, -.17, 0], [.082, .25, .08]).malla(TELA) : null; if (mus) { mus.visible = false; h.add(mus); }
    k = new Kit().pon('cap', col, [0, -.13, 0], [roma ? .05 : .06, .16, roma ? .052 : .062]); c.add(k.malla(TELA)); const cai = r.largo ? new Kit().pon('cap', r.ropa, [0, -.12, 0], [.084, .2, .072]).malla(TELA) : null; if (cai) { cai.visible = false; c.add(cai); }
    const p = grupo(c, 0, -.35, 0); if (roma) { k = new Kit().pon('cap', r.piel, [0, -.008, .045], [.046, .09, .038], [Math.PI / 2, 0, 0]).pon('box', r.pie, [0, -.048, .045], [.1, .022, .22]).pon('box', r.pie, [0, .004, .1], [.1, .05, .03], [.3, 0, 0]).pon('box', r.pie, [0, .02, .03], [.098, .05, .03], [.2, 0, 0]).pon('cil', r.pie, [0, .06, -.012], [.052, .024, .054]); if (r.caligas) for (const y of [.1, .14, .18]) k.pon('cil', r.pie, [0, y, -.002], [.054, .02, .056]); } else k = new Kit().pon('cap', r.pie, [0, -.005, .045], [.05, .09, .045], [Math.PI / 2, 0, 0]).pon('box', osc(r.pie, -.15), [0, -.048, .045], [.095, .02, .2]); p.add(k.malla(TELA)); return {h, c, p, mus, cai};
  };
  const pi = pierna(1), pd = pierna(-1), reg = roma ? new Kit().pon('cap', osc(r.ropa, -.03), [0, -.02, .17], [.1, .22, .052], [Math.PI / 2, 0, 0]).malla(TELA) : null; if (reg) { reg.visible = false; pel.add(reg); }
  /* cabeza */
  const cz = grupo(tr, 0, .64, 0), H = grupo(cz, 0, .185, .01); k = new Kit(); k.pon(craneo, r.piel, [0, 0, 0]);
  for (const s of [-1, 1]) k.pon('bola', r.piel, [s * .19, -.02, -.005], [.03, .046, .036]).pon('bola', new T.Color(r.piel).lerp(new T.Color('#ff5a5a'), .3).getStyle(), [s * .102, -.068, .148], [.034, .024, .016]);
  if (r.sombra) k.pon('bola', new T.Color(r.piel).lerp(new T.Color(r.pelo), .2).getStyle(), [0, -.115, .04], [.152, .108, .146]);
  k.pon('bola', osc(r.piel, -.03), [0, -.032, .192], [.024, .026, .028]); const cab = k.malla(PIEL); cab.receiveShadow = false; H.add(cab);
  k = new Kit(); const p = r.pelo, p2 = osc(p, .05), C = r.galea ? 'nada' : r.corte;
  const gorra = (e = 1) => k.pon(casco, p, [0, .012, -.016], [.206 * e, .222 * e, .206 * e], [-.42, 0, 0]);
  if (C === 'corto') { gorra(); for (let i = 0; i < 9; i++) k.pon('bola', i % 2 ? p : p2, [(i - 4) * .04, .17 - Math.abs(i - 4) * .012, .115 - Math.abs(i - 4) * .012], [.045, .04, .05], [.4, 0, (i - 4) * .12]); }
  if (C === 'mono') { gorra(1.02); k.pon('bola', p2, [0, .1, -.215], [.085, .08, .075]).pon('dona', '#e9b949', [0, .1, -.195], [.066, .066, .05]); for (let i = 0; i < 9; i++) { const a = (i - 4) / 4 * 1.25; k.pon('bola', i % 2 ? p : p2, [Math.sin(a) * .165, .155 - Math.abs(a) * .055, .02 + Math.cos(a) * .115], [.048, .05, .045]); } }
  if (C === 'cola') { gorra(1.02); for (let i = 0; i < 6; i++) k.pon('bola', i % 2 ? p : p2, [0, .1 - i * .07, -.22 - Math.sin(i * .8) * .03], [.056 - i * .005, .056, .054]); k.pon('bola', r.cinta || '#ff7f6b', [0, .13, -.21], [.045, .03, .04]); for (let i = 0; i < 6; i++) k.pon('bola', i % 2 ? p : p2, [(i - 2.5) * .05, .135, .135], [.036, .055, .03], [.4, 0, 0]); for (const s of [-1, 1]) k.pon('cap', p2, [s * .178, -.03, .06], [.02, .09, .022]); }
  if (C === 'afro') { gorra(1.03); for (let i = 0; i < 44; i++) { const y = 1 - i / 43 * 1.25, q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996, x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .35 && y < .62) continue; k.pon('roca', i % 3 ? p : p2, [x * .22, y * .225 + .045, z * .215 - .035], .072, [a, y, 0]); } }
  if (C === 'rizos') { gorra(1); for (let i = 0; i < 30; i++) { const y = 1 - i / 29 * .95, q = Math.sqrt(1 - y * y), a = i * 2.39996, x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .5 && y < .55) continue; k.pon('roca', i % 2 ? p : p2, [x * .2, y * .21 + .035, z * .195 - .02], .055, [a, 0, y]); } }
  if (C === 'rapado') k.pon(casco, p, [0, .008, -.012], [.196, .216, .195], [-.36, 0, 0]);
  if (C === 'calvo') for (let i = 0; i < 13; i++) { const a = Math.PI * (.02 + i / 12 * .96); k.pon('bola', i % 2 ? p : p2, [Math.cos(a) * .188, .0 + (i % 2) * .02, -Math.sin(a) * .176 - .01], [.045, .07, .045]); }
  if (C === 'tonsura') for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; k.pon('bola', i % 2 ? p : p2, [Math.cos(a) * .18, Math.sin(a) > .3 ? .1 : .05, Math.sin(a) * .172 - .008], [.042, Math.sin(a) > .3 ? .034 : .062, .042]); }
  if (r.barba) for (let i = 0; i < 15; i++) { const a = (i - 7) / 7 * 1.4; k.pon('bola', i % 2 ? p : p2, [Math.sin(a) * .15, -.137 + Math.abs(a) * .056, .035 + Math.cos(a) * .12], [.035, .046, .03]); }
  if (r.velo) { k.pon(casco, r.velo, [0, .02, -.02], [.226, .24, .226], [-.5, 0, 0]); for (let i = 0; i < 9; i++) { const a = Math.PI * (.06 + i / 8 * .88); k.pon('cap', i % 2 ? r.velo : osc(r.velo, -.04), [Math.cos(a) * .19, -.12, -Math.sin(a) * .17 - .01], [.045, .2, .04], [.1, 0, Math.cos(a) * -.12]); } }
  if (r.corona) for (let i = 0; i < 20; i++) { const a = -.9 + i / 19 * (Math.PI + 1.8); k.pon('hoja', i % 2 ? '#e9b949' : '#ffd976', [Math.cos(a) * .215, .1 + (i % 2) * .018, -Math.sin(a) * .21 - .005], [.014, .034, .042], [.5, -a, 0]); }
  if (r.cinta && C !== 'cola') k.pon('dona', r.cinta, [0, .085, -.005], [.212, .205, .22], [Math.PI / 2 - .32, 0, 0]);
  if (r.galea) { k.pon(casco, '#c6cfd8', [0, .02, -.01], [.225, .235, .222], [-.2, 0, 0]).pon('box', '#e0a83a', [0, .1, .19], [.3, .035, .06]).pon('box', '#aeb8c4', [0, -.06, -.2], [.3, .03, .12], [.5, 0, 0]); for (const s of [-1, 1]) k.pon('box', '#c6cfd8', [s * .198, -.07, .06], [.018, .18, .1], [0, 0, s * .12]); for (let i = 0; i < 15; i++) { const a = -.5 + i / 14 * 2.5; k.pon('box', i % 2 ? '#e2453a' : '#c8362b', [0, .03 + Math.sin(a) * .29, Math.cos(a) * .27 - .02], [.045, .12, .075], [Math.PI / 2 - a, 0, 0]); } }
  if (r.aretes) for (const s of [-1, 1]) k.pon('bola', '#e9b949', [s * .203, -.082, 0], .017);
  H.add(k.malla(TELA));
  /* máscara de comedia */
  const mask = r.persona; if (mask) { k = new Kit(); const c = mask === 'servus' ? '#e07a4a' : '#ead2ae'; k.pon('bola', c, [0, -.005, .075], [.2, .225, .15]); for (const s of [-1, 1]) k.pon('bola', '#2a1a18', [s * .074, .03, .205], [.034, .028, .02]).pon('cap', mask === 'servus' ? '#7a2a1a' : '#fffaf0', [s * .078, .095, .2], [.014, .06, .014], [0, 0, Math.PI / 2 + s * (mask === 'servus' ? -.3 : .4)]); k.pon('bola', mask === 'servus' ? '#c9603a' : '#d3b88f', [0, -.02, .225], [.036, .04, .04]).pon('dona', mask === 'servus' ? '#7a2a1a' : '#a8906a', [0, -.115, .19], [.075, .05, .1], [.15, 0, 0]).pon('bola', '#2a1a18', [0, -.115, .19], [.07, .045, .02]); if (mask !== 'servus') for (let i = 0; i < 7; i++) k.pon('cono', '#fffaf0', [(i - 3) * .04, -.21 + Math.abs(i - 3) * .012, .15], [.028, .14, .028], [Math.PI, 0, 0]); H.add(k.malla(TELA)); }
  /* cara que se mueve */
  const ojos = [-1, 1].map(s => { const g = grupo(H, s * .072, .012, .168); k = new Kit().pon('bola', '#ffffff', [0, 0, 0], [.033, .038, .02]); g.add(k.malla(PIEL, false)); const m = grupo(g, 0, 0, .012); k = new Kit().pon('bola', /^(U|Um|F|H)$/.test(rol || id) ? '#4a7a5a' : '#4a2a1a', [0, 0, 0], [.02, .023, .012]).pon('bola', '#120c0a', [0, 0, .005], [.011, .013, .01]).pon('bola', '#ffffff', [.007, .009, .012], .0052); m.add(k.malla(PIEL, false)); if (mask) g.visible = false; return {g, m}; });
  const cejas = [-1, 1].map(s => { const g = grupo(H, s * .074, .075, .177); k = new Kit().pon('cap', r.corte === 'rapado' ? '#241a18' : osc(p, -.04), [0, 0, 0], [.0085, .042, .0085], [0, 0, Math.PI / 2 + s * -.1]); g.add(k.malla(TELA, false)); g.userData.s = s; if (mask) g.visible = false; return g; });
  const boca = grupo(H, 0, -.112, .166); k = new Kit().pon(sonrisa, '#a43b44', [0, .034, 0], [1, .8, 1], [.12, 0, Math.PI * 1.14]); const ris = k.malla(PIEL, false); boca.add(ris); const pena = new Kit().pon(sonrisa, '#a43b44', [0, -.05, 0], [.8, .55, 1], [-.12, 0, Math.PI * .14]).malla(PIEL, false); pena.visible = false; boca.add(pena); if (mask) boca.visible = false;
  k = new Kit().pon('bola', '#5d1720', [0, 0, 0], [.041, .034, .012]).pon('bola', '#ff8c94', [0, -.015, .006], [.025, .014, .01]).pon('box', '#ffffff', [0, .021, .009], [.045, .011, .006]); const abre = k.malla(PIEL, false); boca.add(abre); abre.visible = false;
  root.scale.setScalar(r.alto);
  return {id, rol: rol || id, r, moch, man, fal, reg, alas: root.userData.alas, root, cuerpo, pel, tr, cz, H, bi, bd, pi, pd, ojos, cejas, abre, ris, pena, alto: r.alto, habla: 0, fase: (rol || id).charCodeAt(0) * 1.7, gesto: '', gt: 0, mira: null, sit: false, obj: null, amp: 0, gx: r.manto ? .27 : (r.toga ? .3 : r.palla ? .285 : .25) * an, gz: (r.toga ? .275 : r.palla ? .262 : r.escap ? .235 : .222) * an};
}
/* Lo que se lleva en la mano derecha */
const COSA = {
  lucerna: k => PZ.lucerna(k, 0, .045, .02, 0, .95, 1), liber: k => PZ.volumen(k, 0, .05, 0, 0, 1), tabula: k => k.pon('box', '#7a4b2a', [0, .05, 0], [.2, .015, .28], [.2, 0, 0]).pon('box', '#3a2a22', [0, .059, 0], [.17, .008, .24], [.2, 0, 0]), epistula: k => k.pon('box', '#f8ecc8', [0, .12, .03], [.2, .24, .006], [-.5, 0, 0]).pon('cil', '#eadcae', [0, .235, -.03], [.014, .21, .014], [0, 0, Math.PI / 2]).pon('cil', '#eadcae', [0, .01, .09], [.014, .21, .014], [0, 0, Math.PI / 2]),
  sporta: k => { k.pon('tubo', '#c9964f', [0, .1, 0], [.17, .17, .13], [Math.PI, 0, 0]).pon('dona', '#a8703f', [0, .185, 0], [.165, .125, .12], [Math.PI / 2, 0, 0]).pon('dona', '#a8703f', [0, .2, 0], [.14, .16, .06], [0, 0, 0]); for (let i = 0; i < 4; i++) PZ.lucerna(k, (i - 1.5) * .06, .17, (i % 2) * .05 - .02, i, .8); },
  poculum: k => k.pon('tubo', '#e9b949', [0, .08, 0], [.045, .08, .045], [Math.PI, 0, 0]).pon('cil', '#8c2a4a', [0, .118, 0], [.04, .006, .04]).pon('cil', '#e9b949', [0, .03, 0], [.03, .012, .03]), marsupium: k => k.pon('roca', '#a8703f', [0, .07, 0], [.06, .065, .055]).pon('cil', '#e9b949', [0, .13, 0], [.02, .02, .02]), cena: k => { k.pon('cil', '#e8c98a', [0, .04, 0], [.15, .016, .15]); for (let i = 0; i < 6; i++) k.pon('bola', ['#fff8ea', '#6d8f3f', '#e8a23c'][i % 3], [Math.cos(i) * .08, .065, Math.sin(i) * .08], .034); }
};
const V = (x, y, z) => new T.Vector3(x, y, z);
let SOMBRA = null;
function sombra() { if (SOMBRA) return SOMBRA; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, 'rgba(20,14,30,.62)'); q.addColorStop(.55, 'rgba(20,14,30,.3)'); q.addColorStop(1, 'rgba(20,14,30,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return SOMBRA = new T.CanvasTexture(c); }
/* Postura base: de pie, o sentado con el muslo sobre el asiento y la planta en el suelo. Con un objeto en la mano derecha si el papel lo pide.
   pl.apoyos: mesas y atriles cercanos {x, z, w, d, h, ry}; h es la altura de la tapa. Las manos descansan encima y nunca la cruzan. */
export function posar(o, m, pl = {}) {
  o.x0 = m.x; o.root.position.set(m.x, m.y || 0, m.z); o.root.rotation.y = m.ry || 0; o.sit = !!m.sit; o.ry = m.ry || 0; o.caja = o.sit ? BAJA : 0; o.cadera = !!m.cadera;
  o.cuerpo.position.y = o.caja; o.cara = V(m.x, (m.y || 0) + (1.6 + o.caja) * o.alto, m.z);
  for (const p of [o.pi, o.pd]) { p.h.rotation.x = o.sit ? -1.5 : 0; p.c.rotation.x = o.sit ? 1.5 : 0; }
  o.apoyos = (m.zona ? [] : pl.apoyos || []).filter(a => Math.hypot(a.x - m.x, a.z - m.z) < Math.hypot(a.w, a.d) / 2 + .7); o.mesa = m.apoya === 0 ? null : o.apoyos[0] || null;
  const g = new T.Mesh(new T.CircleGeometry(1, 24), new T.MeshBasicMaterial({map: sombra(), transparent: true, depthWrite: false, toneMapped: false})); g.rotation.x = -Math.PI / 2; g.scale.set(.3, o.sit ? .42 : .27, 1); g.position.set(0, .014, o.sit ? .2 : .03); g.renderOrder = 1; o.root.add(g);
  if (m.obj) { const k = new Kit(); COSA[m.obj](k); o.obj = new T.Group(); o.obj.add(k.malla(TELA)); o.cuerpo.add(o.obj); }
  if (o.fal && o.r.falda) o.fal.visible = !o.sit; if (o.reg) o.reg.visible = o.sit; if (o.man) o.man.scale.y = o.sit ? .4 : 1; for (const p of [o.pi, o.pd]) { if (p.mus) p.mus.visible = o.sit; if (p.cai) p.cai.visible = o.sit; }
  o.volat = m.volat || 0; o.dormit = m.dormit || 0; o.entra = m.entra || 0;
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
  const b = f % 3.7, cierra = b < .13 ? Math.abs(b - .065) / .065 : 1; const pena = o.gesto === 'triste' && o.gt > 0; o.ojos.forEach(e => { e.g.scale.y = o.dormit ? .1 : (.1 + .9 * cierra) * (pena ? .7 : 1); });
  /* mirar a quien habla */
  let yaw = 0, pit = 0; if (o.mira) { const dx = o.mira.x - o.root.position.x, dz = o.mira.z - o.root.position.z; yaw = Math.atan2(dx, dz) - o.ry; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); pit = -Math.atan2((o.mira.y || 1.6) - (1.6 + o.caja) * o.alto - o.root.position.y, Math.hypot(dx, dz)) * .7; }
  if (o.gesto === 'triste' && o.gt > 0) { pit = .34; yaw *= .4; } if (o.lee && o.obj) { pit = .3; yaw *= .3; } if (o.dormit) { pit = .42; yaw = 0; }
  yaw = Math.max(-1.15, Math.min(1.15, yaw)); o.tr.rotation.y = E(o.tr.rotation.y, yaw * (o.sit ? .12 : .2), k * .35);
  /* quien habla aparta la vista un instante al pensar, como en una charla de verdad */
  const piensa = H && f % 5.3 > 4.5 ? 1 : 0, dy = yaw + piensa * (o.fase % 2 > 1 ? .28 : -.28) * v;
  o.cz.rotation.y = E(o.cz.rotation.y, dy * .6 + (o.niega && H ? Math.sin(f * 8.5) * .13 * v * Math.max(0, 1 - (o.th - .2) / 1.3) : 0) + (H ? Math.sin(f * 2.1) * .06 * v : 0), k * .6); o.cz.rotation.x = E(o.cz.rotation.x, pit + (H ? Math.sin(f * 4.3) * .045 * v : Math.sin(f * 1.1) * .015) + (o.asiente < 0 && o.asiente > -.9 && !H ? Math.max(0, Math.sin(-o.asiente * 10.5)) * .11 * v : 0), k); if (o.asiente > -1) o.asiente -= dt; o.cz.rotation.z = E(o.cz.rotation.z, o.gesto === 'duda' ? .16 : Math.sin(f * .8) * .025, k);
  o.ojos.forEach(e => { e.m.position.x = E(e.m.position.x, Math.max(-.01, Math.min(.01, dy * .014 + Math.sin(Math.floor(f * 1.3) * 12.9) * .0022)), Math.min(1, dt * 16)); e.m.position.y = E(e.m.position.y, piensa * .007, k); });
  /* boca y cejas */
  /* los labios siguen las letras de la frase al paso del audio: m, b y p los cierran; a los abre; o y u los redondean */
  if (H) o.th = (o.th || 0) + dt; let ab = 0, an = 1; if (H && o.labios) { const q = o.voz ? o.voz() : null, x = q == null ? o.th * 13 : q * o.labios.length, L = o.labios[Math.min(o.labios.length - 1, Math.max(0, Math.floor(x)))]; if (x < o.labios.length) { ab = L[0]; an = L[1]; } }
  o.ab = E(o.ab || 0, ab, Math.min(1, dt * 26)); o.an = E(o.an || 1, an, Math.min(1, dt * 20)); o.abre.visible = o.ab > .07; o.pena.visible = pena && !o.abre.visible; o.ris.visible = !o.abre.visible && !pena; o.abre.scale.set(o.an, .2 + o.ab * .95, 1);
  o.cejas.forEach((c, i) => { c.position.y = E(c.position.y, .075 + (o.gesto === 'duda' || o.gesto === 'pide' ? (i ? .022 : .004) : o.gesto === 'alegre' ? .016 : 0) + (H ? Math.max(0, Math.sin(f * 2.3)) * .009 : 0), k); c.rotation.z = E(c.rotation.z, pena ? c.userData.s * -.35 : 0, k); });
  /* manos: cada gesto dice dónde va la mano; el codo y el hombro la siguen */
  o.gt -= dt; const kb = Math.min(1, dt * 6); o.tr.updateMatrix(); INV.makeTranslation(o.pel.position.x, 0, 0).multiply(o.tr.matrix).invert();
  for (const b of [o.bd, o.bi]) {
    meta(o, b, f, v); if (o.nueva) { b.p.copy(G.p); b.f.copy(G.f); b.b.copy(G.b); b.o.copy(G.o); } else {
      /* muelle amortiguado: la mano arranca y frena con suavidad, una un poco después de la otra */
      const w = b.s > 0 ? 9.5 : 8.2, n = Math.max(1, Math.ceil(dt / .02)), h = dt / n; for (let i = 0; i < n; i++) { D.subVectors(G.p, b.p).multiplyScalar(w * w).addScaledVector(b.v, -2 * w); b.v.addScaledVector(D, h); b.p.addScaledVector(b.v, h); }
      b.f.lerp(G.f, kb); b.b.lerp(G.b, kb); b.o.lerp(G.o, kb); }
    /* la mano rodea el cuerpo, nunca lo atraviesa */
    if (b.p.y > -.02 && b.p.y < .56) { const gx = o.gx, gz = o.gz, e = Math.hypot(b.p.x / gx, b.p.z / gz); if (e < 1 && e > .01) { b.p.x /= e; b.p.z /= e; } }
    for (const a of o.apoyos) sobre(o, a, b.p, .03 + Math.max(0, -b.f.y) * .1);
    alcanza(b);
  }
  if (o.obj) { const h = o.bd; o.obj.position.set(h.p.x, h.p.y + .8 + .012, h.p.z); }
  if (o.alas) { const q = Math.sin(t * (o.id === 'Icarus' ? 6.5 : 4.2)) * (calma ? .1 : .42); o.alas.forEach(g => { g.rotation.z = g.userData.s * (q + .1); g.rotation.y = g.userData.s * (.15 + q * .2); }); }
  if (o.volat) { o.root.position.y = o.volat + Math.sin(t * 1.4 + o.fase) * .16 * v; o.cuerpo.rotation.x = .5; o.pi.h.rotation.x = .25 + Math.sin(f * 2) * .12; o.pd.h.rotation.x = .3 - Math.sin(f * 2) * .12; o.pi.c.rotation.x = .3; o.pd.c.rotation.x = .25; }
  /* entra caminando a la escena */
  if (o.entra) { const D = o.entra, x = o.anda == null ? 1 : Math.max(0, o.anda), w = Math.sin(t * 8.4) * Math.min(1, x * 3) * .42; o.root.position.x = o.x0 + D * x; if (o.anda != null) o.anda -= dt / 2.4; if (x > 0 || o.anda == null) { const g = o.anda == null ? 0 : w; o.pi.h.rotation.x = -g; o.pd.h.rotation.x = g; o.pi.c.rotation.x = Math.max(0, g) * 1.1; o.pd.c.rotation.x = Math.max(0, -g) * 1.1; o.cuerpo.position.y = Math.abs(Math.cos(t * 8.4)) * .02 * Math.min(1, x * 3); o.root.rotation.y = E(o.ry, -Math.sign(D) * 1.35, Math.min(1, x * 5)); } else { o.entra = 0; o.root.rotation.y = o.ry; } }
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
  if (o.obj && !izq) { G.p.set(-.185, .235 + a * .006 + (g === 'da' ? .04 : 0), g === 'da' ? .375 : .3); G.f.set(.12, .1, 1); G.b.set(0, -1, 0); G.o.set(-.55, -.8, -.2); if (o.mesa) { G.p.y += .07; G.o.set(-1, -.1, -.2); } return; }
  if (o.dormit && !o.r.toga) { if (!o.mesa) { G.p.set(s * .1, .1, .25); G.f.set(s * -.22, -.12, 1); G.b.set(0, 1, 0); G.o.set(s * .8, -.35, -.6); return; } }
  if (o.volat) { G.p.set(s * .4, .3 + a * .03, .12); G.f.set(s, .1, .2); G.b.set(0, 1, 0); G.o.set(s * .3, -.9, -.3); return; }
  if (izq && g === 'triste') { G.p.set(.05, .35, o.gz + .03); G.f.set(-1, .3, .05); G.b.set(.1, .1, 1); G.o.set(.9, -.5, -.05); return; }
  if (izq && g === 'mira') { G.p.set(.25, .815, .24); G.f.set(-.72, .28, .5); G.b.set(0, .9, .3); G.o.set(1, -.25, 0); return; }
  if (izq && g === 'da') { G.p.set(.17, .27, .38); G.f.set(-.1, .15, 1); G.b.set(.2, -.95, 0); G.o.set(.6, -.75, -.2); if (o.mesa) { G.p.y += .07; G.o.set(1, -.1, -.2); } return; }
  if (izq && g === 'hola') { const q = Math.sin(f * 10); G.p.set(.37 + q * .025, .66, .1); G.f.set(q * .42, 1, .05); G.b.set(0, 0, -1); G.o.set(.8, -.7, 0); return; }
  if (g === 'yo') { if (izq) { G.p.set(.045, .33, o.gz + .014); G.f.set(-1, .22, .1); G.b.set(.1, .1, 1); G.o.set(.9, -.5, -.05); return; } }
  if (g === 'tu' && izq !== lat < 0) { G.p.set(s * .17, .27, .37); G.f.set(s * -.1, .12, 1); G.b.set(s * .3, -.9, 0); G.o.set(s * .6, -.8, -.1); if (o.mesa) G.p.y += .06; return; }
  if (g === 'pide') { G.p.set(s * .27, .25 + a * .012 * v, .3); G.f.set(s * .35, .15, .9); G.b.set(s * .25, -.95, 0); G.o.set(s * .55, -.75, -.3); if (o.mesa) { G.p.y += .08; G.o.set(s, -.1, -.2); } return; }
  if (izq && g === 'duda') { G.p.set(.075, .5, .235); G.f.set(-.45, .85, -.12); G.b.set(.3, .1, 1); G.o.set(.35, -.9, .1); return; }
  if (g === 'alegre') { G.p.set(s * .27, .44 + a * .03 * v, .27); G.f.set(s * .25, .95, .2); G.b.set(s * .2, .1, -1); G.o.set(s * .8, -.6, -.1); return; }
  /* al hablar: las dos manos, una sola, o la mano que marca cada idea */
  if (H && (o.est === 0 || (o.est === 1) === izq || (o.est === 2 && izq))) { const q = o.est === 2 ? Math.max(0, Math.sin(f * 4.2)) * .05 : 0; G.p.set(s * (.2 + c * .02 * v), .27 + a * .035 * v - q, .28 + c * .03 * v); G.f.set(s * -.12 + c * .12 * v, .5 + a * .2 * v, .8); G.b.set(s * .75, -.5, .3); G.o.set(s * .65, -.6, -.4); if (o.mesa) { G.p.y += .07; G.o.set(s, -.05, -.25); } return; }
  if (o.mesa) { G.p.set(s * .15, .2, .275); sobre(o, o.mesa, G.p, .046, 1); G.p.y += Math.max(0, Math.sin(f * .9 + s) - .93) * .12; G.f.set(s * -.5, -.24, .85); G.b.set(0, 1, 0); G.o.set(s, .05, -.3); return; }
  if (o.sit && (o.r.toga || o.r.palla)) { G.p.set(s * .135, .138, .3); G.f.set(s * -.2, -.1, 1); G.b.set(0, 1, 0); G.o.set(s * 1.1, -.1, -.35); return; }
  if (o.sit) { G.p.set(s * .1, .1, .25); G.f.set(s * -.22, -.12, 1); G.b.set(0, 1, 0); G.o.set(s * .8, -.35, -.6); return; }
  if (o.cadera && izq) { G.p.set(.205, .06, .07); G.f.set(-.45, -.35, .75); G.b.set(.75, .35, .45); G.o.set(1, .1, -.75); return; }
  G.p.set(s * ((o.gx + .014) + Math.sin(f * .55) * .004), .055, .035 + Math.sin(f * .9 + s) * .006); G.f.set(s * -.06, -1, .12); G.b.set(s, 0, .1); G.o.set(s * .35, 0, -1);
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

/* El gesto acompaña el sentido de la frase latina */
export const llano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const re = s => new RegExp('(^|[^a-z])(' + s + ')', 'i');
const HOLA = re('salve|valete?(?![a-z])|ave(?![a-z])|salutat'), YO = re('ego(?![a-z])|mihi(?![a-z])|me(?![a-z])|meus|mea(?![a-z])|meae|nos(?![a-z])'), TU = re('tu(?![a-z])|tibi|te(?![a-z])|vos(?![a-z])|tuus|tua(?![a-z])|cur dormis|surge|sede|da(?![a-z])|nari?ra'), NO = re('non(?![a-z])|minime|noli|numquam|nihil|nemo'), PENA = re('trist|fle[bt]|flet|lacrim|mortu|timeo|timent|aegrot|amisera');
const gestoDe = (t, i) => HOLA.test(t) ? 'hola' : PENA.test(t) ? 'triste' : /\?\s*$/.test(t) ? (i % 3 === 0 ? 'duda' : TU.test(t) && i % 3 === 1 ? 'tu' : 'pide') : /^(ego|mihi|mea|meus|lucernae meae)/.test(t) || (YO.test(t) && i % 2) ? 'yo' : /!/.test(t) ? 'alegre' : TU.test(t) ? 'tu' : '';
/* Lo que hacen los personajes cuando habla el narrador */
const gestoN = t => PENA.test(t) ? 'triste' : re('salut|venit|venerunt|veniunt|intra|redi|accurr').test(t) ? 'hola' : re('rid|ris|laet|plaud|clama|vincit|vici|optim|delect|gaud').test(t) ? 'alegre' : re('dat(?![a-z])|dedit|donat?|pon|porta|vend|apport|accendit|fecit|emi|emun').test(t) ? 'da' : re('quaer|vid|spect|exspect|ecce|audi').test(t) ? 'mira' : re('cogit|rog|numer|leg|scri|interrog').test(t) ? 'duda' : '';
const LETRA = {a: [.95, 1], e: [.55, 1.12], i: [.42, 1.16], o: [.8, .72], u: [.45, .6], y: [.35, .8], m: [0, 1], b: [0, 1], p: [0, 1], f: [.1, 1], v: [.3, .62], ' ': [.16, 1]};
/* una vocal larga (ā, ē…) mantiene la boca abierta el doble */
const labios = t => [...t.normalize('NFC').toLowerCase()].flatMap(c => { if (/[,.?!:;«»…]/.test(c)) return [[0, 1], [0, 1], [0, 1]]; const b = c.normalize('NFD'), l = LETRA[b[0]] || [.27, 1.03]; return b.length > 1 ? [l, l] : [l]; });
/* A quién nombra la frase: el primero que esté en escena */
const NOMBRE = {L: 'luci|pater(?![a-z])|patrem|patri|figul', F: 'flavi|mater(?![a-z])|matrem', T: 'tit(us|um|i|o|e)(?![a-z])|puer(?![a-z])|fili', U: 'tulli|puella', C: 'nici|paedagog', A: 'pomponi|avia', Q: 'quint', M: 'marc[iou]', O: 'orbili|magister', S: 'syra', H: 'hadrian|imperator', E: 'caecili', G: 'gai', P: 'publi', V: 'augustin', K: 'monnic', R: 'reginald', X: 'thoma', D: 'custos', canis: 'ferox|feroc|canis|canem', fur: 'fur(?![a-z])|furem', nauta: 'nauta', servus: 'serv(us|um)', miles: 'milit', sextus: 'sext', lanius: 'lani', mercator: 'mercator', dominus: 'dominus', actor: 'actor|servus callid', praeses: 'praeses', lictor: 'lictor', Icarus: 'icar', Daedalus: 'daedal', puer: 'vocem puer', Albertus: 'albert', lupus: 'lup[uio]', agnus: 'agn[uio]', Cicero: 'cicer', Catilina: 'catilin', Catullus: 'catull', Aeneas: 'aene', Hamilcar: 'hamilcar|pater', Hannibal: 'puer|hannibal', auriga: 'prasin|quadrig|septem', legatus: 'legat', Y: 'discipul|(^|[^a-z])tu(?![a-z])'};
export const foco = (t, ids) => { const s = llano(t); let m = null, p = 1e9; for (const k of ids) if (NOMBRE[k]) { const q = s.search(re(NOMBRE[k])); if (q >= 0 && q < p) { p = q; m = k; } } return m; };
/* Quién habla, a quién mira cada uno y con qué gesto acompaña la frase i. R son los que están en el lugar de esa frase */
export function actuar(R, S, i, voz, f) {
  const [q, la] = S[i], ids = Object.keys(R), llan = llano(la), o = R[q], prev = i ? S[i - 1][0] : '';
  for (const k in R) { const x = R[k]; x.habla = 0; x.gesto = ''; x.gt = 0; x.mira = null; x.lee = 0; x.niega = 0; }
  if (!o) { /* narra una voz en off: actúa la persona nombrada */
    const c = R[f] || null; for (const k in R) if (c && R[k] !== c) R[k].mira = c.cara; if (!c) return; if (c.perro) { c.ladra = re('latra').test(llan) ? 1 : 0; c.corre = re('curr|fugi').test(llan) ? 1 : 0; for (const k in R) if (!R[k].perro) { R[k].gesto = ids.indexOf(k) % 2 ? 'mira' : re('ama|rid|invenit|desider').test(llan) ? 'alegre' : ''; R[k].gt = 2.2; } return; }
    const otro = ids.find(k => k !== f && !R[k].perro); if (otro) c.mira = R[otro].cara; c.gesto = gestoN(llan); c.gt = 2.6; c.lee = re('leg|scrip|scrib|epistul').test(llan) ? 1 : 0; if (/rident|riserunt|plaudunt|rogant|clamant/.test(llan)) for (const k in R) if (!R[k].perro) { R[k].gesto = 'alegre'; R[k].gt = 1.6 + ids.indexOf(k) * .25; } return;
  }
  for (const k in R) if (k !== q) R[k].mira = o.cara; const nom = foco(la, ids.filter(k => k !== q)), oye = R[nom] || (prev !== q && R[prev]) || ids.map(k => R[k]).find(x => x !== o && !x.perro); if (oye) o.mira = oye.cara;
  /* quien escucha asiente de vez en cuando */
  for (const k in R) if (k !== q) { R[k].asiente = (i * 5 + k.charCodeAt(0)) % 3 ? .9 + (k.charCodeAt(0) % 5) * .25 : 0; R[k].ladra = 0; R[k].corre = 0; }
  const g = gestoDe(llan, i); o.gesto = g; o.gt = {hola: 1.7, duda: 2.2, yo: 1.5, tu: 1.7, pide: 2.4, triste: 3.4}[g] || 1.1; o.labios = labios(la); o.th = 0; o.voz = voz || null; o.niega = NO.test(llan); o.habla = 1; o.est = (i * 7 + la.length) % 3;
}

/* ---------- Ferōx ---------- */
export function perro(tipo = 'canis') {
  const root = new T.Group(), cuerpo = grupo(root, 0, 0, 0), [c, d, b] = {canis: ['#c98f4e', '#a8703a', '#fff0d6'], lupus: ['#7d8088', '#565a64', '#d9d6cf'], agnus: ['#fffaf0', '#efe6d6', '#f3cfae']}[tipo]; let k = new Kit();
  k.pon('cap', c, [0, .37, 0], [.118, .28, .125], [Math.PI / 2, 0, 0]).pon('bola', b, [0, .34, .19], [.1, .12, .1]).pon('bola', d, [0, .43, -.06], [.1, .08, .17]).pon('cap', c, [0, .47, .23], [.075, .12, .08], [.6, 0, 0]); if (tipo === 'canis') k.pon('dona', '#c8362b', [0, .5, .245], [.083, .083, .14], [Math.PI / 2 + .6, 0, 0]).pon('bola', '#e9b949', [0, .44, .31], .022); if (tipo === 'agnus') for (let i = 0; i < 40; i++) { const a = i * 2.4, y = i / 39 * 2 - 1, q = Math.sqrt(1 - y * y); k.pon('roca', i % 3 ? c : d, [Math.cos(a) * q * .14, .38 + Math.sin(a) * q * .13, y * .25], .07); } cuerpo.add(k.malla(TELA));
  const pata = (x, z) => { const h = grupo(cuerpo, x, .32, z); h.add(new Kit().pon('cap', c, [0, -.13, 0], [.036, .2, .04]).pon('cap', b, [0, -.285, .02], [.034, .035, .034], [Math.PI / 2, 0, 0]).malla(TELA)); return h; }, patas = [pata(.075, .16), pata(-.075, .16), pata(.075, -.16), pata(-.075, -.16)];
  const col = grupo(cuerpo, 0, .45, -.24); col.add(new Kit().pon('cap', c, [0, .1, -.04], [.026, .18, .026], [-.5, 0, 0]).pon('bola', b, [0, .2, -.1], .034).malla(TELA));
  const cz = grupo(cuerpo, 0, .58, .28); k = new Kit().pon('bola', c, [0, .03, .02], [.115, .108, .115]).pon('cap', b, [0, -.008, .12], [.05, .07, .044], [Math.PI / 2, 0, 0]).pon('bola', '#231815', [0, .025, .196], [.026, .02, .02]).pon('bola', b, [0, .075, .098], [.024, .05, .03]); for (const s of [-1, 1]) k.pon('bola', '#ffffff', [s * .048, .052, .106], [.021, .024, .014]).pon('bola', '#231815', [s * .048, .05, .117], [.014, .017, .01]).pon('bola', '#ffffff', [s * .043, .057, .126], .004); cz.add(k.malla(TELA));
  const orejas = [-1, 1].map(s => { const g = grupo(cz, s * .092, .09, 0); g.add(new Kit().pon('bola', d, [s * .018, -.06, .01], [.026, .078, .046], [0, 0, s * .3]).malla(TELA)); return g; });
  const quij = grupo(cz, 0, -.03, .06); quij.add(new Kit().pon('cap', b, [0, -.014, .055], [.034, .05, .015], [Math.PI / 2, 0, 0]).pon('bola', '#ff7f8c', [0, -.004, .08], [.022, .008, .045]).malla(TELA));
  root.scale.setScalar({canis: 1.05, lupus: 1.35, agnus: .85}[tipo]); return {id: tipo, perro: 1, root, cuerpo, patas, col, cz, orejas, quij, alto: 1, habla: 0, fase: 2.3, gt: 0, cara: null, mira: null};
}
export function posarPerro(o, m) {
  o.root.position.set(m.x, m.y || 0, m.z); o.root.rotation.y = o.ry = m.ry || 0; o.pose = m.pose || ''; o.cara = V(m.x + Math.sin(o.ry) * .3, (m.y || 0) + (o.pose === 'dormit' ? .3 : .55), m.z + Math.cos(o.ry) * .3);
  const g = new T.Mesh(new T.CircleGeometry(1, 24), new T.MeshBasicMaterial({map: sombra(), transparent: true, depthWrite: false, toneMapped: false})); g.rotation.x = -Math.PI / 2; g.scale.set(.2, .4, 1); g.position.set(0, .014, .02); g.renderOrder = 1; o.root.add(g);
}
export function moverPerro(o, t, dt, calma) {
  const v = calma ? .3 : 1, k = Math.min(1, dt * 7), s = o.pose === 'sede', q = o.pose === 'dormit';
  o.col.rotation.z = Math.sin(t * (o.corre ? 16 : q ? 1 : 9)) * (q ? .1 : .5) * v; o.cuerpo.rotation.x = s ? -.5 : 0; o.cuerpo.position.set(0, q ? -.22 : s ? -.075 : o.corre ? Math.abs(Math.sin(t * 9)) * .07 * v : 0, s ? -.02 : 0);
  o.patas.forEach((p, i) => { p.rotation.x = q ? (i < 2 ? -1.45 : 1.4) : s ? (i < 2 ? .5 : -.95) : o.corre ? Math.sin(t * 15 + (i % 3 ? 0 : Math.PI)) * .75 * v : Math.sin(t * .7 + i) * .02; });
  let yaw = 0; if (o.mira) { yaw = Math.atan2(o.mira.x - o.root.position.x, o.mira.z - o.root.position.z) - o.ry; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); }
  const l = o.ladra ? Math.max(0, Math.sin(t * 11)) * (Math.sin(t * 2.2) > -.3 ? 1 : 0) : 0; o.cz.rotation.y = E(o.cz.rotation.y, q ? .3 : Math.max(-1, Math.min(1, yaw)) * .8, k); o.cz.rotation.x = E(o.cz.rotation.x, (s ? .5 : 0) + (q ? .5 : o.mira && o.mira.y > 1 ? -.35 : 0) - l * .25, k); o.cz.rotation.z = E(o.cz.rotation.z, o.ladra || q ? 0 : Math.sin(t * .45) > .5 ? .28 : 0, k * .5); o.quij.rotation.x = q ? 0 : .12 + l * .55 + Math.abs(Math.sin(t * 5)) * .05 * v; o.orejas.forEach((g, i) => { g.rotation.z = Math.sin(t * 9 + i) * (o.corre || l ? .3 : .02); });
}
