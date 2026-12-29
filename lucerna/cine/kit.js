/* Lucerna · cine: piezas para armar escenarios. Todo lo quieto de una escena se funde en una sola malla con color por vértice, para que vaya fluido en celulares. */
import * as T from './three.module.min.js';
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const G = {
  box: new T.BoxGeometry(1, 1, 1), cil: new T.CylinderGeometry(1, 1, 1, 18), cono: new T.ConeGeometry(1, 1, 10), bola: new T.SphereGeometry(1, 18, 12), roca: new T.IcosahedronGeometry(1, 1), hoja: new T.IcosahedronGeometry(1, 2),
  tubo: new T.CylinderGeometry(.75, 1, 1, 10), dona: new T.TorusGeometry(1, .16, 8, 22), cap: new T.CapsuleGeometry(1, 1, 6, 14), disco: new T.CircleGeometry(1, 28),
  bo2: new T.SphereGeometry(1, 8, 6), ca2: new T.CapsuleGeometry(1, 1, 2, 7), cu2: new T.CylinderGeometry(.75, 1, 1, 8)
};
export const geo = G;
const NI = {}; const flat = k => NI[k] = NI[k] || (G[k].index ? G[k].toNonIndexed() : G[k].clone());
export class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = new T.Matrix4(); this.q = new T.Quaternion(); this.e = new T.Euler(); this.base = new T.Matrix4(); this.z = []; }
  /* pon('box', color, [x,y,z], [sx,sy,sz], [rx,ry,rz]) */
  pon(k, col, at, s = [1, 1, 1], r = [0, 0, 0]) {
    const g = typeof k === 'string' ? flat(k) : k.index ? k.toNonIndexed() : k;
    if (typeof s === 'number') s = [s, s, s];
    this.m.compose(new T.Vector3(...at), this.q.setFromEuler(this.e.set(...r)), new T.Vector3(...s)).premultiply(this.base);
    if (Kit.graba) this.z.push({k: typeof k === 'string' ? k : k.tipo || '', m: this.m.clone(), col});
    const nm = new T.Matrix3().getNormalMatrix(this.m), P = g.attributes.position, N = g.attributes.normal, v = new T.Vector3(), c = new T.Color(col);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(this.m); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(c.r, c.g, c.b); }
    return this;
  }
  en(x, y, z, ry = 0, s = 1) { this.base = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), new T.Vector3(s, s, s)); return this; }
  casa() { this.base = new T.Matrix4(); return this; }
  malla(mat, sombra = true) {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    const m = new T.Mesh(g, mat || MATE); m.castShadow = sombra; m.receiveShadow = true; if (Kit.graba) m.userData.z = this.z; return m;
  }
}
export const MATE = new T.MeshStandardMaterial({vertexColors: true, roughness: .82, metalness: 0});
export const LUZ = new T.MeshBasicMaterial({vertexColors: true, fog: false, toneMapped: true});

/* ---------- Cielo ---------- */
export function cielo(top, mid, low) {
  const g = new T.SphereGeometry(90, 24, 16), P = g.attributes.position, c = [], a = new T.Color(top), b = new T.Color(mid), d = new T.Color(low), r = new T.Color();
  for (let i = 0; i < P.count; i++) { const h = P.getY(i) / 90; h > .12 ? r.lerpColors(b, a, Math.min(1, (h - .12) / .6)) : r.lerpColors(d, b, Math.max(0, Math.min(1, (h + .05) / .17))); c.push(r.r, r.g, r.b); }
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  return new T.Mesh(g, new T.MeshBasicMaterial({vertexColors: true, side: T.BackSide, fog: false, depthWrite: false}));
}

