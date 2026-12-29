/* Saray · ánimo: lo que invita a volver. Se apoya en autonomía, competencia, vínculo y curiosidad (teoría de la autodeterminación),
   sin premios al azar, sin castigos por faltar, sin rankings públicos y con un punto natural para parar. */
window.ANIMO = X => {
const {S, $, $$, esc, play, playBtn, sfx, petals, toast, sheet, closeSheets, save, home, side, foot, bar, UNITS, LIB, SHELF, LEVELS, ICON, dn, stopAll, levelOf, startLib, verEscena, quindi, appLink, shareText, A, tickStreak, batches} = X;
const C = window.CEIBA, ENI = C.ENIGMAS, HOY = () => dn(), sem = (d = dn()) => Math.floor((d + 3) / 7);
const rnd = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const baraja = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nivel = () => (levelOf(S.lvl) || LEVELS[0]).id, ORD = LEVELS.map(l => l.id);

/* ---------- Tu porqué y tu plan ---------- */
const PORQUES = [
  ['mus', 'Música, series y videojuegos', 'entender lo que me gusta sin esperar la traducción', /Cine|Tiempo libre|Tecnología diaria|Fiestas|kite|Hummingbirds|Anansi|radios|Palenque|speaker|Expresiones idiom|Modismos|slowness/],
  ['via', 'Viajar y conocer gente', 'hablar con personas de otros países', /Viaj|Países|Lugares|restaurante|Breakfast|Accra|bus to Pasto|Coffee|saludar|conversar|Cultura|map and the river/],
  ['est', 'Universidad y Saber 11', 'que el inglés me abra puertas en la universidad', /Colegio|Educaci|clase|Conectores|Notices|forget|homework|académic|Académ|Investigaci|examined/],
  ['tra', 'Trabajo y proyectos propios', 'trabajar o emprender con más opciones', /Trabajo|Trabajos|Dinero|dinero|empresa|Economía|economía|reviews|Coffee|Correo|formal|Machines/],
  ['ide', 'Ideas, ciencia y debates', 'leer y discutir ideas de todo el mundo', /ciencia|Ciencia|Ética|filosofía|Mente|Fe, |Pensar|debatir|trolley|Cameras|examined|debate|traffic light|Medio ambiente|Naturaleza/],
  ['yo', 'Demostrarme que puedo', 'demostrarme que soy capaz', /./]
];
const CUANDO = ['Al llegar del colegio', 'Después de almorzar', 'Mientras voy en el bus', 'Después de comer', 'Los fines de semana en la mañana'];
const porque = () => PORQUES.find(p => p[0] === S.why);
const plan = () => S.plan || {d: 4, m: 10, c: ''};
const hechos = (w = sem()) => Object.keys(S.days).filter(d => sem(+d) === w).length;
const semanas = () => { const g = plan().d; let n = 0, w = sem(); if (hechos(w) >= g) n++; while (hechos(--w) >= g) n++; return n; };
const PLANTXT = () => `${plan().c || 'Cuando pueda'}, practico ${plan().m} minutos${plan().c === CUANDO[4] ? '' : `, ${plan().d} días por semana`}.`;
function hojaPorque(sigue) {
  const {d} = sheet('Tu porqué', `<h3>¿Para qué quieres el inglés?</h3><p class="tip">Lo eliges tú y lo cambias cuando quieras. Saray te sugiere contenido según tu respuesta.</p><div class="opts">${PORQUES.map(p => `<button class="opt ${S.why === p[0] ? 'sel' : ''}" data-w="${p[0]}">${p[1]}</button>`).join('')}</div><div class="row" style="margin-top:14px"><button class="btn alt" data-close>Ahora no</button></div>`);
  d.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { S.why = b.dataset.w; save(); sfx('ok'); closeSheets(); sigue ? hojaPlan() : home(); });
}
function hojaPlan() {
  const p = Object.assign({}, plan()); if (!p.c) p.c = CUANDO[0];
  const pinta = () => {
    const {d} = sheet('Tu plan', `<h3>Un plan que quepa en tu vida</h3><p class="tip">Decidir de antemano cuándo lo harás ayuda más que tener ganas.</p>
    <p class="kicker">¿Cuándo?</p><div class="opts">${CUANDO.map((c, k) => `<button class="opt ${p.c === c ? 'sel' : ''}" data-c="${k}">${c}</button>`).join('')}</div>
    <p class="kicker" style="margin-top:14px">Minutos</p><div class="seg" style="grid-template-columns:repeat(4,1fr)">${[5, 10, 15, 20].map(m => `<button data-m="${m}" aria-pressed="${p.m === m}">${m}</button>`).join('')}</div>
    <p class="kicker">Días por semana</p><div class="seg" style="grid-template-columns:repeat(4,1fr)">${[2, 3, 4, 5].map(m => `<button data-d="${m}" ${p.c === CUANDO[4] && m > 2 ? 'disabled' : ''} aria-pressed="${p.d === m}">${m}</button>`).join('')}</div>
    <p class="hint">Si faltas un día no pierdes nada: cuenta la semana, no la cadena.</p><div class="row"><button class="btn alt" id="cal">Llevarlo a mi calendario</button><button class="btn" id="okp">Este es mi plan</button></div>`);
    d.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { p.c = CUANDO[+b.dataset.c]; if (p.c === CUANDO[4]) p.d = 2; otra(); }); d.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { p.m = +b.dataset.m; otra(); }); d.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { p.d = +b.dataset.d; otra(); });
    d.querySelector('#okp').onclick = () => { S.plan = p; save(); sfx('ok'); closeSheets(); toast('Listo. Tú pones el ritmo.'); home(); };
    d.querySelector('#cal').onclick = () => { S.plan = p; save(); calendario(p); };
  }, otra = () => { const y = $('.sheet>div').scrollTop; closeSheets(); pinta(); $('.sheet>div').style.animation = 'none'; $('.sheet>div').scrollTop = y; };
  pinta();
}
/* Recordatorio en el calendario del propio estudiante: sin avisos de la app ni datos en ningún servidor */
function calendario(p) {
  const h = [16, 13, 6, 19, 9][Math.max(0, CUANDO.indexOf(p.c))], dias = p.c === CUANDO[4] ? 'SA,SU' : ['', '', 'MO,TH', 'MO,WE,FR', 'MO,TU,WE,TH', 'MO,TU,WE,TH,FR'][p.d], t = new Date(), z = n => String(n).padStart(2, '0');
  const q = {SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6}, ok = dias.split(',').map(x => q[x]); t.setDate(t.getDate() + 1); while (!ok.includes(t.getDay())) t.setDate(t.getDate() + 1);
  const f = `${t.getFullYear()}${z(t.getMonth() + 1)}${z(t.getDate())}T${z(h)}`, txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Saray//ES', 'BEGIN:VEVENT', 'UID:saray-' + Date.now(), 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''), `DTSTART:${f}0000`, `DTEND:${f}${z(p.m)}00`, `RRULE:FREQ=WEEKLY;BYDAY=${dias};COUNT=${dias.split(',').length * 8}`, 'SUMMARY:Mi rato de inglés con Saray', 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Mi rato de inglés', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], {type: 'text/calendar'})); a.download = 'mi-plan-saray.ics'; a.click(); toast('Abre el archivo para agregarlo. Puedes cambiar la hora en tu calendario.');
}
function sugerido() {
  const p = porque(); if (!p || p[0] === 'yo') return null; const n = nivel(), hecho = u => { const q = S.lib[u.id]; return q && q.done.every(Boolean); };
  return [...SHELF.l, ...SHELF.v].filter(u => u.level === n && p[3].test(u.title) && !hecho(u))[0] || null;
}

