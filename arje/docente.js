/* Arjé · registro de la nota
   A medida que el estudiante trabaja, cada travesía, respuesta, reflexión y prueba se guarda en una cola del aparato y se
   envía por lotes a la hoja de notas del docente (el mismo registro de las apps de filosofía, con el código «griego»).
   Nada sale de la cola hasta que la hoja confirma que lo guardó. Repetir un envío no duplica: la hoja descarta por id.
   Solo envía el sitio publicado; en una vista previa o en pruebas no sale nada, salvo ?hoja= en localhost. */
{
const APP = window.ARJE_APP, CFG = window.ARJE_CONFIG || {};
const {esc} = APP;
const $ = s => document.querySelector(s);
const N = Object.assign({estaciones: 12, reflexiones: 4, desde: ''}, CFG.nota);
const LS = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e) { return null; } };
const rid = () => { try { return crypto.randomUUID(); } catch(e) { return 'x' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2); } };
const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const URL_HOJA = local ? new URLSearchParams(location.search).get('hoja') || '' : /\.github\.io$/.test(location.hostname) ? CFG.hoja || '' : '';
const COLA = 'arje-cola2', YO = 'arje-yo2', LOTE = 100, TOPE = 4000;
let yo = LS(YO), aviso = null, reloj = null, cuando = 0, enviando = false, fallo = false;

/* ---------- Cola y envío ---------- */
const cola = () => LS(COLA) || [];
const guarda = q => {
  /* si algún día se llena, se sueltan primero las respuestas sueltas; nunca las travesías, reflexiones ni pruebas */
  while (q.length > TOPE) { const i = q.findIndex(e => e.tipo === 'respuesta' || e.tipo === 'tiempo'); q.splice(i < 0 ? 0 : i, 1); }
  return LS(COLA, q);
};
const apunta = (tipo, item, x = {}) => {
  const S = APP.S(), e = {id: rid(), fecha: new Date().toISOString(), tipo, item, detalle: x.detalle || '', correcto: x.ok === undefined ? '' : x.ok ? 1 : 0, puntaje: x.puntaje ?? '', xpTotal: S.obol || 0, nivel: APP.nivel()};
  if (!guarda([...cola(), e])) avisa('Este aparato no tiene espacio para guardar tu avance. Libera espacio antes de seguir.');
  programa(tipo === 'respuesta' || tipo === 'tiempo' ? 45000 : 3000);
};
const programa = ms => { if (!URL_HOJA || !yo) return; const t = Date.now() + ms; if (reloj && cuando <= t) return; clearTimeout(reloj); cuando = t; reloj = setTimeout(() => { reloj = null; envia(); }, ms); };
async function envia() {
  if (enviando || !URL_HOJA || !yo) return;
  if (navigator.onLine === false) { fallo = true; return; }
  enviando = true;
  try {
    for (;;) {
      const lote = cola().slice(0, LOTE); if (!lote.length) break;
      const quien = {estudianteId: yo.id, nombre: yo.nombre, apodo: '', grado: yo.grado, grupo: yo.grupo, codigo: yo.codigo || ''};
      const corte = new AbortController(), t = setTimeout(() => corte.abort(), 30000);
      let j; try { const r = await fetch(URL_HOJA, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({app: CFG.app || 'griego', eventos: lote.map(e => ({...e, ...quien}))}), signal: corte.signal}); j = await r.json(); } finally { clearTimeout(t); }
      if (!j || j.ok !== true) throw new Error('la hoja no confirmó');
      const ids = new Set(lote.map(e => e.id)); guarda(cola().filter(e => !ids.has(e.id)));
      LS('arje-envio', Date.now()); fallo = false;
    }
  } catch(e) { fallo = true; }
  enviando = false; pinta();
  if (fallo) programa(20000);
}
window.addEventListener('online', envia);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') envia(); });

