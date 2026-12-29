/* Saray · hoja de Google simulada: ejecuta el Code.gs verdadero de las apps de filosofía sobre una hoja de mentira,
   en la memoria. Sirve para probar el registro de notas sin tocar la hoja real y para la vista previa.
   hojaSimulada(textoDeCodeGs, {clave}) → {red(url, opciones), hojas, falla}  (red imita a fetch) */
function hojaSimulada(fuente, op = {}) {
  const hojas = {}, props = {}, cache = {}, celda = v => typeof v === 'string' && v[0] === "'" ? v.slice(1) : v == null ? '' : v;
  const hoja = n => { const d = []; const get = (r, c) => d[r - 1] && d[r - 1][c - 1] !== undefined ? d[r - 1][c - 1] : ''; const put = (r, c, v) => { while (d.length < r) d.push([]); while (d[r - 1].length < c) d[r - 1].push(''); d[r - 1][c - 1] = celda(v); };
    const api = {nombre: n, d, getLastRow: () => { let i = d.length; while (i && !d[i - 1].some(x => x !== '')) i--; return i; }, getLastColumn: () => Math.max(0, ...d.map(r => r.length)), appendRow: f => { const r = api.getLastRow() + 1; f.forEach((v, i) => put(r, i + 1, v)); }, setFrozenRows() {},
      getRange: (r, c, nr = 1, nc = 1) => { const R = {getRow: () => r, getValues: () => Array.from({length: nr}, (_, i) => Array.from({length: nc}, (_, j) => get(r + i, c + j))), setValues: m => { if (m.length !== nr || m.some(f => f.length !== nc)) throw new Error('El tamaño de los datos no coincide con el rango'); m.forEach((f, i) => f.forEach((v, j) => put(r + i, c + j, v))); return R; }, setValue: v => { put(r, c, v); return R; }, clearContent: () => { for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) if (get(r + i, c + j) !== '') put(r + i, c + j, ''); return R; },
        createTextFinder: t => ({matchEntireCell: () => ({findAll: () => { const o = []; for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) if (String(get(r + i, c + j)) === t) o.push(api.getRange(r + i, c + j)); return o; }})})}; ['setFontWeight', 'setBackground', 'setFontColor', 'setFontStyle', 'setNumberFormat'].forEach(k => R[k] = () => R); return R; }}; return api; };
  const libro = {getSheetByName: n => hojas[n] || null, insertSheet: n => hojas[n] = hoja(n), getSheets: () => Object.values(hojas), deleteSheet: h => delete hojas[h.nombre]};
  const P = {getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; }, getProperties: () => Object.assign({}, props), deleteProperty: k => delete props[k]};
  const G = {SpreadsheetApp: {openById: () => libro}, PropertiesService: {getScriptProperties: () => P}, LockService: {getScriptLock: () => ({waitLock() {}, releaseLock() {}})}, CacheService: {getScriptCache: () => ({get: k => cache[k] || null, put: (k, v) => { cache[k] = v; }})}, ContentService: {MimeType: {JSON: 1}, createTextOutput: t => ({setMimeType: () => t})}, Utilities: {formatDate: d => d.toISOString()}, ScriptApp: {}};
  const g = (typeof fuente === 'function' ? fuente : new Function(...Object.keys(G), hojaSimulada.codigo(fuente, op.clave)))(...Object.values(G));
  const Y = {hojas, g, falla: null, peticiones: 0, red: async (url, o = {}) => {
    Y.peticiones++; await new Promise(k => setTimeout(k, op.espera || 5)); if (Y.falla === 'antes') throw new TypeError('Failed to fetch');
    const q = Object.fromEntries(new URL(url).searchParams); if (op.abierta && 'clave' in q) q.clave = op.clave || 'prueba';
    const t = o.method === 'POST' ? g.doPost({postData: {contents: o.body}}) : g.doGet({parameter: q}); if (Y.falla === 'despues' && o.method === 'POST') throw new TypeError('Failed to fetch');
    return {ok: true, json: async () => JSON.parse(t)}; }};
  return Y;
}
hojaSimulada.codigo = (t, clave) => t.replace(/const CLAVE_MASTER = '[^']*'/, `const CLAVE_MASTER = ${JSON.stringify(clave || 'prueba')}`) + '\nreturn {doGet, doPost, notasDe_, conf_, confNotas_};';
if (typeof module !== 'undefined') module.exports = hojaSimulada;