/* ---------- Enigma del día ---------- */
const deHoy = () => { const n = nivel(), L = ENI.filter(e => e.lv === n), vistos = S.enig.v || {}; if (S.enig.d === HOY() && S.enig.id != null && ENI[S.enig.id].lv === n) return ENI[S.enig.id]; const libres = L.filter(e => !vistos[e.id]); return (libres.length ? libres : L)[HOY() % (libres.length || L.length)]; };
function enigma(e = deHoy()) {
  sfx('tap'); stopAll(); const {d} = sheet('Enigma', `<p class="kicker">Enigma en inglés ${e.lv}</p><div class="enq">${playBtn('id="ep"')}<h3 lang="en">${esc(e.q)}</h3></div><p class="tip">Primero adivina. No importa si fallas: adivinar prepara la memoria.</p><div class="opts">${baraja(e.o).map(o => `<button class="opt" data-o="${esc(o)}" lang="en">${esc(o)}</button>`).join('')}</div><div id="er" aria-live="polite"></div><div class="row" style="margin-top:14px"><button class="btn alt" data-close>Cerrar</button></div>`);
  d.querySelector('#ep').onclick = ev => play(e.q, 'N', {btn: ev.currentTarget});
  d.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const ok = b.dataset.o === e.o[0]; d.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.o === e.o[0]) x.classList.add('ok'); }); if (!ok) b.classList.add('bad'); sfx(ok ? 'ok' : 'tap');
    S.enig = {d: HOY(), id: e.id, v: Object.assign({}, S.enig.v, {[e.id]: ok ? 2 : 1})}; save();
    d.querySelector('#er').innerHTML = `<div class="card tip" style="margin-top:14px"><h3>${ok ? '¡Lo sabías!' : 'Sorpresa'}</h3><p lang="en"><b>${esc(e.x)}</b></p><button class="es" id="et">Español</button><p hidden>${esc(e.t)}</p></div>${X.puedeCompartir ? '<button class="btn alt w" id="ec">Retar a alguien con este enigma</button>' : ''}`;
    play(e.x, 'N'); d.querySelector('#et').onclick = ev => { ev.target.nextElementSibling.hidden = false; ev.target.remove(); }; const q = d.querySelector('#ec'); if (q) q.onclick = () => shareText(`Enigma en inglés: ${e.q}\n${baraja(e.o).map((o, k) => 'ABC'[k] + ') ' + o).join('\n')}\n¿La sabes? Saray, para aprender inglés: ${appLink()}`);
    d.querySelector('#er').scrollIntoView({block: 'nearest', behavior: 'smooth'});
  });
  d.querySelector('[data-close]').addEventListener('click', () => { stopAll(); if (S.view === 'home') home(); });
}

