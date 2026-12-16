/**
 * Ceiba · Seguimiento docente en Google Sheets
 * ------------------------------------------------------------
 * Este código convierte una hoja de cálculo de Google en el "cuaderno"
 * donde llegan los resultados de tus estudiantes. Los datos quedan en
 * TU cuenta de Google: nadie más los ve, salvo que tú compartas la hoja.
 *
 * Único cambio obligatorio: escribe abajo tu clave de docente (entre
 * comillas). Es la que usarás para abrir el Panel docente en la app.
 * No la compartas con los estudiantes.
 */
const CLAVE_DOCENTE = 'escribe-aqui-tu-clave';

const HOJA_EST = 'Estudiantes';
const HOJA_SES = 'Sesiones';
const CAB_EST = ['id', 'token', 'Estudiante', 'Curso', 'Registro', 'Actualizado', 'Néctar', 'Dominio (json)'];
const CAB_SES = ['Fecha', 'id', 'Estudiante', 'Curso', 'Aciertos 1er intento %', 'Minutos', 'Can Do', 'Misión (de 6)', 'Lo que dijo en la misión', 'Correcciones', 'Detalle (json)', 'Unidad', 'Escritura'];

/* ---------- Lectura: anuncio (público) y lista del curso (solo con clave) ---------- */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'list') {
    if (!claveOk_(p.key)) return out_({ error: 'clave' });
    return out_({ ok: true, students: listar_(), config: config_() });
  }
  if (p.action === 'ping') return out_({ ok: true, ceiba: 1 });
  return out_(config_());
}

/* ---------- Escritura: registro, sesiones, borrar datos y anuncio ---------- */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try { lock.waitLock(20000); } catch (err) { return out_({ error: 'ocupado' }); }
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.type === 'join') return out_(unirse_(d));
    if (d.type === 'session') return out_(sesion_(d));
    if (d.type === 'forget') return out_(olvidar_(d));
    if (d.type === 'config') {
      if (!claveOk_(d.key)) return out_({ error: 'clave' });
      const cfg = {
        note: txt_(d.note, 300),
        due: /^\d{4}-\d{2}-\d{2}$/.test(d.due || '') ? d.due : '',
        courses: (Array.isArray(d.courses) ? d.courses : []).map(c => txt_(c, 20)).filter(String).slice(0, 20),
        updated: Date.now()
      };
      PropertiesService.getScriptProperties().setProperty('config', JSON.stringify(cfg));
      return out_({ ok: true });
    }
    return out_({ error: 'tipo' });
  } catch (err) {
    return out_({ error: 'datos' });
  } finally {
    lock.releaseLock();
  }
}

function unirse_(d) {
  if (!idOk_(d.id) || !idOk_(d.token)) return { error: 'id' };
  const sh = hoja_(HOJA_EST, CAB_EST), fila = buscar_(sh, d.id);
  const ahora = new Date();
  if (fila) {
    if (sh.getRange(fila, 2).getValue() !== d.token) return { error: 'token' };
    sh.getRange(fila, 3, 1, 2).setValues([[txt_(d.alias, 40), txt_(d.course, 20)]]);
    sh.getRange(fila, 6).setValue(ahora);
  } else {
    sh.appendRow([d.id, d.token, txt_(d.alias, 40), txt_(d.course, 20), ahora, ahora, 0, '{}']);
  }
  return { ok: true };
}

function sesion_(d) {
  const r = unirse_(d);
  if (r.error) return r;
  const est = hoja_(HOJA_EST, CAB_EST), fila = buscar_(est, d.id);
  const mastery = {};
  Object.keys(d.mastery || {}).slice(0, 400).forEach(k => { mastery[txt_(k, 24)] = Math.max(0, Math.min(3, +d.mastery[k] || 0)); });
  est.getRange(fila, 6, 1, 3).setValues([[new Date(), Math.max(0, Math.min(1e6, +d.nectar || 0)), JSON.stringify(mastery)]]);
  const rec = d.rec || {};
  const first = {};
  Object.keys(rec.first || {}).slice(0, 60).forEach(k => { first[txt_(k, 24)] = !!rec.first[k]; });
  const m = rec.mission || {};
  const said = (Array.isArray(m.said) ? m.said : []).slice(0, 6).map(x => txt_(x, 200));
  const fixes = (Array.isArray(m.fixes) ? m.fixes : []).slice(0, 6).map(x => txt_(x, 240));
  const cando = (Array.isArray(rec.cando) ? rec.cando : []).map(Number).filter(n => n >= 0 && n < 10).slice(0, 10);
  const u = /^[a-z0-9-]{2,12}$/i.test(rec.u || '') ? rec.u : 'b1-1';
  const w = rec.write || {};
  const escrito = { text: txt_(w.text, 600), words: Math.max(0, Math.min(1000, +w.words || 0)), check: Math.max(0, Math.min(10, +w.check || 0)) };
  const detalle = { u: u, lv: /^[ABC][12]$/.test(rec.lv || '') ? rec.lv : '', write: escrito.text ? escrito : null, at: +rec.at || Date.now(), mins: Math.max(0, Math.min(600, +rec.mins || 0)), acc: Math.max(0, Math.min(100, +rec.acc || 0)), first: first, cando: cando, mission: { pts: Math.max(0, Math.min(6, +m.pts || 0)), said: said, fixes: fixes } };
  const ses = hoja_(HOJA_SES, CAB_SES), n = ses.getLastRow();
  if (n > 1) { // si la app reenvía una sesión que ya llegó, no se duplica
    const desde = Math.max(2, n - 300), filas = ses.getRange(desde, 1, n - desde + 1, 2).getValues();
    if (filas.some(r => r[1] === d.id && r[0] instanceof Date && r[0].getTime() === detalle.at)) return { ok: true, repetida: true };
  }
  ses.appendRow([new Date(detalle.at), d.id, txt_(d.alias, 40), txt_(d.course, 20), detalle.acc, detalle.mins, cando.length, detalle.mission.pts, said.join(' | '), fixes.filter(String).join(' | '), JSON.stringify(detalle), u, escrito.text]);
  return { ok: true };
}

