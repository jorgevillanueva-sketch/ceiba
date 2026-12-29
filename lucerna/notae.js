/* Lucerna · registro de notas.
   Cada avance del estudiante registrado va a la hoja de Google del profesor, por el mismo «cartero» (Apps Script)
   de las apps de filosofía: repo PRESOCRATICOS, apps-script/Code.gs, versión 4 o posterior. El cartero crea solo las
   pestañas «LUCERNA – Eventos», «LUCERNA – Resumen» y «LUCERNA – Notas», y calcula la nota de 1,0 a 5,0.
   Estaciones: 100 (32 capítulos de tres tramos y 4 pruebas); cada gradus tiene 25, la meta propuesta para un periodo. Examen: «examen».
   Sin internet, los registros esperan en el aparato. Solo se envía desde el sitio publicado, nunca desde una prueba o vista previa. */
window.NOTAE = api => {
'use strict';
const APP = 'lucerna', LSK = 'lucerna-notae', CLAVE = 'arje_clave';
const URL_CARTERO = window.LUCERNA_CARTERO || (/(^|\.)github\.io$/.test(location.hostname) ? 'https://script.google.com/macros/s/AKfycbztmd3rnNhapeJqKe3Pj_JeeRHqg7rQR3MrSxHpG4IwFG8lpSwZEViNtR2CsylwcTUz4Q/exec' : '');
const URL_HOJA = 'https://docs.google.com/spreadsheets/d/1zKL-b20VggiK8cG9U9wuGAF7kWGi23aErS7lxq2-62E/edit';
const ESTACIONES = 100, {$, esc, hoja, cierra, aviso, CH, label} = api;
const lee = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
let N = Object.assign({perfil: null, solo: false, cola: [], textos: {}, cuenta: {resp: 0, ok: 0, exa: 0}, ultimo: ''}, lee(LSK));
const guarda = () => { try { localStorage.setItem(LSK, JSON.stringify(N)); } catch (e) { if (N.cola.length > 200 && !N.perfil) { N.cola = N.cola.slice(-200); try { localStorage.setItem(LSK, JSON.stringify(N)); } catch (x) {} } } };
const uid = () => { try { return crypto.randomUUID(); } catch (e) { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2); } };
const llano = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const mismo = (a, b) => llano(a).split(' ').sort().join() === llano(b).split(' ').sort().join();
/* El mismo nombre, grado y grupo dan el mismo código en cualquier aparato: así no aparece dos veces en la hoja. */
const idDe = p => { let a = 2166136261, b = 5381; for (const ch of llano(p.nombre).split(' ').sort().join(' ') + '|' + p.grado + '|' + p.grupo) { a = Math.imul(a ^ ch.charCodeAt(0), 16777619); b = Math.imul(b, 33) ^ ch.charCodeAt(0); } return 'luc-' + (a >>> 0).toString(36) + (b >>> 0).toString(36); };
/* Las apps de filosofía y el aula viven en el mismo sitio: si el estudiante ya entró allí, se le ofrecen sus datos. */
const previo = () => { let ks = []; try { ks = Object.keys(localStorage).filter(k => /_estado_v1$/.test(k)); } catch (e) {} for (const k of ['aula_estado_v1', ...ks]) { const p = (lee(k) || {}).perfil; if (p && p.nombre) return p; } return null; };

