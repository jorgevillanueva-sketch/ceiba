/* Arjé · seguimiento docente con Google Sheets (el mismo sistema de Ceiba y Lucerna, en una hoja aparte).
   El estudiante se une al curso con su nombre y la inicial del apellido, elige su curso y acepta el aviso de la
   Ley 1581 de 2012. Al terminar cada capítulo, lectura auténtica, Λεξιλόγιον o Ἀγών se envía una línea a la hoja del docente
   (si no hay internet, queda en cola y se envía después). El docente abre el Panel con la dirección de su hoja y su
   clave. Sin hoja configurada, Arjé sigue funcionando igual y no envía nada. */
{
const APP = window.ARJE_APP, CFG = window.ARJE_CONFIG || {};
const {esc, CHAPTERS, READINGS, LESSONS} = APP;
const NCH = CHAPTERS.length, NRD = READINGS.length;
let toastT = 0;
const toast = t => { let el = document.getElementById('doctoast'); if (!el) { el = document.createElement('div'); el.id = 'doctoast'; el.className = 'doctoast'; el.setAttribute('role', 'status'); document.body.appendChild(el); } el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 4000); };
const counts = () => { const d = APP.S().done || {}; return {ch: CHAPTERS.filter(c => d[c.key]).length, rd: READINGS.filter(r => d['r-' + r.id]).length}; };
const $ = s => document.querySelector(s);
const SHEET_RE = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+\/|macros\/)s\/[\w-]+\/exec$/;
const LS = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch(e) { return null; } };
const rid = () => { try { return crypto.randomUUID(); } catch(e) { return (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).slice(0, 40); } };
const DOC = {sheet: '', me: null, cfg: null, key: '', students: [], live: false, err: '', loading: false, sel: null, course: ''};

/* ---------- Conexión con la hoja ---------- */
function init() {
  const q = new URLSearchParams(location.search).get('hoja');
  if (q && SHEET_RE.test(q)) LS('arje-hoja', q);
  DOC.sheet = [q, LS('arje-hoja'), CFG.hoja].find(u => u && SHEET_RE.test(u)) || '';
  DOC.me = LS('arje-yo'); DOC.cfg = LS('arje-anuncio'); DOC.key = LS('arje-clave') || '';
  if (DOC.sheet) {
    fetch(DOC.sheet, {cache: 'no-store'}).then(r => r.json()).then(c => { if (c && !c.error) { DOC.cfg = c; LS('arje-anuncio', c); if (APP.S().view === 'home') APP.home(); } }).catch(() => {});
    flush();
  }
  if (location.hash === '#docente') panel();
}
window.addEventListener('online', () => flush());
window.addEventListener('hashchange', () => { if (location.hash === '#docente') panel(); });
async function post(d) {
  const r = await fetch(DOC.sheet, {method: 'POST', body: JSON.stringify(d)});
  let j; try { j = await r.json(); } catch(e) { throw new Error('respuesta'); }
  if (j && j.error) throw Object.assign(new Error(j.error), {code: j.error});
  return j;
}
async function send(d) {
  try { await post(d); return 'ok'; }
  catch(e) { if (e.code) return 'error:' + e.code; const q = LS('arje-cola') || []; q.push(d); LS('arje-cola', q.slice(-40)); return 'queued'; }
}
let flushing = false;
async function flush() {
  if (flushing || !DOC.sheet || navigator.onLine === false) return;
  const q = LS('arje-cola') || []; if (!q.length) return;
  flushing = true; const left = [];
  for (const d of q) { try { await post(d); } catch(e) { if (!e.code) left.push(d); } }
  LS('arje-cola', left.length ? left : null); flushing = false;
  if (!left.length) toast('Tu progreso pendiente ya llegó a tu profesor ✓');
}
const courses = () => (DOC.cfg && DOC.cfg.courses && DOC.cfg.courses.length ? DOC.cfg.courses : CFG.cursos) || [];

