/* Lucerna · cine: proyecta un capítulo en 3D con cámara, luz, actuación y subtítulos. Se carga solo cuando el estudiante abre una escena. */
import * as T from './three.module.min.js';
import {montar, donde} from './escenas.js';
import {persona, posar, mover, actuar, perro, posarPerro, moverPerro, foco} from './gente.js';

const E = (a, b, k) => a + (b - a) * k, V3 = (x, y, z) => new T.Vector3(x, y, z);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const IC = {
  x: '<path d="M6 6l12 12M18 6L6 18"/>', ant: '<path d="M18 6l-8 6 8 6zM6 6v12"/>', sig: '<path d="M6 6l8 6-8 6zM18 6v12"/>', pla: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', pau: '<path d="M8 5v14M16 5v14" stroke-width="3.4"/>', rep: '<path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4"/>'
}, ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
let ABIERTA = null;

/* Reparto: una lista de personajes por cada lugar */
function elenco(M) {
  return M.zonas.map(({z, grupo, pl}) => { const R = {}; for (const id in z.m) { const m = z.m[id]; let o; if (m.perro) { o = perro(id); posarPerro(o, m); o.mover = moverPerro; } else { o = persona(id, m.rol); posar(o, m, pl); o.mover = mover; } o.zona = 0; o.desde = m.ab || 0; o.desp = m.dormit || 0; grupo.add(o.root); R[id] = o; } return R; });
}
function luces(L) {
  const g = new T.Group(), fre = new T.DirectionalLight('#fff4e6', .95), sol = new T.DirectionalLight(L.sol, L.si), con = new T.DirectionalLight(L.contra, L.ci), hem = new T.HemisphereLight(L.hc, L.hs, L.hi);
  sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -.0006; sol.shadow.normalBias = .03; sol.shadow.radius = 5;
  const c = sol.shadow.camera; c.left = -5; c.right = 5; c.top = 5; c.bottom = -4; c.near = .5; c.far = 26; c.updateProjectionMatrix();
  g.add(fre, fre.target, sol, sol.target, con, con.target, hem); g.userData.fre = fre; g.userData.en = X => { sol.position.set(X + L.sp[0], L.sp[1], L.sp[2]); sol.target.position.set(X, .8, 0); fre.position.set(X - L.sp[0] * .5, 2.2, 8); fre.target.position.set(X, 1.2, 0); con.position.set(X - L.sp[0] * .8, 4, -5); con.target.position.set(X, 1, 0); }; return g;
}
/* Tomas: devuelve posición y punto de mira. La cámara busca el rostro: quien aprende necesita ver la boca */
function toma(tipo, R, ids, quien, asp, fov) {
  const tv = Math.tan(fov * Math.PI / 360), th = tv * asp, dir = a => V3(Math.sin(a), 0, Math.cos(a)), cabe = (alto, ancho) => Math.max(alto / 2 / tv, ancho / 2 / th), o = R[quien] || R[ids[0]], c = o.cara; let mir = o.ry; if (o.mira && !o.perro) { let q = Math.atan2(o.mira.x - c.x, o.mira.z - c.z) - o.ry; q = Math.atan2(Math.sin(q), Math.cos(q)); mir += Math.max(-1.15, Math.min(1.15, q)) * .8; } const lado = Math.sign(mir) || 1, giro = f => Math.max(-.9, Math.min(.9, mir * f));
  if (o.perro && tipo !== 'amplia' && tipo !== 'lejos') { const d = cabe(1.15, 1.35), a = giro(.6); return {p: c.clone().addScaledVector(dir(a), d).add(V3(0, .32, 0)), m: c.clone().add(V3(0, -.02, 0))}; }
  if (tipo === 'cerca') { const d = cabe(.98, .8), a = giro(.95); return {p: c.clone().addScaledVector(dir(a), d).add(V3(0, .04, 0)), m: c.clone().add(V3(lado * .05 * asp, -.1, 0))}; }
  if (tipo === 'medio') { const d = cabe(1.35, 1.15), a = giro(.8); return {p: c.clone().addScaledVector(dir(a), d).add(V3(0, .1, 0)), m: c.clone().add(V3(lado * .16 * Math.min(1, asp), -.3, 0))}; }
  if (tipo === 'hombro') {
    const otro = ids.map(i => R[i]).filter(x => x !== o && !x.perro && Math.abs(x.cara.x - c.x) > .6 && Math.abs(x.cara.y - c.y) < .5).sort((a, b) => (b.cara === o.mira) - (a.cara === o.mira) || a.cara.distanceTo(c) - b.cara.distanceTo(c))[0];
    if (otro && Math.sign(otro.cara.x - c.x) === lado) { const q = otro.cara, d = q.clone().sub(c).setY(0).normalize(); return {p: q.clone().addScaledVector(d, .62).add(V3(0, .14, .74)), m: c.clone().add(V3(0, -.1, 0)), h: 1}; }
    return toma('medio', R, ids, quien, asp, fov);
  }
  const g = ids.map(i => R[i]), xs = g.map(x => x.cara.x), a = Math.min(...xs), b = Math.max(...xs), y = Math.max(...g.map(x => x.cara.y)), z = g.reduce((s, x) => s + x.cara.z, 0) / g.length, am = tipo === 'amplia', le = tipo === 'lejos';
  if (le) { const d = cabe(4.6, Math.min(b - a + 2, 5)); return {p: V3((a + b) / 2 + .8, y + .5, z + d), m: V3((a + b) / 2, y + .28, z), le: 1}; }
  const d = cabe(am ? 2.5 : 1.7, b - a + (am ? 1.4 : .95)); return {p: V3((a + b) / 2 + (am ? .5 : -.25), y + (am ? .28 : .05), z + d), m: V3((a + b) / 2, y - (am ? .55 : .38), z)};
}

