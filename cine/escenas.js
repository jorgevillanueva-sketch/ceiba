/* Saray · cine: escenarios de los 25 episodios. Cada uno devuelve su malla, el lugar de cada personaje, la toma amplia, la luz y lo que se mueve. */
import * as T from './three.module.min.js';
import {Kit, P, rng, cielo, LUZ, MATE} from './kit.js';
import {ROL} from './gente.js';
export const LUCES = {
  dia:     {cielo: ['#2f9be8', '#a9e0fb', '#fff3d2'], sol: '#fff1cf', si: 3.1, hc: '#cfeeff', hs: '#7fb26a', hi: 1.35, contra: '#ffd58a', ci: .9, sp: [5, 9, 7], niebla: '#cdeaf3', n: [22, 75], exp: 1.02},
  manana:  {cielo: ['#4aa8ee', '#c7ecff', '#ffe3b8'], sol: '#ffe2ab', si: 3.1, hc: '#dff3ff', hs: '#8fc07a', hi: 1.2, contra: '#ffb86b', ci: 1.2, sp: [-7, 6, 6], niebla: '#e3f1ec', n: [16, 62], exp: 1.02},
  tarde:   {cielo: ['#3a4f9e', '#ff9a6b', '#ffd98a'], sol: '#ffbe78', si: 3.2, hc: '#ffc9b0', hs: '#7b8f6a', hi: 1.05, contra: '#ff6f91', ci: 1.8, sp: [-6, 4.5, 6], niebla: '#ffc79a', n: [18, 80], exp: 1.05},
  noche:   {cielo: ['#0b1440', '#22357c', '#5b57a8'], sol: '#ffd9a0', si: 1.9, hc: '#6f8fe0', hs: '#5a4a6a', hi: .95, contra: '#5fa8ff', ci: 2.2, sp: [3, 6, 6], niebla: '#33417f', n: [20, 80], exp: 1.12},
  interior:{cielo: ['#4aa8ee', '#c7ecff', '#fff0cf'], sol: '#ffe9c4', si: 2.7, hc: '#fff6e6', hs: '#c99a72', hi: 1.35, contra: '#9fdcff', ci: 1, sp: [3.5, 6.5, 7], niebla: '#e8f3ee', n: [22, 80], exp: 1},
  estudio: {cielo: ['#141031', '#2b1f5c', '#3a2a70'], sol: '#ffe0b8', si: 2.4, hc: '#a89bff', hs: '#40306a', hi: .85, contra: '#ff5da2', ci: 1.3, sp: [2.5, 6, 6], niebla: '#241a4d', n: [20, 70], exp: 1.1},
  nieve:   {cielo: ['#7fa8d8', '#d3e4f5', '#f4f7fb'], sol: '#fff3df', si: 2.5, hc: '#e6f1ff', hs: '#b7a08c', hi: 1.3, contra: '#a7d3ff', ci: 1.3, sp: [3.5, 6.5, 7], niebla: '#dfeaf5', n: [16, 60], exp: 1}
};
const D2 = [[-.62, .1, .82], [.62, .1, -.82]], D3 = [[-1.05, .1, .75], [0, -.15, .05], [1.05, .1, -.75]], D4 = [[-1.5, .25, .85], [-.5, -.15, .3], [.5, -.15, -.3], [1.5, .25, -.85]];
const marcas = (ids, tabla, o = {}) => Object.fromEntries(ids.map((id, i) => [id, Object.assign({x: tabla[i][0] + (o.dx || 0), z: tabla[i][1] + (o.dz || 0), ry: tabla[i][2], zona: o.zona || 0}, o.sit ? {sit: 1} : {}, o.tel ? {tel: 1} : {})]));
const VERDES = ['#3fae66', '#6bc48b', '#9bd9b5'];

