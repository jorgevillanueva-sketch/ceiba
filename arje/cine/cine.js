/* Arjé · cine: proyecta un capítulo en 3D con cámara, luz, actuación y subtítulos. Se carga solo cuando el estudiante abre una escena. */
import * as T from './three.module.min.js';
import {montar, planoDe} from './escenas.js';
import {persona, posar, mover, actuar} from './gente.js';

const E = (a, b, k) => a + (b - a) * k, V3 = (x, y, z) => new T.Vector3(x, y, z);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const IC = {
  x: '<path d="M6 6l12 12M18 6L6 18"/>', ant: '<path d="M18 6l-8 6 8 6zM6 6v12"/>', sig: '<path d="M6 6l8 6-8 6zM18 6v12"/>', pla: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', pau: '<path d="M8 5v14M16 5v14" stroke-width="3.4"/>', rep: '<path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4"/>'
}, ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
let ABIERTA = null;

function elenco(M, n) {
  const R = {};
  for (const id in M.pl.marcas) { const o = persona(id === 'D' && n > 8 ? 'D2' : id); o.id = id; posar(o, M.pl.marcas[id], M.pl); o.zona = 0; M.grupo.add(o.root); R[id] = o; }
  return R;
}
function luces(L) {
  const g = new T.Group(), fre = new T.DirectionalLight('#fff4e6', .95), sol = new T.DirectionalLight(L.sol, L.si), con = new T.DirectionalLight(L.contra, L.ci), hem = new T.HemisphereLight(L.hc, L.hs, L.hi);
  sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -.0006; sol.shadow.normalBias = .03; sol.shadow.radius = 5;
  const c = sol.shadow.camera; c.left = -5; c.right = 5; c.top = 5; c.bottom = -4; c.near = .5; c.far = 26; c.updateProjectionMatrix();
  g.add(fre, fre.target, sol, sol.target, con, con.target, hem); g.userData.fre = fre; g.userData.en = X => { sol.position.set(X + L.sp[0], L.sp[1], L.sp[2]); sol.target.position.set(X, .8, 0); fre.position.set(X - L.sp[0] * .5, 2.2, 8); fre.target.position.set(X, 1.2, 0); con.position.set(X - L.sp[0] * .8, 4, -5); con.target.position.set(X, 1, 0); }; return g;
}
/* Tomas: devuelve posición y punto de mira en coordenadas de la zona */
function toma(tipo, R, ids, quien, asp, fov) {
  const o = R[quien], c = o.cara, tv = Math.tan(fov * Math.PI / 360), th = tv * asp, lado = Math.sign(o.ry) || 1, dir = a => V3(Math.sin(a), 0, Math.cos(a));
  /* la cámara busca el rostro: quien aprende necesita ver la boca */
  const giro = f => Math.max(-.85, Math.min(.85, o.ry * f));
  const cabe = (alto, ancho) => Math.max(alto / 2 / tv, ancho / 2 / th);
  if (tipo === 'cerca') { const d = cabe(.98, .8), a = giro(.95); return {p: c.clone().addScaledVector(dir(a), d).add(V3(0, .04, 0)), m: c.clone().add(V3(lado * .05 * asp, -.1, 0))}; }
  if (tipo === 'medio') { const d = cabe(1.35, 1.15), a = giro(.8); return {p: c.clone().addScaledVector(dir(a), d).add(V3(0, .1, 0)), m: c.clone().add(V3(lado * .16 * Math.min(1, asp), -.3, 0))}; }
  if (tipo === 'hombro') {
    const otro = ids.map(i => R[i]).filter(x => x !== o && x.zona === o.zona).sort((a, b) => Math.sign(b.cara.x - c.x) * lado - Math.sign(a.cara.x - c.x) * lado || a.cara.distanceTo(c) - b.cara.distanceTo(c)).sort((a, b) => (b.cara === o.mira) - (a.cara === o.mira))[0];
    if (otro) { const q = otro.cara, d = q.clone().sub(c).setY(0).normalize(); return {p: q.clone().addScaledVector(d, .62).add(V3(0, .14, .74)), m: c.clone().add(V3(0, -.1, 0)), h: 1}; }
    return toma('medio', R, ids, quien, asp, fov);
  }
  const g = ids.map(i => R[i]).filter(x => x.zona === o.zona), xs = g.map(x => x.cara.x), a = Math.min(...xs), b = Math.max(...xs), y = Math.max(...g.map(x => x.cara.y));
  const z = g.reduce((s, x) => s + x.cara.z, 0) / g.length, am = tipo === 'amplia', d = cabe(am ? (toma.cartel ? 3.1 : 2.5) : 1.7, b - a + (am ? 1.5 : .95));
  return {p: V3((a + b) / 2 + (am ? .5 : -.25), y + (am ? .28 : .05), z + d), m: V3((a + b) / 2, y - (am ? (toma.cartel ? .22 : .55) : .38), z)};
}