function olvidar_(d) {
  if (!idOk_(d.id)) return { error: 'id' };
  const est = hoja_(HOJA_EST, CAB_EST), fila = buscar_(est, d.id);
  if (!fila) return { ok: true };
  if (est.getRange(fila, 2).getValue() !== d.token) return { error: 'token' };
  est.deleteRow(fila);
  const ses = hoja_(HOJA_SES, CAB_SES), ids = ses.getRange(1, 2, ses.getLastRow(), 1).getValues();
  for (let i = ids.length - 1; i >= 1; i--) if (ids[i][0] === d.id) ses.deleteRow(i + 1);
  return { ok: true };
}

function listar_() {
  const est = hoja_(HOJA_EST, CAB_EST).getDataRange().getValues().slice(1);
  const map = {};
  est.forEach(r => {
    if (!r[0]) return;
    let mastery = {};
    try { mastery = JSON.parse(r[7] || '{}'); } catch (err) {}
    map[r[0]] = { uid: String(r[0]), alias: String(r[2]), course: String(r[3]), updated: r[5] ? new Date(r[5]).getTime() : 0, nectar: +r[6] || 0, mastery: mastery, sessions: [] };
  });
  hoja_(HOJA_SES, CAB_SES).getDataRange().getValues().slice(1).forEach(r => {
    const s = map[r[1]];
    if (!s) return;
    try { s.sessions.push(JSON.parse(r[10])); } catch (err) {}
  });
  Object.keys(map).forEach(k => { map[k].sessions = map[k].sessions.slice(-30); });
  return Object.keys(map).map(k => map[k]);
}

/* ---------- Utilidades ---------- */
function config_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('config') || '{}'); } catch (err) { return {}; }
}
function claveOk_(k) { return CLAVE_DOCENTE !== 'escribe-aqui-tu-clave' && typeof k === 'string' && k === CLAVE_DOCENTE; }
function idOk_(x) { return typeof x === 'string' && /^[a-z0-9-]{8,64}$/i.test(x); }
/* Texto limpio y sin fórmulas: evita que algo escrito por un estudiante se ejecute en la hoja */
function txt_(x, n) { let s = String(x == null ? '' : x).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n); if (/^[=+\-@]/.test(s)) s = "'" + s; return s; }
function hoja_(nombre, cab) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(nombre);
  if (!sh) { sh = ss.insertSheet(nombre); sh.appendRow(cab); sh.setFrozenRows(1); }
  /* Si la hoja viene de una versión anterior con menos columnas, se completan los títulos sin tocar los datos */
  if (sh.getLastColumn() < cab.length) sh.getRange(1, 1, 1, cab.length).setValues([cab]);
  sh.getRange(1, 1, 1, cab.length).setFontWeight('bold').setBackground('#d9f2e4');
  return sh;
}
function buscar_(sh, id) {
  const n = sh.getLastRow();
  if (n < 2) return 0;
  const ids = sh.getRange(2, 1, n - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (ids[i][0] === id) return i + 2;
  return 0;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* Ejecuta esta función una vez (botón ▶ Ejecutar) para crear las pestañas y dar los permisos. */
function prepararHoja() {
  hoja_(HOJA_EST, CAB_EST);
  hoja_(HOJA_SES, CAB_SES);
  const ss = SpreadsheetApp.getActiveSpreadsheet(), h1 = ss.getSheetByName('Hoja 1') || ss.getSheetByName('Sheet1');
  if (h1 && h1.getLastRow() === 0 && ss.getSheets().length > 2) ss.deleteSheet(h1);
  Logger.log(CLAVE_DOCENTE === 'escribe-aqui-tu-clave' ? 'Falta cambiar la clave de docente en la línea 12.' : 'Listo. Ahora: Implementar > Nueva implementación > Aplicación web.');
}