/* ---------- Lado del estudiante ---------- */
function finished(key) {
  if (!DOC.sheet || !DOC.me || !/^(alpha|c\d+|r-[a-z0-9]+|srs|agon)$/.test(key)) return;
  const S = APP.S(), sc = S.sc || {ok: 0, n: 0, miss: []};
  const cando = Object.values((S.cando || {})[key] || {}).filter(Boolean).length;
  const rec = {lesson: key, at: Date.now(), mins: Math.round((Date.now() - (S.t0 || Date.now())) / 60000), n: sc.n,
    acc: sc.n ? Math.round(100 * sc.ok / sc.n) : 0, cando, miss: [...new Set(sc.miss || [])].slice(0, 12)};
  if (key === 'agon' && S.agon) { rec.n = S.agon.n || 0; rec.acc = rec.n ? Math.round(100 * (S.agon.ok || 0) / rec.n) : 0; }
  const c = counts();
  send(Object.assign({type: 'session', rec, obol: S.obol, done: c.ch, readings: c.rd, rank: APP.rank()[0]}, DOC.me))
    .then(r => { if (r === 'queued') toast('Sin conexión: tu resultado se enviará a tu profesor cuando vuelva el internet.'); });
}
function home() {
  const sc = $('#screen'); if (!sc) return;
  const note = DOC.cfg && DOC.cfg.note;
  const join = DOC.sheet && !DOC.me;
  if (!note && !join) return;
  sc.insertAdjacentHTML('afterbegin', `<div class="docnote">${note ? `<b>Aviso de tu profesor</b><span>${esc(note)}</span>` : ''}${join ? `<b>Únete a tu curso</b><span>Así tu profesor ve tu avance.</span><button class="btn gold" id="docjoin">Unirme</button>` : ''}</div>`);
  const b = $('#docjoin'); if (b) b.onclick = e => { e.stopPropagation(); const g = $('#gear'); if (g) g.click(); };
}
function settings(el) {
  if (!el) return;
  const draw = msg => {
    if (!DOC.sheet) {
      el.innerHTML = `<p>Tu profesor todavía no ha conectado su hoja de seguimiento. Si te envió un enlace, abre Arjé desde ese enlace.</p><button class="btn ghost wide" data-doc="panel">Soy docente: abrir el panel</button>`;
    } else if (!DOC.me) {
      el.innerHTML = `<p>Únete para que tu profesor vea tu avance. Escribe solo tu nombre y la inicial de tu apellido.</p>
        <label class="small" for="dalias">Nombre e inicial del apellido</label><input id="dalias" class="docin" maxlength="40" autocomplete="off" placeholder="Ej.: Laura M.">
        <label class="small" for="dcourse">Curso</label><select id="dcourse" class="docin">${courses().map(c => `<option>${esc(c)}</option>`).join('')}</select>
        <label class="docck"><input type="checkbox" id="dok"> <span>Mi acudiente y yo autorizamos que mi nombre con la inicial del apellido, mi curso y mis resultados en Arjé se guarden en la hoja de Google de mi profesor, solo para hacer seguimiento a mi aprendizaje, según la Ley 1581 de 2012. Puedo salir y borrar mis datos cuando quiera desde aquí.</span></label>
        <button class="btn wide" data-doc="join">Unirme al curso</button><p id="dmsg" style="color:var(--coral)">${esc(msg || '')}</p>
        <button class="btn ghost wide" data-doc="panel" style="margin-top:6px">Soy docente: abrir el panel</button>`;
    } else {
      const q = (LS('arje-cola') || []).length;
      el.innerHTML = `<p>Estás en el curso <b>${esc(DOC.me.course)}</b> como <b>${esc(DOC.me.alias)}</b>${/\.$/.test(DOC.me.alias) ? "" : "."} Al terminar cada capítulo o lectura, tu resultado llega a tu profesor.${q ? ` Hay ${q} resultado${q > 1 ? 's' : ''} esperando internet.` : ''}</p>
        ${q ? '<button class="btn ghost wide" data-doc="flush">Enviar ahora los pendientes</button>' : ''}
        <button class="btn ghost wide" data-doc="forget" style="margin-top:6px">Salir del curso y borrar mis datos de la hoja</button><p id="dmsg">${esc(msg || '')}</p>
        <button class="btn ghost wide" data-doc="panel" style="margin-top:6px">Soy docente: abrir el panel</button>`;
    }
  };
  el.onclick = async e => {
    const b = e.target.closest('[data-doc]'); if (!b) return;
    const a = b.dataset.doc;
    if (a === 'panel') { const sh = document.getElementById('sheet'); if (sh) sh.remove(); return panel(); }
    if (a === 'flush') { await flush(); return draw(); }
    const say = t => { const m = el.querySelector('#dmsg'); if (m) m.textContent = t; };
    if (a === 'join') {
      const alias = $('#dalias').value.trim().replace(/\s+/g, ' '), course = $('#dcourse').value;
      if (alias.length < 2) return say('Escribe tu nombre y la inicial de tu apellido.');
      if (/@|\d{5,}/.test(alias)) return say('Escribe solo tu nombre y la inicial del apellido, sin correo ni documento.');
      if (!$('#dok').checked) return say('Para unirte, marca la autorización (Ley 1581 de 2012).');
      const me = {id: rid(), token: rid(), alias, course, consentAt: Date.now()};
      b.disabled = true;
      const r = await send(Object.assign({type: 'join'}, me));
      if (r === 'ok' || r === 'queued') { DOC.me = me; LS('arje-yo', me); toast(r === 'ok' ? '¡Listo! Ya estás en el curso.' : 'Te uniste. Se avisará a tu profesor cuando haya internet.'); return draw(); }
      b.disabled = false; return say('La hoja de tu profesor no aceptó el registro. Avísale.');
    }
    if (a === 'forget') {
      if (!confirm('¿Salir del curso y borrar tus datos de la hoja de tu profesor? Tu progreso en este celular no se borra.')) return;
      b.disabled = true;
      try { await post({type: 'forget', id: DOC.me.id, token: DOC.me.token}); DOC.me = null; LS('arje-yo', null); LS('arje-cola', null); toast('Saliste del curso y tus datos se borraron de la hoja.'); draw(); }
      catch(err) { b.disabled = false; draw('No se pudo borrar ahora (¿hay internet?). Inténtalo de nuevo.'); }
    }
  };
  draw();
}