export async function abrir(u, opt) {
  if (ABIERTA) ABIERTA.cerrar();
  const {cast, play, stop, quiet} = opt, S = u.story; toma.cartel = !!opt.foto;
  let subs = 2, i = -1, corre = false, papel = '', tk = 0, reloj = 0, vivo = true; try { subs = +(localStorage.getItem('arje-cine') ?? 2); } catch (e) {}
  const d = document.createElement('dialog'); d.className = 'cinema'; d.setAttribute('aria-label', 'Escena en 3D: ' + u.ep);
  d.innerHTML = `<div class="ci-top"><b lang="grc">${esc(u.ep)}</b><button class="ci-b" data-k="x" aria-label="Cerrar la escena">${ico('x')}</button></div>
<div class="ci-vista"><canvas aria-hidden="true"></canvas><div class="ci-tit"><b lang="grc">${esc(u.ep)}</b><span>${esc(u.scene)}</span></div><div class="ci-fin" hidden></div></div>
<div class="ci-sub" aria-live="polite"></div>
<div class="ci-man"><div class="ci-pas" aria-hidden="true">${S.map(() => '<i></i>').join('')}</div><div class="ci-fila"><button class="ci-b" data-k="ant" aria-label="Frase anterior">${ico('ant')}</button><button class="ci-b ci-g" data-k="pla" autofocus aria-label="Pausar">${ico('pau')}</button><button class="ci-b" data-k="sig" aria-label="Frase siguiente">${ico('sig')}</button></div>
<div class="ci-op"><label>Subtítulos <select data-k="subs"><option value="0">Ninguno</option><option value="1">Griego</option><option value="2">Griego y español</option></select></label><label>Actúa <select data-k="papel"><option value="">Solo mirar</option>${[...new Set(S.map(l => l[0]))].map(k => `<option value="${k}">${esc(cast[k].es)}</option>`).join('')}</select></label></div></div>`;
  const $ = q => d.querySelector(q), cv = $('canvas'); let ren;
  try { ren = new T.WebGLRenderer({canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.foto}); } catch (e) { throw e; }
  ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.NeutralToneMapping;
  let dpr = Math.min(2, window.devicePixelRatio || 1); ren.setPixelRatio(dpr);
  /* cada plano se arma la primera vez que hace falta */
  const FOV = 30, cam = new T.PerspectiveCamera(FOV, 1, .08, 140); cam.userData = {p: V3(0, 1.5, 5), m: V3(0, 1.4, 0), t: 0}; const planos = {}; let P = null, W = 0, H = 0;
  const plano = j => planos[j] || (planos[j] = (() => { const M = montar(u.n, j), e = new T.Scene(); e.add(M.grupo); e.fog = new T.Fog(M.luz.niebla, ...M.luz.n); const lz = luces(M.luz); lz.userData.en(0); e.add(lz); const R = elenco(M, u.n); return {M, e, lz, R, ids: Object.keys(R), j}; })());
  const pon3 = k => { const j = planoDe(u.n, Math.max(0, Math.min(S.length - 1, k))); if (P && P.j === j) return; P = plano(j); ren.toneMappingExposure = P.M.luz.exp; ren.compile(P.e, cam); };
  const medir = () => { const r = $('.ci-vista').getBoundingClientRect(); W = Math.max(2, Math.round(r.width)); H = Math.max(2, Math.round(r.height)); ren.setSize(W, H, false); };
  const corte = (tipo, quien) => { const c = cam.userData, s = toma(tipo, P.R, P.ids, quien, W / H, FOV); c.p.copy(s.p); c.m.copy(s.m); c.t = 0; c.dir = i % 2 ? 1 : -1; c.tipo = tipo; };
  function encuadre() {
    pon3(i); const q = i >= 0 ? S[i][0] : 'N', prev = i > 0 ? S[i - 1][0] : '', n = S.length, ids = P.ids, nuevo = i < 1 || planoDe(u.n, i) !== planoDe(u.n, i - 1);
    if (!P.R[q]) return corte(nuevo || i % 3 === 0 ? 'amplia' : i % 3 === 1 && ids.length > 1 ? 'dos' : 'medio', ids[Math.max(0, i) % ids.length]);
    const lista = nuevo ? 'dos' : i === n - 1 ? 'dos' : q === prev ? 'cerca' : ['hombro', 'cerca', 'medio', 'hombro', 'dos', 'cerca'][i % 6];
    /* junto a personas más altas o más bajas, el plano por encima del hombro taparía al niño: se abre la toma */
    const des = Math.max(...ids.map(k => P.R[k].alto)) - Math.min(...ids.map(k => P.R[k].alto)) > .13;
    if (des && lista !== 'cerca' && !nuevo) return corte(i % 3 === 1 ? 'cerca' : 'dos', q);
    corte(ids.length < 2 && lista !== 'cerca' ? 'medio' : lista === 'dos' && ids.length > 2 && !nuevo && i < n - 1 ? 'medio' : lista === 'hombro' && (W / H < .8 || P.M.pl.apoyos.length) ? 'medio' : lista, q);
  }
  const sub = () => {
    const c = $('.ci-sub'); if (i < 0 || i >= S.length) return void (c.innerHTML = '');
    const [q, en, es] = S[i], mio = papel === q; c.style.setProperty('--c', cast[q].color);
    c.innerHTML = `<b class="q">${mio ? 'Tu turno: ' : ''}${esc(cast[q].es)}</b>${subs || mio ? `<p lang="grc">${esc(en)}</p>` : '<p class="oido">Escucha y mira</p>'}${subs > 1 ? `<small>${esc(es)}</small>` : ''}${mio ? '<button class="ci-ya">Ya lo dije</button>' : ''}`;
    const y = c.querySelector('.ci-ya'); if (y) y.onclick = () => seguir();
  };
  const pinta = () => { d.querySelectorAll('.ci-pas i').forEach((x, k) => x.className = k < i ? 'y' : k === i ? 'on' : ''); const b = $('[data-k=pla]'); b.innerHTML = ico(corre ? 'pau' : 'pla'); b.setAttribute('aria-label', corre ? 'Pausar' : 'Reproducir'); };
  const calla = () => { clearTimeout(reloj); tk++; stop(); if (P) for (const k in P.R) P.R[k].habla = 0; };
  function decir() {
    calla(); const my = tk, [q, en] = S[i]; $('.ci-tit').classList.add('fuera'); $('.ci-fin').hidden = true;
    encuadre(); actuar(P.R, S, i, false, opt.voz); sub(); pinta(); const o = P.R[q] || {}; if (papel === q) return void (o.habla = 0);
    const fin = () => { if (my !== tk) return; o.habla = 0; clearTimeout(reloj); if (corre) reloj = setTimeout(() => my === tk && seguir(), 380 + (i * 137 % 5) * 90); };
    /* sin internet y sin la voz descargada, la escena sigue a paso de lectura en vez de correr */
    const t1 = performance.now(), acabo = () => { const v = performance.now() - t1; if (my === tk && v < 250 + en.length * 22) { clearTimeout(reloj); reloj = setTimeout(fin, 1500 + en.length * 75 - v); } else fin(); };
    if (opt.mudo) return; play(en, q, {onend: acabo}); reloj = setTimeout(fin, 5000 + en.length * 190);
  }
  function seguir() { if (i + 1 < S.length) { i++; decir(); } else acaba(); }
  function acaba() {
    calla(); corre = false; i = S.length; encuadreFin(); pinta(); sub(); const f = $('.ci-fin'); f.hidden = false;
    f.innerHTML = `<b>${papel ? '¡Buena actuación!' : 'Fin de la escena'}</b><p>${papel ? 'Prueba ahora con otro personaje.' : subs ? 'Mírala otra vez sin subtítulos: el oído aprende cuando se esfuerza un poco.' : 'La viste sin subtítulos. Ahora actúa tú: elige un personaje y di sus frases.'}</p><div class="row">${subs && !papel ? '<button class="btn" data-f="sin">Verla sin subtítulos</button>' : `<button class="btn" data-f="act">${papel ? 'Repetir' : 'Actuar una parte'}</button>`}<button class="btn alt" data-f="x">Cerrar</button></div>`;
    f.querySelector('.btn').focus(); f.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { const k = b.dataset.f; if (k === 'x') return cerrar(); if (k === 'sin') pon(0); if (k === 'act' && !papel) { papel = (S.find(l => l[0] !== 'N') || S[0])[0]; $('[data-k=papel]').value = papel; } empezar(); });
    if (opt.alfin) opt.alfin(papel);
  }
  const encuadreFin = () => corte('amplia', P.ids[0]);
  const pon = v => { subs = v; $('[data-k=subs]').value = v; try { localStorage.setItem('arje-cine', v); } catch (e) {} sub(); };
  function empezar() { calla(); i = -1; corre = true; $('.ci-fin').hidden = true; $('.ci-tit').classList.remove('fuera'); encuadre(); sub(); pinta(); const my = tk; reloj = setTimeout(() => my === tk && corre && seguir(), quiet ? 1400 : 2900); }
  function cerrar() { if (!vivo) return; vivo = false; calla(); obs.disconnect(); for (const j in planos) planos[j].e.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); }); ren.dispose(); ren.forceContextLoss(); d.close(); d.remove(); ABIERTA = null; if (opt.alcerrar) opt.alcerrar(); }
  d.addEventListener('cancel', e => { e.preventDefault(); cerrar(); });
  $('[data-k=x]').onclick = cerrar; $('[data-k=ant]').onclick = () => { corre = true; i = Math.max(0, Math.min(S.length, i) - 1); decir(); }; $('[data-k=sig]').onclick = () => { corre = true; seguir(); };
  $('[data-k=pla]').onclick = () => { if (corre) { corre = false; calla(); pinta(); } else if (i >= S.length || i < 0) empezar(); else { corre = true; decir(); } };
  $('[data-k=subs]').onchange = e => pon(+e.target.value); $('[data-k=subs]').value = subs; $('[data-k=papel]').onchange = e => { papel = e.target.value; empezar(); };
  document.body.append(d); d.showModal(); medir(); pon3(-1); const obs = new ResizeObserver(() => { medir(); if (opt.foto) return pintar(2.2, .001); if (vivo && P) i >= S.length ? encuadreFin() : encuadre(); }); obs.observe($('.ci-vista'));
  /* --- bucle --- */
  let ult = performance.now(), t0 = ult, lento = 0, cuadros = 0; const tmp = V3(), tm2 = V3();
  function cuadro(ms) {
    if (!vivo) return; const dt = Math.min(.05, (ms - ult) / 1000), t = (ms - t0) / 1000; ult = ms;
    /* si el teléfono va lento, baja la resolución antes que la fluidez */
    if (!opt.foto && t > 1 && cuadros++ < 400) { lento = E(lento, ms - cuadro.a, .06); if (cuadros > 40 && lento > 36 && dpr > .8) { dpr = Math.max(.8, dpr * .8); ren.setPixelRatio(dpr); medir(); cuadros = 0; lento = 0; } } cuadro.a = ms;
    pintar(t, dt); requestAnimationFrame(cuadro);
  }
  function pintar(t, dt, ciego) {
    for (const k in P.R) mover(P.R[k], t, dt, quiet); if (!quiet) P.M.pasos.forEach(f => f(t, dt)); if (ciego) return;
    const g = cam.userData, k = quiet ? 0 : Math.min(1, (g.t += dt) / 9), am = g.tipo === 'amplia'; tmp.copy(g.m).sub(g.p); tm2.copy(g.p).addScaledVector(tmp, am ? k * .16 : g.tipo === 'cerca' ? k * .07 : k * .05); tm2.x += (g.dir || 1) * k * (am ? .35 : .09); if (!quiet) { tm2.y += Math.sin(t * .7) * .006; tm2.x += Math.sin(t * .53) * .006; }
    cam.position.copy(tm2); cam.aspect = W / H; cam.updateProjectionMatrix(); cam.lookAt(g.m); if (!quiet && P.M.vaiven) cam.rotateZ(Math.sin(t * .9) * P.M.vaiven);
    /* una luz suave acompaña a la cámara, para que el rostro nunca quede a oscuras */
    P.lz.userData.fre.position.copy(cam.position); P.lz.userData.fre.target.position.copy(g.m); P.lz.updateMatrixWorld(true); ren.render(P.e, cam);
  }
  ABIERTA = {cerrar, get i() { return i; }, get corre() { return corre; }, ir: (k, quieto) => { calla(); corre = !quieto; if (k < 0) { i = -1; encuadre(); } else { i = k; decir(); } }, foto: (k, t = 2.2, tipo) => { calla(); i = k; if (k < 0) { encuadre(); sub(); } else decir(); if (tipo) corte(tipo, S[k] && P.R[S[k][0]] ? S[k][0] : P.ids[0]); for (let q = 0; q < 40; q++) pintar(t - 1 + q / 40, .025, q < 39); return cv; }, empezar, pon, fin: acaba, d};
  if (opt.foto) vivo = true; else { empezar(); requestAnimationFrame(cuadro); }
  return ABIERTA;
}