/* ---------- Lo que cuenta ---------- */
/* resumen por día en S.reg, para que el estudiante vea su nota estimada también sin internet */
const hoy = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
function evento(tipo, item, x) {
  const S = APP.S(), R = S.reg = S.reg || {}, d = R[hoy()] = R[hoy()] || {r: [], ok: 0, n: 0, f: [], x: 0};
  if (tipo === 'reto' && !d.r.includes(item)) d.r.push(item);
  if (tipo === 'respuesta') { d.n++; if (x.ok) d.ok++; }
  if (tipo === 'reflexion') { if (!d.f.includes(item)) d.f.push(item); x = {detalle: `${x.pregunta} ⟶ ${x.texto}`}; }
  if (tipo === 'juego') d.x = Math.max(d.x, x.puntaje);
  apunta(tipo, item, x);
}
/* fechas del periodo, si la hoja las informa; no se envía ningún dato personal para pedirlas */
const PER = 'arje-periodo';
const usaPeriodo = c => { const t = hoy(), p = (c || []).filter(x => x && x.desde && x.desde <= t).sort((a, b) => a.desde < b.desde ? 1 : -1)[0]; if (p) { N.desde = p.desde; N.hasta = p.hasta || ''; N.n = p.n; } };
const fechas = async () => { usaPeriodo(LS(PER)); if (!URL_HOJA || navigator.onLine === false) return; try { const j = await (await fetch(URL_HOJA + '?accion=aula_config')).json(), c = j?.calendario?.periodos; if (Array.isArray(c)) { LS(PER, c); usaPeriodo(c); } } catch(e) {} };
const nota = () => {
  const ds = Object.entries(APP.S().reg || {}).filter(([d]) => d >= (N.desde || '')).map(x => x[1]);
  const est = new Set(ds.flatMap(d => d.r)).size, ref = new Set(ds.flatMap(d => d.f)).size, n = ds.reduce((a, d) => a + d.n, 0), ok = ds.reduce((a, d) => a + d.ok, 0), ex = Math.max(0, ...ds.map(d => d.x));
  const p = {e: Math.min(1, est / N.estaciones), a: n ? ok / n * Math.min(1, n / (5 * N.estaciones)) : 0, r: Math.min(1, ref / N.reflexiones), x: ex / 100};
  const v = Math.round((1 + 4 * (.5 * p.e + .3 * p.a + .1 * p.r + .1 * p.x)) * 10) / 10;
  return {v, est, ref, n, ok, ex, des: v >= 4.8 ? 'Superior' : v >= 4 ? 'Alto' : v >= 3 ? 'Básico' : 'Bajo'};
};
const coma = v => v.toFixed(1).replace('.', ',');
/* tarjeta del Tesoro: la nota y cómo se calcula */
const tarjeta = () => { const q = nota(), f = (t, peso, txt, v) => `<div class="nfila"><span><b>${t}</b> ${peso} %</span><i class="meter"><i style="width:${Math.round(100 * Math.min(1, v))}%"></i></i><small>${txt}</small></div>`;
  return `<section class="pan nota"><h2 class="sec" style="margin-top:0">Tu nota del periodo${N.n ? ' ' + esc(N.n) : ''}</h2><p class="nval"><b>${coma(q.v)}</b><span>${q.des === 'Bajo' ? 'Vas subiendo. Con 3,0 llegas a Básico' : 'Desempeño ' + q.des}<small>Estimada. La definitiva la pone tu profesor.${N.hasta ? ` El periodo cierra el ${new Date(N.hasta + 'T12:00').toLocaleDateString('es-CO', {day: 'numeric', month: 'long'})}.` : ''}</small></span></p>
  ${f('Travesías y lecturas', 50, `${q.est} de ${N.estaciones}`, q.est / N.estaciones)}${f('Aciertos a la primera', 30, q.n ? `${q.ok} de ${q.n}${q.n < 5 * N.estaciones ? `. Cuentan completos desde ${5 * N.estaciones} respuestas` : ''}` : 'aún sin respuestas', q.n ? q.ok / q.n * Math.min(1, q.n / (5 * N.estaciones)) : 0)}${f('Reflexiones escritas', 10, `${q.ref} de ${N.reflexiones}`, q.ref / N.reflexiones)}${f('Prueba', 10, q.ex ? `tu mejor resultado: ${q.ex} %` : 'aún no la presentas', q.ex / 100)}
  <p class="small">Empieza en 1,0 y sube con tu trabajo. Los repasos y los juegos no la bajan: son para practicar sin miedo.</p>${estado()}</section>`; };