/* ---------- Juegos de palabras ---------- */
const plano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const corto = s => s.split(/[,;(]/)[0].trim();
const bolsa = n => { const v = {}; return [...LEVELS.find(l => l.id === n).units, ...SHELF.v.filter(u => u.level === n)].flatMap(u => u.x.words).map(w => [w[0], corto(w[1])]).filter(w => w[0].length < 18 && w[1].length < 24 && plano(w[0]) !== plano(w[1]) && !v[w[0].toLowerCase()] && (v[w[0].toLowerCase()] = 1)); };
/* Con semilla, dos personas reciben las mismas palabras: así funciona el reto por enlace */
function mazo(n, semilla) { const r = rnd(semilla), W = baraja(bolsa(n), r); return W.map((w, i) => { const o = [w[1]]; for (let k = 1; o.length < 3; k++) { const x = W[(i + k * 7 + Math.floor(r() * 5)) % W.length][1]; if (!o.includes(x)) o.push(x); } return {en: w[0], es: w[1], o: baraja(o, r)}; }); }
let J = null; const para = () => { if (J) { clearInterval(J.iv); clearTimeout(J.to); J = null; } };
function lienzo(html) { stopAll(); S.view = 'done'; S.juego = 1; bar(); $('#screen').scrollTop = 0; $('#screen').innerHTML = html; foot(''); }
function relampago(n = nivel(), semilla = Math.floor(Math.random() * 9e5) + 1e5, rival) {
  para(); side(2, ['Relámpago', 'Reconocer palabras cada vez más rápido libera la atención para comprender. Compites con tu propia marca, y puedes jugar sin reloj si la prisa te estorba.']);
  lienzo(`<div class="premio">${quindi()}<h2>Relámpago ${n}</h2><p>${rival != null ? `Te retaron: <b>${rival}</b> aciertos en un minuto, con estas mismas palabras.` : 'Un minuto, una palabra tras otra. ¿Cuántas reconoces?'}</p>${S.rec['r' + n] ? `<p>Tu mejor marca: <b>${S.rec['r' + n]}</b></p>` : ''}</div>`);
  foot(`<div class="row"><button class="btn alt" id="calma">Sin reloj</button><button class="btn" id="ya">¡Ya!</button></div>`);
  $('#ya').onclick = () => corre(60); $('#calma').onclick = () => corre(0);
  function corre(seg) {
    const M = mazo(n, semilla); let i = 0, ok = 0, comb = 0, top = 0, fall = [], fin = false, resta = seg * 1000, ult = performance.now(); J = {}; const total = seg ? M.length : 20;
    lienzo(`<div class="rel"><div class="reltop"><b id="rp">0</b><div class="prog"><i id="rt" style="width:100%"></i></div><button class="btn alt narrow" id="rq">Salir</button></div><h2 id="rw" lang="en"></h2><div class="opts" id="ro"></div><p class="hint" id="rc" role="status"></p></div>`);
    $('#rq').onclick = () => { para(); S.view = 'home'; home(); bar(); };
    const pon = () => { const q = M[i % M.length]; $('#rw').textContent = q.en; $('#ro').innerHTML = q.o.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join(''); if (!seg) play(q.en, 'N');
      $$('#ro .opt').forEach(b => b.onclick = () => { if (fin || b.disabled) return; const bien = q.o[+b.dataset.k] === q.es; $$('#ro .opt').forEach((x, k) => { x.disabled = true; if (q.o[k] === q.es) x.classList.add('ok'); }); if (bien) { ok++; comb++; top = Math.max(top, comb); S.combo = comb; sfx('nota'); } else { comb = 0; b.classList.add('bad'); fall.push([q.en, q.es]); sfx('tap'); } $('#rp').textContent = ok; $('#rc').textContent = comb >= 3 ? `${comb} seguidas` : ''; i++; J.to = setTimeout(() => { if (J) (i >= total ? acaba() : pon()); }, bien ? 190 : 850); }); };
    const acaba = () => { if (fin) return; fin = true; para(); const k = 'r' + n, antes = S.rec[k] || 0, rec = seg && ok > antes; if (rec) S.rec[k] = ok; tickStreak(); save(); sfx('win'); if (rec || rival != null && ok > rival) petals(24);
      lienzo(`<div class="premio">${quindi('happy')}<h2>${ok} ${ok === 1 ? 'acierto' : 'aciertos'}</h2><p>${rival != null ? (ok > rival ? '¡Ganaste el reto!' : ok === rival ? 'Empate exacto.' : `Te faltaron ${rival - ok + 1} para ganar. Puedes pedir revancha.`) : rec ? (antes ? `Nueva marca: antes eran ${antes}.` : 'Esta es tu primera marca. La próxima compites contra ella.') : seg ? `Tu marca sigue en ${antes}.` : 'Sin prisa también se aprende.'} ${top >= 3 ? `Llegaste a ${top} seguidas.` : ''}</p></div>${fall.length ? `<h3>Para mirar otra vez</h3><div class="pal">${fall.slice(0, 8).map(f => `<div><span></span><span><b lang="en">${esc(f[0])}</b><br><small>${esc(f[1])}</small></span></div>`).join('')}</div>` : ''}${seg && X.puedeCompartir ? `<button class="btn alt w" id="rr">${ICON.share} Retar a alguien</button>` : ''}`);
      foot('<div class="row"><button class="btn alt" id="home">Inicio</button><button class="btn" id="goon">Otra vez</button></div>'); $('#home').onclick = () => { S.view = 'home'; home(); bar(); }; $('#goon').onclick = () => relampago(n);
      if ($('#rr')) $('#rr').onclick = () => shareText(`Hice ${ok} aciertos en Relámpago ${n} de Saray. ¿Me ganas con las mismas palabras? ${appLink().replace(/[?#].*$/, '')}?reto=${n}.${semilla}.${ok}`); };
    if (seg) { J.iv = setInterval(() => { const a = performance.now(); if (!document.hidden) resta -= a - ult; ult = a; const t = $('#rt'); if (!t) return para(); t.style.width = Math.max(0, resta / seg / 10) + '%'; if (resta <= 0) acaba(); }, 100); } else $('.rel .prog').hidden = true;
    pon();
  }
}
/* Dos personas, un celular: frente a frente o en equipo */
function duelo() {
  para(); side(2, ['Dos en un celular', 'La combinación de competir y colaborar es la que mejor resultado da en los estudios de gamificación. Por eso hay duelo y también equipo.']); const n = nivel();
  lienzo(`<div class="premio">${quindi()}<h2>Dos en un celular</h2><p>Pongan el teléfono en la mesa, uno a cada lado. Palabras de nivel ${n}.</p></div><div class="opts"><button class="opt" id="d1"><b>Duelo</b><br><small>Gana quien llegue primero a 10.</small></button><button class="opt" id="d2"><b>En equipo</b><br><small>El punto vale solo si los dos aciertan. Meta: 10 en dos minutos.</small></button></div>`);
  foot('<button class="btn alt w" id="home">Volver</button>'); $('#home').onclick = () => { S.view = 'home'; home(); bar(); }; $('#d1').onclick = () => mesa(false); $('#d2').onclick = () => mesa(true);
  function mesa(eq) {
    const M = mazo(n, Math.floor(Math.random() * 9e5)); let i = 0, P = [0, 0], T = 0, resp, fin = false, t0 = performance.now(); J = {};
    const d = document.createElement('dialog'); d.className = 'duelo'; d.setAttribute('aria-label', eq ? 'Juego en equipo' : 'Duelo de palabras'); d.innerHTML = [0, 1].map(k => `<section class="lad l${k}"><div class="dt"><b class="pt">0</b><span class="msg" role="status"></span></div><h2 lang="en"></h2><div class="dop"></div></section>`).join('<button class="dx">Terminar</button>'); document.body.append(d); d.showModal();
    const L = [...d.querySelectorAll('.lad')], cierra = () => { fin = true; para(); d.close(); d.remove(); S.view = 'home'; home(); bar(); }; d.querySelector('.dx').onclick = cierra; d.addEventListener('cancel', e => { e.preventDefault(); cierra(); });
    const pts = () => L.forEach((s, k) => s.querySelector('.pt').textContent = eq ? T : P[k]), msg = (k, t) => L[k].querySelector('.msg').textContent = t;
    const pon = () => { if (fin) return; resp = [null, null]; const q = M[i % M.length]; L.forEach((s, k) => { msg(k, ''); s.querySelector('h2').textContent = q.en; const ops = baraja(q.o); s.querySelector('.dop').innerHTML = ops.map((o, j) => `<button data-j="${j}">${esc(o)}</button>`).join(''); s.querySelectorAll('[data-j]').forEach(b => b.onclick = () => toca(k, b, ops[+b.dataset.j] === q.es)); }); };
    const sigue = ms => { L.forEach(s => s.querySelectorAll('[data-j]').forEach(b => { b.disabled = true; if (b.textContent === M[i % M.length].es) b.classList.add('ok'); })); i++; J.to = setTimeout(pon, ms); };
    const toca = (k, b, ok) => { if (fin || resp[k] !== null) return; resp[k] = ok; b.classList.add(ok ? 'ok' : 'bad'); L[k].querySelectorAll('[data-j]').forEach(x => x.disabled = true); sfx(ok ? 'ok' : 'tap');
      if (eq) { if (resp[1 - k] === null) return msg(k, 'Esperando a tu equipo'); if (resp[0] && resp[1]) T++; pts(); if (T >= 10) return gana(`¡Lo lograron en ${Math.round((performance.now() - t0) / 1000)} segundos!`); return sigue(700); }
      if (ok) { P[k]++; pts(); if (P[k] >= 10) return gana('', k); sigue(650); } else { msg(k, 'Casi'); if (resp[1 - k] === false) sigue(1100); } };
    const gana = (t, k) => { fin = true; sfx('win'); petals(24); tickStreak(); save(); L.forEach((s, j) => { s.querySelector('h2').textContent = t || (j === k ? '¡Ganaste!' : 'Buen duelo'); s.querySelector('.dop').innerHTML = `<button data-r>${eq ? 'Otra ronda' : 'Revancha'}</button>`; s.querySelector('[data-r]').onclick = () => { para(); d.close(); d.remove(); mesa(eq); }; }); clearInterval(J && J.iv); };
    if (eq) J.iv = setInterval(() => { const r = 120 - (performance.now() - t0) / 1000; if (r <= 0 && !fin) gana(T ? `¡Sumaron ${T} juntos!` : 'Otra vez, con calma'); else if (!fin) d.querySelector('.dx').textContent = `Terminar (${Math.ceil(r)} s)`; }, 500);
    pts(); pon();
  }
}

/* ---------- Cápsula de voz: oír el propio avance ---------- */
const CAPS = C.CAPSULAS;
const db = () => new Promise((ok, no) => { const r = indexedDB.open('saray', 1); r.onupgradeneeded = () => r.result.createObjectStore('voz', {keyPath: 't'}); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const trae = async () => { try { const d = await db(); return await new Promise((ok, no) => { const q = d.transaction('voz').objectStore('voz').getAll(); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }); } catch (e) { return []; } };
const guarda = async (o, del) => { const d = await db(); return new Promise((ok, no) => { const tx = d.transaction('voz', 'readwrite'), s = tx.objectStore('voz'); del ? s.delete(o) : s.put(o); tx.oncomplete = ok; tx.onerror = () => no(tx.error); }); };
async function capsula() {
  sfx('tap'); stopAll(); const L = await trae(), n = nivel(), t = CAPS[n], puede = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder), fe = x => new Date(x).toLocaleDateString('es-CO', {day: 'numeric', month: 'long', year: 'numeric'});
  const {d} = sheet('Cápsula de voz', `<h3>Cápsula de voz</h3><p class="tip">Grábate hoy y vuelve en un mes. Oír tu propio cambio convence más que cualquier puntaje. Las grabaciones viven solo en este equipo.</p><div class="enq">${playBtn('id="cp"')}<p lang="en" style="margin:0"><b>${esc(t)}</b></p></div>${puede ? '<button class="btn w" id="cg" style="margin:14px 0 4px">Grabar mi voz</button>' : '<p class="hint">Este navegador no permite grabar.</p>'}<p class="hint" id="ch" role="status"></p><div class="pal">${L.map(x => `<div>${playBtn(`data-v="${x.t}"`, false, 'Oír mi voz')}<span><b>${fe(x.t)}</b><br><small>Nivel ${x.n}</small></span><button class="es" data-del="${x.t}">Borrar</button></div>`).join('')}</div><div class="row" style="margin-top:14px"><button class="btn alt" data-close>Cerrar</button></div>`);
  let R = null; const fuera = () => { if (R) { try { R.r.stop(); } catch (e) {} R.s.getTracks().forEach(x => x.stop()); R = null; } stopAll(); }; d.querySelector('[data-close]').addEventListener('click', fuera);
  d.querySelector('#cp').onclick = e => play(t, 'N', {btn: e.currentTarget});
  d.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { stopAll(); const x = L.find(q => q.t === +b.dataset.v), u = URL.createObjectURL(x.b); A.el.src = u; A.el.playbackRate = 1; A.el.onended = () => URL.revokeObjectURL(u); A.el.play().catch(() => toast('No se pudo reproducir.')); });
  d.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!b.dataset.si) { b.dataset.si = 1; b.textContent = '¿Seguro?'; return; } await guarda(+b.dataset.del, 1); fuera(); closeSheets(); capsula(); });
  const g = d.querySelector('#cg'); if (g) g.onclick = async () => { if (R) return R.r.stop(); stopAll(); try { const s = await navigator.mediaDevices.getUserMedia({audio: true}), r = new MediaRecorder(s), c = []; if (!d.isConnected) return s.getTracks().forEach(x => x.stop()); R = {s, r}; r.ondataavailable = e => c.push(e.data); r.onstop = async () => { s.getTracks().forEach(x => x.stop()); if (!R) return; R = null; try { await guarda({t: Date.now(), n, b: new Blob(c, {type: r.mimeType})}); sfx('win'); S.cap = HOY(); save(); } catch (e) { toast('No hubo espacio para guardarla.'); } closeSheets(); capsula(); }; r.start(); g.textContent = 'Terminar'; d.querySelector('#ch').textContent = 'Grabando… lee la frase completa.'; setTimeout(() => R && R.r === r && r.stop(), 25000); } catch (e) { d.querySelector('#ch').textContent = 'No hay permiso de micrófono.'; } };
}