/* Partículas suaves: nieve, pétalos, polvo de luz */
function motas(n, col, tam, caja, vel, rand) {
  const g = new T.BufferGeometry(), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { p[i * 3] = (rand() - .5) * caja[0]; p[i * 3 + 1] = rand() * caja[1]; p[i * 3 + 2] = (rand() - .5) * caja[2] + (caja[3] || 0); }
  g.setAttribute('position', new T.BufferAttribute(p, 3));
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), q = x.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(.5, '#ffffffcc'); q.addColorStop(1, '#fff0'); x.fillStyle = q; x.fillRect(0, 0, 32, 32);
  const m = new T.Points(g, new T.PointsMaterial({color: col, size: tam, map: new T.CanvasTexture(c), transparent: true, depthWrite: false, opacity: .9}));
  m.userData.paso = (t, dt) => { for (let i = 0; i < n; i++) { p[i * 3 + 1] += vel[1] * dt; p[i * 3] += (vel[0] + Math.sin(t + i) * .12) * dt; if (p[i * 3 + 1] < 0) p[i * 3 + 1] = caja[1]; if (p[i * 3 + 1] > caja[1]) p[i * 3 + 1] = 0; } g.attributes.position.needsUpdate = true; };
  return m;
}
function mariposa(col, cx, cy, cz, f) {
  const g = new T.Group(), as = [-1, 1].map(s => { const k = new Kit().pon('bola', col, [s * .045, 0, 0], [.045, .004, .035]).pon('bola', '#fff6d5', [s * .05, .003, .008], [.014, .003, .012]), h = new T.Group(); h.add(k.malla(LUZ, false)); g.add(h); return h; });
  g.userData.paso = t => { const a = t * .6 + f; g.position.set(cx + Math.sin(a) * 1.1, cy + Math.sin(a * 2.3) * .22, cz + Math.cos(a * .8) * .5); g.rotation.y = -a; as[0].rotation.z = Math.sin(t * 17 + f) * .9; as[1].rotation.z = -as[0].rotation.z; }; return g;
}
/* Quindi, el colibrí de Saray, cruza la toma de apertura */
export function colibri() {
  const g = new T.Group(); let k = new Kit().pon('bola', '#12a06a', [0, 0, 0], [.05, .05, .1]).pon('bola', '#0e8f8a', [0, .045, .085], .043).pon('bola', '#ff4d7d', [0, .012, .1], [.034, .026, .03]).pon('cono', '#26313a', [0, .045, .185], [.007, .15, .007], [Math.PI / 2, 0, 0]).pon('box', '#0b6f7d', [0, -.012, -.13], [.05, .012, .12], [.25, 0, 0]); for (const s of [-1, 1]) k.pon('bola', '#111', [s * .032, .058, .105], .009);
  g.add(k.malla(MATE)); const alas = [-1, 1].map(s => { const h = new T.Group(); h.position.set(s * .035, .03, .015); h.add(new Kit().pon('bola', '#8fe8d2', [s * .085, 0, -.02], [.09, .005, .034]).malla(LUZ, false)); g.add(h); return h; });
  g.userData.alas = t => { alas[0].rotation.z = Math.sin(t * 42) * .95; alas[1].rotation.z = -alas[0].rotation.z; }; return g;
}
const S = {
  /* Habitación de un lado de la llamada */
  cuarto(k, r, noche) {
    P.piso(k, '#c98a54', 7, 6); P.pared(k, '#ffd9a3', 7, 3, -1.9, [-1.05, 1.62, 1.5, 1.15]); P.lados(k, '#ffcf8f', 7, 3, 5, -1.9);
    P.montanas(k, r, VERDES, -14, 2, .62); P.arbol(k, -2.6, -5.5, 1.1, '#38a862');
    k.pon('box', '#f25c78', [1.55, .3, -1.05], [2, .36, 1.4]).pon('box', '#fff7ea', [2.2, .55, -1.05], [.5, .16, 1]).pon('box', '#8a5230', [2.62, .6, -1.05], [.1, 1, 1.5]);
    P.estante(k, 1.2, 1.75, -1.72, 1.5, 14, r); P.cuadro(k, .52, 2.3, -1.8, .5, .38, '#8ed4f5', '#3fae66', '#ffd23f'); P.cuadro(k, 1.9, 2.42, -1.8, .4, .3, '#ffb3c7', '#7a4fd8', '#ffffff'); P.planta(k, -2.6, -1.3, 1.25);
    for (let i = 0; i < 16; i++) k.pon('bola', ['#ff4d7d', '#ffd23f', '#1fa3e0', '#37b86b'][i % 4], [-3 + i * .4, 2.62 - Math.sin(i / 15 * Math.PI * 2 + 1) ** 2 * .14, -1.75], .04);
  },
  accra(k, r) {
    P.piso(k, '#e3a765', 7, 6); P.pared(k, '#5fc7c0', 7, 3, -1.9, [.95, 1.6, 1.7, 1.25], '#fff4da'); P.lados(k, '#4fb8b3', 7, 3, 5, -1.9);
    k.pon('box', '#f0cf8d', [0, -.4, -14], [60, .3, 20]).pon('box', '#2fa9d8', [0, -.2, -30], [90, .3, 26]); P.palmera(k, .1, -6, 3.4); P.palmera(k, 3.3, -8, 4.4); P.edificio(k, 4.8, -13, 3, 2.4, 2, '#ff9a5c', '#7a3b2a', r, .8); P.edificio(k, -1, -15, 4, 1.8, 2, '#ffd45e', '#7a3b2a', r, .8);
    /* tela kente inspirada en franjas */
    for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) k.pon('box', [['#ffb400', '#1b8f3a', '#d9252a', '#1a1a1a'], ['#d9252a', '#ffb400', '#1a1a1a', '#1b8f3a']][i % 2][(i + j) % 4], [-1.75 + i * .2, 1.15 + j * .2, -1.79], [.19, .19, .03]);
    P.planta(k, 2.75, -1.25, 1.35, 0, '#7a4fd8'); P.mesa(k, -1.3, -1.25, 1.5, .6, .72, '#8a5230'); k.pon('cil', '#d9603b', [-1.75, .86, -1.25], [.11, .22, .11]).pon('bola', '#ffb400', [-1, .84, -1.2], [.1, .09, .1]); P.lampara(k, 0, 2.35, -.9, '#ff7f4a');
  },
  casa(k, r, noche) {
    P.piso(k, '#c4703f', 9, 7); for (let i = -9; i < 9; i++) k.pon('box', '#b5622f', [i * .5, .003, .2], [.02, .01, 6]); for (let i = -4; i < 7; i++) k.pon('box', '#b5622f', [0, .003, i * .5], [9, .01, .02]);
    P.pared(k, '#fff0c9', 9, 3.1, -2.4, [.1, 1.75, 1.9, 1.15], '#1f8fd0'); P.lados(k, '#ffe6ae', 9, 3.1, 6, -2.4); k.pon('box', '#1f8fd0', [0, .32, -2.3], [9, .64, .08]);
    P.montanas(k, r, noche ? ['#1d3a5f', '#2a4a78', '#3a5c90'] : VERDES, -14, 2, .7); P.arbol(k, 1.7, -6, 1.2);
    /* cocina */
    k.pon('box', '#f2654a', [-2.7, .45, -2], [2.6, .9, .7]).pon('box', '#fff8ea', [-2.7, .93, -1.98], [2.7, .07, .78]).pon('box', '#39434d', [-3.2, .98, -1.95], [.7, .03, .5]).pon('cil', '#d7dde2', [-3.35, 1.1, -1.95], [.15, .2, .15]).pon('cil', '#ffb400', [-2.95, 1.05, -1.9], [.13, .09, .13]); for (let i = 0; i < 4; i++) k.pon('cil', '#ffe19a', [-2.35 + i * .17, 1, -1.85], [.075, .03, .075]); k.pon('box', '#f2654a', [-3, 2.25, -2.15], [1.9, .7, .4]); for (const x of [-3.45, -2.55]) k.pon('box', '#ffd9a0', [x, 2.25, -1.94], [.8, .56, .02]);
    /* sala */
    P.sofa(k, 2.75, -1.55, 1.8, '#12a18c'); P.cuadro(k, 2.35, 2.05, -2.3, .7, .5, '#a9e0fb', '#3fae66', '#ff7f4a'); P.cuadro(k, 3.3, 2.2, -2.3, .42, .55, '#ffd9a0', '#c4562f', '#fff'); P.planta(k, 1.55, -2, 1.2); P.lampara(k, 0, 2.3, .1);
  },
  finca(k, r) {
    P.piso(k, '#63bf6d', 90, 90); k.pon('box', '#d8a868', [0, .01, 1.5], [3.4, .03, 9]); P.montanas(k, r, VERDES, -24, 3); P.colonial(k, -5.6, -5.5, 6, '#e2473f', '#ffcf33', .42); P.arbol(k, 5.6, -5.5, 1.9, '#2f9f58'); P.arbol(k, -9.5, -3, 1.6, '#4bb56b');
    for (let f = 0; f < 6; f++) for (let i = 0; i < 9; i++) P.cafeto(k, 2.7 + i * .85 + (f % 2) * .4, -1.4 - f * 1.35, .95 + r() * .2, r); for (let f = 0; f < 2; f++) for (let i = 0; i < 4; i++) P.cafeto(k, -2.7 - i * .9, -1.2 - f * 1.2, .95, r); P.pasto(k, r, 110, 15, 9, 0, 1); for (let i = 0; i < 4; i++) P.palma(k, 7 + i * 3.2, -13 - i * 2, 8 + r() * 3, 1.1);
    k.pon('cil', '#c98a4a', [1.45, .2, .55], [.27, .4, .27]); for (let i = 0; i < 26; i++) k.pon('bola', r() < .8 ? '#e0322f' : '#f3b02b', [1.45 + (r() - .5) * .4, .42 + r() * .05, .55 + (r() - .5) * .4], .045);
  },
  salento(k, r) {
    P.piso(k, '#b9b3a4', 60, 40); for (let i = 0; i < 150; i++) k.pon('box', i % 2 ? '#a9a294' : '#c8c2b3', [(r() - .5) * 14, .01, (r() - .5) * 9 + 1], [.42, .03, .3], [0, r() * .3, 0]);
    P.montanas(k, r, VERDES, -22, 3); P.colonial(k, -5.4, -4.6, 5.4, '#1f8fd0', '#ffcf33'); P.colonial(k, .3, -4.6, 5.4, '#e2473f', '#2fa35a'); P.colonial(k, 6, -4.6, 5.4, '#7a4fd8', '#ff9d2e'); P.colonial(k, 11.6, -4.6, 5.4, '#12a18c', '#ff5d8f'); P.colonial(k, -11, -4.6, 5.4, '#ff7f4a', '#1f8fd0');
    P.velador(k, 0, .55, 1.1, .66, .6); P.taza(k, -.13, .63, .66, '#e2473f'); P.taza(k, .13, .63, .66, '#1f8fd0');
    for (const x of [-2.4, 2.4]) { P.planta(k, x, -1, 1.05, 0, '#e2473f'); for (let i = 0; i < 8; i++) P.flor(k, x + (r() - .5) * .4, .55 + r() * .15, -1 + (r() - .5) * .5, '#ff5d8f', 2); }
    P.velador(k, 3.6, -.4, .9, .64, .6); P.silla(k, 3.6, -1, 0, '#1fa3e0'); for (let i = 0; i < 24; i++) k.pon('cono', ['#ff4d7d', '#ffcf33', '#1fa3e0', '#37b86b'][i % 4], [-6 + i * .52, 4.75 - Math.sin((i % 8) / 7 * Math.PI) * .3, -.9], [.15, .26, .02], [Math.PI, 0, 0]);
  },
  plaza(k, r) {
    P.piso(k, '#d6b48a', 40, 30); P.pared(k, '#ffe2a8', 24, 5, -5); k.pon('box', '#1f8fd0', [0, .6, -4.88], [24, 1.2, .05]);
    const puesto = (x, z, c, fr) => { k.pon('box', '#a4683a', [x, .42, z], [2.3, .84, .9]); for (let i = 0; i < 4; i++) { const px = x - .84 + i * .56; k.pon('box', '#c98a4a', [px, .92, z + .1], [.52, .16, .74]); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) k.pon('bola', fr[i], [px - .15 + a * .15, 1.03 + r() * .03, z - .1 + b * .19], [.085, .08, .085]); } for (const s of [-1, 1]) k.pon('box', '#8a5230', [x + s * 1.12, 1.35, z - .4], [.06, 2.7, .06]).pon('box', '#8a5230', [x + s * 1.12, 1.15, z + .5], [.06, 2.3, .06]); for (let i = 0; i < 8; i++) k.pon('box', i % 2 ? '#fffaf0' : c, [x - 1.12 + i * .32, 2.52, z + .1], [.32, .05, 1.4], [.32, 0, 0]); };
    puesto(-2.6, -1.35, '#e2473f', ['#ff8c1a', '#e2473f', '#ffd23f', '#37b86b']); puesto(0, -1.7, '#1fa3e0', ['#ffd23f', '#ff6a3d', '#8bd14a', '#c2306e']); puesto(2.6, -1.35, '#12a06a', ['#d9252a', '#8bd14a', '#ff9d2e', '#7a4fd8']); puesto(-5.6, -2.4, '#ffb400', ['#e2473f', '#8bd14a', '#ffd23f', '#ff8c1a']); puesto(5.6, -2.4, '#ff5d8f', ['#ffd23f', '#37b86b', '#e2473f', '#c2306e']);
    for (let i = 0; i < 7; i++) k.pon('cap', '#ffd23f', [-3.35 + i * .07, 1.75, -1], [.035, .16, .035], [.2, 0, (i - 3) * .1]); for (let i = 0; i < 30; i++) k.pon('cono', ['#ff4d7d', '#ffcf33', '#1fa3e0', '#37b86b'][i % 4], [-7 + i * .5, 3.6 - Math.sin((i % 10) / 9 * Math.PI) * .4, -.4], [.16, .28, .02], [Math.PI, 0, 0]);
    for (const [x, z, c] of [[-1.35, -.42, '#c98a4a'], [1.62, -.42, '#b9763f']]) { k.pon('cil', c, [x, .17, z - .2], [.24, .34, .24]); for (let i = 0; i < 12; i++) k.pon('bola', c === '#c98a4a' ? '#8bd14a' : '#ff8c1a', [x + (r() - .5) * .32, .37, z - .2 + (r() - .5) * .32], .07); }
  },
  calle(k, r) {
    P.piso(k, '#62bd6e', 80, 60); k.pon('box', '#58616b', [0, .012, 2.4], [80, .05, 4.4]); for (let i = -14; i < 15; i++) k.pon('box', '#ffd23f', [i * 1.5, .045, 2.5], [.8, .02, .1]); k.pon('box', '#cfc7b6', [0, .06, -.55], [80, .16, 1.6]); for (let i = 0; i < 7; i++) k.pon('box', '#ffffff', [-3.4, .048, .7 + i * .55], [1.9, .02, .3]);
    P.montanas(k, r, VERDES, -24, 3); P.colonial(k, -6, -4.2, 5, '#ff7f4a', '#1f8fd0', 0, 1); P.colonial(k, -.6, -4.2, 5.2, '#1f8fd0', '#ffcf33', 0, 2); P.colonial(k, 5, -4.2, 5, '#2fa35a', '#e2473f', 0, 1); P.colonial(k, 10.4, -4.2, 5, '#7a4fd8', '#ffcf33', 0, 2); P.arbol(k, -3.3, -1.7, 1.05); P.arbol(k, 2.7, -1.8, 1);
    k.pon('box', '#3a444d', [2.15, 1.35, -.15], [.09, 2.7, .09]).pon('box', '#22282e', [2.15, 2.75, -.1], [.32, .86, .26]); ['#ff3b3b', '#5a4a1a', '#1d4a2c'].forEach((c, i) => k.pon('bola', c, [2.15, 3.02 - i * .27, .02], [.095, .095, .05]));
    k.pon('box', '#3a444d', [-2.15, 1.1, -.15], [.07, 2.2, .07]).pon('cil', '#d9252a', [-2.15, 2.15, -.1], [.3, .05, .3], [Math.PI / 2, 0, 0]).pon('cil', '#ffffff', [-2.15, 2.15, -.07], [.22, .05, .22], [Math.PI / 2, 0, 0]).pon('box', '#222', [-2.21, 2.15, -.035], [.05, .2, .02]).pon('box', '#222', [-2.07, 2.15, -.035], [.09, .2, .02]);
    /* bicicleta nueva de Tomás */
    k.en(1.35, .14, .2, .25); for (const x of [-.42, .42]) { k.pon('dona', '#22282e', [x, .31, 0], [.29, .29, .16]); for (let i = 0; i < 4; i++) k.pon('box', '#c9d3da', [x, .31, 0], [.56, .008, .008], [0, 0, i * .785]); } for (const [x, y, l, a] of [[-.2, .47, .46, .62], [.1, .62, .5, 0], [.06, .46, .56, -.9], [-.24, .31, .4, 0], [.37, .47, .46, 1.86]]) k.pon('box', '#e2473f', [x, y, 0], [l, .04, .04], [0, 0, a]); k.pon('box', '#22282e', [-.17, .74, 0], [.24, .05, .11]).pon('box', '#22282e', [.31, .75, 0], [.05, .04, .42]); k.casa();
  },
  parque(k, r) {
    P.piso(k, '#5fc06c', 90, 90); k.pon('box', '#ecd6a6', [0, .015, 2], [3.6, .03, 8]).pon('cil', '#ecd6a6', [0, .012, -.2], [2.7, .03, 2.7]); P.montanas(k, r, ['#4a9f78', '#7cc0a0', '#a9dcc6'], -34, 2, 1.1); for (let i = 0; i < 14; i++) P.edificio(k, -19 + i * 2.9, -17 - r() * 5, 2.2, 3 + r() * 6, 2, ['#d9703f', '#c4562f', '#e08a55', '#f0e2c8'][i % 4], '#ffe9a8', r, .5);
    for (const [x, z, s] of [[-4.2, -3, 1.55], [4.3, -3.4, 1.7], [-7.5, -1.5, 1.4], [7.6, -1, 1.5], [-1.4, -6.5, 1.35], [2.6, -7.5, 1.5]]) P.arbol(k, x, z, s, r() < .5 ? '#2f9f58' : '#4bb56b');
    k.pon('box', '#b9763f', [0, .3, -.53], [2.6, .06, .5]).pon('box', '#b9763f', [0, .68, -.85], [2.6, .34, .06], [-.12, 0, 0]); for (const x of [-1.1, 1.1]) k.pon('box', '#3a444d', [x, .145, -.53], [.08, .29, .45]); for (const x of [-2.5, 2.5]) { k.pon('cil', '#3a444d', [x, 1.4, -1], [.04, 2.8, .04]).pon('bola', '#fff3c4', [x, 2.85, -1], .17); } P.pasto(k, r, 170, 20, 10, 0, 0);
  },
  beneficio(k, r) {
    S.finca(k, r); k.pon('box', '#c98a54', [0, .05, -.6], [6.4, .12, 3.4]); for (const x of [-3, 3]) for (const z of [-2.1, .9]) k.pon('box', '#8a5230', [x, 1.5, z], [.14, 3, .14]); k.pon('box', '#c4562f', [0, 3.15, -1.5], [7.2, .1, 2.2], [-.28, 0, 0]).pon('box', '#d9693d', [0, 3.15, .3], [7.2, .1, 2.2], [.28, 0, 0]); for (let i = 0; i < 5; i++) { k.pon('cap', '#d9b98a', [-2.6 + (i % 3) * .5, .38 + Math.floor(i / 3) * .42, -1.7], [.22, .3, .2], [0, 0, i % 2 ? .08 : -.05]); } P.mesa(k, 1.9, -1.5, 1.7, .7, .8, '#a4683a'); k.pon('box', '#d8a868', [1.9, .87, -1.5], [1.4, .05, .5]); for (let i = 0; i < 40; i++) k.pon('bola', '#e8d2a0', [1.3 + r() * 1.2, .91, -1.7 + r() * .4], [.03, .02, .022]);
  },
  toronto(k, r, noche) {
    P.piso(k, '#a9784f', 8, 7); P.pared(k, noche ? '#5a6fb0' : '#b9d3ea', 8, 3, -2.3, [.2, 1.6, 2.6, 1.5], '#ffffff'); P.lados(k, noche ? '#4e62a2' : '#a9c8e4', 8, 3, 6, -2.3); k.pon('box', '#7a4fd8', [0, .02, .3], [3.6, .03, 2.4]).pon('box', '#ffcf33', [0, .025, .3], [3.1, .03, 1.95]).pon('box', '#7a4fd8', [0, .03, .3], [2.8, .03, 1.7]);
    k.pon('box', noche ? '#8fa2d8' : '#f6fbff', [0, -1, -20], [90, .4, 34]); for (let i = 0; i < 16; i++) P.edificio(k, -17 + i * 2.2, -19 - r() * 6, 1.7, 4 + r() * 8, 1.7, ['#5a7fa8', '#7f9cc0', '#8f7fb0', '#6b8fae'][i % 4], '#ffe28a', r, noche ? .7 : .3); torre(k, 1.7, -17);
    P.sofa(k, -2.5, -1.45, 1.8, '#e2553a'); P.estante(k, 2.75, 1.4, -2.1, 1.3, 14, r); P.estante(k, 2.75, 1.95, -2.1, 1.3, 14, r); P.planta(k, 2, -1.7, 1.2, 0, '#ffcf33'); P.cuadro(k, -2.4, 2.1, -2.2, .8, .5, '#ffe9c4', '#e2473f', '#ffffff'); P.lampara(k, -.9, 2.3, -.5, '#ff7f4a');
  },
  pasillo(k, r) {
    P.piso(k, '#e7dcc4', 12, 8); for (let i = -6; i < 6; i++) for (let j = -3; j < 5; j++) if ((i + j) % 2) k.pon('box', '#cfe3ea', [i + .5, .004, j + .5], [1, .01, 1]); P.pared(k, '#fff2d0', 12, 3.4, -2.2); for (let i = 0; i < 17; i++) { const x = -4.9 + i * .56; if (Math.abs(x - .4) < .5) continue; k.pon('box', ['#1fa3e0', '#ff9d2e', '#12a18c'][Math.floor(i / 6)], [x, 1.05, -1.95], [.53, 2.05, .42]).pon('box', '#ffffff', [x + .17, 1.1, -1.73], [.03, .14, .03]); for (let j = 0; j < 3; j++) k.pon('box', '#0f5c80', [x, 1.75 + j * .06, -1.735], [.28, .018, .02]); }
    k.pon('box', '#8a5230', [.4, 1.1, -2.1], [.98, 2.2, .1]).pon('box', '#bfe6f7', [.4, 1.55, -2.04], [.4, .6, .04]).pon('box', '#d9252a', [0, 2.85, -2.08], [7.2, .5, .05]).pon('box', '#ffffff', [0, 2.85, -2.05], [6.9, .3, .03]); for (let i = 0; i < 11; i++) k.pon('box', '#d9252a', [-2.9 + i * .58, 2.85, -2.03], [.3, .1, .02]);
    k.pon('box', '#c98a54', [-3.6, 2.75, -2.06], [1.5, .62, .05]); for (let i = 0; i < 6; i++) k.pon('box', ['#ffd23f', '#ff8f6b', '#8fd06a'][i % 3], [-4.1 + (i % 3) * .48, 2.88 - Math.floor(i / 3) * .28, -2.02], [.3, .22, .02], [0, 0, (r() - .5) * .2]); for (const x of [-3, 0, 3]) k.pon('box', '#fffbe6', [x, 3.38, .2], [1.6, .05, .4]); P.planta(k, 4.1, -1.2, 1.6);
  },
  oficina(k, r) {
    P.piso(k, '#7a4a30', 9, 7); P.pared(k, '#2f6f7a', 9, 3.2, -2.4, [-2.2, 1.75, 1.6, 1.5], '#f2e3c4'); P.lados(k, '#2a6370', 9, 3.2, 6, -2.4); P.montanas(k, r, ['#e28a3f', '#d9603b', '#c79a3f'], -13, 2, .5); P.arbol(k, -2.6, -6, 1.2, '#e8842c'); for (let f = 0; f < 5; f++) P.estante(k, 1.6, .5 + f * .52, -2.18, 3.4, 40, r); k.pon('box', '#8a5230', [-.12, 1.5, -2.2], [.07, 2.9, .3]).pon('box', '#8a5230', [3.34, 1.5, -2.2], [.07, 2.9, .3]);
    P.mesa(k, 0, .35, 1.9, .8, .74, '#9a5c34'); P.portatil(k, .45, .78, .42, -.5); P.taza(k, -.3, .78, .5, '#ffcf33'); k.pon('box', '#ffffff', [-.55, .79, .3], [.24, .02, .32], [0, .3, 0]); P.mapa(k, -3.55, 1.9, -2.28, .8, .6); P.planta(k, -3.6, -1.5, 1.4);
  },
  museo(k, r) {
    P.piso(k, '#43395a', 14, 9); P.pared(k, '#5a2f63', 14, 4, -3); P.lados(k, '#4d2856', 14, 4, 7, -3);
    const vit = (x, z, f) => { k.pon('box', '#2c2440', [x, .5, z], [.8, 1, .8]).pon('box', '#ffcf33', [x, 1.01, z], [.84, .03, .84]); f(x, 1.03, z); for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) k.pon('box', '#cfe9f5', [x + a * .39, 1.45, z + b * .39], [.02, .85, .02]); k.pon('box', '#cfe9f5', [x, 1.88, z], [.8, .02, .8]); };
    const oro = '#f7b522', o2 = '#ffd766'; vit(-3.3, -1.5, (x, y, z) => { k.pon('bola', oro, [x, y + .28, z], [.18, .22, .18]).pon('cil', o2, [x, y + .52, z], [.07, .14, .07]).pon('cil', oro, [x, y + .05, z], [.12, .1, .12]); }); vit(3.3, -1.5, (x, y, z) => { k.pon('cono', oro, [x, y + .22, z], [.17, .44, .1]).pon('bola', o2, [x, y + .5, z], [.1, .1, .07]); for (const s of [-1, 1]) k.pon('box', o2, [x + s * .2, y + .3, z], [.2, .06, .04], [0, 0, s * .5]); });
    /* la vitrina vacía: aquí estaba la máscara */
    vit(0, -1.7, (x, y, z) => { k.pon('cono', '#8a7aa8', [x, y + .1, z], [.06, .2, .06]); });
    for (const x of [-3.3, 0, 3.3]) { k.pon('box', '#ffcf33', [x, 2.65, -2.9], [1.5, 1, .05]).pon('box', ['#1f8fd0', '#2c1a38', '#e2553a'][Math.round(x / 3.3) + 1], [x, 2.65, -2.86], [1.36, .86, .05]); if (x) { k.pon('cil', oro, [x, 2.65, -2.82], [.26, .03, .26], [Math.PI / 2, 0, 0]); for (let i = 0; i < 12; i++) k.pon('box', o2, [x + Math.cos(i * .5236) * .34, 2.65 + Math.sin(i * .5236) * .34, -2.82], [.09, .04, .02], [0, 0, i * .5236]); } } for (const x of [-1.9, 1.9]) k.pon('cil', '#ffcf33', [x, .45, -.7], [.03, .9, .03]).pon('bola', '#ffcf33', [x, .92, -.7], .05); for (let i = 0; i < 19; i++) k.pon('bola', '#d9252a', [-1.9 + i * .211, .85 - Math.sin(i / 18 * Math.PI) * .22, -.7], .035);
  },
  balcon(k, r) {
    P.piso(k, '#8a5f43', 8, 5); k.pon('box', '#1a2550', [0, -6, -24], [120, .4, 60]); for (let i = 0; i < 26; i++) P.edificio(k, -27 + i * 2.2, -13 - r() * 13, 1.9, 2 + r() * 11, 1.8, ['#27356f', '#32437f', '#3b2f6f', '#2a4a7a'][i % 4], ['#ffe28a', '#ffc36b', '#9fe3ff'][i % 3], r, .62); torre(k, 3, -14); for (let i = 0; i <= 26; i++) k.pon('box', '#dfe6f5', [-3.9 + i * .3, .55, -1.3], [.035, 1, .035]); k.pon('box', '#ffffff', [0, 1.07, -1.3], [8, .07, .12]);
    for (let i = 0; i < 24; i++) { const x = -3.8 + i * .33; k.pon('box', '#33406e', [x, 2.62 - Math.sin((i % 8) / 7 * Math.PI) * .22, -1.25], [.33, .012, .012]); } P.planta(k, -3, -.8, 1.4, 0, '#e2553a'); P.planta(k, 3, -.8, 1.4, 0, '#12a18c'); k.pon('box', '#e2473f', [2.05, .34, -.3], [.5, .68, .26]).pon('box', '#ffcf33', [2.05, .74, -.3], [.2, .08, .05]).pon('box', '#a93028', [2.05, .34, -.16], [.4, .03, .02]);
  },
  estudio(k, r) {
    P.piso(k, '#33265f', 9, 7); P.pared(k, '#3d2d78', 9, 3.4, -2.3); P.lados(k, '#352768', 9, 3.4, 6, -2.3); for (let i = 0; i < 15; i++) for (let j = 0; j < 5; j++) { if (Math.abs(i - 7) < 3 && j > 1) continue; k.pon('cono', (i + j) % 2 ? '#5b46a8' : '#4a3891', [-4 + i * .57, .55 + j * .57, -2.15], [.38, .16, .38], [Math.PI / 2, Math.PI / 4, 0]); }
    k.pon('box', '#241a4d', [0, 2.35, -2.17], [3.1, 1.15, .1]); P.mesa(k, 0, .45, 2.3, .85, .6, '#ff7f4a'); for (const x of [-.52, .52]) { k.pon('cil', '#20242c', [x, .65, .6], [.09, .03, .09]).pon('cil', '#20242c', [x, .79, .6], [.012, .3, .012], [0, 0, x * -.4]).pon('cap', '#cfd6e2', [x * .88, .95, .61], [.042, .06, .042], [0, 0, x * -.5]).pon('cil', '#ff4d7d', [x * .88, .93, .61], [.046, .022, .046], [0, 0, x * -.5]); } P.taza(k, -.98, .635, .5, '#5fe0c8'); P.portatil(k, 0, .635, .62, 0); P.planta(k, -3.5, -1.5, 1.6, 0, '#5fe0c8'); P.planta(k, 3.5, -1.5, 1.4, 0, '#ffcf33');
  },
  auditorio(k, r) {
    P.piso(k, '#8a4b2a', 16, 9); k.pon('box', '#a55f35', [0, .02, -.2], [12, .05, 5]); P.pared(k, '#7d1f3a', 16, 5, -3); for (let i = 0; i < 32; i++) k.pon('cil', i % 2 ? '#a02a4c' : '#8c2342', [-7.8 + i * .5, 2.5, -2.8], [.27, 5, .15]); k.pon('box', '#1d2a55', [0, 3, -2.55], [4.8, 1.7, .08]).pon('box', '#ffcf33', [0, 3.9, -2.55], [5, .08, .12]).pon('box', '#ffcf33', [0, 2.1, -2.55], [5, .08, .12]);
    for (const x of [-1, 1]) { k.en(x * 1.05, .045, .35, x * -.45).pon('box', '#6b3a22', [0, .44, 0], [.7, .88, .4]).pon('box', '#ffcf33', [0, .55, .205], [.28, .28, .02]).pon('box', '#6b3a22', [0, .9, -.02], [.8, .05, .5]).casa(); } for (const x of [-5, 5]) P.planta(k, x, -1.5, 1.9, 0, '#ffcf33');
    for (let f = 0; f < 2; f++) for (let i = 0; i < 11; i++) k.pon('bola', ['#3a2018', '#1d1414', '#c8792f', '#e9e4dc'][Math.floor(r() * 4)], [-5 + i * 1 + f * .5, .28 - f * .3, 4.6 + f * .9], [.2, .22, .2]).pon('cap', ['#1fa3e0', '#ffb400', '#ff4d7d', '#12a18c'][Math.floor(r() * 4)], [-5 + i * 1 + f * .5, -.22 - f * .3, 4.6 + f * .9], [.26, .26, .2]);
  },
  mirador(k, r) {
    P.piso(k, '#5ea765', 26, 9); P.montanas(k, r, ['#4d8f7a', '#8a7fb0', '#c98fa8'], -20, 3, .8); for (let i = 0; i < 9; i++) P.palma(k, -14 + i * 3.6 + r() * 1.4, -7 - r() * 9, 8 + r() * 5, 1.15); k.pon('box', '#b9763f', [0, .04, .3], [6.5, .12, 3.6]); for (let i = 0; i < 14; i++) k.pon('box', '#9a5c34', [-3 + i * .47, .105, .3], [.03, .01, 3.6]); for (let i = 0; i <= 10; i++) k.pon('box', '#8a5230', [-3.2 + i * .64, .62, -1.35], [.09, 1.1, .09]); for (const y of [.65, 1.15]) k.pon('box', '#a4683a', [0, y, -1.35], [6.6, .09, .1]); P.pasto(k, r, 90, 20, 5, 0, -2); for (let i = 0; i < 8; i++) P.cafeto(k, (i < 4 ? -4.6 : 3.7) - (i < 4 ? i : 3 - i) * .85, -.7 + (i % 2) * .5, 1, r);
  }
};
function torre(k, x, z) { k.pon('tubo', '#d9dee8', [x, 4.6, z], [.32, 11.5, .32]).pon('cil', '#eef2f8', [x, 8.7, z], [.95, .5, .95]).pon('cil', '#e2473f', [x, 9.05, z], [.7, .22, .7]).pon('cil', '#d9dee8', [x, 11.8, z], [.07, 5.6, .07]).pon('bola', '#ff4d4d', [x, 14.6, z], .14); }

