/**
 * Lucerna · Seguimiento docente en Google Sheets
 * ------------------------------------------------------------
 * Este código convierte una hoja de cálculo de Google en el cuaderno donde
 * llegan los resultados de tus estudiantes de latín. Los datos quedan en TU
 * cuenta de Google: nadie más los ve, salvo que tú compartas la hoja.
 * Es el mismo sistema de Ceiba (inglés), en una hoja aparte.
 *
 * Único cambio obligatorio: escribe abajo tu clave de docente (entre comillas).
 * Es la que usarás para abrir el Panel docente en la app. No la compartas.
 */
const CLAVE_DOCENTE = 'escribe-aqui-tu-clave';

const HOJA_EST = 'Estudiantes';
const HOJA_SES = 'Sesiones';
const CAB_EST = ['id', 'token', 'Estudiante', 'Curso', 'Registro', 'Actualizado', 'Oleum', 'Capítulos hechos', 'Cargo', 'Probātiōnēs (json)'];
const CAB_SES = ['Fecha', 'id', 'Estudiante', 'Curso', 'Lección', 'Tipo', 'Aciertos 1er intento %', 'Minutos', '«Ya puedo» marcados', 'Nota probātiō %', 'Detalle (json)'];

/* ---------- Lectura: anuncio (público) y lista del curso (solo con clave) ---------- */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'list') {
    if (!claveOk_(p.key)) return out_({ error: 'clave' });
    return out_({ ok: true, students: listar_(), config: config_() });
  }
  if (p.action === 'ping') return out_({ ok: true, lucerna: 1 });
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
    sh.appendRow([d.id, d.token, txt_(d.alias, 40), txt_(d.course, 20), ahora, ahora, 0, 0, '', '{}']);
  }
  return { ok: true };
}

function sesion_(d) {
  const r = unirse_(d);
  if (r.error) return r;
  const est = hoja_(HOJA_EST, CAB_EST), fila = buscar_(est, d.id);
  const prob = {};
  Object.keys(d.prob || {}).slice(0, 20).forEach(k => { if (/^p\d{1,2}$/.test(k)) prob[k] = Math.max(0, Math.min(100, +d.prob[k] || 0)); });
  est.getRange(fila, 6, 1, 5).setValues([[new Date(), Math.max(0, Math.min(1e7, +d.oleum || 0)), Math.max(0, Math.min(48, +d.done || 0)), txt_(d.rank, 20), JSON.stringify(prob)]]);
  const rec = d.rec || {};
  const lesson = /^(c\d{1,2}|p\d{1,2}|a\d{1,2}|srs|cert)$/.test(String(rec.lesson || '')) ? String(rec.lesson) : '';
  if (!lesson) return { error: 'leccion' };
  const kind = { c: 'capítulo', p: 'probātiō', s: 'lexicon', e: 'certāmen' }[lesson === 'cert' ? 'e' : lesson[0]] || '';
  const detalle = {
    lesson: lesson, at: +rec.at || Date.now(),
    mins: Math.max(0, Math.min(600, +rec.mins || 0)),
    acc: Math.max(0, Math.min(100, +rec.acc || 0)),
    n: Math.max(0, Math.min(500, +rec.n || 0)),
    cando: Math.max(0, Math.min(20, +rec.cando || 0)),
    score: rec.score == null ? null : Math.max(0, Math.min(100, +rec.score || 0)),
    miss: (Array.isArray(rec.miss) ? rec.miss : []).slice(0, 12).map(x => txt_(x, 60))
  };
  const ses = hoja_(HOJA_SES, CAB_SES), n = ses.getLastRow();
  if (n > 1) { // si la app reenvía una sesión que ya llegó, no se duplica
    const desde = Math.max(2, n - 300), filas = ses.getRange(desde, 1, n - desde + 1, 2).getValues();
    if (filas.some(x => x[1] === d.id && x[0] instanceof Date && x[0].getTime() === detalle.at)) return { ok: true, repetida: true };
  }
  ses.appendRow([new Date(detalle.at), d.id, txt_(d.alias, 40), txt_(d.course, 20), lesson, kind, detalle.acc, detalle.mins, detalle.cando, detalle.score == null ? '' : detalle.score, JSON.stringify(detalle)]);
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
  const map = {};
  hoja_(HOJA_EST, CAB_EST).getDataRange().getValues().slice(1).forEach(r => {
    if (!r[0]) return;
    let prob = {};
    try { prob = JSON.parse(r[9] || '{}'); } catch (err) {}
    map[r[0]] = { uid: String(r[0]), alias: String(r[2]), course: String(r[3]), updated: r[5] ? new Date(r[5]).getTime() : 0, oleum: +r[6] || 0, done: +r[7] || 0, rank: String(r[8] || ''), prob: prob, sessions: [] };
  });
  hoja_(HOJA_SES, CAB_SES).getDataRange().getValues().slice(1).forEach(r => {
    const s = map[r[1]];
    if (!s) return;
    try { s.sessions.push(JSON.parse(r[10])); } catch (err) {}
  });
  Object.keys(map).forEach(k => { map[k].sessions = map[k].sessions.slice(-120); });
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
  const nueva = !sh;
  if (nueva) { sh = ss.insertSheet(nombre); sh.appendRow(cab); sh.setFrozenRows(1); }
  if (nueva || sh.getLastColumn() < cab.length) sh.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight('bold').setBackground('#f6e7c1');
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