/* ---------- Registrar ---------- */
const registra = (tipo, item, detalle = '', correcto = null, puntaje = null) => {
  if (N.solo) return;
  N.cola.push({id: uid(), fecha: new Date().toISOString(), tipo, item, detalle: String(detalle).slice(0, 2000), correcto: correcto === null ? '' : correcto ? 1 : 0, puntaje: puntaje === null ? '' : puntaje, xpTotal: api.S().oleum || 0, nivel: api.rank()});
  if (!N.perfil && N.cola.length > 2500) N.cola = N.cola.slice(-2500);
  guarda(); if (N.perfil) programa(tipo === 'respuesta' || tipo === 'tiempo' ? 45000 : 3000);
};
const conPerfil = e => ({...e, estudianteId: N.perfil.id, nombre: N.perfil.nombre, apodo: '', grado: N.perfil.grado, grupo: N.perfil.grupo, codigo: N.perfil.codigo || ''});
let reloj = null, prox = 0, enviando = false, version = 0, espera = 20000;
const programa = ms => { const t = Date.now() + ms; if (reloj && prox <= t) return; clearTimeout(reloj); prox = t; reloj = setTimeout(() => { reloj = null; envia(); }, ms); };
const envia = async () => {
  if (!URL_CARTERO || !N.perfil || enviando || !N.cola.length || navigator.onLine === false) return false;
  enviando = true; let bien = false;
  try {
    if (version < 4) version = Number((await (await fetch(URL_CARTERO + '?accion=version')).json()).version) || 0;
    if (version >= 4) {
      const lote = N.cola.slice(0, 150), ids = new Set(lote.map(e => e.id));
      /* Se borra de la cola solo cuando la hoja confirma. Si se repite un envío, la hoja descarta los códigos repetidos. */
      const r = await (await fetch(URL_CARTERO, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({app: APP, eventos: lote.map(conPerfil)})})).json();
      if (r && r.ok) { N.cola = N.cola.filter(e => !ids.has(e.id)); N.ultimo = new Date().toISOString(); guarda(); bien = true; }
    }
  } catch (e) {}
  enviando = false; espera = bien ? 20000 : Math.min(espera * 2, 18e5);
  if (N.cola.length) programa(bien ? 1500 : espera);
  pinta(); return bien;
};
addEventListener('online', () => { espera = 20000; envia(); });

/* ---------- Lo que avisa la app ---------- */
const textos = () => {                                                  // reflexiones y textos en latín, nuevos o cambiados
  const S = api.S();
  for (const [o, tipo] of [[S.notes, 'reflexion'], [S.scripta, 'escritura']]) for (const k in o || {}) {
    const t = String(o[k] || '').trim(), id = tipo[0] + k; if (t.length < 20 || N.textos[id] === t) continue;
    N.textos[id] = t; registra(tipo, k.replace('b:', 'biblio-'), t);
  }
};
const respuesta = (key, q, ok) => { N.cuenta.resp++; if (ok) N.cuenta.ok++; registra('respuesta', key, q, ok); };
const tramo = (c, it, pct, pasa, ya) => {                                // «ya»: lo había terminado antes; repetirlo no suma otra vez
  if (c.kind === 'probatio') { N.cuenta.exa = Math.max(N.cuenta.exa, pct); registra('juego', 'examen', label(c), pasa, pct); registra('juego', c.key, label(c), pasa, pct); }
  if (pasa) registra(ya ? 'repaso' : 'reto', `${c.key}-${it}`, `${label(c)}, tramo ${it}`, true, pct);
  textos();
};
let marca = Date.now();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { const s = Math.round((Date.now() - marca) / 1000); if (s > 5 && s < 7200) registra('tiempo', 'sesion', 'segundos activos', null, s); envia(); } marca = Date.now();
});

