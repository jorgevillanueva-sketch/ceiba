// Prueba automática de Lucerna: recorre cada capítulo respondiendo y abre todas las herramientas.
// Uso: (1) servir la carpeta del repositorio: python3 -m http.server 8765
//      (2) node herramientas/prueba.js [http://localhost:8765/lucerna/index.html]
// Requiere jsdom (npm install jsdom). No usa datos reales de estudiantes.
const { JSDOM } = require('jsdom');
const URL = process.argv[2] || 'http://localhost:8765/lucerna/index.html';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const errs = [];
  const dom = await JSDOM.fromURL(URL, {runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true,
    beforeParse(w) {
      w.matchMedia = () => ({matches: false, addEventListener() {}});
      w.HTMLMediaElement.prototype.play = function () { setTimeout(() => this.onended && this.onended(), 5); return Promise.resolve(); };
      w.HTMLMediaElement.prototype.pause = () => {};
      w.speechSynthesis = {speak: u => setTimeout(() => u.onend && u.onend(), 5), cancel() {}, getVoices: () => []};
      w.SpeechSynthesisUtterance = function (t) { this.text = t; };
      w.confirm = () => true;
      w.CSS = w.CSS || {escape: s => String(s).replace(/["\\]/g, '\\$&')};
      w.addEventListener('error', e => errs.push('ERROR ' + e.message));
    }});
  const w = dom.window, d = w.document;
  w.console.error = (...a) => errs.push('console.error ' + a.join(' '));
  await new Promise(r => w.addEventListener('load', r));
  await sleep(200);
  const $ = s => d.querySelector(s), click = el => el && el.dispatchEvent(new w.MouseEvent('click', {bubbles: true}));
  const L = w.LUCERNA, report = [];
  // modo docente para recorrer todo
  click($('#gear')); click([...d.querySelectorAll('#sfree button')].find(b => b.dataset.v === '1')); click($('#sx'));
  for (const c of L.CH) {
    click(d.querySelector(`[data-ch="${c.key}"]`)); click($('#go'));
    let steps = 0, wrong = 0;
    for (let n = 0; n < 400; n++) {
      if (/perfectum|Paene/.test($('#screen').textContent)) break;
      const nx = $('#next'); if (nx) { click(nx); steps++; continue; }
      // responder bien usando los datos de la pregunta actual
      const cur = L.CH.find(x => x.key === c.key);
      const opt = [...d.querySelectorAll('[data-o]:not([disabled])')];
      const scr = $('#screen').textContent;
      if (d.querySelector('[data-b]')) {
        const it = cur.lesson.find(x => x.t === 'build' && $('.q').textContent.includes(x.q.slice(0, 12).normalize('NFC')) ) || cur.lesson.find(x => x.t === 'build');
        for (const word of it.ans) { const t = [...d.querySelectorAll('.chips [data-b]:not(.used)')].find(b => b.dataset.w === word); click(t); }
      } else if (d.querySelector('[data-l]')) {
        for (const l of [...d.querySelectorAll('[data-l]')]) { for (const r of [...d.querySelectorAll('[data-r]:not(.ok)')]) { click(l); click(r); if (r.classList.contains('ok')) break; } }
        continue;
      } else if (opt.length) click(opt[0]);
      const ck = $('#check'); if (ck && !ck.disabled) { click(ck); if ($('#foot').classList.contains('bad')) wrong++; }
      else if (!opt.length) { errs.push(`${c.key}: pantalla sin salida: ${scr.slice(0, 80)}`); break; }
    }
    report.push(`${c.key} ${c.title}: ${$('#screen').textContent.match(/perfectum|Paene/) ? 'terminado' : 'NO TERMINÓ'}`);
    click($('#home'));
  }
  for (const a of ['verba', 'gram', 'cert', 'rutae', 'thes', 'rad']) { click(d.querySelector(`[data-act="${a}"]`)); if (!$('#screen').textContent.trim()) errs.push('vacío: ' + a); click($('#quit')); }
  // Certāmen completo
  click(d.querySelector('[data-act="cert"]')); click(d.querySelector('[data-act="ctgo"]'));
  for (let r = 0; r < 12; r++) { click(d.querySelector('[data-act="cta"]')); const nx = d.querySelector('[data-act="ctnext"],[data-act="ctend"]'); click(nx); }
  report.push('Certāmen: ' + ($('#screen').textContent.match(/Vīcit|Aequō/) ? 'partida completa' : 'NO TERMINÓ'));
  // Grammatica: abrir cada tabla
  click($('#quit')); click(d.querySelector('[data-act="gram"]'));
  const gs = [...d.querySelectorAll('.gitem')].map(b => b.dataset.arg);
  for (const g of gs) { click(d.querySelector(`[data-arg="${g}"]`)); if (!$('table') && !$('.es-list')) errs.push('tabla vacía ' + g); click(d.querySelector('[data-act="gram"]')); }
  report.push(`Grammatica: ${gs.length} tablas abiertas`);
  console.log(report.join('\n'));
  console.log(errs.length ? [...new Set(errs)].join('\n') : 'Sin errores de JavaScript');
  w.close(); process.exit(0);
})();
