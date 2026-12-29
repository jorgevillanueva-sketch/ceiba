/* Saray · cine: personajes. Muñecos de proporciones cálidas, con párpados, cejas y boca que se mueven al hablar. */
import * as T from './three.module.min.js';
import {Kit, geo} from './kit.js';
const PIEL = new T.MeshStandardMaterial({vertexColors: true, roughness: .62}), TELA = new T.MeshStandardMaterial({vertexColors: true, roughness: .9});
/* piel, pelo, corte, camisa, pantalón, zapatos, extras */
export const ROL = {
  V: {piel: '#d99a6c', pelo: '#3a2018', corte: 'largo', ropa: '#ff4d7d', bajo: '#2f5fb3', pie: '#ffffff', alto: .97, detalle: '#ffd23f'},
  A: {piel: '#7a4a30', pelo: '#1d1414', corte: 'afro', ropa: '#ffb400', bajo: '#1b8f6a', pie: '#ff5d3a', alto: .98, detalle: '#e23b3b'},
  T: {piel: '#dba274', pelo: '#2c1a14', corte: 'corto', ropa: '#1fa3e0', bajo: '#46525e', pie: '#ffcf33', alto: .84, detalle: '#ffffff'},
  M: {piel: '#cf9064', pelo: '#4a2c20', corte: 'mono', ropa: '#12a18c', bajo: '#7a3b69', pie: '#5a3a2a', alto: 1, detalle: '#ffe08a'},
  S: {piel: '#f2c4a0', pelo: '#c8792f', corte: 'corto', ropa: '#e2553a', bajo: '#59708a', pie: '#7b4a2a', alto: 1.08, detalle: '#fff2d6', mochila: 1},
  F: {piel: '#b97a50', pelo: '#8c8580', corte: 'corto', ropa: '#fff3d9', bajo: '#5b4a3a', pie: '#3a2a20', alto: 1.02, sombrero: 1, bigote: 1, detalle: '#c4562f'},
  G: {piel: '#c08458', pelo: '#e9e4dc', corte: 'corto', ropa: '#f3f0e6', bajo: '#46525e', pie: '#4a3226', alto: 1.02, sombrero: 1, bigote: 1, detalle: '#1b8f6a', poncho: 1},
  K: {piel: '#c98d62', pelo: '#20161c', corte: 'cola', ropa: '#7c4fe0', bajo: '#2d3a55', pie: '#ffffff', alto: .99, detalle: '#5fe0c8'},
  O: {piel: '#5f3a28', pelo: '#1a1414', corte: 'rapado', ropa: '#2f6f5b', bajo: '#3b3f4d', pie: '#2a1d18', alto: 1.1, gafas: 1, barba: 1, detalle: '#ffc83d'},
  D: {piel: '#e6b48c', pelo: '#5a3522', corte: 'rizos', ropa: '#0f8aa8', bajo: '#394150', pie: '#ffffff', alto: 1.07, detalle: '#ffb02e', gafas: 1},
  R: {piel: '#d69f78', pelo: '#6b2f24', corte: 'melena', ropa: '#c2306e', bajo: '#2c2f45', pie: '#1d1d2a', alto: 1.01, gafas: 1, detalle: '#ffffff', saco: '#2f3654'},
  N: {piel: '#d99a6c', pelo: '#3a2018', corte: 'melena', ropa: '#0b7a4b', bajo: '#2f5fb3', pie: '#ffffff', alto: 1, detalle: '#ffc83d'}
};
const torso = (() => { const g = new T.LatheGeometry([[.001, 0], [.15, 0], [.168, .06], [.15, .2], [.172, .38], [.176, .47], [.13, .55], [.066, .59], [.058, .66], [.001, .66]].map(p => new T.Vector2(...p)), 22); return g; })();
const casco = new T.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * .56);
const diadema = new T.TorusGeometry(1, .07, 8, 24, Math.PI);
const craneo = (() => { const g = new T.SphereGeometry(1, 32, 24), P = g.attributes.position; for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const t = Math.max(0, -y); x *= .192 * (1 - .16 * t * t); z = z * .188 * (1 - .06 * t) + .012 * t; P.setXYZ(i, x, y * (y < 0 ? .222 : .212), z); } g.computeVertexNormals(); return g; })();
const sonrisa = new T.TorusGeometry(.058, .0095, 8, 18, Math.PI * .72);
export function persona(id) {
  const r = ROL[id] || ROL.N, root = new T.Group(), cuerpo = new T.Group(); root.add(cuerpo);
  const grupo = (p, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
  const osc = (c, d) => new T.Color(c).offsetHSL(0, 0, d).getStyle();
  /* tronco */
  const pel = grupo(cuerpo, 0, .8, 0), tr = grupo(pel, 0, 0, 0); let k = new Kit();
  k.pon(torso, r.saco || r.ropa, [0, 0, 0], [1.02, .9, .86]).pon('cap', r.bajo, [0, -.01, 0], [.155, .07, .13], [0, 0, 0]);
  if (r.saco) k.pon('box', r.ropa, [0, .33, .118], [.1, .34, .07], [.02, 0, 0]);
  if (r.poncho) k.pon('cono', '#efe6cf', [0, .36, 0], [.33, .5, .26]).pon('cono', r.detalle, [0, .2, 0], [.335, .16, .265]);
  else if (r.corte !== 'rapado') k.pon('box', r.detalle, [0, .27, .135], [.22, .035, .06]);
  if (r.mochila) for (const s of [-1, 1]) k.pon('cap', '#2c5a4a', [s * .1, .33, .125], [.018, .13, .018], [.05, 0, 0]);
  if (r.mochila) k.pon('cap', '#2c5a4a', [0, .3, -.2], [.15, .14, .1]);
  tr.add(k.malla(TELA)); k = new Kit().pon('cil', r.piel, [0, .57, 0], [.056, .14, .056]); tr.add(k.malla(PIEL));
  /* brazos */
  const brazo = s => {
    const h = grupo(tr, s * .19, .455, 0), c = grupo(h, 0, -.25, 0), manga = r.saco || r.ropa;
    k = new Kit().pon('cap', manga, [0, -.1, 0], [.056, .13, .056]).pon('cap', r.piel, [0, -.2, 0], [.04, .06, .04]); h.add(k.malla(TELA));
    k = new Kit().pon('cap', r.saco ? r.saco : r.piel, [0, -.1, 0], [.038, .15, .038]).pon('bola', r.piel, [0, -.235, .005], [.045, .058, .036]).pon('cap', r.piel, [s * -.036, -.215, .02], [.013, .028, .013], [0, 0, s * .5]); c.add(k.malla(PIEL));
    h.rotation.z = s * .12; return {h, c, s};
  };
  const bi = brazo(1), bd = brazo(-1);
  /* piernas */
  const pierna = s => { const h = grupo(pel, s * .085, -.02, 0), c = grupo(h, 0, -.37, 0); k = new Kit().pon('cap', r.bajo, [0, -.18, 0], [.072, .25, .076]); h.add(k.malla(TELA)); k = new Kit().pon('cap', r.bajo, [0, -.15, 0], [.06, .2, .062]).pon('cap', r.pie, [0, -.355, .045], [.05, .09, .045], [Math.PI / 2, 0, 0]).pon('box', osc(r.pie, -.15), [0, -.398, .045], [.095, .02, .2]); c.add(k.malla(TELA)); return {h, c}; };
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
  if (r.corte === 'rapado') k.pon(casco, p, [0, .008, -.012], [.196, .216, .195], [-.36, 0, 0]);
  if (r.barba) for (let i = 0; i < 13; i++) { const a = (i - 6) / 6 * 1.35; k.pon('bola', p, [Math.sin(a) * .148, -.135 + Math.abs(a) * .055, .035 + Math.cos(a) * .118], [.036, .046, .03]); }
  if (r.bigote) for (const s of [-1, 1]) k.pon('cap', p, [s * .036, -.078, .183], [.014, .038, .013], [0, 0, s * 1.25]);
  if (r.sombrero) k.pon('cil', '#f7edd2', [0, .13, -.01], [.34, .018, .32], [-.07, 0, 0]).pon('tubo', '#f7edd2', [0, .22, -.015], [.185, .18, .185], [-.07, 0, 0]).pon('cil', '#26201c', [0, .16, -.012], [.183, .045, .183], [-.07, 0, 0]);
  if (r.gafas) { for (const s of [-1, 1]) k.pon('dona', '#2b2b38', [s * .074, .012, .192], [.044, .044, .03]).pon('box', '#2b2b38', [s * .162, .015, .1], [.012, .012, .19], [0, s * .28, 0]); k.pon('box', '#2b2b38', [0, .018, .2], [.05, .01, .01]); }
  if (r.corte === 'largo') k.pon(diadema, r.detalle, [0, .012, -.03], [.209, .226, .34], [-.16, 0, 0]);
  H.add(k.malla(TELA));
  /* cara que se mueve */
  const ojos = [-1, 1].map(s => { const g = grupo(H, s * .072, .012, .168); k = new Kit().pon('bola', '#ffffff', [0, 0, 0], [.033, .038, .02]); g.add(k.malla(PIEL, false)); const m = grupo(g, 0, 0, .012); k = new Kit().pon('bola', id === 'S' ? '#2f7fae' : '#4a2a1a', [0, 0, 0], [.02, .023, .012]).pon('bola', '#120c0a', [0, 0, .005], [.011, .013, .01]).pon('bola', '#ffffff', [.007, .009, .012], .0052); m.add(k.malla(PIEL, false)); return {g, m}; });
  const cejas = [-1, 1].map(s => { const g = grupo(H, s * .074, .075, .177); k = new Kit().pon('cap', r.corte === 'rapado' ? '#241a18' : osc(p, -.02), [0, 0, 0], [.0085, .042, .0085], [0, 0, Math.PI / 2 + s * -.1]); g.add(k.malla(TELA, false)); return g; });
  const boca = grupo(H, 0, -.112, .166); k = new Kit().pon(sonrisa, '#a43b44', [0, .034, 0], [1, .8, 1], [.12, 0, Math.PI * 1.14]); const ris = k.malla(PIEL, false); boca.add(ris);
  k = new Kit().pon('bola', '#5d1720', [0, 0, 0], [.041, .034, .012]).pon('bola', '#ff8c94', [0, -.015, .006], [.025, .014, .01]).pon('box', '#ffffff', [0, .021, .009], [.045, .011, .006]); const abre = k.malla(PIEL, false); boca.add(abre); abre.visible = false;
  root.scale.setScalar(r.alto);
  const o = {id, root, cuerpo, pel, tr, cz, H, bi, bd, pi, pd, ojos, cejas, abre, ris, alto: r.alto, habla: 0, fase: id.charCodeAt(0) * 1.7, gesto: '', gt: 0, mira: null, sit: false, tel: null, amp: 0};
  return o;
}
/* Postura base: de pie o sentado; con teléfono en la mano si es una llamada */
export function posar(o, m) {
  o.root.position.set(m.x, m.y || 0, m.z); o.root.rotation.y = m.ry || 0; o.sit = !!m.sit; o.ry = m.ry || 0;
  o.cuerpo.position.y = o.sit ? -.3 : 0;
  for (const p of [o.pi, o.pd]) { p.h.rotation.x = o.sit ? -1.5 : 0; p.c.rotation.x = o.sit ? 1.5 : 0; }
  if (m.tel) { const k = new Kit().pon('box', '#20242c', [0, 0, 0], [.085, .165, .012]).pon('box', '#7fd6ff', [0, 0, -.008], [.074, .145, .004]); const t = k.malla(TELA); t.position.set(0, -.27, .05); t.rotation.set(1.2, 0, 0); o.bd.c.add(t); o.tel = t; }
}
const E = (a, b, k) => a + (b - a) * k;
/* Un paso de animación. t en segundos, dt desde el cuadro anterior */
export function mover(o, t, dt, calma) {
  const f = t + o.fase, k = Math.min(1, dt * 7), v = calma ? .35 : 1, H = o.habla;
  o.amp = E(o.amp, H, Math.min(1, dt * 14));
  o.tr.scale.y = 1 + Math.sin(f * 1.7) * .006; o.tr.rotation.z = Math.sin(f * .55) * .02 * v; o.tr.rotation.x = E(o.tr.rotation.x, (H ? .035 : 0) + (o.sit ? .02 : 0), k); if (!o.sit) o.pel.position.x = Math.sin(f * .55) * .012 * v;
  /* parpadeo */
  const b = f % 3.7, cierra = b < .13 ? Math.abs(b - .065) / .065 : 1; o.ojos.forEach(e => { e.g.scale.y = .1 + .9 * cierra; });
  /* mirar a quien habla */
  let yaw = 0, pit = 0; if (o.mira) { const dx = o.mira.x - o.root.position.x, dz = o.mira.z - o.root.position.z; yaw = Math.atan2(dx, dz) - o.ry; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); pit = -Math.atan2((o.mira.y || 1.5) - 1.5 * o.alto + (o.sit ? .3 : 0), Math.hypot(dx, dz)) * .7; }
  yaw = Math.max(-1, Math.min(1, yaw)); o.cz.rotation.y = E(o.cz.rotation.y, yaw * .72 + (H ? Math.sin(f * 2.1) * .06 * v : 0), k * .8); o.cz.rotation.x = E(o.cz.rotation.x, pit + (H ? Math.sin(f * 4.3) * .045 * v : Math.sin(f * 1.1) * .015), k); o.cz.rotation.z = E(o.cz.rotation.z, o.gesto === 'duda' ? .16 : Math.sin(f * .8) * .025, k);
  o.ojos.forEach(e => { e.m.position.x = E(e.m.position.x, Math.max(-.01, Math.min(.01, yaw * .014)), k); });
  /* boca y cejas */
  const sil = Math.abs(Math.sin(f * 9.5) * .6 + Math.sin(f * 14.3 + 1) * .4) * o.amp; o.abre.visible = o.amp > .12; o.ris.visible = !o.abre.visible; o.abre.scale.set(1 - sil * .22, .28 + sil * .95, 1);
  o.cejas.forEach((c, i) => { c.position.y = E(c.position.y, .075 + (o.gesto === 'duda' ? (i ? .022 : .004) : o.gesto === 'alegre' ? .016 : 0) + (H ? Math.max(0, Math.sin(f * 2.3)) * .009 : 0), k); });
  /* brazos: reposo, gestos al hablar, saludo */
  const sx = o.sit ? -.42 : 0, ex = o.sit ? -.95 : -.18; let d = [sx, -.12, ex], i = [sx, .12, ex];
  if (o.tel) d = [-.82, -.16, -1.5];
  if (H) { const a = Math.sin(f * 2.6), c = Math.sin(f * 3.4 + 1); i = [-.5 + a * .16 * v, .2 + c * .07, -1.15 + c * .26 * v]; if (!o.tel) d = [-.32 + c * .13 * v, -.18, -.95 + a * .24 * v]; }
  if (o.gesto === 'hola' && o.gt > 0) { i = [-.35, 2.45, -.35 + Math.sin(f * 11) * .1]; o.bi.c.rotation.z = Math.sin(f * 11) * .42; } else o.bi.c.rotation.z = E(o.bi.c.rotation.z, 0, k);
  if (o.gesto === 'duda' && o.gt > 0) i = [-.62, -.3, -2.15];
  if (o.gesto === 'alegre' && o.gt > 0 && !o.sit) o.cuerpo.position.y = Math.abs(Math.sin(f * 7)) * .035 * v; else if (!o.sit) o.cuerpo.position.y = E(o.cuerpo.position.y, 0, k);
  o.gt -= dt;
  for (const [b, q] of [[o.bd, d], [o.bi, i]]) { b.h.rotation.x = E(b.h.rotation.x, q[0], k); b.h.rotation.z = E(b.h.rotation.z, q[1], k); b.c.rotation.x = E(b.c.rotation.x, q[2], k); }
}