/* ---------- Estudiante ---------- */
const hechosT = () => CH.reduce((n, c) => n + Object.keys((api.S().ch[c.key] || {}).it || {}).length, 0);
const invita = () => N.perfil || N.solo ? '' : `<div class="tarj nov"><b>¿Lucerna cuenta para tu nota?</b><p>Si estás en el centro de interés Formación Vital, regístrate una sola vez y tu avance llega a tu profesor. Lo que ya hiciste también cuenta.</p><div class="bts iz"><button class="btn" data-act="registro">Registrarme</button><button class="btn sec" data-act="porlibre">Aprendo por mi cuenta</button></div></div>`;
const estado = () => !N.perfil ? '' : !URL_CARTERO ? 'Copia de prueba: aquí nada se envía.' : !N.cola.length ? 'Todo tu avance llegó a tu profesor.' : `${N.cola.length} ${N.cola.length === 1 ? 'registro espera' : 'registros esperan'} internet para llegar a tu profesor. Se envían solos.`;
const cuenta = () => { const refl = Object.values(api.S().notes || {}).filter(t => String(t || '').trim().length >= 20).length, C = N.cuenta;
  return N.perfil ? `<h2 class="tit">Tu nota</h2><div class="tarj"><p><b>${esc(N.perfil.nombre)}</b> · ${esc(N.perfil.grupo)}<br><span class="mut">Centro de interés Formación Vital</span></p><p id="ntest" role="status">${estado()}</p><ul class="cuenta"><li><b>${hechosT()} de ${ESTACIONES}</b> tramos y pruebas terminados</li><li><b>${C.resp ? Math.round(100 * C.ok / C.resp) : 0} %</b> de aciertos al primer intento</li><li><b>${refl}</b> ${refl === 1 ? 'reflexión escrita' : 'reflexiones escritas'} con tus palabras</li><li><b>${C.exa} %</b> en tu mejor Probātiō</li></ul><p class="mut">Estas cuatro cosas forman tu nota. Tu profesor decide cuánto vale cada una y las fechas.</p><div class="bts iz"><button class="btn sec" data-act="mandar">Enviar ahora</button><button class="btn sec" data-act="registro">Corregir mis datos</button><button class="btn sec" data-act="porlibre">Dejar de enviar</button></div></div>`
    : `<h2 class="tit">Tu nota</h2><div class="tarj"><p>Tu avance se guarda solo en este aparato. Si estudias latín en el centro de interés Formación Vital, regístrate para que cuente en tu nota.</p><button class="btn sec" data-act="registro">Registrarme</button></div>`; };