const llamada = (izq, der, setA, setB, luz, sitio) => ({zonas: [setA, setB], luz, marcas: Object.assign(marcas(izq, izq.length > 1 ? sitio || [[-.36, .15, .22], [.38, .05, -.2]] : [[0, .1, 0]], {zona: 0, tel: 0}), marcas(der, [[0, .1, 0]], {zona: 1, tel: 1})), llama: 1});
/* Un escenario por episodio */
export const PLAN = {
  a1u1: llamada(['V'], ['A'], 'cuarto', 'accra', 'manana'), a1u2: llamada(['T', 'V'], ['A'], 'casa', 'accra', 'interior'), a1u3: Object.assign(llamada(['V'], ['A'], 'calle', 'accra', 'manana'), {ajuste: {V: {y: .14, z: .02}}}), a1u4: llamada(['V', 'T'], ['A'], 'cuarto', 'accra', 'interior'),
  a1u5: {zonas: ['casa'], luz: 'interior', marcas: marcas(['V', 'A', 'T'], D3)}, a2u1: Object.assign(llamada(['V', 'T'], ['A'], 'salento', 'accra', 'dia', [[-.36, -.1, .16], [.37, -.08, -.18]]), {silla: '#ffcf33', apoyos: [{x: 0, z: .55, w: 1.1, d: .66, h: .63}], ajuste: {V: {sit: 1}, T: {sit: 1, y: .08, cuelga: 1}}}),
  a2u2: {zonas: ['plaza'], luz: 'manana', marcas: marcas(['A', 'V', 'M', 'F'], [[-1.25, .55, .85], [-.35, .15, .35], [.5, .2, -.25], [1.4, .35, -.95]])}, a2u3: {zonas: ['casa'], luz: 'noche', noche: 1, mesa: 1, apoyos: [{x: 0, z: .55, w: 1.7, d: .8, h: .635}], marcas: marcas(['T', 'V', 'A', 'M'], [[-1.14, .42, 1.1], [-.4, -.13, .2], [.4, -.13, -.2], [1.14, .42, -1.1]], {sit: 1}), ajuste: {T: {y: .08, cuelga: 1}}},
  a2u4: {zonas: ['casa'], luz: 'noche', noche: 1, marcas: marcas(['V', 'A', 'T', 'M'], D4)}, a2u5: {zonas: ['calle'], luz: 'dia', marcas: Object.fromEntries(Object.entries(marcas(['T', 'V', 'A', 'M'], [[.75, -.35, -.15], [-.15, -.55, .1], [-.9, -.4, .45], [-1.6, -.15, .85]])).map(([a, b]) => [a, Object.assign(b, {y: .14})]))},
  b1u1: {zonas: ['finca'], luz: 'manana', marcas: marcas(['V', 'S'], D2), ajuste: {V: {y: .025}, S: {y: .025}}}, b1u2: {zonas: ['salento'], luz: 'dia', silla: '#ffcf33', apoyos: [{x: 0, z: .55, w: 1.1, d: .66, h: .63}], marcas: marcas(['S', 'V'], [[-.76, .32, 1], [.76, .32, -1]], {sit: 1})}, b1u3: Object.assign(llamada(['V'], ['S'], 'finca', 'parque', 'tarde'), {ajuste: {V: {y: .025}, S: {y: .027}}}), b1u4: {zonas: ['parque'], luz: 'tarde', marcas: marcas(['S', 'V'], [[-.5, -.55, .5], [.5, -.55, -.5]], {sit: 1}), ajuste: {S: {banco: 1, y: .025}, V: {banco: 1, y: .025}}}, b1u5: {zonas: ['beneficio'], luz: 'dia', marcas: marcas(['G', 'S', 'V'], D3), ajuste: {G: {y: .11}, S: {y: .11}, V: {y: .11, cadera: 1}}},
  b2u1: {zonas: ['toronto'], luz: 'nieve', nieve: 1, marcas: marcas(['K', 'V'], D2), ajuste: {K: {y: .045, cadera: 1}, V: {y: .045}}}, b2u2: {zonas: ['pasillo'], luz: 'interior', marcas: marcas(['O', 'V'], D2)}, b2u3: {zonas: ['oficina'], luz: 'tarde', apoyos: [{x: 0, z: .35, w: 1.9, d: .8, h: .775}], marcas: marcas(['V', 'K', 'R'], [[-1.32, .3, .95], [-.35, -.36, .3], [1.32, .15, -.95]]), ajuste: {V: {apoya: 0}, R: {apoya: 0, cadera: 1}}}, b2u4: {zonas: ['museo'], luz: 'estudio', marcas: marcas(['O', 'K', 'V'], [[-1.05, .3, .75], [0, .15, .05], [1.05, .3, -.75]])}, b2u5: {zonas: ['balcon'], luz: 'noche', marcas: marcas(['K', 'V'], D2)},
  c1u1: {zonas: ['estudio'], luz: 'estudio', silla: '#5fe0c8', cartel: 'THE CEIBA TALKS', apoyos: [{x: 0, z: .45, w: 2.3, d: .85, h: .635}], marcas: marcas(['D', 'V'], [[-.62, -.165, .5], [.62, -.165, -.5]], {sit: 1})}, c1u2: {zonas: ['estudio'], luz: 'estudio', silla: '#5fe0c8', cartel: 'TRUTH OR KINDNESS?', apoyos: [{x: 0, z: .45, w: 2.3, d: .85, h: .635}], marcas: marcas(['D', 'V'], [[-.62, -.165, .5], [.62, -.165, -.5]], {sit: 1})}, c1u3: {zonas: ['estudio'], luz: 'estudio', silla: '#5fe0c8', cartel: 'FACT OR FICTION?', apoyos: [{x: 0, z: .45, w: 2.3, d: .85, h: .635}], marcas: marcas(['D', 'R', 'V'], [[-.84, -.165, .5], [0, -.175, 0], [.84, -.165, -.5]], {sit: 1})}, c1u4: {zonas: ['auditorio'], luz: 'estudio', cartel: 'THE GREAT AI DEBATE', apoyos: [{x: -1.05, z: .35, w: .8, d: .5, h: .97, ry: .45}, {x: 1.05, z: .35, w: .8, d: .5, h: .97, ry: -.45}], marcas: marcas(['D', 'V'], [[-1.24, -.045, .45], [1.24, -.045, -.45]]), ajuste: {D: {y: .045}, V: {y: .045}}}, c1u5: {zonas: ['mirador'], luz: 'tarde', marcas: Object.fromEntries(Object.entries(marcas(['S', 'V'], D2)).map(([a, b]) => [a, Object.assign(b, {y: .1})]))}
};
for (const k in PLAN) for (const id in PLAN[k].ajuste || {}) Object.assign(PLAN[k].marcas[id], PLAN[k].ajuste[id]);
export const SEP = 200;
export function montar(id) {
  const pl = PLAN[id] || PLAN.b1u1, g = new T.Group(), pasos = [], r = rng([...id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)), L = LUCES[pl.luz];
  pl.zonas.forEach((z, i) => {
    const k = new Kit(), X = i * SEP; S[z](k, r, pl.noche);
    if (pl.mesa) { P.mesa(k, 0, .55, 1.7, .8, .6, '#a4683a'); for (const [x, q] of [[-.56, .66], [-.38, .4], [.38, .4], [.56, .66]]) k.pon('cil', '#ffffff', [x, .642, q], [.105, .015, .105]).pon('bola', '#e8a23c', [x, .655, q], [.06, .03, .055]); k.pon('tubo', '#e2553a', [0, .72, .62], [.13, .17, .13], [Math.PI, 0, 0]).pon('cil', '#ffcf6b', [0, .8, .62], [.12, .01, .12]); }
    /* cada silla se hace a la medida de quien se sienta */
    for (const id in pl.marcas) { const m = pl.marcas[id]; if (m.sit && !m.banco && (m.zona || 0) === i) P.silla(k, m.x, m.z, m.ry, pl.silla || '#d9822b', .338 * ROL[id].alto, m.y || 0); }
    const h = new T.Group(); h.position.x = X; h.add(k.malla(MATE)); g.add(h);
    if (pl.cartel) h.add(letrero(pl.cartel, z === 'auditorio' ? [0, 3, -2.49, 4.6, 1.5] : [0, 2.35, -2.1, 3, 1.05]));
    if (['finca', 'salento', 'parque', 'beneficio', 'mirador', 'calle'].includes(z)) for (let j = 0; j < 3; j++) { const m = mariposa(['#ffcf33', '#1fa3e0', '#ff7f4a'][j], (j - 1) * 1.7, 1.25 + j * .3, -.9 - j * .3, j * 2.1); h.add(m); pasos.push(m.userData.paso); }
    if (z === 'balcon' || pl.noche) { const k2 = new Kit(); if (z === 'balcon') { for (let j = 0; j < 24; j++) k2.pon('bola', ['#ffe28a', '#ff9fb8', '#9fe3ff'][j % 3], [-3.8 + j * .33, 2.55 - Math.sin((j % 8) / 7 * Math.PI) * .22, -1.25], .05); } for (let j = 0; j < 130; j++) { const a = -Math.PI * (.12 + r() * .76), e = .16 + r() * .9; k2.pon('roca', '#ffffff', [Math.cos(a) * Math.cos(e) * 80, Math.sin(e) * 80, Math.sin(a) * Math.cos(e) * 80], .1 + r() * .16); } h.add(k2.malla(LUZ, false)); }
    const cie = cielo(...L.cielo); h.add(cie);
    if (pl.nieve) { const m = motas(240, '#ffffff', .16, [16, 9, 9, -8], [.25, -.9], r); h.add(m); pasos.push(m.userData.paso); }
    else if (pl.luz === 'tarde' || pl.luz === 'manana') { const m = motas(46, '#fff2b8', .045, [7, 3, 4, .3], [.04, .07], r); h.add(m); pasos.push(m.userData.paso); }
  });
  return {grupo: g, pl, luz: L, pasos};
}
function letrero(txt, [x, y, z, w, h]) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); const q = c.getContext('2d'); q.textAlign = 'center'; q.textBaseline = 'middle';
  const W = txt.split(' '), ls = W.length > 2 ? [W.slice(0, Math.ceil(W.length / 2)).join(' '), W.slice(Math.ceil(W.length / 2)).join(' ')] : [txt], f = Math.min(c.height / (ls.length * 1.25), 1024 / Math.max(...ls.map(l => l.length)) * 1.55); q.font = `800 ${f}px Bricolage, system-ui, sans-serif`;
  ls.forEach((l, i) => { const yy = c.height * (i + .5) / ls.length; q.shadowColor = '#ff4d9d'; q.shadowBlur = 42; q.fillStyle = i ? '#ffd23f' : '#ffffff'; q.fillText(l, 512, yy); q.fillText(l, 512, yy); });
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map: t, transparent: true, fog: false, toneMapped: false})); m.position.set(x, y, z); return m;
}