const estado = () => { if (!URL_HOJA) return `<p class="small" data-estado>${CFG.hoja ? 'Vista previa: aquí no se envía nada a la hoja de notas.' : ''}</p>`; const q = cola().length;
  return `<p class="small" data-estado>${!yo ? 'Todavía no se registra: falta tu nombre. <button class="btn sm" data-reg>Registrarme</button>' : q ? `${q === 1 ? 'Hay 1 avance' : `Hay ${q} avances`} por enviar.${fallo ? ' Saldrán solos cuando haya internet.' : ''}` : 'Todo tu trabajo está en la hoja de tu profesor.'}</p>`; };
const pinta = () => { document.querySelectorAll('[data-estado]').forEach(e => { e.outerHTML = estado(); }); };
const linea = () => `<p class="small" style="margin-top:14px">Tu nota estimada va en <b>${coma(nota().v)}</b>. ${URL_HOJA && !yo ? '<button class="btn sm" data-reg>Regístrate para que cuente</button>' : 'En Tesoro ves cómo se calcula.'}</p>`;
const avisa = t => { clearTimeout(aviso); let el = $('#doctoast'); if (!el) { el = document.createElement('div'); el.id = 'doctoast'; el.className = 'doctoast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = t; el.hidden = false; aviso = setTimeout(() => { el.hidden = true; }, 5000); };

/* ---------- Registro del estudiante ---------- */
const op = (vs, v) => vs.map(x => `<option ${String(x) === String(v) ? 'selected' : ''}>${esc(x)}</option>`).join('');
function settings(el) {
  if (!el) return;
  /* quien ya entró al Aula de filosofía conserva su identidad: mismo código, mismo nombre. El token del Aula no se lee ni se envía. */
  const au = !yo && LS('aula_sesion')?.perfil, aula = au && au.usuario && au.nombre ? {id: 'aula-' + au.usuario, nombre: au.nombre, grado: String(au.grado || ''), grupo: au.grupo || '', codigo: au.codigo || ''} : null;
  const quien = yo || {};
  const form = () => { el.innerHTML = `<p>Con tu registro, cada avance suma a tu nota de ${esc(CFG.asignatura || 'la asignatura')} sin que tengas que entregar nada.</p>
      ${aula ? `<p>Ya entraste al Aula como <b>${esc(aula.nombre)}</b>, grupo <b>${esc(aula.grupo)}</b>. Usaremos esos mismos datos.</p>` : `<label class="small" for="dape">Apellidos, como están en la lista</label><input id="dape" class="docin" maxlength="60" autocomplete="family-name" value="${esc(quien.ape || '')}">
      <label class="small" for="dnom">Nombres</label><input id="dnom" class="docin" maxlength="60" autocomplete="given-name" value="${esc(quien.nom || '')}">
      <div class="docdos"><label class="small">Grado<select id="dgra" class="docin"><option value="">Elige</option>${op(CFG.grados || [10, 11], quien.grado)}</select></label><label class="small">Grupo<select id="dlet" class="docin"><option value="">Elige</option>${op(CFG.letras || ['A', 'B', 'C'], (quien.grupo || '').replace(/^\d+/, ''))}</select></label></div>`}
      <details class="docav"><summary>Aviso de privacidad</summary><p>Tu nombre, tu grupo, tus respuestas, lo que escribes en las preguntas para pensar, tus resultados y el tiempo de trabajo se guardan en una hoja de Google de tu profesor. Se usan solo para seguir tu aprendizaje y calcular tu nota. No se publican ni se comparten con tus compañeros. Tus grabaciones de voz no salen del aparato.</p><p>Tú y tu acudiente pueden pedir a tu profesor ver, corregir o borrar estos datos (Ley 1581 de 2012). Si prefieres no registrarte, puedes usar Arjé igual y acordar con tu profesor otra forma de entregar tu trabajo.</p></details>
      <label class="docck"><input type="checkbox" id="dok"> <span>Leí este aviso con mi acudiente y estamos de acuerdo.</span></label>
      <button class="btn wide" data-doc="join">${yo ? 'Guardar' : 'Registrarme'}</button><p id="dmsg" role="alert" class="docmsg"></p>${docente()}`; };
  const ficha = () => { el.innerHTML = `<p>Tu trabajo se registra a nombre de <b>${esc(yo.nombre)}</b>, grupo <b>${esc(yo.grupo)}</b>, para ${esc(CFG.asignatura || 'tu asignatura')}.</p>${estado()}<button class="btn ghost wide" data-doc="edit">Corregir mis datos</button>
      <button class="btn ghost wide" data-doc="out" style="margin-top:8px">Este aparato no es mío: cerrar mi registro</button>${docente()}`; };
  const docente = () => `<button class="btn ghost wide" data-doc="panel" style="margin-top:8px">Soy docente</button>`;
  const draw = () => !URL_HOJA && !CFG.hoja ? (el.innerHTML = `<p>El registro de notas no está activo.</p>${docente()}`) : yo ? ficha() : form();
  el.onclick = async e => {
    const a = e.target.closest('[data-doc]')?.dataset.doc; if (!a) return; e.stopPropagation();
    if (a === 'panel') { $('#sheet')?.remove(); return panel(); }
    if (a === 'edit') return form();
    if (a === 'out') { await envia(); const q = cola().length;
      if (!confirm(q && URL_HOJA ? `Hay ${q} avances sin enviar y se perderían. ¿Cerrar el registro de todos modos?` : 'Se cierra tu registro en este aparato. Lo que ya está en la hoja se conserva. ¿Seguimos?')) return;
      yo = null; LS(YO, null); LS(COLA, null); return draw(); }
    if (a === 'join') {
      const say = t => { $('#dmsg').textContent = t; };
      if (aula) { if (!$('#dok').checked) return say('Lee el aviso con tu acudiente y marca que están de acuerdo.'); return listo({...aula, acepta: new Date().toISOString()}); }
      const lim = v => v.trim().replace(/\s+/g, ' '), ape = lim($('#dape').value), nom = lim($('#dnom').value), grado = $('#dgra').value, letra = $('#dlet').value, grupo = grado + letra;
      if (![ape, nom].every(x => /^[\p{L}\p{M}'’ .-]{2,}$/u.test(x))) return say('Escribe tus apellidos y tus nombres, solo con letras.');
      if (!grado || !letra) return say('Elige tu grado y tu grupo.');
      if (!$('#dok').checked) return say('Lee el aviso con tu acudiente y marca que están de acuerdo.');
      listo({id: yo?.id || rid(), ape, nom, nombre: `${ape} ${nom}`, grado, grupo, acepta: new Date().toISOString()});
    }
  };
  const listo = d => { yo = d; LS(YO, yo); apunta('registro', '', {detalle: 'Acepta el aviso de privacidad con su acudiente'}); avisa(URL_HOJA ? 'Listo. Tu trabajo ya cuenta para tu nota.' : 'Listo. En esta vista previa no se envía nada.'); draw(); envia(); };
  draw();
}
function home() {
  if (yo || !URL_HOJA || !$('#screen')) return;
  $('#screen').insertAdjacentHTML('afterbegin', `<div class="docnote"><b>Registra tu nombre</b><span>Así tu trabajo cuenta para tu nota.</span><button class="btn gold" data-reg>Registrarme</button></div>`);
}
document.addEventListener('click', e => { if (!e.target.closest('[data-reg]')) return; e.stopPropagation(); $('#gear')?.click(); setTimeout(() => $('#docset')?.scrollIntoView({block: 'start'}), 60); }, true);

/* ---------- Entrada del docente ---------- */
/* Aquí no hay datos de estudiantes ni clave: las notas viven en la hoja de Google del docente. */
function panel() {
  let box = $('#docpanel');
  if (!box) { box = document.createElement('div'); box.id = 'docpanel'; box.className = 'docpanel'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Entrada del docente'); document.body.append(box); }
  const enlace = 'https://jorgevillanueva-sketch.github.io/ceiba/arje/';
  box.innerHTML = `<div class="dpin"><div class="dphead"><h2>Entrada del docente</h2><button class="btn ghost" data-p="close">Cerrar</button></div>
    <div class="dpcard"><h3>Dónde están las notas</h3><p>En tu hoja de Google, la misma de las apps de filosofía. Busca la pestaña <b>GRIEGO – Notas</b>, que aparece cuando el primer estudiante registrado trabaja. La nota corresponde a <b>${esc(CFG.asignatura || 'tu asignatura')}</b>.</p>${CFG.aula ? `<p><a class="btn" href="${esc(CFG.aula)}">Ver las notas en el Aula</a></p><p class="dpsmall">Entras con tu cuenta de docente del Aula. El griego aparece allí cuando se publique el Aula nueva.</p>` : ''}</div>
    <div class="dpcard"><h3>Cómo se calcula</h3><div class="dpscroll"><table class="dptbl"><thead><tr><th>Qué cuenta</th><th>Peso</th><th>Para tenerlo completo</th></tr></thead><tbody>
      <tr><td>Travesías y lecturas</td><td>50&nbsp;%</td><td>${N.estaciones} en el periodo (cada capítulo trae 3)</td></tr><tr><td>Aciertos al primer intento</td><td>30&nbsp;%</td><td>${5 * N.estaciones} respuestas o más, todas correctas</td></tr><tr><td>Reflexiones escritas</td><td>10&nbsp;%</td><td>${N.reflexiones} distintas</td></tr><tr><td>Prueba de 15 preguntas</td><td>10&nbsp;%</td><td>El mejor intento</td></tr></tbody></table></div>
      <p>La nota empieza en 1,0 y llega a 5,0. Desempeños: Bajo hasta 2,9; Básico desde 3,0; Alto desde 4,0; Superior desde 4,8.</p><p>Los pesos y las metas se cambian en la pestaña <b>Notas – Configuración</b>, fila <b>griego</b>. Las fechas del periodo hacen que no sume el trabajo de antes: revisa que estén puestas.</p></div>
    <div class="dpcard"><h3>Al cerrar el periodo</h3><p>Lo que un estudiante hizo sin internet entra hasta 48 horas después de la fecha límite. Las notas para Angela salen en la pestaña <b>Para Angela – Formación Vital</b>, aparte de Filosofía. Esa pestaña llega con el código nuevo de la hoja.</p><p>Las respuestas escritas se cuentan, no se califican solas. Conviene leer algunas antes de cerrar.</p></div>
    <div class="dpcard"><h3>Invita a tu grupo</h3><p>Cada estudiante abre este enlace, toca «Registrarme» y escribe sus apellidos como están en la lista.</p><code class="dpcode">${enlace}</code><div class="dprow"><button class="btn ghost" data-p="copy">Copiar enlace</button><a class="btn ghost" href="docente/guia.html" target="_blank" rel="noopener">Leer la guía</a></div><p id="pcmsg" role="status" class="dpsmall"></p></div>
    <div class="dpcard"><h3>Preparar clase</h3><p>En Ajustes, el modo docente abre todos los capítulos y lecturas.</p></div></div>`;
  box.onclick = async e => { const a = e.target.closest('[data-p]')?.dataset.p; if (a === 'close') { box.remove(); if (location.hash === '#docente') history.replaceState(null, '', location.pathname + location.search); } if (a === 'copy') { try { await navigator.clipboard.writeText(enlace); $('#pcmsg').textContent = 'Enlace copiado.'; } catch(x) { $('#pcmsg').textContent = 'No se pudo copiar: mantén el dedo sobre el enlace.'; } } };
  box.querySelector('[data-p="close"]').focus();
}
window.addEventListener('hashchange', () => { if (location.hash === '#docente') panel(); });

window.ARJE_DOC = {evento, fin: s => apunta('tiempo', '', {puntaje: s}), home, settings, panel, tarjeta, linea, nota, unido: () => !!yo && !!URL_HOJA};
if (location.hash === '#docente') panel();
if (APP.S().view === 'home') APP.home();
fechas(); envia();
}