const pinta = () => { const e = $('#ntest'); if (e) e.textContent = estado(); };
const registro = () => {
  const p = N.perfil || previo() || {}, g = String(p.grado || '');
  hoja(`<h2>${N.perfil ? 'Corregir mis datos' : 'Tu registro'}</h2>${!N.perfil && p.nombre ? '<p>Traje tus datos de las apps de filosofía. Revísalos.</p>' : ''}
  <label for="nn">Apellidos y nombres completos</label><input id="nn" maxlength="80" autocomplete="name" placeholder="Pérez Gómez Ana María" value="${esc(p.nombre || '')}">
  <label for="ng">Grado</label><select id="ng"><option value="">Elige</option>${['6', '7', '8', '9', '10', '11', 'Otro'].map(x => `<option value="${x}" ${x === g ? 'selected' : ''}>${x === 'Otro' ? x : x + '.º'}</option>`).join('')}</select>
  <label for="nr">Grupo</label><input id="nr" maxlength="10" placeholder="10A" value="${esc(p.grupo || '')}">
  <label for="nc">Código, si tu profesor lo pide</label><input id="nc" maxlength="20" inputmode="numeric" value="${esc(p.codigo || '')}">
  <label class="acepta"><input type="checkbox" id="na" ${N.perfil ? 'checked' : ''}><span>Mi acudiente y yo autorizamos que mi nombre, mi grupo, mis respuestas, mis notas y lo que escribo en Lucerna lleguen a la hoja de mi profesor, solo para acompañar y evaluar mi aprendizaje (Ley 1581 de 2012). Mi voz grabada nunca se envía.</span></label>
  <p id="nm" class="ojo" role="alert" hidden></p><button class="btn" data-act="registrame">${N.perfil ? 'Guardar' : 'Registrarme'}</button>`);
};
const act = {
  registro,
  registrame() {
    const v = i => $(i).value.trim().replace(/\s+/g, ' '), p = {nombre: v('#nn'), grado: $('#ng').value, grupo: v('#nr').toUpperCase().replace(/[^0-9A-ZÑ]/g, ''), codigo: v('#nc')};
    const falta = p.nombre.split(' ').length < 2 ? 'Escribe tus apellidos y tus nombres.' : !p.grado ? 'Elige tu grado.' : !p.grupo ? 'Escribe tu grupo, por ejemplo 10A.' : !$('#na').checked ? 'Para enviar tu avance hace falta la autorización.' : '';
    if (falta) { $('#nm').textContent = falta; $('#nm').hidden = false; return; }
    if (/^[A-ZÑ]$/.test(p.grupo) && p.grado !== 'Otro') p.grupo = p.grado + p.grupo;
    const nuevo = !N.perfil, q = previo();
    p.id = !nuevo ? N.perfil.id : q && q.id && mismo(q.nombre, p.nombre) ? q.id : idDe(p);
    N.perfil = p; N.solo = false;
    registra(nuevo ? 'registro' : 'perfil', nuevo ? 'perfil' : 'editar', nuevo ? 'Nuevo estudiante' : 'Actualizó sus datos');
    if (nuevo) {                                                        // lo hecho antes de registrarse
      const ya = new Set(N.cola.filter(e => e.tipo === 'reto').map(e => e.item)), S = api.S();
      CH.forEach(c => { const it = (S.ch[c.key] || {}).it || {}; Object.keys(it).forEach(i => { if (ya.has(`${c.key}-${i}`)) return; const pct = Math.min(100, Math.round(it[i] * 100)); registra('reto', `${c.key}-${i}`, `${label(c)}, tramo ${i} (antes de registrarse)`, true, pct); if (c.kind === 'probatio') { N.cuenta.exa = Math.max(N.cuenta.exa, pct); registra('juego', 'examen', label(c), true, pct); } }); });
      textos();
    }
    guarda(); cierra(); api.vuelve(); aviso(nuevo ? (URL_CARTERO ? 'Listo. Desde ahora tu avance llega a tu profesor.' : 'Listo. Es una copia de prueba: nada se envía.') : 'Datos guardados.'); envia();
  },
  porlibre() {
    if (!N.perfil) { N.solo = true; N.cola = []; guarda(); return api.vuelve(); }
    hoja('<h2>¿Dejar de enviar tu avance?</h2><p>Tu nota dejará de actualizarse. Lo que ya llegó a la hoja de tu profesor sigue allí; si quieres que lo borre, pídeselo.</p><button class="btn pel" data-act="porlibreya">Sí, dejar de enviar</button><button class="btn sec" data-x="1">Cancelar</button>');
  },
  porlibreya() { N.perfil = null; N.solo = true; N.cola = []; N.textos = {}; guarda(); cierra(); api.vuelve(); },
  async mandar() { if (!N.cola.length) return aviso('No hay nada pendiente.'); if (!URL_CARTERO) return aviso('Esta es una copia de prueba: no envía nada.'); aviso(await envia() ? 'Enviado a tu profesor.' : 'No se pudo enviar ahora. Se intentará de nuevo solo.'); },
  docente() { panel(); },
  async entradoc() { const c = $('#cl').value.trim(); if (c) abre(c, true); },
  salirdoc() { olvida(); D = null; panel(); },
  recarga() { abre(lee2(), false); }, dvolver() { lista(); }
};