/* ---------- Panel docente ---------- */
const title = k => k === 'srs' ? 'Λεξιλόγιον' : k === 'agon' ? 'Ἀγών' : k === 'alpha' ? 'Alfabeto' : /^r-/.test(k) ? ((READINGS.find(r => 'r-' + r.id === k) || {}).ref || k) : LESSONS[k] && LESSONS[k].ch ? LESSONS[k].ch.es : k;
const fmtDate = t => t ? new Date(t).toLocaleDateString('es-CO', {day: 'numeric', month: 'short'}) : '—';
const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : null;
function stats(s) {
  const ch = s.sessions.filter(x => /^(c|r-)/.test(x.lesson)), last = s.sessions[s.sessions.length - 1];
  const acc = avg(ch.slice(-10).filter(x => x.n).map(x => x.acc));
  const idle = s.updated ? Math.floor((Date.now() - s.updated) / 86400000) : 99;
  return {acc, last, idle, help: (acc != null && acc < 60) || idle > 10};
}
async function load(url, key) {
  DOC.loading = true; DOC.err = ''; drawPanel();
  try {
    const r = await fetch(url + '?action=list&key=' + encodeURIComponent(key), {cache: 'no-store'});
    let j; try { j = await r.json(); } catch(e) { throw new Error('respuesta'); }
    if (j.error) throw Object.assign(new Error(j.error), {code: j.error});
    DOC.students = (j.students || []).filter(x => x && x.alias); if (j.config) DOC.cfg = j.config;
    DOC.live = true; DOC.sheet = url; DOC.key = key; LS('arje-hoja', url); LS('arje-clave', key);
  } catch(e) {
    DOC.live = false;
    DOC.err = e.code === 'clave' ? 'La clave no coincide con la de tu hoja (línea 12 del código).' : 'Tu hoja no respondió. Revisa la dirección (termina en /exec), tu internet y que la implementación sea para «Cualquier persona».';
  } finally { DOC.loading = false; drawPanel(); }
}
function panel() {
  let box = $('#docpanel');
  if (!box) { box = document.createElement('div'); box.id = 'docpanel'; box.className = 'docpanel'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Panel docente'); document.body.appendChild(box); }
  drawPanel();
  if (DOC.sheet && DOC.key && !DOC.live && !DOC.loading) load(DOC.sheet, DOC.key);
}
function invite() { return location.origin + location.pathname + (DOC.sheet && DOC.sheet !== CFG.hoja ? '?hoja=' + encodeURIComponent(DOC.sheet) : ''); }
function csv(list) {
  const rows = [['Estudiante', 'Curso', 'Capítulos hechos (de ' + NCH + ')', 'Lecturas auténticas (de ' + NRD + ')', 'Rango', 'Aciertos al primer intento, últimas 10 lecciones %', 'Última lección', 'Última actividad']];
  list.forEach(s => { const t = stats(s); rows.push([s.alias, s.course, s.done, s.readings, s.rank, t.acc ?? '', t.last ? title(t.last.lesson) : '', s.updated ? new Date(s.updated).toISOString().slice(0, 10) : '']); });
  const txt = '\ufeff' + rows.map(r => r.map(c => { let v = String(c); if (/^[=+\-@]/.test(v)) v = "'" + v; return /[",;\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], {type: 'text/csv;charset=utf-8'})); a.download = 'arje-seguimiento.csv'; a.click();
}
function drawPanel() {
  const box = $('#docpanel'); if (!box) return;
  const head = `<div class="dphead"><h2>Panel docente · Arjé</h2><button class="btn ghost" data-p="close">Cerrar</button></div>`;
  if (!DOC.live) {
    box.innerHTML = `<div class="dpin">${head}<div class="dpcard"><h3>Conecta tu hoja de Google</h3>
      <p>Pega la dirección de tu aplicación web de Apps Script (termina en /exec) y tu clave de docente. Se guardan solo en este equipo.</p>
      <label for="purl">Dirección de tu hoja</label><input id="purl" class="docin" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(DOC.sheet)}">
      <label for="pkey">Clave de docente</label><input id="pkey" class="docin" type="password" autocomplete="current-password">
      <button class="btn" data-p="go" ${DOC.loading ? 'disabled' : ''}>${DOC.loading ? 'Conectando…' : 'Conectar'}</button><p class="dperr">${esc(DOC.err)}</p>
      <p>¿Aún no tienes la hoja? Sigue la <a href="docente/guia.html" target="_blank" rel="noopener">guía paso a paso</a>: 10 minutos, gratis, y los datos quedan en tu cuenta de Google.</p></div></div>`;
  } else {
    const all = DOC.students, cs = [...new Set(all.map(s => s.course))].sort();
    const list = all.filter(s => !DOC.course || s.course === DOC.course).sort((a, b) => a.course.localeCompare(b.course) || a.alias.localeCompare(b.alias));
    const st = list.map(stats), help = st.filter(t => t.help).length;
    const miss = {}; list.forEach(s => s.sessions.slice(-30).forEach(x => (x.miss || []).forEach(m => miss[m] = (miss[m] || 0) + 1)));
    const top = Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const sel = list.find(s => s.uid === DOC.sel);
    box.innerHTML = `<div class="dpin">${head}
      <div class="dprow"><label>Curso <select id="pcourse" class="docin"><option value="">Todos</option>${cs.map(c => `<option ${c === DOC.course ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
        <button class="btn ghost" data-p="reload">Actualizar</button><button class="btn ghost" data-p="csv">Descargar CSV</button><button class="btn ghost" data-p="out">Salir del panel</button></div>
      <div class="dpstats"><span><b>${list.length}</b> estudiantes</span><span><b>${help}</b> necesitan apoyo</span><span><b>${avg(st.map(t => t.acc).filter(x => x != null)) ?? '—'} %</b> aciertos al primer intento</span><span><b>${avg(list.map(s => s.done)) ?? 0}</b> capítulos en promedio</span><span><b>${avg(list.map(s => s.readings || 0)) ?? 0}</b> lecturas en promedio</span></div>
      ${list.length ? `<div class="dpscroll"><table class="dptbl"><thead><tr><th>Estudiante</th><th>Curso</th><th>Capítulos</th><th>Lecturas</th><th>Rango</th><th>Aciertos</th><th>Último</th><th>Activo</th></tr></thead><tbody>
        ${list.map((s, i) => { const t = st[i]; return `<tr data-u="${esc(s.uid)}" tabindex="0" class="${t.help ? 'help' : ''} ${s.uid === DOC.sel ? 'on' : ''}"><td>${t.help ? '⚑ ' : ''}${esc(s.alias)}</td><td>${esc(s.course)}</td><td>${s.done}/${NCH}</td><td>${s.readings || 0}/${NRD}</td><td class="gr">${esc(s.rank)}</td><td>${t.acc ?? '—'}${t.acc != null ? ' %' : ''}</td><td>${t.last ? esc(title(t.last.lesson)) : '—'}</td><td>${fmtDate(s.updated)}</td></tr>`; }).join('')}
      </tbody></table></div><p class="dpsmall">⚑ = necesita apoyo: aciertos al primer intento por debajo de 60 % o más de 10 días sin practicar. Toca un estudiante para ver su historial.</p>`
      : `<div class="dpcard"><p>Aún no hay estudiantes${DOC.course ? ' en este curso' : ''}. Comparte el enlace de abajo: cada estudiante entra, va a Ajustes › Mi curso y se une.</p></div>`}
      ${sel ? `<div class="dpcard"><h3>${esc(sel.alias)} · ${esc(sel.course)}</h3><div class="dpscroll"><table class="dptbl"><thead><tr><th>Fecha</th><th>Lección</th><th>Aciertos</th><th>Min.</th><th>«Ya puedo»</th><th>Le costó</th></tr></thead><tbody>
        ${sel.sessions.slice().reverse().map(x => `<tr><td>${fmtDate(x.at)}</td><td>${esc(title(x.lesson))}</td><td>${x.n ? x.acc + ' %' : '—'}</td><td>${x.mins}</td><td>${x.cando || ''}</td><td>${esc((x.miss || []).join(', '))}</td></tr>`).join('')}</tbody></table></div></div>` : ''}
      ${top.length ? `<div class="dpcard"><h3>Lo que más le cuesta al curso</h3><p>Pasos con más errores al primer intento en las últimas sesiones (buenos temas para repasar en clase): ${top.map(([m, n]) => `<b>${esc(m)}</b> (${n})`).join(' · ')}.</p></div>` : ''}
      <div class="dpcard"><h3>Aviso y cursos</h3><p>El aviso aparece en la pantalla de inicio de tus estudiantes. Los cursos son las opciones que ven al unirse.</p>
        <label for="pnote">Aviso</label><input id="pnote" class="docin" maxlength="300" value="${esc((DOC.cfg && DOC.cfg.note) || '')}" placeholder="Ej.: Para el viernes, terminar el Κεφάλαιον Ε´.">
        <label for="pcs">Cursos (separados por coma)</label><input id="pcs" class="docin" value="${esc(courses().join(', '))}">
        <button class="btn" data-p="cfg">Guardar aviso y cursos</button><p id="pcmsg" class="dpsmall"></p></div>
      <div class="dpcard"><h3>Invita a tu curso</h3><p>Comparte este enlace en el grupo del curso. Al abrirlo, Arjé queda conectada a tu hoja.</p><code class="dpcode">${esc(invite())}</code>
        <div class="dprow"><button class="btn ghost" data-p="copy">Copiar enlace</button>${navigator.share ? '<button class="btn ghost" data-p="share">Compartir</button>' : ''}</div></div></div>`;
    const pc = $('#pcourse'); if (pc) pc.onchange = () => { DOC.course = pc.value; DOC.sel = null; drawPanel(); };
    box.querySelectorAll('tr[data-u]').forEach(r => { const go = () => { DOC.sel = DOC.sel === r.dataset.u ? null : r.dataset.u; drawPanel(); }; r.onclick = go; r.onkeydown = e => { if (e.key === 'Enter') go(); }; });
  }
  box.onclick = async e => {
    const b = e.target.closest('[data-p]'); if (!b) return;
    const a = b.dataset.p;
    if (a === 'close') { box.remove(); if (location.hash === '#docente') history.replaceState(null, '', location.pathname + location.search); return; }
    if (a === 'go') { const url = $('#purl').value.trim(), key = $('#pkey').value; if (!SHEET_RE.test(url)) { DOC.err = 'La dirección debe empezar por https://script.google.com/ y terminar en /exec.'; return drawPanel(); } if (!key) { DOC.err = 'Escribe tu clave de docente.'; return drawPanel(); } return load(url, key); }
    if (a === 'reload') return load(DOC.sheet, DOC.key);
    if (a === 'csv') return csv(DOC.students.filter(s => !DOC.course || s.course === DOC.course));
    if (a === 'out') { LS('arje-clave', null); DOC.key = ''; DOC.live = false; DOC.students = []; return drawPanel(); }
    if (a === 'copy') { try { await navigator.clipboard.writeText(invite()); toast('Enlace copiado.'); } catch(err) { toast('No se pudo copiar.'); } return; }
    if (a === 'share') return navigator.share({title: 'Arjé · griego bíblico', text: 'Instala Arjé para aprender griego bíblico en clase:', url: invite()}).catch(() => {});
    if (a === 'cfg') {
      const cfg = {type: 'config', key: DOC.key, note: $('#pnote').value.trim(), courses: $('#pcs').value.split(',').map(x => x.trim()).filter(Boolean)};
      b.disabled = true;
      try { await post(cfg); DOC.cfg = {note: cfg.note, courses: cfg.courses}; LS('arje-anuncio', DOC.cfg); $('#pcmsg').textContent = 'Guardado. Tus estudiantes lo verán al abrir Arjé.'; }
      catch(err) { $('#pcmsg').textContent = 'No se pudo guardar. Revisa tu internet.'; }
      b.disabled = false;
    }
  };
}

window.ARJE_DOC = {finished, home, settings, panel};
init();
if (APP.S().view === 'home') APP.home();
}