/* ---------- Predicciones: la pregunta queda abierta hasta ver el episodio ---------- */
const INT = C.INTRIGAS;
const intriga = u => { const q = u && INT[u.id]; if (!q || S.pred[u.id] != null) return ''; return `<div class="card intriga"><p class="kicker">Lo que viene: <span lang="en">${esc(u.ep)}</span></p><h3>${esc(q[0])}</h3><div class="opts">${baraja(q.slice(1), rnd(u.id.charCodeAt(1) * 31 + u.n)).map(o => `<button class="opt" data-pr="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`; };
const conecta = u => $$('[data-pr]').forEach(b => b.onclick = () => { S.pred[u.id] = b.dataset.pr; save(); sfx('ok'); $$('[data-pr]').forEach(x => { x.disabled = true; x.classList.toggle('sel', x === b); }); const k = document.createElement('p'); k.className = 'hint'; k.textContent = 'Anotado. Lo descubres en el próximo episodio.'; b.closest('.intriga').append(k); });
const prediccion = u => { const q = INT[u.id], p = S.pred[u.id]; return !q ? '' : p != null ? `<p class="pred">Tu predicción: <b>${esc(p)}</b>. Mira si acertaste.</p>` : `<p class="pred">Mientras escuchas, busca la respuesta: <b>${esc(q[0])}</b></p>`; };

/* ---------- Pantalla de inicio ---------- */
const reto = (() => { const m = /[?&]reto=(A1|A2|B1|B2|C1)\.(\d{1,7})\.(\d{1,3})\b/.exec(location.search); return m && {n: m[1], s: +m[2], p: +m[3]}; })(); let retoVisto = false;
function hoy(prox) {
  const e = deHoy(), visto = S.enig.d === HOY(), n = nivel(), s = sugerido();
  return `${reto && !retoVisto ? `<button class="aviso" id="hreto">${quindi()}<span><b>Te retaron en Relámpago ${reto.n}</b><small>Hay que pasar de ${reto.p} aciertos.</small></span><span aria-hidden="true">›</span></button>` : ''}
  <h3 class="hoyt">Elige por dónde empezar</h3><div class="hoy"><button class="hc h1" id="h1">${ICON.duda}<b>${visto ? 'Enigma resuelto' : 'Enigma del día'}</b><small ${visto ? '' : 'lang="en"'}>${visto ? 'Mañana hay otro. Puedes releerlo.' : esc(e.q)}</small></button><button class="hc h2" id="h2">${ICON.rayo}<b>Relámpago</b><small>${S.rec['r' + n] ? `Tu marca: ${S.rec['r' + n]}` : 'Un minuto de palabras'}</small></button><button class="hc h3" id="h3">${ICON.dos}<b>Dos en un celular</b><small>Duelo o equipo</small></button><button class="hc h4" id="h4">${window.PORTADA && prox ? PORTADA(prox) : ''}${ICON.film}<b>Cine en 3D</b><small lang="en">${prox ? esc(prox.ep) : ''}</small></button></div>${s ? `<button class="aviso" id="hsug">${ICON.shelf}<span><b ${s.kind === 'l' ? 'lang="en"' : ''}>${esc(s.title)}</b><small>Para ti, que quieres ${esc(porque()[2])}.</small></span><span aria-hidden="true">›</span></button>` : ''}`;
}
function rumbo() {
  const g = plan().d, h = hechos(), w = semanas(), t = dn(), dow = (new Date().getDay() + 6) % 7, p = porque();
  return `<section class="rumbo"><div class="rt"><h3>${h >= g ? 'Semana cumplida' : `Esta semana: ${h} de ${g} días`}</h3>${w ? `<span>${w} ${w === 1 ? 'semana cumplida' : 'semanas seguidas'}</span>` : ''}</div><div class="semana" aria-hidden="true">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((x, i) => `<div><i class="${S.days[t - dow + i] ? 'y' : ''} ${i === dow ? 'h' : ''}"></i>${x}</div>`).join('')}</div><p>${p ? `Quiero ${esc(p[2])}.` : 'Tu porqué es el motor. ¿Cuál es el tuyo?'} ${S.plan ? esc(PLANTXT()) : ''}</p><div class="rb"><button id="hw">${p ? 'Cambiar mi porqué' : 'Elegir mi porqué'}</button><button id="hp">${S.plan ? 'Ajustar mi plan' : 'Hacer mi plan'}</button><button id="hv">Cápsula de voz</button></div></section>`;
}
function conectaInicio(prox) {
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  on('#h1', () => enigma()); on('#h2', () => { sfx('tap'); relampago(); }); on('#h3', () => { sfx('tap'); duelo(); }); on('#h4', () => prox && verEscena(prox)); on('#hw', () => { sfx('tap'); hojaPorque(!S.plan); }); on('#hp', () => { sfx('tap'); hojaPlan(); }); on('#hv', capsula);
  on('#hreto', () => { retoVisto = true; relampago(reto.n, reto.s, reto.p); }); const s = sugerido(); on('#hsug', () => { if (s.kind === 'v') { const q = S.lib[s.id], k = q ? q.done.findIndex(x => !x) : 0; startLib(s.id, Math.max(0, k)); } else startLib(s.id, 0); });
}
/* Un buen lugar para parar: a los 25 minutos se dice una vez, sin insistir */
let T0 = Date.now();
let oculta = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) oculta = Date.now(); else if (oculta && Date.now() - oculta > 6e5) T0 = Date.now(); });
const pausa = () => { if (Date.now() - T0 < 25 * 6e4) return ''; const m = Math.round((Date.now() - T0) / 6e4); T0 = Date.now(); return `<div class="card tip"><h3>Buen lugar para parar</h3><p>Llevas unos ${m} minutos. Descansar y dormir también fijan lo aprendido. Aquí te espera todo tal como lo dejas.</p></div>`; };
return {hoy, rumbo, conectaInicio, intriga, conecta, prediccion, pausa, enigma, relampago, duelo, capsula, hechos, plan, semanas, hojaPorque, para, mazo};
};