/* ---------- Muebles y naturaleza ---------- */
export const P = {
  piso(k, col, w = 60, d = 60, y = 0) { k.pon('box', col, [0, y - .1, 0], [w, .2, d]); },
  /* Pared del fondo con ventana: [centro x, centro y, ancho, alto] */
  pared(k, col, w, h, z, v, marco = '#fffaf0') {
    if (!v) return k.pon('box', col, [0, h / 2, z], [w, h, .16]);
    const [x, y, a, b] = v, l = x - a / 2 + w / 2, r = w / 2 - x - a / 2;
    if (l > 0) k.pon('box', col, [-w / 2 + l / 2, h / 2, z], [l, h, .16]); if (r > 0) k.pon('box', col, [w / 2 - r / 2, h / 2, z], [r, h, .16]);
    k.pon('box', col, [x, (y - b / 2) / 2, z], [a, y - b / 2, .16]).pon('box', col, [x, (h + y + b / 2) / 2, z], [a, h - y - b / 2, .16]);
    for (const [px, py, sx, sy] of [[x, y - b / 2, a + .16, .09], [x, y + b / 2, a + .16, .09], [x - a / 2, y, .09, b], [x + a / 2, y, .09, b], [x, y, .05, b], [x, y, a, .05]]) k.pon('box', marco, [px, py, z + .03], [sx, sy, .2]);
    k.pon('box', marco, [x, y - b / 2 - .05, z + .16], [a + .3, .06, .26]);
  },
  lados(k, col, w, h, d, z) { for (const s of [-1, 1]) k.pon('box', col, [s * w / 2, h / 2, z + d / 2], [.16, h, d]); },
  mesa(k, x, z, w = 1.4, d = .8, h = .74, col = '#b9763f') { k.pon('box', col, [x, h, z], [w, .07, d]); for (const a of [-1, 1]) for (const b of [-1, 1]) k.pon('box', col, [x + a * (w / 2 - .07), h / 2, z + b * (d / 2 - .07)], [.07, h, .07]); },
  /* Mesa de café con una sola pata: deja sitio a las rodillas */
  velador(k, x, z, w = 1, d = .64, h = .6, col = '#ffffff') { k.pon('box', col, [x, h, z], [w, .06, d]).pon('cil', '#39434d', [x, h / 2, z], [.035, h - .06, .035]).pon('cil', '#39434d', [x, .02, z], [.17, .035, .17]); },
  /* h es la altura del asiento */
  silla(k, x, z, ry = 0, col = '#d9822b', h = .36, y = 0) { k.en(x, y, z, ry); k.pon('box', col, [0, h - .025, -.035], [.42, .05, .45]).pon('box', col, [0, h + .31, -.265], [.42, .18, .04]); for (const a of [-1, 1]) { k.pon('box', col, [a * .185, h + .18, -.265], [.04, .44, .04]); for (const b of [-1, 1]) k.pon('box', col, [a * .185, (h - y) / 2 - y / 2 - .02, -.02 + b * .175], [.04, h + y - .04, .04]); } k.casa(); },
  sofa(k, x, z, w, col, ry = 0) { k.en(x, 0, z, ry); k.pon('box', col, [0, .25, 0], [w, .34, .8]).pon('box', col, [0, .62, -.33], [w, .62, .2]); for (const s of [-1, 1]) k.pon('box', col, [s * (w / 2 + .07), .4, 0], [.2, .56, .84]); const c2 = new T.Color(col).offsetHSL(.03, 0, .1).getStyle(); for (let i = 0; i < 2; i++) k.pon('box', c2, [(i - .5) * w / 2, .47, .05], [w / 2 - .06, .14, .66]); k.casa(); },
  estante(k, x, y, z, w, n, rand) { k.pon('box', '#a4683a', [x, y, z], [w, .05, .28]); let p = x - w / 2 + .06; const cs = ['#e2473f', '#1f7fd1', '#ffc02e', '#12a06a', '#7a4fd8', '#ff7f4a', '#f4efe2']; while (p < x + w / 2 - .1 && n--) { const h = .2 + rand() * .14, t = .04 + rand() * .035; k.pon('box', cs[Math.floor(rand() * cs.length)], [p + t / 2, y + h / 2 + .02, z], [t, h, .2]); p += t + .006; } },
  planta(k, x, z, s = 1, y = 0, maceta = '#d9603b') { k.pon('tubo', maceta, [x, y + .16 * s, z], [.17 * s, .32 * s, .17 * s], [Math.PI, 0, 0]); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .16 + (i % 3) * .07; k.pon('hoja', i % 2 ? '#1f9d57' : '#37b86b', [x + Math.cos(a) * r * s, y + (.5 + (i % 4) * .12) * s, z + Math.sin(a) * r * s], [.055 * s, .2 * s, .11 * s], [Math.sin(a) * .7, -a, Math.cos(a) * -.7]); } },
  cuadro(k, x, y, z, w, h, c1, c2, c3) { k.pon('box', '#7a4b2a', [x, y, z], [w + .08, h + .08, .04]).pon('box', c1, [x, y, z + .02], [w, h, .03]).pon('box', c2, [x, y - h * .28, z + .035], [w, h * .42, .02]).pon('bola', c3, [x + w * .2, y + h * .16, z + .04], [h * .13, h * .13, .01]); },
  arbol(k, x, z, s = 1, col = '#2fa35a', tr = '#8a5a34') { k.pon('tubo', tr, [x, .7 * s, z], [.13 * s, 1.5 * s, .13 * s]); const c2 = new T.Color(col).offsetHSL(.02, .02, .07).getStyle(); for (const [a, b, c, r, q] of [[0, 1.9, 0, .75, 0], [.5, 1.6, .1, .52, 1], [-.48, 1.65, -.1, .55, 1], [.1, 2.35, -.12, .52, 1], [0, 1.6, .45, .48, 0]]) k.pon('roca', q ? c2 : col, [x + a * s, b * s, z + c * s], [r * s, r * .86 * s, r * s], [a, b, c]); },
  /* Palma de cera del Quindío: tronco altísimo y corona pequeña */
  palma(k, x, z, h = 7, s = 1) { k.pon('cil', '#d9d3c0', [x, h / 2, z], [.1 * s, h, .1 * s]); for (let i = 1; i < h * 1.4; i++) k.pon('cil', '#a89f88', [x, i / 1.4, z], [.106 * s, .03, .106 * s]); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; for (let j = 0; j < 3; j++) k.pon('box', j ? '#2c8f55' : '#4db873', [x + Math.cos(a) * (.3 + j * .32) * s, h + (.16 - j * j * .11) * s, z + Math.sin(a) * (.3 + j * .32) * s], [.38 * s, .025, (.2 - j * .04) * s], [0, -a, -.1 - j * .42]); } },
  palmera(k, x, z, h = 4) { for (let i = 0; i < 6; i++) k.pon('cil', i % 2 ? '#a9794c' : '#b98957', [x + i * i * .03, (i + .5) * h / 6, z], [.12, h / 6 + .03, .12], [0, 0, -.05 * i]); const X = x + .95; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; for (let j = 0; j < 4; j++) k.pon('box', j % 2 ? '#2a9a58' : '#45b86d', [X + Math.cos(a) * (.25 + j * .4), h + .1 - j * j * .1, z + Math.sin(a) * (.25 + j * .4)], [.46, .03, .3 - j * .05], [0, -a, .1 - j * .32]); } },
  cafeto(k, x, z, s = 1, rand = Math.random) { for (let i = 0; i < 4; i++) k.pon('roca', i % 2 ? '#1d7f45' : '#2a9a55', [x + (rand() - .5) * .3 * s, (.3 + i * .24) * s, z + (rand() - .5) * .3 * s], [(.42 - i * .06) * s, .26 * s, (.42 - i * .06) * s], [rand(), rand(), 0]); for (let i = 0; i < 9; i++) { const a = rand() * 6.28; k.pon('bola', rand() < .75 ? '#e0322f' : '#f3b02b', [x + Math.cos(a) * .4 * s, (.3 + rand() * .7) * s, z + Math.sin(a) * .4 * s], .042 * s); } },
  montanas(k, rand, cols, z0 = -26, n = 3, alto = 1) { for (let f = n - 1; f >= 0; f--) for (let i = -6; i <= 6; i++) { const h = (3.2 + rand() * 3 + f * 2.6) * alto; k.pon('hoja', cols[f % cols.length], [i * 8 + rand() * 4, -1.2, z0 - f * 11 - rand() * 3], [8 + rand() * 4, h, 6], [0, rand(), 0]); } },
  flor(k, x, y, z, col, s = 1) { for (let i = 0; i < 5; i++) { const a = i * 1.2566; k.pon('bola', col, [x + Math.cos(a) * .05 * s, y, z + Math.sin(a) * .05 * s], [.035 * s, .015 * s, .035 * s]); } k.pon('bola', '#ffd23f', [x, y + .01, z], .022 * s); },
  pasto(k, rand, n, w, d, x0 = 0, z0 = 0, flores = ['#ff5d8f', '#ffd23f', '#ffffff', '#b46bff']) { for (let i = 0; i < n; i++) { const x = x0 + (rand() - .5) * w, z = z0 + (rand() - .5) * d; if (Math.abs(x) < 1.5 && z > -1 && z < 5) continue; if (rand() < .3) { k.pon('box', '#2f9b55', [x, .09, z], [.012, .18, .012]); this.flor(k, x, .19, z, flores[Math.floor(rand() * flores.length)], 1.3); } else for (let j = 0; j < 3; j++) k.pon('cono', j % 2 ? '#48b765' : '#5fcb74', [x + (rand() - .5) * .12, .09, z + (rand() - .5) * .1], [.018, .2 + rand() * .1, .018], [(rand() - .5) * .6, 0, (rand() - .5) * .6]); } },
  /* Casa del Eje Cafetero: paredes blancas, zócalo y puertas de colores, balcón y teja de barro */
  colonial(k, x, z, w, c1, c2, ry = 0, pisos = 2) {
    k.en(x, 0, z, ry); const h = pisos * 2.5; k.pon('box', '#fffdf4', [0, h / 2, 0], [w, h, 3]).pon('box', c1, [0, .4, .02], [w + .02, .8, 3.02]);
    const n = Math.max(2, Math.round(w / 1.5));
    for (let i = 0; i < n; i++) { const px = -w / 2 + (i + .5) * w / n; k.pon('box', c2, [px, 1.12, 1.5], [.86, 2.2, .1]).pon('box', c1, [px, 1.1, 1.54], [.66, 2, .08]).pon('box', c2, [px, 1.1, 1.59], [.05, 2, .03]); if (pisos > 1) k.pon('box', c2, [px, 3.6, 1.5], [.86, 1.9, .1]).pon('box', c1, [px, 3.6, 1.54], [.66, 1.7, .08]); }
    if (pisos > 1) { k.pon('box', c2, [0, 2.6, 1.9], [w, .1, .85]).pon('box', c1, [0, 3.45, 2.28], [w, .07, .07]); for (let i = 0; i <= w * 4; i++) k.pon('box', i % 2 ? c1 : c2, [-w / 2 + i / 4, 3.03, 2.28], [.05, .8, .05]); for (let i = 0; i <= n; i++) k.pon('box', c1, [-w / 2 + i * w / n, 3.8, 2.28], [.08, 2.3, .08]); for (let i = 0; i < n; i++) { const px = -w / 2 + (i + .5) * w / n; for (let j = 0; j < 5; j++) k.pon('hoja', ['#ff5d8f', '#37b86b', '#ff9d2e'][j % 3], [px + (j - 2) * .13, 2.86 + (j % 2) * .1, 2.42], .1); } }
    k.pon('box', '#c4562f', [0, h + .3, .95], [w + .5, .12, 2.7], [.3, 0, 0]).pon('box', '#a94525', [0, h + .3, -1], [w + .5, .12, 2.4], [-.3, 0, 0]); for (let i = 0; i < w * 3; i++) k.pon('cil', '#d9693d', [-w / 2 - .1 + i / 3, h + .37, .95], [.06, 2.7, .06], [Math.PI / 2 + .3, 0, 0]);
    k.casa();
  },
  edificio(k, x, z, w, h, d, col, vent = '#ffe9a8', rand = Math.random, prob = .6) { k.pon('box', col, [x, h / 2, z], [w, h, d]); const nx = Math.max(2, Math.floor(w / .8)), ny = Math.floor(h / .9); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (rand() < prob) k.pon('box', vent, [x - w / 2 + (i + .5) * w / nx, .7 + j * .9, z + d / 2 + .01], [w / nx * .55, .5, .03]); },
  mapa(k, x, y, z, w, h) { k.pon('box', '#8a5a34', [x, y, z], [w + .08, h + .08, .03]).pon('box', '#9fd8f0', [x, y, z + .015], [w, h, .03]); for (const [a, b, c, d, q] of [[-.3, .2, .17, .2, '#6cc27a'], [-.2, -.2, .1, .24, '#ffc24a'], [.05, .22, .1, .12, '#ff8f6b'], [.07, -.08, .13, .24, '#8fd06a'], [.28, .18, .22, .2, '#c58bff'], [.36, -.24, .1, .09, '#ff7f9f']]) k.pon('roca', q, [x + a * w, y + b * h, z + .035], [c * w, d * h, .012]); },
  portatil(k, x, y, z, ry = 0) { k.en(x, y, z, ry); k.pon('box', '#c9d3da', [0, .012, 0], [.36, .02, .24]).pon('box', '#c9d3da', [0, .13, -.14], [.36, .24, .015], [-.2, 0, 0]).pon('box', '#43b8f0', [0, .131, -.13], [.33, .21, .012], [-.2, 0, 0]); k.casa(); },
  taza(k, x, y, z, col = '#ffffff') { k.pon('cil', col, [x, y + .045, z], [.04, .09, .04]).pon('cil', '#4a2a18', [x, y + .088, z], [.034, .006, .034]).pon('dona', col, [x + .045, y + .045, z], .024); },
  lampara(k, x, y, z, col = '#ffc02e') { k.pon('box', '#4a3a30', [x, y + .6, z], [.015, 1.2, .015]).pon('cono', col, [x, y, z], [.26, .24, .26]).pon('bola', '#fff6cf', [x, y - .1, z], .07); }
};

