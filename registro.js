/* Saray · registro de notas. Cada avance va a la misma hoja de Google de las apps de filosofía, con el mismo
   formato de eventos (16 columnas del «cartero», Apps Script). La hoja calcula la nota de 1,0 a 5,0:
     vuelos superados (60 % o más) · aciertos al primer intento · textos propios · reto de nivel.
   El perfil sale de la cuenta del Aula si el estudiante ya entró allí en este mismo navegador.
   Sin internet, los registros esperan en el celular. Aquí no se calcula ni se guarda ninguna nota. */
window.REGISTRO = X => {
  const {S, $, $$, esc, sfx, petals, toast, toastT, sheet, closeSheets, UNITS, rid, fmtDate, inviteCard, wireConnect, render} = X;
  const C = window.CEIBA_CONFIG || {}, APP = 'saray', CLAVE = 'saray_estado_v1', MIN = 60, CARTERO = 4;
  const url = C.registro || '', on = !!url, CENTRO = C.centro || '';
  /* En un computador de pruebas (localhost) nada llega a la hoja real: solo se usa la hoja simulada */
  const local = /^(localhost|127\.|\[::1\])/.test(location.hostname);
  const red = (u, o) => window.NOTAS_DEMO ? window.NOTAS_DEMO(u, o) : local ? Promise.reject(new Error('prueba')) : fetch(u, o);
  const lee = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(e) { return null; } };
  /* La forma de este registro es la de las apps de filosofía, para que el Aula muestre también el avance de Saray */
  const E = Object.assign({perfil: null, xp: 0, estaciones: {}, insignias: {}, reflexiones: [], cola: [], tiempo: 0, racha: {ultimo: '', dias: 0}}, lee(CLAVE) || {});
  const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch(e) {} };
  const norma = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const limpio = t => String(t || '').trim().replace(/\s+/g, ' ');

  /* ---------- Perfil ---------- */
  const delAula = () => { const s = lee('aula_sesion'), p = s && s.usuario && s.perfil; return p ? {id: 'aula-' + s.usuario, nombre: p.nombre, apodo: p.apodo || s.usuario, avatar: '🦜', grado: String(p.grado || ''), grupo: String(p.grupo || ''), codigo: p.codigo || '', aula: true} : null; };
  function previo() {
    const a = delAula(); if (a) return a;
    try { for (const k of Object.keys(localStorage)) if (/_estado_v1$/.test(k) && k !== CLAVE) { const p = (lee(k) || {}).perfil; if (p && p.nombre && p.id) return p; } } catch(e) {}
    return null;
  }
  /* Si el docente corrigió el grado o el grupo en el Aula, Saray lo toma de allí */
  if (on && E.perfil && E.perfil.aula) { const a = delAula(); if (a && a.id === E.perfil.id) { Object.assign(E.perfil, a); guarda(); } }

  /* ---------- Envío ---------- */
  function registrar(tipo, item, detalle = '', correcto = null, puntaje = null) {
    if (!on || !E.perfil) return;
    const p = E.perfil; E.xp = S.nectar;
    E.cola.push({id: rid(), fecha: new Date().toISOString(), estudianteId: p.id, nombre: p.nombre, apodo: p.apodo || '', grado: p.grado, grupo: p.grupo, codigo: p.codigo || '',
      tipo, item, detalle: String(detalle).slice(0, 2000), correcto: correcto === null ? '' : correcto ? 1 : 0, puntaje: puntaje === null ? '' : puntaje, xpTotal: S.nectar, nivel: S.lvl || 'A1'});
    if (E.cola.length > 4000) E.cola = E.cola.slice(-4000);
    guarda(); programa(/^(reto|reflexion|registro|juego|perfil)$/.test(tipo) ? 2500 : 45000);
  }
  let reloj = 0, cuando = 0, enviando = null, version = 0;
  function programa(ms) { const t = Date.now() + ms; if (reloj && cuando <= t) return; clearTimeout(reloj); cuando = t; reloj = setTimeout(() => { reloj = 0; envia(); }, ms); }
  const pinta = () => document.querySelectorAll('[data-envio]').forEach(e => { e.textContent = estado(); });
  async function lote() {
    /* Un cartero anterior a la versión 4 mezclaría estos datos con los de otra app: en ese caso se espera */
    if (version < CARTERO) version = +(await (await red(url + '?accion=version')).json()).version || 0;
    if (version < CARTERO) throw new Error('version');
    const l = E.cola.slice(0, 150), r = await red(url, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({app: APP, eventos: l})}), j = await r.json();
    if (!j || !j.ok) throw new Error('hoja');
    /* Solo se borra del celular lo que la hoja confirmó. Si algo llega dos veces, la hoja lo reconoce por su id */
    const ids = new Set(l.map(e => e.id)); E.cola = E.cola.filter(e => !ids.has(e.id)); E.enviado = Date.now(); guarda();
  }
  function envia() {
    if (!on || !E.perfil || enviando || !E.cola.length || navigator.onLine === false) return enviando || Promise.resolve();
    enviando = (async () => { try { while (E.cola.length) await lote(); } catch(e) { programa(90000); } finally { enviando = null; pinta(); } })();
    pinta(); return enviando;
  }
  let marca = Date.now();
  function tiempo() { const s = Math.round((Date.now() - marca) / 1000); marca = Date.now(); if (s > 5 && s < 3600 && E.perfil) { E.tiempo += s; registrar('tiempo', 'sesion', 'segundos activos', null, s); } }
  if (on) {
    window.addEventListener('online', () => envia());
    document.addEventListener('visibilitychange', () => { if (document.hidden) { tiempo(); envia(); } else marca = Date.now(); });
    setTimeout(() => { ingreso(); envia(); }, 4000);
  }
  function ingreso() {
    if (!E.perfil) return; const h = new Date().toLocaleDateString('en-CA'); if (E.racha.ultimo === h) return;
    E.racha = {ultimo: h, dias: (E.racha.dias || 0) + 1}; guarda(); registrar('ingreso', 'app', 'día ' + E.racha.dias + ' de práctica', null, E.racha.dias);
  }

  /* ---------- Lo que cuenta ---------- */
  const respuesta = (x, uid, ok) => registrar('respuesta', uid, limpio(x.q || x.text || x.kick || x.t).replace(/<[^>]*>/g, '').slice(0, 200), ok);
  function supera(id, acc, nota) {
    const ok = acc >= MIN; if (ok && E.perfil) { E.estaciones[id] = {hecha: true}; guarda(); }
    registrar('reto', id, nota || `Vuelo ${id}: ${acc} % al primer intento`, ok, acc);
  }
  const vuelo = (uid, k, acc) => supera(`${uid}-${k + 1}`, acc);
  function texto(uid, tarea, t, min, modelo) {
    if (!E.perfil || t.split(/\s+/).length < min) return; const n = norma(t);
    if (n === norma(modelo) || E.reflexiones.some(r => r.k === n)) return;
    E.reflexiones.push({fid: uid, k: n}); guarda(); registrar('reflexion', uid, `${tarea} ⟶ ${t}`);
  }
  const mision = (uid, m) => registrar('chat', uid, `Misión ${m.pts}/6: ${m.said.join(' | ')}`, null, m.pts);
  const prueba = (id, acc, det) => registrar('juego', id, det, null, acc);

  /* ---------- Pantallas del estudiante ---------- */
  const hechos = () => Object.keys(E.estaciones).length;
  function estado() {
    if (navigator.onLine === false && E.cola.length) return 'Sin internet: tu avance espera en este celular y se enviará solo.';
    if (enviando) return 'Enviando tu avance a tu profe…';
    return E.cola.length ? `Por enviar: ${E.cola.length} ${E.cola.length === 1 ? 'registro' : 'registros'}. Se envían solos.` : E.enviado ? 'Todo tu avance está en la hoja de tu profe.' : 'Tu avance se enviará solo a tu profe.';
  }
  function tarjeta() {
    if (!on) return '';
    if (!E.perfil) return `<section class="notas"><div><h3>Que tu profe vea tu avance</h3><p>Escribe tu nombre y tu grupo una sola vez. Desde ahí, cada vuelo llega solo a su hoja de registros${CENTRO ? `, en ${esc(CENTRO)}` : ''}.</p></div><button class="btn" id="nreg">Registrarme</button></section>`;
    return `<button class="notas ya" id="nver"><span><b>${esc(E.perfil.apodo || E.perfil.nombre)}, grupo ${esc(E.perfil.grupo)}</b><small data-envio>${esc(estado())}</small></span><span>Mi avance</span></button>`;
  }
  const cierre = acc => !on ? '' : !E.perfil ? '<p class="hint">Este avance no llega a tu profe porque aún no te has registrado. <button class="link" data-nreg>Registrarme</button></p>'
    : acc < MIN ? `<p class="hint"><b>Aún no cuenta como vuelo superado.</b> Repítelo y llega a ${MIN} % al primer intento.</p>` : '<p class="hint" data-envio role="status">Enviando tu avance a tu profe…</p>';
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-nreg]')) formulario(); });
  function conecta() { const r = $('#nreg'), v = $('#nver'); if (r) r.onclick = () => formulario(); if (v) v.onclick = miAvance; }
  function miAvance() {
    const {d} = sheet('Mi avance', `<h3>Mi avance</h3><p>${esc(E.perfil.nombre)}, grado ${esc(E.perfil.grado)}, grupo ${esc(E.perfil.grupo)}.</p>
    <div class="stats"><div><b>${hechos()}</b>${hechos() === 1 ? 'vuelo superado' : 'vuelos superados'}</div><div><b>${new Set(E.reflexiones.map(r => r.fid)).size}</b>textos enviados</div><div><b>${Math.round(E.tiempo / 60)}</b>minutos</div></div>
    <h4>Qué suma en tu registro</h4><ul class="lista"><li>Los vuelos con ${MIN} % o más al primer intento. Son lo que más pesa.</li><li>Tus aciertos al primer intento.</li><li>Los textos que escribes tú. Copiar el modelo o repetir un texto no suma.</li><li>Tu mejor resultado en el reto de nivel.</li></ul>
    <p class="small">Con esto, la hoja calcula una nota de 1,0 a 5,0${CENTRO ? ` para ${esc(CENTRO)}, aparte de Filosofía` : ''}. Tu profe decide las fechas y los porcentajes. Un vuelo queda superado cuando llegas a ${MIN} %, aunque antes lo hayas fallado.</p>
    <p class="astat" data-envio>${esc(estado())}</p><div class="row">${E.perfil.aula ? '' : '<button class="btn alt" id="nedit">Corregir mis datos</button>'}<button class="btn" data-close>Listo</button></div>`);
    if (d.querySelector('#nedit')) d.querySelector('#nedit').onclick = () => formulario(true); envia();
  }
  function formulario(edita) {
    const p = edita ? E.perfil : previo() || {}, fijo = !edita && p.aula;
    const {d} = sheet('Registro', `<h3>${edita ? 'Corregir mis datos' : 'Registro'}</h3>${!edita && p.nombre ? `<p>Encontré tus datos ${p.aula ? 'del Aula' : 'de otra app de tu profe'}. Revisa que seas tú.</p>` : ''}
    ${!edita && X.instalable() ? '<p class="small">¿Vas a instalar Saray en tu iPhone? Instálala primero y regístrate dentro de la app instalada, para no quedar dos veces en la lista.</p>' : ''}
    <form class="reg nf" id="nform"><label for="nnom">Apellidos y nombres</label><input type="text" id="nnom" required minlength="5" maxlength="80" autocomplete="off" placeholder="Pérez Gómez Ana María" value="${esc(p.nombre || '')}" ${fijo ? 'readonly' : ''}>
    <div class="dos"><div><label for="ngra">Grado</label><select id="ngra" required ${fijo ? 'disabled' : ''}>${['', '6', '7', '8', '9', '10', '11', 'Otro'].map(g => `<option ${(p.grado || '') === g ? 'selected' : ''} value="${g}">${g || 'Elige'}</option>`).join('')}</select></div><div><label for="ngru">Grupo</label><input type="text" id="ngru" required maxlength="10" autocomplete="off" placeholder="10A" value="${esc(p.grupo || '')}" ${fijo ? 'readonly' : ''}></div></div>
    <label for="napo">Apodo, sin tu nombre real</label><input type="text" id="napo" required minlength="3" maxlength="14" autocomplete="off" placeholder="Colibrí" value="${esc(p.apodo || '')}">
    ${edita ? '' : `<label class="ok"><input type="checkbox" id="nok" required> Entiendo que mi nombre, mi grupo y mis resultados (respuestas, textos, frases de la misión y tiempo) llegan a la hoja de mi profe para seguir y valorar mi trabajo. Mi voz no se envía. Si soy menor de edad, mi acudiente autorizó al colegio.</label>`}
    <p class="hint" id="nmsg" role="alert"></p><button class="btn" type="submit">${edita ? 'Guardar' : 'Registrarme'}</button></form>`);
    d.querySelector('#nform').onsubmit = e => {
      e.preventDefault(); const v = q => limpio(d.querySelector(q).value), nombre = v('#nnom'), apodo = v('#napo'), msg = t => { d.querySelector('#nmsg').textContent = t; };
      if (nombre.split(' ').length < 2) return msg('Escribe al menos un apellido y un nombre.');
      if (!fijo && norma(nombre).split(' ').some(w => w.length > 2 && norma(apodo).includes(w))) return msg('El apodo no debe llevar tu nombre real.');
      const datos = {nombre, apodo, grado: d.querySelector('#ngra').value, grupo: v('#ngru').toUpperCase().replace(/[^0-9A-Z]/g, '')};
      if (!datos.grupo) return msg('Escribe tu grupo, por ejemplo 10A.');
      if (edita) { Object.assign(E.perfil, datos); guarda(); registrar('perfil', 'editar', 'Actualizó su perfil'); }
      else {
        /* Mismo estudiante en otra app de este celular: conserva su identificación. Otro nombre: identificación nueva */
        E.perfil = Object.assign({avatar: '🦜', codigo: p.nombre === nombre && p.codigo || '', creado: new Date().toISOString(), acepta: Date.now()}, datos, {id: p.id && norma(p.nombre) === norma(nombre) ? p.id : rid(), aula: !!fijo});
        marca = Date.now(); guarda(); registrar('registro', 'perfil', 'Nuevo estudiante'); ingreso(); atrasados();
      }
      closeSheets(); sfx('win'); petals(20); toast(edita ? 'Datos corregidos.' : 'Listo. Desde ahora tu avance llega a tu profe.'); render();
    };
  }
  /* Vuelos terminados antes de registrarse: se reportan una vez, diciendo que son anteriores */
  function atrasados() {
    Object.keys(S.part || {}).forEach(id => { const p = S.part[id]; if (!UNITS[id] || !p || !Array.isArray(p.done) || !p.n) return; const acc = Math.round(p.ok / p.n * 100); p.done.forEach((x, k) => { if (x && !E.estaciones[`${id}-${k + 1}`]) supera(`${id}-${k + 1}`, acc, `Vuelo ${id}-${k + 1}, hecho antes de registrarse: ${acc} % en la unidad`); }); });
  }

  /* ---------- Panel del profe: misma hoja y misma clave que las apps de filosofía ---------- */
  const P = {lista: null, sel: null, det: null, grupo: '', busca: '', err: '', cargando: false, at: 0};
  const claveProfe = () => { try { return sessionStorage.getItem('arje_clave') || localStorage.getItem('arje_clave') || ''; } catch(e) { return ''; } };
  const olvida = () => { sessionStorage.removeItem('arje_clave'); localStorage.removeItem('arje_clave'); };
  const pide = async q => (await red(`${url}?app=${APP}&clave=${encodeURIComponent(claveProfe())}${q || ''}`, {cache: 'no-store'})).json();
  async function carga() {
    P.cargando = true; P.err = ''; panel();
    try {
      const j = await pide();
      if (!j.ok) { olvida(); P.lista = null; P.err = 'La clave no coincide. Es la misma del panel de tus apps de filosofía.'; }
      else { P.lista = j.estudiantes || []; P.notas = {}; (j.notas || []).forEach(n => { P.notas[n.id] = n; }); P.at = Date.now(); }
    } catch(e) { P.err = 'La hoja no respondió. Revisa tu internet y toca «Actualizar».'; }
    P.cargando = false; if (S.view === 'teacher') panel();
  }
  const coma = n => Number(n).toFixed(1).replace('.', ',');
  function visibles() { const b = norma(P.busca); return (P.lista || []).filter(s => (!P.grupo || s.grupo === P.grupo) && (!b || norma(s.nombre + ' ' + s.apodo).includes(b))).sort((a, b) => (a.grupo + a.nombre).localeCompare(b.grupo + b.nombre, 'es')); }
  function filas() {
    const l = visibles(), hay = Object.keys(P.notas || {}).length; if (!l.length) return `<p>${P.lista.length ? 'Nadie coincide con esa búsqueda.' : 'Todavía no hay estudiantes registrados en Saray. Aparecerán aquí al terminar su primera actividad.'}</p>`;
    return `<div class="tabla"><table><thead><tr><th>Estudiante</th><th>Grupo</th>${hay ? '<th>Nota</th>' : ''}<th>Nivel</th><th>Vuelos</th><th>Aciertos</th><th>Textos</th><th>Minutos</th><th>Último día</th></tr></thead><tbody>${l.map(s => { const n = (P.notas || {})[s.id]; return `<tr><td><button class="link" data-e="${esc(s.id)}">${esc(s.nombre)}</button></td><td>${esc(s.grupo)}</td>${hay ? `<td><b>${n ? coma(n.nota) : ''}</b></td>` : ''}<td>${esc(s.nivel || '')}</td><td>${s.estaciones.length}</td><td>${s.resp ? Math.round(s.ok / s.resp * 100) + ' %' : ''}</td><td>${s.refl}</td><td>${s.minutos}</td><td>${esc(fmtDate(s.ultimo))}</td></tr>`; }).join('')}</tbody></table></div>`;
  }
  const NOM = {registro: 'Se registró', perfil: 'Corrigió sus datos', ingreso: 'Entró', reto: 'Vuelo', respuesta: 'Respuesta', reflexion: 'Texto', chat: 'Misión', juego: 'Prueba', tiempo: 'Tiempo', insignia: 'Insignia'};
  function detalle() {
    const s = P.lista.find(x => x.id === P.sel), ev = (P.det || []).slice().sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
    if (!s) return ''; const t = ev.filter(e => e.tipo === 'reflexion'), v = ev.filter(e => e.tipo === 'reto'), m = ev.filter(e => e.tipo === 'respuesta' && String(e.correcto) === '0'), otros = ev.filter(e => /^(juego|chat|registro|perfil)$/.test(e.tipo));
    const li = (l, f, no) => l.length ? `<ul>${l.slice(0, 15).map(e => `<li>${esc(fmtDate(e.fecha))}. ${f(e)}</li>`).join('')}</ul>` : `<p>${no}</p>`;
    return `<div class="tcard" id="ndet" tabindex="-1"><div class="row"><h3 class="grow">${esc(s.nombre)}</h3><button class="btn alt narrow" id="ncierra">Cerrar</button></div>${!P.det ? '<p>Trayendo su historial…</p>' : `<div class="tgrid"><div><h4>Vuelos</h4>${li(v, e => `${esc(String(e.item).replace(/^(\w\d)u(\d)-(\d)$/, (m, l, u, v) => `${l.toUpperCase()}.${u}, vuelo ${v}`))}: ${esc(e.puntaje)} % ${String(e.correcto) === '1' ? '' : '(aún no superado)'}`, 'Todavía no termina un vuelo.')}<h4>Preguntas que falló</h4>${li(m, e => esc(e.detalle), 'Ninguna.')}</div><div><h4>Textos</h4>${li(t, e => `<span lang="en">${esc(String(e.detalle).split('⟶').pop())}</span>`, 'No ha enviado textos.')}<h4>Retos, misiones y registro</h4>${li(otros, e => `${e.tipo === 'chat' ? '' : (NOM[e.tipo] || esc(e.tipo)) + ': '}${esc(e.detalle)}${e.tipo === 'juego' ? ` (${esc(e.puntaje)} %)` : ''}`, 'Sin registros.')}</div></div>`}</div>`;
  }
  function panel() {
    S.view = 'teacher'; document.querySelector('.wrap').classList.add('tmode');
    const T = $('#teacher'); T.hidden = false;
    const cab = (t, b) => `<div class="thead"><div><h2>Panel del profe</h2><p>${t}</p></div><div class="row">${b}<button class="btn narrow" id="back">Volver a la app</button></div></div>`;
    if (!claveProfe()) {
      T.innerHTML = cab('Entra con la misma clave de tus apps de filosofía.', '') + `<form class="tcard conn" id="nentra"><h3>Entrar como docente</h3><label for="nclave" class="small">Clave del profe</label><input id="nclave" type="password" autocomplete="current-password" required><label class="ok"><input type="checkbox" id="nrec"> Recordar la clave en este equipo</label><button class="btn" type="submit">Entrar</button><p class="hint" role="alert" style="color:var(--mal)">${esc(P.err)}</p></form>`;
      $('#nentra').onsubmit = e => { e.preventDefault(); ($('#nrec').checked ? localStorage : sessionStorage).setItem('arje_clave', $('#nclave').value); carga(); };
    } else if (!P.lista) {
      T.innerHTML = cab(P.cargando ? 'Trayendo los datos de tu hoja…' : esc(P.err), P.cargando ? '' : '<button class="btn alt narrow" id="nact">Actualizar</button>');
      if (!P.cargando && !P.err) return carga();
    } else {
      const g = [...new Set(P.lista.map(s => s.grupo))].sort(), L = visibles(), prom = L.length ? Math.round(L.reduce((a, s) => a + s.estaciones.length, 0) / L.length * 10) / 10 : 0;
      T.innerHTML = cab(P.cargando ? 'Actualizando…' : P.err ? esc(P.err) : `Datos de tu hoja, traídos a las ${new Date(P.at).toLocaleTimeString('es-CO', {hour: 'numeric', minute: '2-digit'}).replace(/\.$/, '')}.`, `<button class="btn alt narrow" id="nact" ${P.cargando ? 'disabled' : ''}>Actualizar</button>${C.hojaNotas ? `<a class="btn alt narrow" href="${esc(C.hojaNotas)}" target="_blank" rel="noopener">Abrir la hoja de notas</a>` : ''}<button class="btn alt narrow" id="ncsv">Copiar tabla</button>`)
      + `<div class="tcard"><div class="row filtros"><div><label for="ngf" class="small">Grupo</label><select id="ngf"><option value="">Todos</option>${g.map(x => `<option ${x === P.grupo ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div><div><label for="nbus" class="small">Buscar estudiante</label><input type="search" id="nbus" value="${esc(P.busca)}"></div></div><p id="nres">${L.length} ${L.length === 1 ? 'estudiante' : 'estudiantes'}, con ${String(prom).replace('.', ',')} vuelos superados en promedio.</p><div id="nlis">${filas()}</div>
      <p class="small">La nota ${CENTRO ? `de ${esc(CENTRO)}, aparte de Filosofía, ` : ''}queda en la pestaña «SARAY – Notas» de tu hoja y se recalcula cada vez que abres o actualizas este panel. Las fechas del periodo y los porcentajes se cambian en «Notas – Configuración».</p></div>` + detalle() + inviteCard() + '<p class="small" style="text-align:center"><button class="link" id="nsal">Cerrar la sesión del profe en este equipo</button></p>';
      const abre = () => $$('#nlis [data-e]').forEach(b => b.onclick = async () => { P.sel = b.dataset.e; P.det = null; panel(); $('#ndet').scrollIntoView({block: 'start'}); const id = P.sel; try { const j = await pide('&accion=estudiante&id=' + encodeURIComponent(id)); if (P.sel === id) P.det = j.eventos || []; } catch(e) { P.det = []; P.err = 'No se pudo traer el historial.'; } if (S.view === 'teacher' && P.sel === id) { panel(); $('#ndet').focus(); } });
      abre(); wireConnect();
      $('#ngf').onchange = e => { P.grupo = e.target.value; panel(); };
      $('#nbus').oninput = e => { P.busca = e.target.value; $('#nlis').innerHTML = filas(); const n = visibles().length; $('#nres').textContent = `${n} ${n === 1 ? 'estudiante' : 'estudiantes'}.`; abre(); };
      if ($('#ncierra')) $('#ncierra').onclick = () => { P.sel = null; panel(); };
      $('#nsal').onclick = () => { olvida(); P.lista = null; P.sel = null; panel(); };
      $('#ncsv').onclick = () => { const f = [['Apellidos y nombres', 'Grupo', 'Nota', 'Nivel', 'Vuelos superados', 'Aciertos %', 'Textos', 'Minutos', 'Último día']].concat(visibles().map(s => [s.nombre, s.grupo, (P.notas || {})[s.id] ? coma(P.notas[s.id].nota) : '', s.nivel, s.estaciones.length, s.resp ? Math.round(s.ok / s.resp * 100) : '', s.refl, s.minutos, String(s.ultimo).slice(0, 10)])); navigator.clipboard.writeText(f.map(r => r.map(x => { x = String(x == null ? '' : x).replace(/[\t\n]/g, ' '); return /^[=+\-@]/.test(x) ? "'" + x : x; }).join('\t')).join('\n')).then(() => toastT('Tabla copiada: pégala en Excel o Sheets.'), () => toastT('No se pudo copiar.')); };
    }
    if ($('#nact')) $('#nact').onclick = carga;
    $('#back').onclick = () => { if (location.hash === '#docente') history.replaceState(null, '', location.pathname + location.search); document.querySelector('.wrap').classList.remove('tmode'); T.hidden = true; S.view = 'home'; render(); window.scrollTo({top: 0}); };
  }
  return {on, E, MIN, respuesta, vuelo, texto, mision, prueba, tarjeta, cierre, conecta, panel, envia, tiempo, pinta, get perfil() { return E.perfil; }};
};