/* ---------- Docente ---------- */
let D = null, F = {g: '', q: ''};
/* La misma clave de las apps de filosofía: si el profesor ya entró allí en este aparato, entra directo. */
const lee2 = () => { try { return sessionStorage.getItem(CLAVE) || localStorage.getItem(CLAVE) || ''; } catch (e) { return ''; } };
const olvida = () => { try { sessionStorage.removeItem(CLAVE); localStorage.removeItem(CLAVE); } catch (e) {} };
const PRUEBA = !URL_CARTERO;
const inventados = () => ['ACOSTA RUIZ VALERIA', 'BARRIOS DÍAZ LUIS', 'CANTILLO MEZA SARA', 'DE LA HOZ PÁEZ JUAN', 'ESCORCIA VEGA DANIELA', 'FONTALVO REY MATEO'].map((n, i) => ({id: 'p' + i, nombre: n + ' (inventado)', grado: i < 3 ? '10' : '11', grupo: i < 3 ? '10A' : '11B', estaciones: Array.from({length: [31, 18, 25, 9, 40, 3][i]}, (_, k) => 'c' + (k / 3 | 0) + '-' + (k % 3 + 1)), resp: [390, 210, 300, 96, 505, 30][i], ok: [330, 150, 265, 60, 470, 17][i], refl: [9, 4, 8, 1, 13, 0][i], minutos: [412, 230, 350, 95, 610, 28][i], ultimo: new Date(Date.now() - [0, 2, 1, 9, 0, 21][i] * 864e5).toISOString()}));
const marco = h => api.pagina('ego', `<div class="cont"><button class="chip" data-tab="ego">Volver a Ego</button><header class="lcb"><h1>Panel del profe</h1></header>${h}</div>`);
const panel = () => { if (lee2()) return abre(lee2(), false); marco(`<div class="tarj"><p>${PRUEBA ? 'Copia de prueba: escribe cualquier palabra. No pongas tu clave real. Los estudiantes que verás son inventados.' : 'Es la misma clave de las apps de filosofía.'}</p><label for="cl">Clave del profesor</label><input id="cl" type="password" autocomplete="off"><p id="cm" class="ojo" role="alert" hidden></p><button class="btn" data-act="entradoc">Entrar</button></div>`); };
const abre = async (clave, nueva) => {
  if (!nueva) marco('<p role="status">Abriendo tu hoja…</p>');
  const falla = t => { if (!nueva) { if (/clave/.test(t)) olvida(); panelVacio(t); } else { const e = $('#cm'); if (e) { e.textContent = t; e.hidden = false; } } };
  try {
    const r = PRUEBA ? {ok: true, estudiantes: inventados()} : await (await fetch(`${URL_CARTERO}?app=${APP}&clave=${encodeURIComponent(clave)}`)).json();
    if (!r.ok) return falla(/incorrecta/i.test(r.error || '') ? 'La clave no es correcta. Escríbela otra vez.' : 'La hoja respondió con un problema. Intenta de nuevo en un momento.');
    if (!PRUEBA) try { sessionStorage.setItem(CLAVE, clave); } catch (e) {} D = r; lista();
  } catch (e) { falla('No pude abrir la hoja. Revisa el internet e intenta de nuevo.'); }
};
const panelVacio = t => marco(`<div class="tarj"><p class="ojo" role="alert">${esc(t)}</p><div class="bts iz"><button class="btn" data-act="${lee2() ? 'recarga' : 'docente'}">Intentar otra vez</button></div></div>`);
const hace = f => { const d = Math.floor((Date.now() - new Date(f)) / 864e5); return isNaN(d) ? '' : d <= 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`; };
const filas = () => D.estudiantes.filter(s => (!F.g || s.grupo === F.g) && (!F.q || llano(s.nombre).includes(llano(F.q)))).sort((a, b) => (a.grupo + a.nombre).localeCompare(b.grupo + b.nombre)).map(s => `<button class="est" data-est="${esc(s.id)}"><b>${esc(s.nombre)}</b><small>${esc(s.grupo)} · ${hace(s.ultimo)}</small><span>${s.estaciones.length} de ${ESTACIONES} tramos · ${s.resp ? Math.round(100 * s.ok / s.resp) : 0} % de aciertos · ${s.refl} ${s.refl === 1 ? 'reflexión' : 'reflexiones'} · ${s.minutos} min</span></button>`).join('') || '<p class="mut">No hay estudiantes con ese filtro.</p>';
const lista = () => {
  const gs = [...new Set(D.estudiantes.map(s => s.grupo))].sort();
  marco(`${PRUEBA ? '<p class="ojo">Estudiantes inventados, para que veas cómo se ve.</p>' : ''}<div class="tarj"><p><b>${D.estudiantes.length}</b> ${D.estudiantes.length === 1 ? 'estudiante registrado' : 'estudiantes registrados'}. Al abrir este panel, la hoja vuelve a calcular las notas en la pestaña <b>«LUCERNA – Notas»</b>.</p><div class="bts iz">${PRUEBA ? '' : `<a class="btn" href="${URL_HOJA}" target="_blank" rel="noopener">Abrir mi hoja</a>`}<button class="btn sec" data-act="recarga">Actualizar</button><button class="btn sec" data-act="salirdoc">Salir</button></div></div>
  ${D.estudiantes.length ? `<div class="filt"><label for="fg">Grupo<select id="fg"><option value="">Todos</option>${gs.map(g => `<option ${g === F.g ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select></label><label for="fq">Buscar<input id="fq" type="search" value="${esc(F.q)}"></label></div><div id="fl">${filas()}</div>` : '<p>Todavía no ha llegado ningún registro.</p>'}`);
};
const TIPO = {registro: 'Se registró', perfil: 'Cambió sus datos', respuesta: 'Respuesta', reto: 'Tramo terminado', repaso: 'Tramo repetido', juego: 'Prueba', reflexion: 'Reflexión', escritura: 'Texto en latín', tiempo: 'Tiempo'};
const uno = async id => {
  const s = D.estudiantes.find(x => x.id === id); if (!s) return;
  const cab = `<button class="chip" data-act="dvolver">Todos los estudiantes</button><h2 class="tit">${esc(s.nombre)}</h2><p>${esc(s.grupo)} · ${s.estaciones.length} de ${ESTACIONES} tramos · ${s.resp ? Math.round(100 * s.ok / s.resp) : 0} % de aciertos · ${s.minutos} min</p>`;
  marco(cab + '<p role="status">Buscando su trabajo…</p>');
  try {
    const r = PRUEBA ? {ok: true, eventos: [{tipo: 'reto', detalle: 'Capitulum III, tramo 3', puntaje: 88, fecha: s.ultimo}, {tipo: 'reflexion', detalle: 'Texto inventado: la casa de Lucio se parece a la de mi abuela porque todos trabajan juntos.', fecha: s.ultimo}, {tipo: 'respuesta', detalle: 'Quis est Lūcius?', correcto: 1, fecha: s.ultimo}]} : await (await fetch(`${URL_CARTERO}?accion=estudiante&app=${APP}&id=${encodeURIComponent(id)}&clave=${encodeURIComponent(lee2())}`)).json();
    if (!r.ok) throw 0;
    const ev = r.eventos.filter(e => e.tipo !== 'tiempo').sort((a, b) => String(b.fecha).localeCompare(String(a.fecha))), es = ev.filter(e => /reflexion|escritura/.test(e.tipo)), ot = ev.filter(e => !/reflexion|escritura/.test(e.tipo)).slice(0, 80);
    marco(cab + `<h3>Lo que ha escrito</h3>${es.map(e => `<div class="tarj cu"><b>${TIPO[e.tipo]}</b><p>${esc(e.detalle)}</p></div>`).join('') || '<p class="mut">Todavía nada.</p>'}<h3>Últimos registros</h3><ul class="hist">${ot.map(e => `<li><b>${TIPO[e.tipo] || esc(e.tipo)}</b>${e.tipo === 'respuesta' ? (String(e.correcto) === '1' ? ' correcta' : ' con error') : ''}${e.puntaje !== '' && e.puntaje != null ? ' · ' + esc(e.puntaje) + ' %' : ''}<span>${esc(e.detalle)}</span><small>${hace(e.fecha)}</small></li>`).join('')}</ul>`);
  } catch (e) { marco(cab + '<p class="ojo">No pude traer su trabajo. Revisa el internet e intenta de nuevo.</p>'); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-est]'); if (b && D) uno(b.dataset.est); });
document.addEventListener('input', e => { if (!D) return; if (e.target.id === 'fg') F.g = e.target.value; else if (e.target.id === 'fq') F.q = e.target.value; else return; $('#fl').innerHTML = filas(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'cl') act.entradoc(); });

setTimeout(envia, 2500); setInterval(envia, 90000);
return {act, respuesta, tramo, textos, invita, cuenta, panel, envia, get N() { return N; }, conPerfil};
};