/* ---------- Mundo romano ---------- */
const PI = Math.PI;
Object.assign(P, {
  columna(k, x, z, h = 2.8, r = .16, col = '#f4ead6', y = 0, capitel = '#e9c46a') {
    k.pon('box', '#e6d8bd', [x, y + .06, z], [r * 2.9, .12, r * 2.9]).pon('dona', col, [x, y + .15, z], [r * 1.05, r * 1.05, r * 1.2], [PI / 2, 0, 0]).pon('tubo', col, [x, y + h / 2, z], [r, h - .2, r]);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI + .2; k.pon('box', '#e2d5ba', [x + Math.cos(a) * r * .86, y + h / 2, z + Math.sin(a) * r * .86], [.018, h - .5, .018], [0, -a, 0]); }
    k.pon('cono', capitel, [x, y + h - .16, z], [r * 1.5, .3, r * 1.5], [PI, 0, 0]).pon('box', col, [x, y + h - .03, z], [r * 2.8, .08, r * 2.8]);
  },
  templum(k, x, z, s = 1, ry = 0, n = 6, c = '#c8362b') {
    k.en(x, 0, z, ry, s); for (let i = 0; i < 5; i++) k.pon('box', i % 2 ? '#e9dcc2' : '#f3e8d2', [0, .11 + i * .22, .9 - i * .3], [6.4, .22, 7.4 - i * .6]);
    k.pon('box', '#f0dcb4', [0, 2.9, -1.2], [4.6, 3.6, 3.6]).pon('box', '#7a3b22', [0, 2.6, .62], [1.3, 2.8, .1]).pon('box', '#e9b949', [0, 2.6, .68], [.06, 2.7, .06]); k.casa();
    for (let i = 0; i < n; i++) { k.en(x, 0, z, ry, s); const px = -2.6 + i * 5.2 / (n - 1); const b = k.base.clone(); k.pon('tubo', '#fbf3e2', [px, 2.95, 2], [.25, 3.7, .25]).pon('cono', '#e9b949', [px, 4.65, 2], [.36, .45, .36], [PI, 0, 0]).pon('box', '#efe2c8', [px, 1.14, 2], [.62, .12, .62]); }
    k.pon('box', '#fff6e4', [0, 5.05, .1], [6, .42, 5]).pon('box', c, [0, 5.05, 2.62], [5.7, .16, .04]).pon('box', '#e9b949', [0, 5.3, .15], [6.3, .1, 5.2]);
    for (let i = 0; i < 9; i++) { const w = 6 * (1 - i / 9); k.pon('box', i ? '#fdf2da' : '#fff6e4', [0, 5.42 + i * .15, .1], [w, .16, 4.9]); } k.pon('disco', c, [0, 5.85, 2.57], [.42, .42, 1]).pon('dona', '#e9b949', [0, 5.85, 2.57], [.42, .42, .3]);
    for (const q of [-1, 1]) k.pon('box', '#c9603a', [q * 1.6, 6.12, .1], [3.6, .1, 5.3], [0, 0, -q * .42]); k.pon('bola', '#e9b949', [0, 6.95, 2.6], .16).casa();
  },
  /* Arcos en fila: puente, acueducto o anfiteatro. w ancho del vano, h altura del arranque */
  arcus(k, x0, y0, z, n, w, h, g = .5, prof = 1, col = '#d9b98c', col2 = '#c0683f') {
    const r = w / 2; for (let i = 0; i <= n; i++) k.pon('box', col, [x0 + i * (w + g), y0 + h / 2, z], [g, h, prof]).pon('box', '#ead3ab', [x0 + i * (w + g), y0 + h, z], [g + .12, .12, prof + .12]);
    for (let i = 0; i < n; i++) { const cx = x0 + g / 2 + r + i * (w + g); for (let j = 0; j < 10; j++) { const a = (j + .5) / 10 * PI; k.pon('box', j % 2 ? col2 : '#eed9b2', [cx + Math.cos(a) * (r + .09), y0 + h + Math.sin(a) * (r + .09), z], [.26, PI * r / 10 + .05, prof + .04], [0, 0, a]); const xx = -r + (j + .5) * w / 10, t = Math.sqrt(Math.max(0, r * r - xx * xx)), alto = r + .42 - t; k.pon('box', col, [cx + xx, y0 + h + t + alto / 2, z], [w / 10 + .01, alto, prof]); } }
    for (let i = 0; i <= n; i++) k.pon('box', col, [x0 + i * (w + g), y0 + h + (r + .42) / 2, z], [g, r + .42, prof]);
    const L = n * (w + g); k.pon('box', '#ead3ab', [x0 + L / 2, y0 + h + r + .48, z], [L + g + .2, .14, prof + .2]); return y0 + h + r + .55;
  },
  /* Pared pintada al estilo pompeyano */
  mural(k, w, h, z, c = '#b3372a', v, zoc = '#3a2a2a', oro = '#e8a93a') {
    P.pared(k, c, w, h, z, v, '#f7e8c6'); k.pon('box', zoc, [0, .3, z + .09], [w, .6, .03]).pon('box', oro, [0, .62, z + .095], [w, .035, .03]).pon('box', '#f7e8c6', [0, h - .22, z + .09], [w, .3, .03]).pon('box', '#2f8f86', [0, h - .22, z + .1], [w, .1, .03]);
    const n = Math.round(w / 1.5); for (let i = 0; i <= n; i++) { const x = -w / 2 + i * w / n; if (v && Math.abs(x - v[0]) < v[2] / 2 + .1) continue; k.pon('box', '#f7e8c6', [x, h / 2 + .12, z + .095], [.07, h - 1.1, .03]).pon('box', oro, [x, h / 2 + .12, z + .1], [.025, h - 1.1, .03]); }
    for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n; if (v && Math.abs(x - v[0]) < v[2] / 2 + .5) continue; k.pon('box', i % 2 ? '#e8b13f' : '#1f6f9f', [x, h / 2 + .15, z + .095], [w / n * .5, h * .34, .02]).pon('box', '#f7e8c6', [x, h / 2 + .15, z + .1], [w / n * .43, h * .29, .02]).pon('bola', i % 2 ? '#c8362b' : '#2f8f86', [x, h / 2 + .24, z + .115], [.1, .13, .01]).pon('box', '#6d8f3f', [x, h / 2 - .02, z + .115], [w / n * .3, .05, .01]); }
  },
  tessellae(k, w, d, a = '#f3e8d2', b = '#c8a06a', c = '#7c2f2a', z0 = 0) {
    k.pon('box', a, [0, -.1, z0], [w, .2, d]); const s = .5, nx = Math.floor(w / s), nz = Math.floor(d / s); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) if ((i + j) % 2) k.pon('box', (i % 4 === 1 && j % 4 === 0) ? c : b, [-w / 2 + (i + .5) * s, .002, z0 - d / 2 + (j + .5) * s], [s * .94, .008, s * .94]);
  },
  lucerna(k, x, y, z, ry = 0, s = 1, ll = 0, col = '#c96a35') { const b = k.base; k.en(x, y, z, ry, s); k.pon('bola', col, [0, .03, 0], [.07, .032, .07]).pon('cap', col, [0, .034, .08], [.022, .05, .018], [PI / 2, 0, 0]).pon('dona', col, [0, .04, -.085], [.026, .026, .03], [0, PI / 2, 0]).pon('cil', '#a04d24', [0, .058, 0], [.045, .008, .045]); if (ll) k.pon('cono', '#ffcf4a', [0, .1, .13], [.018, .07, .018]).pon('cono', '#fff6cf', [0, .09, .13], [.01, .04, .01]); k.base = b; },
  amphora(k, x, z, s = 1, y = 0, col = '#c9764a', sin) { k.pon('bola', col, [x, y + .42 * s, z], [.15 * s, .28 * s, .15 * s]).pon('cono', col, [x, y + .13 * s, z], [.1 * s, .3 * s, .1 * s], [PI, 0, 0]).pon('cil', col, [x, y + .74 * s, z], [.05 * s, .2 * s, .05 * s]).pon('cil', '#a4552f', [x, y + .84 * s, z], [.068 * s, .035 * s, .068 * s]); for (const a of [-1, 1]) k.pon('cap', col, [x + a * .1 * s, y + .71 * s, z], [.016 * s, .12 * s, .016 * s], [0, 0, a * .35]); if (!sin) k.pon('dona', '#7a4b2a', [x, y + .1 * s, z], [.12 * s, .12 * s, .16 * s], [PI / 2, 0, 0]); },
  cupressus(k, x, z, h = 4, col = '#2c6b45') { k.pon('cil', '#7a5434', [x, .25, z], [.08, .5, .08]); const c2 = new T.Color(col).offsetHSL(.01, 0, .05).getStyle(); for (let i = 0; i < 4; i++) k.pon('hoja', i % 2 ? c2 : col, [x, .5 + h * (.18 + i * .2), z], [h * (.12 - i * .022), h * .2, h * (.12 - i * .022)], [0, i, 0]); },
  pinus(k, x, z, h = 4.5, col = '#3b8a4e') { k.pon('tubo', '#8a5a38', [x, h / 2, z], [.13, h, .13]); const c2 = new T.Color(col).offsetHSL(.01, .02, .06).getStyle(); for (const [a, b, c, r] of [[0, .15, 0, 1.2], [.9, 0, .2, .8], [-.85, .02, -.1, .85], [.1, .05, .7, .75], [0, .4, 0, .75]]) k.pon('roca', a ? c2 : col, [x + a, h + b, z + c], [r, r * .42, r], [0, a, 0]); },
  olea(k, x, z, s = 1) { k.pon('tubo', '#8b7355', [x, .5 * s, z], [.13 * s, 1 * s, .13 * s], [0, 0, .12]); for (const [a, b, c, r] of [[0, 1.45, 0, .6], [.42, 1.25, .1, .42], [-.42, 1.3, 0, .45], [.05, 1.3, .38, .4]]) k.pon('roca', a > 0 ? '#9db58a' : '#86a378', [x + a * s, b * s, z + c * s], [r * s, r * .72 * s, r * s], [a, b, c]); },
  statua(k, x, z, s = 1, ry = 0, oro = 0) { const c = oro ? '#e0a83a' : '#f5efe2', d = oro ? '#c48a26' : '#e2d8c4'; k.en(x, 0, z, ry, s); k.pon('box', '#e6d8bd', [0, .1, 0], [1.1, .2, 1.1]).pon('box', '#f3e8d2', [0, .65, 0], [.85, 1, .85]).pon('box', '#e6d8bd', [0, 1.18, 0], [1, .1, 1]).pon('tubo', c, [0, 1.75, 0], [.24, 1.05, .2]).pon('cap', c, [0, 2.45, 0], [.2, .35, .15]).pon('bola', c, [0, 2.98, 0], [.14, .17, .15]).pon('cap', c, [-.27, 2.78, .1], [.055, .42, .055], [.5, 0, .7]).pon('cap', c, [.24, 2.3, .08], [.055, .35, .055], [-.5, 0, .1]).pon('dona', d, [0, 2.35, 0], [.27, .19, .3], [PI / 2, .75, 0]).pon('dona', d, [0, 2.25, 0], [.25, .19, .3], [PI / 2, .6, 0]).pon('dona', '#e9b949', [0, 3.05, 0], [.145, .15, .14], [PI / 2 - .2, 0, 0]).casa(); },
  /* Casas de fachada con teja, puerta y ventanas altas */
  domuncula(k, x, z, w = 3, h = 2.8, col = '#f2ddb4', ry = 0, zoc = '#b3372a', pisos = 1) {
    k.en(x, 0, z, ry); k.pon('box', col, [0, h / 2, 0], [w, h, 2.4]).pon('box', zoc, [0, .45, .02], [w + .02, .9, 2.42]).pon('box', '#7a4526', [-w * .16, 1.05, 1.22], [.9, 2.1, .08]).pon('box', '#f7e8c6', [-w * .16, 2.16, 1.24], [1.1, .12, .1]).pon('box', '#e9b949', [-w * .16, 1.1, 1.27], [.03, 1.9, .03]);
    for (let p = 0; p < pisos + 1; p++) for (const q of [.12, .34]) { const y = 1.7 + p * 1.25; if (y < h - .3) k.pon('box', '#5a3a2a', [w * q, y, 1.21], [.34, .46, .05]).pon('box', '#f7e8c6', [w * q, y - .27, 1.23], [.44, .06, .08]); }
    k.pon('box', '#c9603a', [0, h + .16, .68], [w + .4, .1, 1.7], [.34, 0, 0]).pon('box', '#b4502f', [0, h + .16, -.68], [w + .4, .1, 1.7], [-.34, 0, 0]); for (let i = 0; i <= w * 3; i++) k.pon('cil', '#dd7a4e', [-w / 2 - .1 + i / 3, h + .22, .7], [.045, 1.7, .045], [PI / 2 + .34, 0, 0]); k.casa();
  },
  /* Gente al fondo: figuras sencillas que dan vida a la plaza, el teatro o el circo */
  turba(k, x, y, z, rand, s = 1, sede = 0, ry = 0) { const C = ['#e8b13f', '#c8362b', '#2f8f86', '#f6ecd6', '#7a4a8f', '#d9764a', '#6d8f3f', '#4a83b5'], c = C[Math.floor(rand() * 8)], p = ['#d9a276', '#c08458', '#e6b48c', '#8f5a3a'][Math.floor(rand() * 4)], q = ['#3a2418', '#1f1614', '#6b4226', '#b9b2a8'][Math.floor(rand() * 4)], h = (sede ? .62 : 1.18) * s; k.en(x, y, z, ry + (rand() - .5) * .6, s); if (!sede) k.pon('cu2', c, [0, .72, 0], [.2, .8, .15]).pon('ca2', p, [-.07, .2, 0], [.045, .3, .045]).pon('ca2', p, [.07, .2, 0], [.045, .3, .045]); const b = sede ? .3 : 1.2; k.pon('ca2', c, [0, b, 0], [.19, .3, .14]); if (sede) k.pon('box', c, [0, b - .22, .18], [.32, .14, .36]); for (const a of [-1, 1]) k.pon('ca2', rand() < .5 ? c : p, [a * .2, b - .02, .06], [.05, .26, .05], [-.4, 0, a * .15]); k.pon('bo2', p, [0, b + .42, .01], [.125, .15, .13]).pon('bo2', q, [0, b + .47, -.02], [.135, .13, .135]).casa(); },
  scamnum(k, x, z, w = 1.6, h = .34, col = '#a8703f', ry = 0, y = 0, d = .36) { k.en(x, y, z, ry); k.pon('box', col, [0, h - .03, 0], [w, .06, d]); for (const a of [-1, 1]) k.pon('box', '#8a5a34', [a * (w / 2 - .12), (h - .06) / 2, 0], [.08, h - .06, d - .06]); k.casa(); },
  lectus(k, x, z, ry = 0, col = '#c8362b', w = 1.9, h = .34) { k.en(x, 0, z, ry); k.pon('box', '#8a5230', [0, h - .13, 0], [w, .12, .82]).pon('box', col, [0, h - .03, 0], [w - .06, .1, .78]).pon('box', '#8a5230', [-w / 2 + .04, h + .14, 0], [.08, .38, .82]).pon('cap', '#f3d79a', [-w / 2 + .22, h + .09, 0], [.09, .5, .09], [PI / 2, 0, 0]); for (const a of [-1, 1]) for (const b of [-1, 1]) k.pon('tubo', '#e9b949', [a * (w / 2 - .1), (h - .19) / 2, b * .33], [.045, h - .19, .045]); k.casa(); },
  sella(k, x, z, ry = 0, col = '#a8703f', h = .34, y = 0, resp = 0) { k.en(x, y, z, ry); k.pon('box', col, [0, h - .025, -.035], [.42, .05, .4]); for (const a of [-1, 1]) for (const b of [-1, 1]) k.pon('box', '#8a5a34', [a * .17, (h - .05) / 2, -.035 + b * .16], [.045, h - .05, .045]); if (resp) k.pon('box', col, [0, h + .28, -.26], [.46, .56, .045]).pon('bola', '#e9b949', [-.21, h + .6, -.26], .04).pon('bola', '#e9b949', [.21, h + .6, -.26], .04); k.casa(); },
  volumen(k, x, y, z, ry = 0, s = 1, col = '#f3e2b8') { const b = k.base; k.en(x, y, z, ry, s); k.pon('cil', col, [0, 0, 0], [.035, .26, .035], [0, 0, PI / 2]); for (const a of [-1, 1]) k.pon('cil', '#8a4a26', [a * .15, 0, 0], [.012, .06, .012], [0, 0, PI / 2]).pon('bola', '#c8362b', [a * .18, 0, 0], .017); k.base = b; },
  capsa(k, x, z, y = 0) { k.pon('cil', '#a8703f', [x, y + .2, z], [.19, .4, .19]).pon('dona', '#7a4b2a', [x, y + .34, z], [.19, .19, .14], [PI / 2, 0, 0]); for (let i = 0; i < 6; i++) { const a = i * 1.05; k.pon('cil', '#f3e2b8', [x + Math.cos(a) * .1, y + .44, z + Math.sin(a) * .1], [.035, .2, .035]); } },
  rosa(k, x, z, rand, s = 1, col) { for (let i = 0; i < 5; i++) k.pon('roca', i % 2 ? '#3a8a4a' : '#2d7340', [x + (rand() - .5) * .5 * s, .25 * s + rand() * .25 * s, z + (rand() - .5) * .4 * s], [.24 * s, .2 * s, .24 * s], [rand(), rand(), 0]); for (let i = 0; i < 9; i++) k.pon('bola', col || ['#e8365f', '#ff7f9f', '#fff2e6'][i % 3], [x + (rand() - .5) * .75 * s, (.32 + rand() * .32) * s, z + .1 + (rand() - .1) * .28 * s], .055 * s); },
  fons(k, x, z, s = 1) { k.pon('cil', '#eadcc0', [x, .16 * s, z], [.9 * s, .32 * s, .9 * s]).pon('cil', '#5cc3d8', [x, .325 * s, z], [.8 * s, .01, .8 * s]).pon('cil', '#eadcc0', [x, .55 * s, z], [.1 * s, .6 * s, .1 * s]).pon('tubo', '#eadcc0', [x, .88 * s, z], [.4 * s, .12 * s, .4 * s], [PI, 0, 0]).pon('cono', '#d6f4fb', [x, 1.1 * s, z], [.09 * s, .36 * s, .09 * s]); for (let i = 0; i < 8; i++) { const a = i * .785; k.pon('cap', '#d6f4fb', [x + Math.cos(a) * .4 * s, .66 * s, z + Math.sin(a) * .4 * s], [.014 * s, .5 * s, .014 * s], [Math.sin(a) * .25, 0, -Math.cos(a) * .25]); } },
  tentorium(k, x, z, w, c1, c2, y = 2.2, d = 1.6) { const n = Math.round(w / .25); for (let i = 0; i < n; i++) k.pon('box', i % 2 ? c1 : c2, [x - w / 2 + (i + .5) * w / n, y, z], [w / n, .04, d], [.22, 0, 0]); for (const a of [-1, 1]) k.pon('cil', '#8a5a34', [x + a * (w / 2 - .06), y / 2 - .06, z + d / 2 - .1], [.035, y - .1, .035]); },
  miliarium(k, x, z) { k.pon('box', '#d8c8a8', [x, .12, z], [.62, .24, .62]).pon('cil', '#efe3cb', [x, 1, z], [.22, 1.6, .22]).pon('cil', '#d8c8a8', [x, 1.82, z], [.25, .08, .25]); for (let i = 0; i < 4; i++) k.pon('box', '#a8543a', [x, 1.45 - i * .17, z + .215], [.2 - (i % 2) * .05, .05, .02]); },
  via(k, rand, w = 3.2, L = 26, z0 = -4) { k.pon('box', '#b7a98e', [0, .012, z0], [w, .03, L]); for (let i = 0; i < 170; i++) { const s = .2 + rand() * .16; k.pon('cil', ['#cbbfa6', '#a99b80', '#ddd2ba', '#948973'][i % 4], [(rand() - .5) * (w - .3), .028, z0 + (rand() - .5) * L], [s, .012 + rand() * .008, s * (.7 + rand() * .3)], [0, rand() * 3, 0]); } for (const s of [-1, 1]) k.pon('box', '#e0d4ba', [s * (w / 2 + .1), .05, z0], [.2, .1, L]); },
  aqua(k, y, z, w, d, col = '#3b9fc4', rand = Math.random) { k.pon('box', col, [0, y - .1, z], [w, .2, d]); for (let i = 0; i < 40; i++) k.pon('box', i % 2 ? '#8fdcec' : '#5fbcd8', [(rand() - .5) * w * .7, y + .006, z + (rand() - .5) * d * .95], [.5 + rand() * 1.6, .012, .035]); }
});
