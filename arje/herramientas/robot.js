/* Arjé · robot de pruebas: juega todas las travesías y falla a propósito una parte.
   Uso: node robot.js URL ancho tema [desde hasta]   (1 de cada 4 respuestas va mal) */
const {chromium} = require('playwright'); const [,, url, ancho = 390, tema = 'dia', a = 0, z = 99] = process.argv;
(async () => {
  const b = await chromium.launch(), c = await b.newContext({viewport: {width: +ancho, height: +ancho < 800 ? 760 : 800}, reducedMotion: 'reduce', serviceWorkers: 'block'}), p = await c.newPage(); let mal = 0; const di = (...x) => { mal++; console.log('✗', ...x); };
  p.on('pageerror', e =>/decode audio/i.test(e.message)|| di('error', e.message, (e.stack || '').split('\n')[1]));
  await p.route('**/audio/*', r => r.fulfill({status: 200, body: ''}));
  await p.addInitScript(t => { localStorage.setItem('arje-v1', JSON.stringify({tema: t, sfx: false, free: true})); }, tema);
  await p.goto(url); await p.waitForFunction(() => window.ARJE_APP);
  const claves = await p.evaluate(() => Object.keys(window.ARJE_APP.LESSONS)); let pasos = 0;
  for (const k of claves.slice(+a, +z)) for (const s of /^(c\d+|alpha)$/.test(k) ? [1, 2, 3] : [0]) {
    if (k === 'agon') continue;
    const r = await p.evaluate(async ([k, s]) => {
      const A = window.ARJE_APP, out = [], $ = q => document.querySelector(q), esp = () => new Promise(r => setTimeout(r, 0)); A.start(k, s || undefined); let n = 0, resp = 0;
      while (A.S().view === 'lesson' && n++ < 140) {
        const c = A.cur(), id = k + '/' + s + ' ' + c.t + ' ' + (c.id || c.q || ''); const sc = $('#screen'); if (sc.scrollWidth > sc.clientWidth + 1) out.push('desborde ' + id + ' ' + (sc.scrollWidth - sc.clientWidth));
        if (/undefined|NaN|\[object/.test(sc.innerText)) out.push('texto raro ' + id);
        document.querySelectorAll('[data-say="o"],[data-say="big"],[data-say="q"],[data-say="c"]').forEach(x => { const m = {o: [c.oir || c.say, c.who], big: [c.say], q: [c.q, 'P'], c: [c.turns && c.turns[0].c, c.turns && c.turns[0].w]}[x.dataset.say]; if (m && m[0] && !A.has(m[0], m[1])) out.push('sin voz ' + id + ' | ' + m[0]); });
        const falla = resp % 4 === 3;
        if (c.t === 'pred') { $('[data-pred="1"]').click(); await esp(); continue; }
        if (c.o || c.t === 'pics' || (c.t === 'talk' && $('.opt[data-o]'))) { const os = [...document.querySelectorAll('[data-o]')]; let i = c.t === 'pics' ? c.sh.indexOf(c.items[c.j][0]) : c.t === 'talk' ? null : c.a; if (i == null) i = 0; if (i < 0 || (c.o && new Set(c.o).size !== c.o.length)) out.push('opciones ' + id + ' ' + JSON.stringify(c.o)); os[falla ? (i + 1) % os.length : i].click(); $('#check').click(); resp++; }
        else if (c.t === 'build') { if (falla) $('.chips .tile:not(.used)').click(); else for (const w of c.ans) { const t = [...document.querySelectorAll('.chips .tile:not(.used)')].find(x => x.dataset.w === w); if (!t) { out.push('ficha ' + id + ' ' + w); break; } t.click(); } $('#check').click(); resp++; if (!falla && !$('#foot.ok')) out.push('no acepta ' + id); }
        else if (c.t === 'write') { for (const l of falla ? 'α' : c.ans1.normalize('NFD').replace(/[̀-ͯ’]/g, '').toLowerCase()) { const t = $(`[data-tec="${l}"]`); if (!t) out.push('tecla ' + id + ' ' + l); else t.click(); } $('#check').click(); resp++; if (!falla && !$('#foot.ok')) out.push('no acepta ' + id + ' ' + c.ans1); }
        else if (c.t === 'pairs') { for (const [l, r] of c.pairs) { $(`[data-l="${CSS.escape(l)}"]`).click(); [...document.querySelectorAll('[data-r]:not(.ok)')].find(x => x.dataset.r === r).click(); } }
        if ($('#foot').className === 'bad' && !/respuesta era/.test($('#foot').innerText)) out.push('sin respuesta ' + id);
        if (sc.clientHeight < 180) out.push('pantalla apretada ' + id + ' ' + sc.clientHeight);
        const nx = $('#next'); if (!nx) { out.push('atascado ' + id); break; } nx.click(); await esp();
      }
      if (A.S().view !== 'end') out.push('no terminó ' + k + '/' + s + ' en ' + n); return [n, out, A.S().queue.length];
    }, [k, s]);
    pasos += r[0]; r[1].forEach(x => di(x)); if (process.env.V) console.log(k, s, r[0], r[2]);
  }
  console.log('pasos', pasos, 'fallas', mal); await b.close(); process.exitCode = mal ? 1 : 0;
})();