/* opt: key, titulo, sub, story, gente, M (quita macrones si el estudiante lo pide), voz(texto, quién, ritmo) → promesa, el (audio), calla, alver, foto, calma */
export async function abrir(opt) {
  if (ABIERTA) ABIERTA.cerrar();
  const {key, story: S, gente, M: mac, calla: stop} = opt, quiet = opt.calma ?? matchMedia('(prefers-reduced-motion: reduce)').matches, M = montar(key), FOV = 30, habla = [...new Set(S.map(l => l.w))].filter(k => k !== 'N'), HIST = S.map(l => [l.w, l.la]);
  let subs = 2, i = -1, corre = false, papel = '', tk = 0, reloj = 0, vivo = true, zi = -1; try { subs = +(localStorage.getItem('lucerna-cine') ?? 2); } catch (e) {}
  const d = document.createElement('dialog'); d.className = 'cinema'; d.setAttribute('aria-label', 'Escena en 3D: ' + opt.titulo); const nom = q => esc(mac(gente[q].name));
  d.innerHTML = `<div class="ci-top"><b lang="la">${esc(opt.titulo)}</b><button class="ci-b" data-k="x" aria-label="Cerrar la escena">${ico('x')}</button></div>
<div class="ci-vista"><canvas aria-hidden="true"></canvas><i class="ci-velo"></i><div class="ci-tit"><b lang="la">${esc(opt.titulo)}</b><span>${esc(opt.sub)}</span></div><div class="ci-fin" hidden></div></div>
<div class="ci-sub" aria-live="polite"></div>
<div class="ci-man"><div class="ci-pas" aria-hidden="true">${S.map(() => '<i></i>').join('')}</div><div class="ci-fila"><button class="ci-b" data-k="ant" aria-label="Frase anterior">${ico('ant')}</button><button class="ci-b ci-g" data-k="pla" autofocus aria-label="Pausar">${ico('pau')}</button><button class="ci-b" data-k="sig" aria-label="Frase siguiente">${ico('sig')}</button></div>
<div class="ci-op"><label>Subtítulos <select data-k="subs"><option value="0">Ninguno</option><option value="1">Latín</option><option value="2">Latín y español</option></select></label><label>Actúa <select data-k="papel"><option value="">Solo mirar</option>${habla.map(k => `<option value="${k}">${nom(k)}</option>`).join('')}</select></label></div></div>`;
  const $ = q => d.querySelector(q), cv = $('canvas'), ren = new T.WebGLRenderer({canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.foto});
  ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.NeutralToneMapping; let dpr = Math.min(2, window.devicePixelRatio || 1); ren.setPixelRatio(dpr);
  const esco = new T.Scene(); esco.add(M.grupo); esco.fog = new T.Fog('#fff', 20, 80); const RR = elenco(M), LZ = M.zonas.map((q, j) => { const l = luces(q.luz); l.userData.en(j * 200); l.visible = false; esco.add(l); return l; });
  const cam = new T.PerspectiveCamera(FOV, 1, .08, 130), g = {p: V3(0, 1.5, 5), m: V3(0, 1.4, 0), t: 0}; let W = 0, H = 0, R = RR[0];
  const medir = () => { const r = $('.ci-vista').getBoundingClientRect(); W = Math.max(2, Math.round(r.width)); H = Math.max(2, Math.round(r.height)); ren.setSize(W, H, false); };
  const EN = k => { const r = {}; for (const id in R) if (R[id].desde <= Math.max(0, k)) r[id] = R[id]; return r; };
  function lugar(z) {
    if (z === zi) return false; const antes = zi; zi = z; R = RR[z]; const L = M.zonas[z].luz; M.grupo.children.forEach((q, j) => { q.visible = j === z; }); LZ.forEach((l, j) => { l.visible = j === z; }); esco.fog.color.set(L.niebla); esco.fog.near = L.n[0]; esco.fog.far = L.n[1]; ren.toneMappingExposure = L.exp;
    if (antes >= 0 && !opt.foto) { const v = $('.ci-velo'); v.classList.remove('va'); void v.offsetWidth; v.classList.add('va'); } return true;
  }
  const corte = (tipo, quien, ids) => { const s = toma(tipo, R, ids, quien, W / H, FOV); g.p.copy(s.p); g.m.copy(s.m); g.t = 0; g.dir = i % 2 ? 1 : -1; g.tipo = tipo; };
  function encuadre(nv) {
    const n = S.length, k = Math.max(0, Math.min(n - 1, i)), nueva = lugar(donde(key, k)) || nv, V = EN(k), ids = Object.keys(V), lejos = M.zonas[zi].z.lejos;
    for (const id in R) { const o = R[id], ve = !!V[id]; if (ve && !o.root.visible || nueva) { if (o.entra && o.anda == null && ve) o.anda = quiet || opt.foto ? 0 : 1; } o.root.visible = ve; if (o.desp) o.dormit = i < o.desp ? 1 : 0; }
    if (i < 0 || i >= n) return corte(lejos ? 'lejos' : 'amplia', ids[0], ids);
    const w = S[i].w, f = V[w] ? w : foco(S[i].la, ids), primera = i === 0 || donde(key, i - 1) !== zi, prev = i ? S[i - 1].w : '';
    if (!f) return corte(lejos && (primera || i % 3 === 0) ? 'lejos' : 'amplia', ids[0], ids);
    if (primera) return corte(lejos && !V[w] ? 'lejos' : ids.length > 1 ? (ids.length > 3 ? 'amplia' : 'dos') : 'amplia', f, ids);
    let t = V[w] ? (w === prev ? ['cerca', 'medio'][i % 2] : ['hombro', 'cerca', 'medio', 'hombro', 'dos', 'cerca'][i % 6]) : ['medio', 'amplia', 'cerca', 'dos'][i % 4]; if (t === 'dos' && ids.length > 2) t = V[w] ? 'medio' : 'amplia'; if (t === 'hombro' && W / H < .8) t = 'medio'; if (R[f].anda > 0) t = 'amplia'; corte(t, f, ids);
  }
  const sub = () => {
    const c = $('.ci-sub'); if (i < 0 || i >= S.length) return void (c.innerHTML = ''); const l = S[i], q = l.w, mio = papel === q; c.style.setProperty('--c', gente[q].color);
    c.innerHTML = `<b class="q">${mio ? 'Tu turno: ' : ''}${nom(q)}</b>${subs || mio ? `<p lang="la">${esc(mac(l.la))}</p>` : '<p class="oido">Escucha y mira</p>'}${subs > 1 ? `<small>${esc(l.es)}</small>` : ''}${mio ? '<button class="ci-ya">Ya lo dije</button>' : ''}`; const y = c.querySelector('.ci-ya'); if (y) y.onclick = () => seguir();
  };
  const pinta = () => { d.querySelectorAll('.ci-pas i').forEach((x, k) => x.className = k < i ? 'y' : k === i ? 'on' : ''); const b = $('[data-k=pla]'); b.innerHTML = ico(corre ? 'pau' : 'pla'); b.setAttribute('aria-label', corre ? 'Pausar' : 'Reproducir'); };
  const calla = () => { clearTimeout(reloj); tk++; stop(); for (const r of RR) for (const k in r) r[k].habla = 0; };
  const av = () => { const e = opt.el; return e && !e.paused && e.duration > 0 && isFinite(e.duration) ? e.currentTime / Math.max(.1, e.duration - .35) : null; };
  function decir() {
    calla(); const my = tk, l = S[i]; $('.ci-tit').classList.add('fuera'); $('.ci-fin').hidden = true; const nv = lugar(donde(key, i)), V = EN(i); actuar(V, HIST, i, av, foco(l.la, Object.keys(V))); encuadre(nv); sub(); pinta(); const o = V[l.w]; if (papel === l.w) return void (o && (o.habla = 0)); if (opt.foto || opt.mudo) return;
    const t0 = performance.now(), fin = () => { if (my !== tk) return; const falta = performance.now() - t0 < 700 ? 900 + l.la.length * 62 : 0; clearTimeout(reloj); reloj = setTimeout(() => { if (my !== tk) return; if (o) o.habla = 0; if (corre) reloj = setTimeout(() => my === tk && seguir(), 420 + (i * 137 % 5) * 90); }, falta); };
    Promise.resolve(opt.voz(l.la, l.w, 1)).then(fin, fin); reloj = setTimeout(fin, 7000 + l.la.length * 190);
  }
  function seguir() { if (i + 1 < S.length) { i++; decir(); } else acaba(); }
  function acaba() {
    calla(); corre = false; i = S.length; encuadre(); pinta(); sub(); const f = $('.ci-fin'); f.hidden = false;
    f.innerHTML = `<b lang="la">${papel ? 'Optimē ēgistī!' : 'Fīnis'}</b><p>${papel ? 'Actuaste la escena completa. Prueba ahora con otro personaje.' : subs ? 'Mírala otra vez sin subtítulos: el oído aprende cuando se esfuerza un poco.' : 'La viste sin subtítulos. Ahora actúa tú: elige un personaje y di sus frases.'}</p><div class="row">${subs && !papel ? '<button class="btn oro" data-f="sin">Verla sin subtítulos</button>' : habla.length ? `<button class="btn oro" data-f="act">${papel ? 'Repetir' : 'Actuar un papel'}</button>` : ''}<button class="btn alt" data-f="x">Cerrar</button></div>`;
    f.querySelector('.btn').focus(); f.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const k = b.dataset.f; if (k === 'x') return cerrar(); if (k === 'sin') pon(0); if (k === 'act' && !papel) { papel = habla[0]; $('[data-k=papel]').value = papel; } empezar(); }); if (opt.alver) opt.alver(papel);
  }
  const pon = v => { subs = v; $('[data-k=subs]').value = v; try { localStorage.setItem('lucerna-cine', v); } catch (e) {} sub(); };
  function empezar() { calla(); i = -1; corre = true; $('.ci-fin').hidden = true; $('.ci-tit').classList.remove('fuera'); encuadre(); sub(); pinta(); const my = tk; reloj = setTimeout(() => my === tk && corre && seguir(), quiet ? 1400 : 2900); }
  function cerrar() { if (!vivo) return; vivo = false; calla(); obs.disconnect(); esco.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.shadow && o.shadow.map) o.shadow.map.dispose(); if (o.material && o.material.map) o.material.map.dispose(); }); ren.dispose(); ren.forceContextLoss(); d.close(); d.remove(); ABIERTA = null; if (opt.alcerrar) opt.alcerrar(); }
  d.addEventListener('cancel', e => { e.preventDefault(); cerrar(); }); d.addEventListener('keydown', e => { if (/SELECT|BUTTON/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') $('[data-k=sig]').click(); if (e.key === 'ArrowLeft') $('[data-k=ant]').click(); });
  $('[data-k=x]').onclick = cerrar; $('[data-k=ant]').onclick = () => { corre = true; i = Math.max(0, Math.min(S.length, i) - 1); decir(); }; $('[data-k=sig]').onclick = () => { if (i < S.length) { corre = true; seguir(); } };
  $('[data-k=pla]').onclick = () => { if (corre) { corre = false; calla(); pinta(); } else if (i >= S.length || i < 0) empezar(); else { corre = true; decir(); } };
  $('[data-k=subs]').onchange = e => pon(+e.target.value); $('[data-k=subs]').value = subs; $('[data-k=papel]').onchange = e => { papel = e.target.value; empezar(); };
  const oculta = () => { if (document.hidden && corre) { corre = false; calla(); pinta(); } }; document.addEventListener('visibilitychange', oculta);
  document.body.append(d); d.showModal(); medir(); const obs = new ResizeObserver(() => { medir(); if (opt.foto) return pintar(2.2, .001); if (vivo) encuadre(); }); obs.observe($('.ci-vista'));
  let ult = performance.now(), t0 = ult, lento = 0, cuadros = 0; const tmp = V3(), tm2 = V3();
  function cuadro(ms) {
    if (!vivo) return document.removeEventListener('visibilitychange', oculta); const dt = Math.max(0, Math.min(.05, (ms - ult) / 1000)), t = (ms - t0) / 1000; ult = ms;
    /* si el teléfono va lento, baja la resolución antes que la fluidez */
    if (t > 1 && cuadros++ < 400) { lento = E(lento, ms - cuadro.a, .06); if (cuadros > 40 && lento > 36 && dpr > .8) { dpr = Math.max(.8, dpr * .8); ren.setPixelRatio(dpr); medir(); cuadros = 0; lento = 0; } } cuadro.a = ms;
    pintar(t, dt); requestAnimationFrame(cuadro);
  }
  function pintar(t, dt) {
    for (const k in R) if (R[k].root.visible) R[k].mover(R[k], t, dt, quiet); M.zonas[zi].pasos.forEach(f => f(quiet ? 1 : t, quiet ? 0 : dt)); const X = zi * 200, k = quiet ? 0 : Math.min(1, g.t / 9), am = g.tipo === 'amplia' || g.tipo === 'lejos'; g.t += dt;
    tmp.copy(g.m).sub(g.p); tm2.copy(g.p).addScaledVector(tmp, am ? k * .16 : g.tipo === 'cerca' ? k * .07 : k * .05); tm2.x += (g.dir || 1) * k * (am ? .35 : .09); if (!quiet) { tm2.y += Math.sin(t * .7) * .006; tm2.x += Math.sin(t * .53) * .006; const s = M.zonas[zi].z.mare; if (s) { cam.up.set(Math.sin(t * .8) * (s > 1 ? .085 : .02), 1, 0); tm2.y += Math.sin(t * 1.1) * (s > 1 ? .09 : .025); } else cam.up.set(0, 1, 0); }
    cam.position.set(tm2.x + X, tm2.y, tm2.z); cam.aspect = W / H; cam.updateProjectionMatrix(); cam.lookAt(g.m.x + X, g.m.y, g.m.z); const u = LZ[zi].userData.fre; /* una luz suave acompaña a la cámara, para que el rostro nunca quede a oscuras */ u.position.copy(cam.position); u.target.position.set(g.m.x + X, g.m.y, g.m.z); ren.render(esco, cam);
  }
  ABIERTA = {cerrar, d, get i() { return i; }, get corre() { return corre; }, get zona() { return zi; }, empezar, pon, fin: acaba, foto: (k, tipo) => { calla(); i = k; if (k < 0) { encuadre(); sub(); } else decir(); if (tipo) { const V = EN(k), ids = Object.keys(V); corte(tipo, V[(S[k] || {}).w] ? S[k].w : ids[0], ids); } for (let q = 0; q < 44; q++) pintar(1.3 + q / 40, .025); return cv; }, ir: k => { corre = false; i = k; decir(); corre = false; pinta(); }};
  if (!opt.foto) { empezar(); requestAnimationFrame(cuadro); }
  return ABIERTA;
}
