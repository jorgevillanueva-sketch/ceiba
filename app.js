/* Saray · la aplicación: estado, audio, pantallas, riego (repaso espaciado), aula y panel docente. */
{
const {LEVELS, UNITS, PLACEMENT, CAST, AVES, SABER, NOTES, key, plain, flights, cardItem, expand, errores, LIB, SHELF, batches, libSession, libClips, VISITAS} = window.CEIBA;
const {bird, quindi, ceiba} = window.DIBUJOS;
const {paisaje, viaja, florcita, visita, visitas, nombre} = window.PAISAJE;
window.PORTADA = u => `<img src="cine/fotos/${u.id}.webp" alt="" loading="lazy" width="640" height="400">`;
let U = null, LESSON = [], STORY = [], ITEMS = {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const STEPS = [['Escucha','Palabras y episodio'],['Descubre','La regla, a partir de ejemplos'],['Practica','Recuperación activa'],['Habla y escribe','Pronunciación, misión y texto'],['Riega','Repaso espaciado'],['Reflexiona','Can Do del MCER']];
const VUELOS = [['Escucha y descubre', 'Palabras, episodio y regla'], ['Practica y pronuncia', 'Retos y sonidos difíciles'], ['Habla y escribe', 'Misión, texto y cierre']];
const cara = (k, x = '') => `<span class="ava ${x}" data-who="${k}" style="background:${COLORS[k]}" aria-hidden="true">${k === 'Y' ? 'Tú' : k === 'N' || k === 'P' ? esc(CAST[k].name[0]) : `<img src="cine/fotos/cara-${k}.webp" alt="" width="96" height="96">`}</span>`;
const COLORS = Object.assign({Y: '#6b4bd6'}, ...Object.keys(CAST).map(k => ({[k]: CAST[k].color})));

/* ---------- Íconos ---------- */
const I = (p, x) => `<svg viewBox="0 0 24 24" aria-hidden="true"${x || ''}><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</g></svg>`;
const ICON = {
  shelf: I('<path d="M4 4h4v16H4zM8 6h4v14H8zM13.500 7.200l3.800-1 3.600 13-3.800 1zM3 20h9"/>'),
  duda: I('<path d="M9 9.200a3.200 3.200 0 1 1 4.600 2.900c-1 .5-1.600 1.200-1.600 2.400"/><circle cx="12" cy="18" r=".6"/>'),
  rayo: I('<path d="M13 2.500 5 13.500h6l-1 8 8-11h-6z"/>'),
  dos: I('<circle cx="8" cy="8" r="3.200"/><circle cx="16.500" cy="9" r="2.600"/><path d="M2.500 19.500c.3-3.700 2.500-5.700 5.500-5.700s5.200 2 5.500 5.700M15.500 14.300c3.300-.6 5.700 1.300 6 5.200"/>'),
  film: I('<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="m10 9 5 3-5 3zM3 9h3M3 15h3M18 9h3M18 15h3"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4.5v15l12-7.5z" fill="currentColor"/></svg>',
  slow: I('<path d="M4 16c0-4 3-7 7-7s7 3 7 7H4zM18 14h2a1.5 1.5 0 0 0 0-3h-1M6.500 16v3M15.500 16v3"/>'),
  gear: I('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'),
  close: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  nectar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500c4 6 6.500 8.700 6.500 12.300a6.500 6.500 0 0 1-13 0C5.500 11.200 8 8.500 12 2.500z" fill="#ffc83d" stroke="#a87600" stroke-width="1.500"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20C4 9 11 4 21 3c-1 10-6 17-17 17z" fill="#43b96f" stroke="#075a37" stroke-width="1.500"/><path d="M4 20L15 9" stroke="#075a37" stroke-width="1.800"/></svg>',
  lock: I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', ' class="lk"'),
  cup: I('<path d="M7 4h10v4a5 5 0 0 1-10 0V4zM5 5H3v2a3 3 0 0 0 3 3M19 5h2v2a3 3 0 0 1-3 3M12 13v4M8 20h8"/>'),
  check: I('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),
  path: I('<path d="M12 21v-6M7 15a5 5 0 0 1-1-9.500 6 6 0 0 1 11.500-.5A5 5 0 0 1 17 15z"/>'),
  drop: I('<path d="M12 3c4 5.500 6 8.300 6 11.500a6 6 0 0 1-12 0C6 11.300 8 8.500 12 3z"/>'),
  book: I('<path d="M4 5.500c3-1.300 6-1 8 .5 2-1.500 5-1.800 8-.5V19c-3-1.300-6-1-8 .5-2-1.500-5-1.800-8-.5zM12 6v13.500"/>'),
  bird: I('<path d="M3 18l6-3c-1-6 3-10 8-9l4 2-3 2c0 5-4 8-9 7M15.500 9h.01"/>'),
  share: I('<path d="M12 3v12M7.500 7.500 12 3l4.500 4.500M8 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2"/>'),
  mic: I('<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>'),
  rec: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="currentColor"/></svg>'
};
const wv = '<span class="wv"><b></b><b></b><b></b></span>';
const playBtn = (attrs, big, label='Escuchar') => `<button class="play ${big?'big':''}" ${attrs} aria-label="${label}"><span class="ic">${ICON.play}</span>${wv}</button>`;
const flower = lv => {
  const c = lv >= 3 ? '#e0315f' : lv === 2 ? '#ffb01f' : '#8ccf9f';
  const petals = lv >= 2 ? [0,72,144,216,288].map(a => `<ellipse cx="29" cy="15" rx="${lv>=3?7.5:5.5}" ry="${lv>=3?11:8.5}" fill="${c}" transform="rotate(${a} 29 26)"/>`).join('') : `<ellipse cx="29" cy="${lv ? 24 : 30}" rx="${lv ? 6 : 4}" ry="${lv ? 9 : 5}" fill="${c}"/>`;
  return `<svg viewBox="0 0 58 58" aria-hidden="true"><path d="M29 32 V56" stroke="#1c7f4f" stroke-width="3"/><path d="M29 47 q-11 -2 -13 -11 q10 1 13 9M29 51 q10 -1 12 -9 q-9 0 -12 7" fill="#1c9a5b"/>${petals}${lv>=2?'<circle cx="29" cy="26" r="5.5" fill="#ffe08a"/>':''}</svg>`;
};
const lvlName = l => ['semilla','brote','flor','florecida'][Math.min(l,3)];

/* ---------- Estado ---------- */
const st0 = {view:'home', i:0, queue:null, nectar:0, streak:0, day:'', rain:0, mastery:{}, units:{}, badges:{}, placed:'', lvl:'', cards:{}, part:{}, days:{}, texts:{}, run:null, saber:null, lib:{}, bsec:'cine', why:'', plan:null, enig:{}, rec:{}, pred:{}, cap:0, vis:0, mel:0, theme:'light', correct:0, total:0, requeued:{}, combo:0, audio:'auto', rate:1, sfx:true, docente:false};
const KEEP = ['nectar','streak','day','rain','mastery','units','badges','placed','lvl','cards','part','days','texts','run','saber','lib','bsec','why','plan','enig','rec','pred','cap','vis','mel','theme','audio','rate','sfx','docente'];
let S;
try {
  const saved = JSON.parse(localStorage.getItem('ceiba') || 'null');
  if (saved) S = Object.assign({}, st0, saved);
  else {
    /* Avance de la primera versión (solo Unidad 1 de B1): se conserva */
    const old = JSON.parse(localStorage.getItem('ceiba-b1-u1') || '{}');
    S = Object.assign({}, st0, {audio: old.audio || 'auto', rate: old.rate || 1, sfx: old.sfx !== false});
    if (old.mastery) Object.keys(old.mastery).forEach(k => S.mastery['b1u1.' + k] = old.mastery[k]);
    if (old.done) { S.units.b1u1 = {done: true, best: 0, n: 1}; S.lvl = 'B1'; S.nectar = old.nectar || 0; }
  }
} catch(e) { S = Object.assign({}, st0); }
['mastery','units','badges','cards','part','days','texts','lib'].forEach(k => { S[k] = Object.assign({}, S[k]); });
let saveBad = false;
const save = () => { try { const o = {}; KEEP.forEach(k => o[k] = S[k]); localStorage.setItem('ceiba', JSON.stringify(o)); } catch(e) { if (!saveBad) { saveBad = true; setTimeout(() => toast('Este navegador no deja guardar tu avance (¿modo privado?). Abre Saray en una ventana normal.'), 800); } } };
const CFG0 = window.CEIBA_CONFIG || {};
const levelOf = id => LEVELS.find(l => l.id === id);
const unitDone = id => !!(S.units[id] && S.units[id].done);
/* Una unidad se abre si es la primera de su nivel, si la anterior está hecha, si la prueba de ubicación
   sugirió ese nivel o uno más alto, o si el docente abrió todo en config.js */
function unlocked(u) {
  if (CFG0.abrirTodo || S.docente || u.n === 1) return true;
  const L = levelOf(u.level);
  if (unitDone(L.units[u.n - 2].id)) return true;
  const li = LEVELS.indexOf(L), pi = LEVELS.findIndex(l => l.id === S.placed);
  return pi >= li || S.badges[L.id] >= 70;
}
const UL = id => UNITS[id] || LIB[id];
const mk = k => U.id + '.' + k;
/* Vuelos hechos en el ciclo actual de la unidad. Si la unidad ya se completó y no hay ciclo nuevo, cuentan todos. */
const flown = id => { const p = S.part[id]; return p ? p.done : unitDone(id) ? [1, 1, 1] : [0, 0, 0]; };
const nextFlight = id => { const k = flown(id).findIndex(x => !x); return k < 0 ? 0 : k; };
const flightOpen = (id, k) => k === 0 || S.docente || unitDone(id) || !!flown(id)[k - 1];
const won = at => /^test-/.test(at) ? S.badges[at.slice(5)] >= 70 : unitDone(at);
const flock = () => AVES.filter(a => won(a.at));
const unitsN = () => Object.keys(UNITS).filter(unitDone).length;

const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const dn = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / 864e5);
/* Días seguidos. Un día de lluvia por semana no rompe la cuenta: descansar también es parte de aprender. */
function tickStreak() {
  const t = today(); S.days[dn()] = (S.days[dn()] || 0) + 1;
  Object.keys(S.days).forEach(k => { if (+k < dn() - 60) delete S.days[k]; });
  if (S.day === t) return;
  const [y, m, d] = (S.day || '2000-1-1').split('-').map(Number), gap = dn() - dn(new Date(y, m - 1, d, 12).getTime());
  if (gap === 1) S.streak++;
  else if (gap === 2 && S.streak && dn() - (S.rain || 0) >= 7) { S.rain = dn(); S.streak++; }
  else S.streak = 1;
  S.day = t;
}

/* ---------- Riego: repaso espaciado ----------
   Cada estructura (g:unidad.clave) y cada palabra (w:unidad.número) es una tarjeta [caja, día en que vence, fallos, último día].
   Acertar a tiempo sube de caja y alarga el intervalo; fallar lo acorta. */
const INT = [0, 1, 3, 7, 16, 35, 90];
if (!Object.keys(S.cards).length && Object.keys(S.mastery).length) {
  /* Quien ya venía usando Saray conserva su jardín: sus flores entran al riego escalonadas */
  Object.keys(S.mastery).forEach((k, i) => { const v = S.mastery[k]; S.cards['g:' + k] = [Math.max(1, v), dn() + [0, 1, 3, 7][Math.min(3, v)] + i % 5, 0, 0]; });
}
function grade(id, ok) {
  const t = dn(), c = S.cards[id] || [0, t, 0, -1];
  if (ok) { if (c[1] <= t && c[3] !== t) { c[0] = Math.min(6, c[0] + 1); c[1] = t + INT[c[0]]; } }
  else { c[0] = Math.max(1, c[0] >> 1); c[1] = t + 1; c[2]++; }
  c[3] = t; S.cards[id] = c;
}
const due = () => { const t = dn(); return Object.keys(S.cards).filter(k => S.cards[k][1] <= t).sort((a, b) => (t - S.cards[b][1]) / INT[S.cards[b][0] || 1] - (t - S.cards[a][1]) / INT[S.cards[a][0] || 1]); };
const cardLv = c => !c ? 0 : c[0] >= 3 ? 3 : c[0] === 2 ? 2 : 1;
const dry = c => !!c && c[1] < dn();
/* Mezcla estructuras y palabras de unidades distintas (práctica intercalada) */
function dueItems(max, skip) {
  const out = [];
  for (const id of due()) { if (skip && id.split(/[:.]/)[1] === skip) continue; const it = cardItem(id, S.cards[id][0], dn() + S.cards[id][2]); if (it) out.push(Object.assign({}, it, {step: 4, note: NOTES.review, warm: 1})); if (out.length >= max) break; }
  return out.sort((a, b) => key(a.card, 'r', dn()) < key(b.card, 'r', dn()) ? -1 : 1);
}
window.claude?.hot?.snapshot?.(() => S);
let cur = {}, picked = null, built = [], answered = false, chat = null;
/* ---------- Motor de audio: voz de Claude, voz natural del equipo o audio integrado ---------- */
const A = {el: new Audio(), voices: [], timer: 0, btn: null, ctx: null, last: '', T: null, D: null, AI: null, lineCb: null};
A.el.preload = 'auto';
const FILES = new Set(window.CEIBA.clips().map(c => c.file));
const CLAUDE_VOICE = new Proxy({}, {get: (o, k) => ({us1: 'airy', us2: 'rounded', us3: 'glassy'})[(CAST[k] || CAST.N).voice]});
const FEMALE = k => (CAST[k] || CAST.N).voice === 'us1';
const hasTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const GOOD = /natural|neural|online|google|enhanced|premium|siri|samantha|ava|allison|aria|jenny|guy|daniel|serena|zira|david|mark|karen|moira|tessa|alex/i;
const FEM = /female|aria|jenny|samantha|ava|allison|zira|susan|karen|serena|moira|tessa|libby|sonia|emma|michelle|google us english/i;
const MALE = /\bmale|guy|daniel|alex|david|mark|ryan|george|fred|tom|christopher|eric|andrew|brian/i;
function loadVoices() { try { A.voices = speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang)); } catch(e) { A.voices = []; } }
if (hasTTS) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch(e) {} setTimeout(loadVoices, 700); }
const INCLAUDE = !!window.claude?.use;
/* Dictado del propio navegador (Chrome en Android, Safari en iPhone) con la misma interfaz que el del visor */
function nativeDictation() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) return null;
  let r = null; const cb = {};
  return {
    native: true,
    onPartial(f) { cb.p = f; }, onFinal(f) { cb.f = f; }, onState(f) { cb.s = f; },
    start() {
      return new Promise((res, rej) => {
        try { r && r.abort(); } catch(e) {}
        let ok = false;
        r = new R(); r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 1; r.continuous = !IOS;
        r.onstart = () => { ok = true; cb.s && cb.s({state: 'listening'}); res(); };
        r.onresult = e => { let mid = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) cb.f && cb.f({text: x[0].transcript.trim()}); else mid += x[0].transcript; } cb.p && cb.p({text: mid.trim()}); };
        r.onerror = ev => { const code = /not-allowed|service-not-allowed/.test(ev.error) ? 'not_granted' : ev.error; cb.s && cb.s({state: 'idle', reason: code}); if (!ok) rej({code}); };
        r.onend = () => { cb.s && cb.s({state: 'idle'}); r = null; };
        try { r.start(); } catch(e) { rej({code: 'failed'}); }
      });
    },
    stop() { try { r && r.stop(); } catch(e) {} return Promise.resolve(); }
  };
}
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ANDROID = /Android/i.test(navigator.userAgent);
if (!INCLAUDE) A.D = nativeDictation();
/* Capacidades del visor: voz de Claude, dictado y Sam con IA. Llegan más tarde o nunca. */
if (window.claude?.use) {
  claude.use('tts').then(t => { if (!t) return; A.T = t; try { t.onLine(({id}) => A.lineCb && A.lineCb(id)); } catch(e) {} }).catch(() => {});
  claude.use('dictation').then(d => { if (d) { A.D = d; if (cur.t === 'chat') drawChat(); } }).catch(() => {});
  claude.use('sample').then(s => { if (s) A.AI = s; }).catch(() => {});
}
function pickVoice(who) {
  if (!A.voices.length) return null;
  const rank = v => (GOOD.test(v.name)?6:0) + (/natural|neural|online|enhanced|premium/i.test(v.name)?4:0) + (/en[-_]US/i.test(v.lang)?2:/en[-_](GB|CA)/i.test(v.lang)?1:0) + (FEMALE(who) ? (FEM.test(v.name)?4:0) : (MALE.test(v.name)&&!/female/i.test(v.name)?4:0));
  return A.voices.slice().sort((a,b) => rank(b) - rank(a))[0];
}
const useClaude = () => A.T && (S.audio === 'auto' || S.audio === 'claude');
const useDevice = () => S.audio !== 'file' && S.audio !== 'claude' && hasTTS && A.voices.length > 0 && (S.audio === 'device' || A.voices.some(v => GOOD.test(v.name)));
function mark(on) { document.querySelectorAll('.play.on').forEach(b => b.classList.remove('on')); if (on && A.btn) A.btn.classList.add('on'); }
function stopAudio() {
  A.seq = (A.seq || 0) + 1; clearTimeout(A.timer); A.el.onended = A.el.onerror = null; A.lineCb = null;
  try { A.el.pause(); } catch(e) {}
  if (A.T) { try { A.T.stop(); } catch(e) {} }
  if (hasTTS) { try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch(e) {} }
  mark(false);
}
function viaFile(text, who, rate, done) {
  const file = 'audio/' + key(text, who, rate) + '.mp3';
  if (!FILES.has(file)) { mark(false); toast('Esta frase aún no tiene grabación. En Ajustes puedes activar la voz de tu equipo.'); return; }
  A.last = 'Audio integrado';
  A.el.src = file; A.el.playbackRate = S.rate; A.el.onended = done;
  A.el.onerror = () => { mark(false); toast('No se pudo cargar el audio. Revisa tu conexión y vuelve a tocar el botón.'); };
  const p = A.el.play();
  if (p && p.catch) p.catch(e => { mark(false); if (e.name === 'NotAllowedError') toast('El navegador bloqueó el sonido. Toca otra vez el botón azul.'); });
}
function viaDevice(text, who, rate, done, fail) {
  try {
    const u = new SpeechSynthesisUtterance(text), v = pickVoice(who);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    u.rate = (rate < 1 ? 0.65 : 0.95) * S.rate; u.pitch = Math.max(0.7, Math.min(1.4, 0.6 + (CAST[who] || CAST.N).pitch / 100));
    let started = false;
    u.onstart = () => { started = true; clearTimeout(A.timer); };
    u.onend = done;
    u.onerror = () => { if (!started) fail(); else mark(false); };
    A.last = 'Voz del equipo: ' + (v ? v.name : 'inglés');
    speechSynthesis.resume(); speechSynthesis.speak(u);
    A.timer = setTimeout(() => { if (!started) { try { u.onerror = u.onend = null; speechSynthesis.cancel(); } catch(e) {} fail(); } }, 1400);
  } catch(e) { fail(); }
}
function play(text, who='N', opt={}) {
  stopAudio();
  const rate = opt.rate || 1, done = () => { mark(false); opt.onend && opt.onend(); };
  A.btn = opt.btn || null; mark(true);
  const my = A.seq;
  // Primero la voz natural integrada; la voz del equipo solo si el estudiante la eligió o si la frase no tiene audio.
  const hasFile = FILES.has('audio/' + key(text, who, rate) + '.mp3');
  const local = () => (S.audio === 'device' || !hasFile) && useDevice() ? viaDevice(text, who, rate, done, () => viaFile(text, who, rate, done)) : viaFile(text, who, rate, done);
  if (!useClaude()) return local();
  A.last = 'Voz de Claude (natural)';
  A.T.speak(text, {voice: CLAUDE_VOICE[who], language: 'en', rate: Math.max(0.7, Math.min(1.5, (rate < 1 ? 0.75 : 1) * S.rate))}).then(() => { if (my === A.seq) done(); }).catch(e => {
    if (my !== A.seq) return;
    const c = e && e.code;
    if (c === 'not_granted') { A.T = null; return local(); }
    if (c === 'viewer_stopped' || c === 'stopped' || c === 'replaced' || c === 'interrupted') return mark(false);
    local();
  });
}
function playSeq(lines, i=0) {
  document.querySelectorAll('.bub.now').forEach(b => b.classList.remove('now'));
  const light = k => { document.querySelectorAll('.bub.now').forEach(b => b.classList.remove('now')); const b = document.querySelector(`.bub[data-k="${k}"]`); if (b) { b.classList.add('now'); b.scrollIntoView({block:'nearest', behavior:'smooth'}); A.btn = b.querySelector('.play'); mark(true); } };
  if (useClaude() && i === 0 && lines.length > 1) {
    stopAudio(); const my = A.seq; light(lines[0]); A.last = 'Voz de Claude (natural)';
    A.lineCb = id => light(+String(id).slice(1));
    A.T.speak(lines.map(k => ({text: STORY[k][1], voice: CLAUDE_VOICE[STORY[k][0]], id: 'L' + k, language: 'en'})), {rate: S.rate})
      .then(() => { if (my !== A.seq) return; mark(false); document.querySelectorAll('.bub.now').forEach(b => b.classList.remove('now')); })
      .catch(e => { if (my !== A.seq) return; if (e && e.code === 'not_granted') { A.T = null; playSeq(lines, 0); } else mark(false); });
    return;
  }
  if (i >= lines.length) return;
  light(lines[i]);
  const b = document.querySelector(`.bub[data-k="${lines[i]}"]`);
  play(STORY[lines[i]][1], STORY[lines[i]][0], {btn: b && b.querySelector('.play'), onend: () => setTimeout(() => playSeq(lines, i + 1), 350)});
}
/* Al empezar una unidad se descargan sus audios para que funcione después sin internet */
function prefetch(list) {
  if (INCLAUDE || !('caches' in window) || location.protocol === 'file:') return;
  let i = 0; const run = () => { const c = list[i++]; if (!c) return; fetch(c.file).catch(() => {}).finally(() => setTimeout(run, 40)); };
  setTimeout(run, 1500);
}
/* Efectos de sonido sintetizados (sin archivos) */
/* Melodía propia en pentatónica: cada acierto seguido suma la nota siguiente, y al final se oye lo que llevas */
const MEL = [67, 69, 72, 74, 72, 76, 74, 72, 69, 72, 74, 76, 79, 76, 74, 76, 79, 81, 79, 76, 74, 76, 72, 84], hz = m => 440 * 2 ** ((m - 69) / 12);
const actx = () => { A.ctx = A.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (A.ctx.state === 'suspended') A.ctx.resume().catch(() => {}); return A.ctx; };
function nota(f, s, v, d, tipo) { const c = A.ctx, o = c.createOscillator(), g = c.createGain(); o.type = tipo || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(c.destination); o.start(s); o.stop(s + d + .02); }
const marimba = (m, s, v = .16) => { nota(hz(m), s, v, .5); nota(hz(m) * 4, s, v * .22, .12); };
function sfx(kind) {
  if (!S.sfx) return;
  try {
    const t = actx().currentTime;
    if (kind === 'nota') { const k = Math.max(0, S.combo - 1), m = MEL[k % MEL.length]; marimba(m, t); if (S.combo > 3) marimba(m - 12, t + .05, .08); if (S.combo > 7) marimba(m + 7, t + .1, .07); return; }
    if (kind === 'win') { [60, 64, 67, 72, 76].forEach((m, k) => marimba(m, t + k * .08, .13)); return; }
    ({ok: [659, 988], bad: [262, 233], tap: [880]})[kind].forEach((f, k) => nota(f, t + k * .09, kind === 'tap' ? .04 : kind === 'bad' ? .09 : .15, .28, kind === 'bad' ? 'triangle' : 'sine'));
  } catch(e) {}
}
function melodia(n) { try { const t = actx().currentTime + .05; for (let k = 0; k < n; k++) { marimba(MEL[k % MEL.length], t + k * .21, .15); if (k % 4 === 0) marimba(MEL[k % MEL.length] - 12, t + k * .21, .09); } } catch(e) {} }
function toast(msg) { const f = $('#fx'); f.querySelectorAll('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = msg; d.onclick = () => d.remove(); f.appendChild(d); setTimeout(() => d.remove(), 4200); }
function petals(n=16) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const f = $('#fx'), cols = ['#e0315f','#ffc83d','#43b96f','#1667c9','#f2762e'];
  for (let k = 0; k < n; k++) { const p = document.createElement('i'); p.className = 'petal'; const a = k / n * Math.PI * 2, r = 120 + (k * 37 % 90); p.style.cssText = `left:50%;${$('#vista').hidden ? 'bottom:150px' : 'top:130px'};background:${cols[k % 5]};--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r - 80}px;--r:${k*47}deg`; f.appendChild(p); setTimeout(() => p.remove(), 1100); }
}
function bumpNectar() { const c = document.querySelector('.nect'); if (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); } }
/* ---------- Ajustes ---------- */
const closeSheets = () => $$('.sheet').forEach(x => x.remove());
function sheet(label, html) {
  closeSheets();
  const back = document.activeElement, d = document.createElement('div'); d.className = 'sheet';
  d.innerHTML = `<div role="dialog" aria-modal="true" aria-label="${esc(label)}" tabindex="-1">${html}</div>`;
  $('#fx').appendChild(d);
  const close = () => { d.remove(); if (back && back.isConnected) back.focus(); };
  d.onclick = e => { if (e.target === d) close(); };
  d.onkeydown = e => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { const f = [...d.querySelectorAll('button:not(:disabled),a,input')]; if (!f.length) return; const a = document.activeElement; if (e.shiftKey && (a === f[0] || a === d.firstChild)) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && a === f.at(-1)) { e.preventDefault(); f[0].focus(); } }
  };
  d.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
  d.firstChild.focus({preventScroll: true});
  return {d, close};
}
const applyTheme = () => {
  const dark = S.theme === 'dark' || (S.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const m = $('meta[name=theme-color]'); if (m) m.content = dark ? '#19133f' : '#ffffff';
};
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
function settings() {
  const v = pickVoice('V');
  const src = [['auto','Automática'],['claude','Voz de Claude'],['device','Voz del equipo'],['file','Voz de Saray']].filter(([k]) => k !== 'claude' || A.T || INCLAUDE);
  const seg = (id, val, opts, two) => `<div class="seg ${two ? 'two' : ''}" id="${id}">${opts.map(([k, l]) => `<button aria-pressed="${val === k}" data-v="${k}" ${k==='claude'&&!A.T?'disabled title="No disponible en este visor"':''}>${l}</button>`).join('')}</div>`;
  const {d} = sheet('Ajustes', `<h3>Ajustes</h3>
  <b>Colores</b>${seg('thm', S.theme, [['light','Claro'],['dark','Noche'],['auto','Como el celular']])}
  <b>Velocidad de la voz</b>${seg('spd', S.rate, [[0.8,'Lenta'],[1,'Normal'],[1.15,'Rápida']])}
  <b>Efectos de sonido</b>${seg('fxs', S.sfx ? 1 : 0, [[1,'Activados'],[0,'Silencio']], 1)}
  <b>Fuente de voz</b>${seg('src', S.audio, src, 1)}
  <b>Modo docente</b>${seg('doc', S.docente ? 1 : 0, [[1,'Todo abierto'],[0,'En orden']], 1)}<p class="astat">Abre todas las unidades y sus vuelos para revisar el curso completo. Solo cambia este aparato; úsalo en el celular del profe, no en el de los estudiantes.</p>
  <p class="astat">La voz de Saray viene incluida y funciona sin internet. ${A.voices.length && v ? 'Voz de este equipo: ' + esc(v.name) + '.' : ''} Último audio: <span id="last">${esc(A.last || 'ninguno aún')}</span></p>
  ${INCLAUDE || !('caches' in window) ? '' : `<b>Sin internet</b><p class="astat" id="offt">Descarga las voces para usarlas sin internet. Tu nivel pesa unos ${MB(delNivel(S.lvl || 'A1').length)} MB y todo el curso, unos ${MB(FILES.size)} MB. Hazlo con wifi.</p><div class="row" style="margin-bottom:14px"><button class="btn alt" id="offn">Solo ${S.lvl || 'A1'}</button><button class="btn alt" id="offb">Todo</button></div>`}
  ${INCLAUDE ? '' : `<div class="row" style="margin-bottom:10px"><button class="btn alt" id="sshare">Compartir Saray</button>${canInstall() ? '<button class="btn alt" id="sinst">Instalar</button>' : ''}</div>`}
  <div class="row"><button class="btn alt" id="test">Probar sonido</button><button class="btn" data-close>Listo</button></div>`);
  const on = (id, fn) => d.querySelectorAll(`#${id} button`).forEach(b => b.onclick = () => { fn(b.dataset.v); d.querySelectorAll(`#${id} button`).forEach(x => x.setAttribute('aria-pressed', x === b)); save(); });
  on('src', v => S.audio = v); on('spd', v => S.rate = +v); on('fxs', v => S.sfx = v === '1'); on('thm', v => { S.theme = v; applyTheme(); }); on('doc', v => { S.docente = v === '1'; save(); render(); });
  const stat = () => { const s = d.querySelector('#last'); if (s) s.textContent = A.last; };
  d.querySelector('#test').onclick = () => { sfx('tap'); play("Hi! I'm Valentina. Welcome to Saray.", 'V', {onend: stat}); setTimeout(stat, 300); };
  if (d.querySelector('#sinst')) d.querySelector('#sinst').onclick = () => { closeSheets(); doInstall(); };
  if (d.querySelector('#sshare')) d.querySelector('#sshare').onclick = shareApp;
  if (d.querySelector('#offb')) { const t = d.querySelector('#offt'); d.querySelector('#offb').onclick = e => downloadAll(e.currentTarget, t, [...FILES], 'Saray ya suena completa sin internet.'); d.querySelector('#offn').onclick = e => downloadAll(e.currentTarget, t, delNivel(S.lvl || 'A1'), `el nivel ${S.lvl || 'A1'} ya suena completo sin internet.`); }
}
/* Descarga todas las voces a la caja de audio del service worker */
const MB = n => Math.max(1, Math.round(n * PESO)), PESO = 0.0125;
const delNivel = l => { const C = window.CEIBA, L = levelOf(l), f = [...L.units.flatMap(C.unitClips), ...C.testClips(L.test), ...Object.values(LIB).filter(u => u.level === l).flatMap(u => libClips(u.id)), ...C.testClips(PLACEMENT)].map(c => c.file); return [...new Set(f)]; };
async function downloadAll(btn, txt, files, fin) {
  btn.disabled = true; let ok = 0, bad = 0, i = 0;
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch(e) {}
  const box = await caches.open('ceiba-audio-k2');
  const work = async () => { while (i < files.length) { const f = files[i++]; try { if (!(await box.match(f))) { const r = await fetch(f); if (!r.ok) throw 0; await box.put(f, r); } ok++; } catch(e) { bad++; if (bad > 25) i = files.length; } if ((ok + bad) % 10 === 0) txt.textContent = `Descargando… ${Math.round((ok + bad) / files.length * 100)} %. No cierres la app.`; } };
  await Promise.all([1, 2, 3, 4, 5, 6].map(work));
  txt.textContent = bad ? `Quedaron ${files.length - ok} audios por bajar. Revisa el internet o el espacio del celular y toca otra vez.` : 'Listo: ' + fin;
  btn.disabled = !bad;
}

/* ---------- Marco: barra, pie, pestañas y nota pedagógica ---------- */
const TABS = [['home', 'Camino', ICON.path], ['riego', 'Riego', ICON.drop], ['biblio', 'Biblioteca', ICON.shelf], ['cuaderno', 'Cuaderno', ICON.book], ['album', 'Álbum', ICON.bird]];
function bar() {
  ventana(); $$('.combo').forEach(x => x.remove());
  const n = `<button class="chip nect" id="nect" aria-label="Néctar: ${S.nectar}. Ver visitas de tu ceiba">${ICON.nectar}${S.nectar}</button>`, g = `<button class="ib" id="cfg" aria-label="Ajustes">${ICON.gear}</button>`;
  const ph = $('.phone'); ph.dataset.v = S.juego && S.view === 'done' ? 'juego' : S.view; ph.dataset.lv = (S.view === 'lesson' || S.view === 'done') && U && U.level || S.lvl || nextUnit().level;
  if (S.view === 'lesson') {
    const pct = Math.round(S.i / S.queue.length * 100);
    $('#bar').innerHTML = `<button class="ib" id="quit" style="margin-left:-10px" aria-label="Salir">${ICON.close}</button><div class="prog" role="progressbar" aria-label="Avance" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(pct,4)}%"></i></div>${n}${g}`;
    $('#quit').onclick = () => { stopAll(); if (!S.mode && S.run && S.i > 0) toast('Guardé este vuelo: puedes seguir donde quedaste.'); S.view = S.mode === 'riego' ? 'riego' : S.mode === 'lib' ? 'biblio' : 'home'; S.mode = ''; render(); };
  } else {
    const ib = canInstall() ? `<button class="chip" style="color:var(--azul)" id="ibar" aria-label="Instalar Saray en este equipo">${SVG_DOWN}<span>Instalar</span></button>` : INCLAUDE ? '' : `<button class="ib" id="sbar" aria-label="Compartir Saray">${ICON.share}</button>`;
    $('#bar').innerHTML = `<span class="brand">Saray</span><span class="grow"></span>${ib}<span class="chip" title="Días de esta semana" aria-label="Esta semana: ${ANI.hechos()} de ${ANI.plan().d} días">${ICON.leaf}${ANI.hechos()}/${ANI.plan().d}</span>${n}${g}`;
    if ($('#ibar')) $('#ibar').onclick = () => { sfx('tap'); doInstall(); };
    if ($('#sbar')) $('#sbar').onclick = shareApp;
  }
  $('#cfg').onclick = settings; $('#nect').onclick = hojaVisitas;
  const nav = $('#nav'), show = TABS.some(t => t[0] === S.view); nav.hidden = !show;
  if (show) {
    const d = due().length;
    nav.innerHTML = TABS.map(([k, l, ic]) => `<button data-tab="${k}" ${S.view === k ? 'aria-current="page"' : ''}>${ic}${l}${k === 'riego' && d ? `<span class="n" aria-label="${d} por regar">${d > 99 ? '99+' : d}</span>` : ''}</button>`).join('');
    nav.querySelectorAll('button').forEach(b => b.onclick = () => { sfx('tap'); stopAll(); S.view = b.dataset.tab; render(); $('#screen').scrollTop = 0; });
    /* Número de repasos pendientes sobre el ícono de la app instalada, donde el sistema lo permite */
    try { if (navigator.setAppBadge) (d ? navigator.setAppBadge(d) : navigator.clearAppBadge()).catch(() => {}); } catch(e) {}
  }
}
/* La ventanilla: Quindi cruza un paisaje mientras avanza el vuelo; cada acierto deja una flor en el prado */
const FLOR = ['#ff5d8f', '#ffc83d', '#7a4fe0', '#ff8a3c', '#1fa3e0'];
function ventana() {
  const v = $('#vista'), on = S.view === 'lesson' || S.view === 'done' && !S.juego; v.hidden = !on; if (!on) { v.innerHTML = ''; v.dataset.k = ''; return; }
  const lv = U.level, n = S.queue.length, k = lv + S.t0, meta = !S.mode && UNITS[U.id] ? AVES.find(a => a.at === U.id) : null;
  if (v.dataset.k !== k) { v.dataset.k = k; v.innerHTML = `${paisaje(lv)}<div class="prado"></div>${meta ? `<div class="espera">${bird(meta, {locked: true})}</div>` : ''}<div class="vuela">${quindi()}</div><span class="lugar">${nombre(lv)}</span>`; }
  const p = S.view === 'done' ? 1 : S.i / n; viaja(v, p, S.theme);
}
const siembra = () => { const v = $('#vista .prado'); if (!v) return; const e = document.createElement('i'), k = S.correct; e.innerHTML = florcita(FLOR[k % 5]); e.style.left = `${6 + S.i / S.queue.length * 76}%`; e.style.setProperty('--h', `${20 + k * 7 % 12}px`); v.appendChild(e); const q = $('#vista .vuela'); q.classList.remove('salta'); void q.offsetWidth; q.classList.add('salta'); };
function side(step, note, cam) {
  $('#cycle').hidden = step < 0 || S.view !== 'lesson' && S.view !== 'done';
  $('#cycle').innerHTML = STEPS.map((s,k) => `<li class="${k===step?'on':k<step?'done':''}"><b>${s[0]}</b>${s[1]}</li>`).join('');
  $('#note').innerHTML = note ? `<h3>${esc(note[0])}</h3><p>${esc(note[1])}</p>${cam?`<span class="cam">${esc(cam)}</span>`:''}` : '<h3>Cómo funciona</h3><p>Cinco niveles del MCER, cinco unidades por nivel y tres vuelos cortos por unidad: escuchar y descubrir, practicar y pronunciar, hablar y escribir. Lo aprendido pasa al Riego, que lo trae de vuelta cuando empieza a olvidarse. No hay vidas ni castigos: equivocarse nunca bloquea.</p>';
}
function foot(html, cls) { const f = $('#foot'); f.className = 'foot ' + (cls||''); f.innerHTML = html; }
function nextUnit() {
  const all = LEVELS.flatMap(l => l.units), L = levelOf(S.lvl) || levelOf(S.placed), pool = L ? L.units : all;
  return pool.find(u => !unitDone(u.id) && unlocked(u)) || all.find(u => !unitDone(u.id) && unlocked(u)) || pool[0];
}

/* ---------- Visitas: el néctar no se gasta; al llegar a cada cantidad viene siempre el mismo animal ---------- */
const llegadas = () => VISITAS.filter(v => S.nectar >= v.n);
const proxima = () => VISITAS.find(v => S.nectar < v.n);
function hojaVisitas() {
  sfx('tap'); const px = proxima();
  const {d} = sheet('Visitas de tu ceiba', `<h3>Visitas de tu ceiba</h3><p class="tip">Ganas néctar al acertar. No se gasta ni se pierde: con cada cantidad llega un animal de Colombia.</p>${VISITAS.map((v, k) => { const ok = S.nectar >= v.n; return `<div class="huesped ${ok ? 'y' : ''}">${visita(v.id, !ok)}<div><b>${ok ? esc(v.es) : v === px ? 'El próximo en llegar' : 'Por llegar'}</b>${ok ? `<p lang="en">${esc(v.en)}</p><button class="es" data-e>Español</button><small hidden>${esc(v.tr)}</small>` : `<small>${v.n.toLocaleString('es-CO')} de néctar${v === px ? `, te faltan ${(v.n - S.nectar).toLocaleString('es-CO')}` : ''}</small>${v === px ? `<span class="prog"><i style="width:${Math.max(4, Math.round(S.nectar / v.n * 100))}%"></i></span>` : ''}`}</div>${ok ? playBtn(`data-h="${k}"`, false, 'Escuchar ' + esc(v.name)) : ''}</div>`; }).join('')}<div class="row" style="margin-top:12px"><button class="btn" data-close>Cerrar</button></div>`);
  d.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { b.nextElementSibling.hidden = false; b.remove(); });
  d.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const v = VISITAS[b.dataset.h]; play(v.name, 'N', {btn: b, onend: () => setTimeout(() => play(v.en, 'N', {btn: b}), 300)}); });
}
/* Al cerrar una sesión se anuncia la visita nueva, si la hay */
function anuncio() {
  const L = llegadas(), nw = L.slice(S.vis); S.vis = L.length; if (!nw.length) return ''; save(); const v = nw[nw.length - 1];
  return `<div class="card visita"><span>${visita(v.id)}</span><div><h3>${esc(v.es)} llegó a tu ceiba</h3><p lang="en">${esc(v.en)}</p></div></div>`;
}
/* Palabras: sembradas son las que ya entraron al Riego; firmes, las recordadas en repasos separados por días */
const HITOS = [25, 50, 100, 200, 300, 500, 750, 1000, 1500, 2000, 2500, 3000];
function vocabulario() {
  const w = Object.keys(S.cards).filter(k => k.startsWith('w:')), n = w.length, f = w.filter(k => S.cards[k][0] >= 3).length, h = HITOS.find(x => x > n) || n, a = HITOS[HITOS.indexOf(h) - 1] || 0;
  return n ? `<button class="palabras" id="vocab"><b>${n.toLocaleString('es-CO')}</b><span><strong>${n === 1 ? 'palabra sembrada' : 'palabras sembradas'}</strong><small>${f ? `${f.toLocaleString('es-CO')} ya firmes. ` : ''}${h > n ? `Te faltan ${h - n} para ${h.toLocaleString('es-CO')}.` : ''}</small><span class="prog"><i style="width:${Math.max(4, Math.round((n - a) / Math.max(1, h - a) * 100))}%"></i></span></span></button>` : '';
}

/* ---------- Camino ---------- */
const dots = id => `<span class="vuelos" aria-label="${flown(id).filter(Boolean).length} de 3 vuelos">${flown(id).map(x => `<i class="${x ? 'y' : ''}"></i>`).join('')}</span>`;
const aveOf = at => AVES.find(a => a.at === at);
const needReg = () => (CLOUD.db || CLOUD.sheet) && !CLOUD.owner && CLOUD.loaded && !CLOUD.me && CLOUD.canWrite !== false;
function home() {
  side(-1, null);
  const L = levelOf(S.lvl) || levelOf(nextUnit().level);
  const target = L.units.find(u => !unitDone(u.id) && unlocked(u)) || L.units.find(u => unlocked(u));
  const doneN = L.units.filter(u => unitDone(u.id)).length, allDone = doneN === L.units.length, medal = S.badges[L.id] >= 70;
  const reg = needReg(), fresh = !Object.keys(S.units).length && !Object.keys(S.part).length && !S.placed && !Object.keys(S.badges).length;
  const birds = flock(), un = unitsN(), fl = nextFlight(target.id), nd = due().length;
  const resume = S.run && S.run.id === target.id && S.run.fl === fl;
  const hr = new Date().getHours(), casa = `<div class="casa" data-h="${hr < 5 || hr > 18 ? 'noche' : hr < 8 ? 'alba' : hr > 16 ? 'tarde' : 'dia'}">${ceiba(un, birds).replace(/<\/svg>$/, visitas(llegadas().map(v => v.id)) + '</svg>')}<span class="cap">${un ? `${un} de 25 unidades` : 'Tu ceiba empieza aquí'}</span><div class="fachada" role="tablist" aria-label="Niveles">${LEVELS.map(l => { const d = l.units.filter(u => unitDone(u.id)).length, b = S.badges[l.id] >= 70; return `<button class="puerta" data-lv="${l.id}" data-l="${l.id}" role="tab" aria-selected="${l.id===L.id}" aria-label="Nivel ${l.id}, ${esc(l.name)}: ${d} de 5 unidades${b ? ', insignia ganada' : ''}"><b>${l.id}</b><small>${d}/5</small>${b ? '<span class="star" aria-hidden="true">★</span>' : ''}</button>`; }).join('')}</div></div>`;
  const place = fresh ? `<button class="aviso" id="place">${quindi()}<span><b>¿Ya sabes algo de inglés?</b><small>Haz la prueba de ubicación: se detiene en tu nivel, máximo 20 preguntas.</small></span><span aria-hidden="true">›</span></button>` : '';
  const water = !fresh && nd >= 5 ? `<button class="aviso" id="water">${flower(1)}<span><b>${nd} por regar</b><small>Unos ${Math.max(1, Math.round(Math.min(nd, 12) / 4))} minutos por tanda. Tu jardín lo agradece.</small></span><span aria-hidden="true">›</span></button>` : '';
  const sig = allDone ? `<div class="sig">${bird(aveOf('test-' + L.id), {locked: !medal})}<div><h2>${medal ? `Insignia ${L.id} ganada` : `Terminaste las unidades de ${L.id}`}</h2><p>${medal ? `Tu mejor reto: ${S.badges[L.id]} %. Repasa cuando quieras.` : `Haz el reto de nivel y llega ${esc(aveOf('test-' + L.id).es.toLowerCase())}.`}</p></div></div>`
    : `<div class="estreno">${PORTADA(target)}<div class="et"><small>${resume ? 'Sigue donde quedaste' : fl ? `Vuelo ${fl + 1} de 3` : 'Próximo episodio'}</small><h2 lang="en">${esc(target.ep)}</h2>${dots(target.id)}</div><span class="eave">${bird(aveOf(target.id), {locked: true})}</span></div><!--c--><div class="sigt"><div><h3>${esc(target.title)}</h3><p>${esc(/[.?!]$/.test(target.hero) ? target.hero : target.hero + '.')} ${fl === 0 && !resume ? 'Al completar los tres vuelos llega un ave nueva.' : `Vuelo ${fl + 1} de 3: ${VUELOS[fl][0].toLowerCase()}.`}</p></div></div>`;
  const path = `<div class="path">${L.units.map(u => { const open = unlocked(u), ok = unitDone(u.id), a = aveOf(u.id); return `<button class="unit ${open?'':'lock'} ${ok?'ok':''} ${u === target && !allDone ? 'now' : ''}" ${open?'':'disabled'} data-u="${u.id}"><span class="n">${bird(a, {locked: !ok})}</span><span><b>${u.n}. ${esc(u.title)}</b><small>${esc(u.sub)}</small>${open ? dots(u.id) : ''}</span>${open ? '<span aria-hidden="true">›</span>' : ICON.lock}</button>`; }).join('')}
  <button class="unit test ${medal ? 'ok' : ''}" data-t="${L.id}"><span class="n">${ICON.cup}</span><span><b>Reto de nivel ${L.id}</b><small>15 preguntas sorteadas, tipo ${esc(L.exam)}${S.badges[L.id] != null ? `. Tu mejor: ${S.badges[L.id]} %` : ''}</small></span><span aria-hidden="true">›</span></button>
  ${['A2', 'B1', 'B2'].includes(L.id) ? `<button class="unit test ${S.saber ? 'ok' : ''}" id="saber"><span class="n">${ICON.book}</span><span><b>Simulacro Saber 11</b><small>${SABER.length} preguntas en las siete partes del examen${S.saber ? `. Tu mejor: ${S.saber.best} %` : ''}</small></span><span aria-hidden="true">›</span></button>` : ''}</div>`;
  const prox = L.units.find(u => !unitDone(u.id) && unlocked(u)) || L.units[0];
  const [estreno, resto] = allDone ? ['', sig] : sig.split('<!--c-->');
  $('#screen').innerHTML = (estreno ? `<div class="frente">${casa}${estreno}</div>` : casa) + NOTAS.tarjeta() + classBanner() + resto + place + water + ANI.hoy(prox) + vocabulario() + ANI.rumbo() + installCard() + `<div class="nivel"><h3>${L.id}, ${esc(L.name.toLowerCase())}</h3><p>${esc(L.desc)} Guía 22 del MEN: ${esc(L.mec)}.</p></div>` + path + offNote() + (INCLAUDE ? '' : '<p class="doc">¿Eres docente? <a href="#docente">Abre el panel de tu curso</a></p>'); NOTAS.conecta();
  foot(`<button class="btn w" id="go" ${reg?'disabled':''}>${reg?'Únete a tu curso para empezar':allDone?(medal ? 'Regar mi jardín' : `Hacer el reto de nivel ${L.id}`):resume?'Seguir donde quedé':fl===0?`Empezar ${L.id}.${target.n}`:`Vuelo ${fl + 1}: ${VUELOS[fl][0]}`}</button>`);
  $$('#screen [data-l]').forEach(b => b.onclick = () => { sfx('tap'); S.lvl = b.dataset.l; save(); bar(); home(); const n = $(`[data-l="${S.lvl}"]`); if (n) n.focus({preventScroll: true}); });
  if (!reg) {
    $('#go').onclick = () => allDone ? (medal ? (S.view = 'riego', render()) : startTest('test', L.id)) : start(target.id, fl);
    $$('#screen [data-u]').forEach(b => { if (!b.disabled) b.onclick = () => unitSheet(b.dataset.u); });
    $$('#screen [data-t]').forEach(b => b.onclick = () => startTest('test', b.dataset.t));
    if ($('#saber')) $('#saber').onclick = () => startTest('saber');
    if ($('#place')) $('#place').onclick = () => startTest('place');
    if ($('#water')) $('#water').onclick = () => { S.view = 'riego'; startReview(); };
  }
  if ($('#vocab')) $('#vocab').onclick = () => { sfx('tap'); S.view = 'riego'; render(); };
  ANI.conectaInicio(prox); wireBanner(); wireInstall();
}
function unitSheet(id) {
  sfx('tap');
  const u = UNITS[id], f = flown(id), n = nextFlight(id), a = aveOf(id), full = f.every(Boolean);
  const {d} = sheet(u.title, `<div class="sig" style="margin:0 0 12px">${bird(a, {locked: !unitDone(id)})}<div><h3 style="margin:0">${esc(u.title)}</h3><p>${esc(u.hero)}.</p></div></div>
  ${VUELOS.map((v, k) => { const open = flightOpen(id, k); return `<button class="vuelo ${f[k] ? 'y' : ''} ${k === n && !full ? 'now' : ''}" data-f="${k}" ${open ? '' : 'disabled'}><span class="k">${f[k] ? '✓' : k + 1}</span><span><b>${v[0]}</b><small>${v[1]}</small></span><span aria-hidden="true">${open ? '›' : ''}</span></button>`; }).join('')}
  <div class="row"><button class="btn alt" id="notas">Ver reglas y palabras</button><button class="btn alt" data-close>Cerrar</button></div>`);
  d.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { closeSheets(); start(id, +b.dataset.f); });
  d.querySelector('#notas').onclick = () => { closeSheets(); S.view = 'cuaderno'; S.openU = id; render(); };
}

/* ---------- Empezar: vuelos, riego y pruebas ---------- */
const stopAll = () => { stopAudio(); stopRec(); if (A.D) { try { A.D.stop().catch(() => {}); } catch(e) {} } };
function begin(items, mode) {
  LESSON = items; S.mode = mode; S.t0 = Date.now(); S.first = {}; S.canDo = []; S.mission = null; S.view = 'lesson'; S.i = 0; S.queue = LESSON.map((x, k) => k); S.correct = 0; S.total = 0; S.requeued = {}; S.combo = 0; S.top = 0; chat = null; S.early = 0;
}
/* Un vuelo de una unidad. Los dos primeros calientan con tres tarjetas vencidas de otras unidades. */
function start(id, fl) {
  sfx('tap'); U = UNITS[id]; STORY = U.story; ITEMS = U.items; S.lvl = U.level;
  S.fl = fl == null ? nextFlight(id) : fl;
  const base = flights(U)[S.fl], r = S.run;
  if (r && r.id === id && r.fl === S.fl && dn() - r.day <= 3 && r.i > 0) {
    const warm = r.warm.map(c => { const it = S.cards[c] && cardItem(c, S.cards[c][0], r.day + 1); return it && Object.assign({}, it, {step: 4, note: NOTES.review, warm: 1}); }).filter(Boolean);
    if (warm.length === r.warm.length) { begin([...warm, ...base], ''); Object.assign(S, {i: r.i, queue: r.queue, first: r.first, requeued: r.requeued, correct: r.correct, total: r.total, t0: Date.now() - r.spent}); save(); prefetch(window.CEIBA.unitClips(U)); render(); return; }
  }
  if (S.part[id] && S.part[id].done.every(Boolean)) delete S.part[id];
  const warm = S.fl < 2 ? dueItems(3, id) : [];
  begin([...warm, ...base], ''); keepRun(); save(); prefetch(window.CEIBA.unitClips(U)); render();
}
function keepRun() { if (!S.mode && S.view === 'lesson') S.run = {id: U.id, fl: S.fl, day: S.run && S.run.id === U.id && S.run.fl === S.fl && S.i ? S.run.day : dn(), i: S.i, queue: S.queue, first: S.first, requeued: S.requeued, correct: S.correct, total: S.total, spent: Date.now() - S.t0, warm: LESSON.filter(x => x.warm).map(x => x.card)}; }
function startReview() {
  const items = dueItems(12); if (!items.length) { S.view = 'riego'; return render(); }
  sfx('tap'); U = {id: 'riego', level: S.lvl || 'A1', title: 'Riego', items: {}, story: []}; STORY = []; ITEMS = {};
  begin(items, 'riego'); render();
}
/* Una pieza de la Biblioteca: tanda de palabras, lección de gramática o lectura */
function startLib(id, part) {
  sfx('tap'); U = LIB[id]; STORY = []; ITEMS = U.items; S.lvl = U.level; S.lpart = part || 0;
  begin(libSession(id, S.lpart), 'lib'); save(); prefetch(libClips(id)); render();
}
/* Prueba de ubicación (place), reto de nivel (test) o simulacro (saber). Las explicaciones llegan al final. */
function startTest(mode, lv) {
  sfx('tap'); S.tlvl = lv || '';
  let items = (mode === 'place' ? PLACEMENT : mode === 'saber' ? SABER : levelOf(lv).test).map((x, k) => Object.assign({pid: k}, x));
  if (mode === 'test') {
    /* Sorteo de 15: siempre entran escucha, lectura (o mediación) y el resto al azar, en el orden del banco */
    const pick = (a, n) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
    const li = items.filter(x => x.listen), rd = items.filter(x => x.passage || x.notice), ot = items.filter(x => !x.listen && !x.passage && !x.notice);
    const chosen = [...pick(li, 2), ...pick(rd, 2)]; chosen.push(...pick(ot, 15 - chosen.length));
    items = chosen.sort((a, b) => a.pid - b.pid);
  }
  U = {id: mode === 'place' ? 'place' : mode === 'saber' ? 'saber' : 'test-' + lv, level: lv || (mode === 'saber' ? 'B1' : 'A1'), title: mode === 'place' ? 'Prueba de ubicación' : mode === 'saber' ? 'Simulacro Saber 11' : 'Reto de nivel ' + lv, items: {}, story: []};
  STORY = []; ITEMS = {};
  begin(items.map(x => window.CEIBA.mix(Object.assign({step: 2, note: NOTES[mode === 'saber' ? 'saber' : 'test']}, x))), mode);
  prefetch(window.CEIBA.testClips(items)); render();
}
const isTest = () => ['place', 'test', 'saber'].includes(S.mode);
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’`´]/g,"'").replace(/'s (got|been)\b/g,' has $1').replace(/won't\b/g,'will not').replace(/can't\b/g,'cannot').replace(/n't\b/g,' not').replace(/'ve\b/g,' have').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'s\b/g,' is').replace(/'d\b/g,' would').replace(/'ll\b/g,' will').replace(/\bcan not\b/g,'cannot').replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
const toks = s => norm(s).split(' ').filter(Boolean);
/* Palabras que existen en el curso: sirven para no perdonar como "error de dedo" una palabra real (walk por walks) */
const KNOWN = new Set(); LEVELS.forEach(l => { l.units.forEach(u => { u.story.forEach(s => toks(s[1]).forEach(w => KNOWN.add(w))); u.practice.forEach(p => [p.m, p.say, ...(p.o || [])].forEach(t => t && toks(t).forEach(w => KNOWN.add(w)))); u.x.words.forEach(w => toks(w[0] + ' ' + plain(w[2])).forEach(t => KNOWN.add(t))); }); l.test.forEach(p => [p.m, ...(p.o || [])].forEach(t => t && toks(t).forEach(w => KNOWN.add(w)))); });
const near = (a, b) => { if (Math.abs(a.length - b.length) > 1 || a === b) return false; let i = 0; while (a[i] === b[i] && i < a.length) i++; const r = a.slice(i), q = b.slice(i); return r.slice(1) === q.slice(1) || r.slice(1) === q || r === q.slice(1) || (r[0] === q[1] && r[1] === q[0] && r.slice(2) === q.slice(2)); };
/* 1 = correcto; 'palabra' = correcto con un error de dedo; 0 = incorrecto */
function judge(x, v) {
  const n = norm(v); if (x.acc.some(a => norm(a) === n)) return 1;
  const t = toks(v);
  for (const a of x.acc) {
    const g = toks(a); if (g.length !== t.length) continue;
    const bad = g.map((w, k) => k).filter(k => g[k] !== t[k]);
    if (bad.length === 1) { const w = g[bad[0]], z = t[bad[0]]; if (w.length >= 6 && near(z, w) && !KNOWN.has(z) && z.slice(-2) === w.slice(-2)) return w; }
  }
  return 0;
}
/* Marca en el modelo las palabras que faltaron o cambiaron (alineación por subsecuencia común) */
function lcs(a, b) { const m = a.map(() => Array(b.length + 1).fill(0)).concat([Array(b.length + 1).fill(0)]); for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) m[i][j] = a[i] === b[j] ? m[i+1][j+1] + 1 : Math.max(m[i+1][j], m[i][j+1]); const hit = new Set(); let i = 0, j = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { hit.add(i); i++; j++; } else if (m[i+1][j] >= m[i][j+1]) i++; else j++; } return hit; }
function compare(model, said) {
  const words = model.split(/\s+/), t = toks(said), flat = [], own = [];
  words.forEach((w, k) => toks(w).forEach(x => { flat.push(x); own.push(k); }));
  const hit = lcs(flat, t), ok = words.map((w, k) => own.every((o, i) => o !== k || hit.has(i)));
  return {words, ok, n: ok.filter(Boolean).length};
}

/* ---------- Pantallas de la lección ---------- */
const gapHtml = (s, id) => fmt(s).replace('___', `<span class="gap"${id ? ' id="gap"' : ''}>&nbsp;?&nbsp;</span>`);
const bubble = (l, k, side, txt, attr) => `<div class="line ${side}">${cara(l[0])}<div class="bub" data-k="${k}">${playBtn(attr)}<div>${txt}</div></div></div>`;
/* Las palabras de la unidad se pueden tocar dentro del episodio para ver su significado */
function gloss(text) {
  let h = esc(text);
  U.x.words.slice().map((w, k) => [w, k]).sort((a, b) => b[0][0].length - a[0][0].length).forEach(([w, k]) => { const re = new RegExp('(^|[^\\w>"])(' + esc(w[0]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![\\w"<])', 'i'); if (!h.includes(`data-w="${k}"`)) h = h.replace(re, `$1<button class="gl" data-w="${k}">$2</button>`); });
  return h;
}
function lesson() {
  cur = LESSON[S.queue[S.i]]; picked = null; built = []; answered = false; $('.phone').dataset.t = cur.t;
  side(cur.step, cur.note, cur.cam);
  const sc = $('#screen'); sc.scrollTop = 0;
  const again = S.queue.indexOf(S.queue[S.i]) !== S.i;
  const tag = S.mode === 'test' ? `Reto ${S.tlvl}. ` : cur.warm && !S.mode ? 'Riego. ' : again ? 'Otra vez. ' : '';
  const kick = cur.kick ? `<p class="kicker">${tag}${esc(cur.kick)}</p>` : '';
  const go = (label, id='next') => `<button class="btn w" id="${id}">${label}</button>`;
  if (SCREENS[cur.t]) return SCREENS[cur.t](sc, go, kick);
  const pre = (cur.notice ? `<div class="notice">${fmt(cur.notice)}</div>` : '') + (cur.passage ? `<div class="text passage">${fmt(cur.passage)}</div>` : '')
    + (cur.src ? `<details class="sug"><summary>Volver al texto</summary><div class="card lectura" lang="en">${U.paras.map(p => `<p>${esc(p.join(' '))}</p>`).join('')}</div></details>` : '')
    + (cur.blind ? `<div class="ciego">${playBtn('id="rep"', true, 'Escuchar el episodio')}<div><div class="voces" aria-hidden="true">${[...new Set(STORY.map(l => l[0]))].map(w => cara(w)).join('')}</div><p>${esc(/[.?!]$/.test(U.ep) ? U.ep : U.ep + '.')} Escucha las veces que quieras; el texto llega después.</p></div></div>` : '')
    + (cur.listen ? `<div class="listen">${playBtn('id="rep"', true, 'Escuchar')}${cur.who && CAST[cur.who] && cur.who !== 'N' ? cara(cur.who, 'xl') : ''}<p style="margin:0">${cur.word ? 'Escucha la palabra' : `Escucha${cur.who && CAST[cur.who] && cur.who !== 'N' ? ' a ' + esc(CAST[cur.who].name) : ''} y responde`}</p></div>` : '')
    + (cur.disc ? `<div class="text">${cur.disc.map(fmt).join('<br>')}</div>` : '');
  const wireRep = () => { const b = $('#rep'); if (b) b.onclick = () => cur.blind ? playBlind(b) : play(cur.say, cur.who || 'N', {btn: b}); };
  const hint = cur.hint ? `<p class="hintw">${esc(cur.hint)}</p>` : '';
  if (cur.t === 'mc' || cur.t === 'cloze') {
    const stem = cur.t === 'cloze' ? `<div class="text">${gapHtml(cur.text, 1)}</div>${hint}` : `<h2 class="q">${gapHtml(cur.q, 1)}</h2>`;
    sc.innerHTML = `${kick}${cur.sub ? `<h2 class="q" style="margin-bottom:6px">${esc(cur.sub)}</h2>` : ''}${pre}${stem}<div class="opts ${cur.grid ? 'grid' : ''}">${cur.o.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
    wireRep();
    $$('#screen .opt').forEach(b => b.onclick = () => { if (answered) return; sfx('tap'); picked = +b.dataset.k; $$('#screen .opt').forEach(x => { x.classList.toggle('sel', x===b); x.setAttribute('aria-pressed', x===b); }); if ($('#gap')) $('#gap').textContent = cur.o[picked]; $('#chk').disabled = false; });
    return checkFoot();
  }
  if (cur.t === 'type' || cur.t === 'dict' || cur.t === 'kwt' || cur.t === 'wf') {
    const max = levelOf(U.level) && U.level === 'C1' ? 6 : 5;
    const body = cur.t === 'dict' ? `<div class="listen">${playBtn('id="rep"', true)}<button class="play txt" id="slow" aria-label="Escuchar lento"><span class="ic">${ICON.slow}</span>${wv}Lento</button></div>`
      : cur.t === 'kwt' ? `<div class="text">${fmt(cur.lead)}</div><p class="keyw">Palabra clave: <b>${esc(cur.key)}</b> <small>No la cambies. Usa de 2 a ${max} palabras.</small></p><div class="text">${gapHtml(cur.text)}</div>`
      : cur.t === 'wf' ? `<div class="text">${gapHtml(cur.text)}</div><p class="keyw">Forma una palabra a partir de <b>${esc(cur.stem)}</b></p>`
      : `${pre}<div class="text">${gapHtml(cur.text)}</div>${hint}`;
    sc.innerHTML = `${kick}${body}<label for="ans" class="kicker" style="display:block">Tu respuesta</label><input type="text" id="ans" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${cur.t==='dict'?'Escribe lo que oyes':'Escribe aquí'}">`;
    wireRep();
    if (cur.t === 'dict') { $('#rep').onclick = () => play(cur.say, 'N', {btn: $('#rep')}); $('#slow').onclick = () => play(cur.say, 'N', {rate: 0.7, btn: $('#slow')}); }
    $('#ans').oninput = e => { $('#chk').disabled = !e.target.value.trim(); };
    $('#ans').onkeydown = e => { if (e.key === 'Enter' && e.target.value.trim()) $('#chk').click(); };
    return checkFoot();
  }
  if (cur.t === 'order') {
    const shuffled = window.CEIBA.scramble(cur.words);
    sc.innerHTML = `${kick}<h2 class="q">${esc(cur.es)}</h2><div class="slot" id="slot" aria-label="Tu frase" aria-live="polite"></div><div class="bank">${shuffled.map(([w,k])=>`<button class="tile" data-k="${k}">${esc(w)}</button>`).join('')}</div>`;
    const draw = () => { $('#slot').innerHTML = built.map((k,p)=>`<button class="tile" data-p="${p}">${esc(cur.words[k])}</button>`).join(''); $$('#slot .tile').forEach(t=>t.onclick=()=>{ if(answered)return; const k=built.splice(+t.dataset.p,1)[0]; sc.querySelector(`.bank [data-k="${k}"]`).classList.remove('used'); draw(); }); $('#chk').disabled = built.length !== cur.words.length; };
    $$('#screen .bank .tile').forEach(t => t.onclick = () => { if (answered || t.classList.contains('used')) return; sfx('tap'); t.classList.add('used'); built.push(+t.dataset.k); draw(); });
    checkFoot(); draw();
  }
}
/* Episodio sin texto: suena completo y se ilumina quien habla */
let BT = 0;
function playBlind(btn, i = 0, tk = ++BT) {
  if (tk !== BT) return;
  $$('.ciego .ava').forEach(a => a.classList.toggle('on', i < STORY.length && a.dataset.who === STORY[i][0]));
  if (i >= STORY.length) return;
  const at = S.i;
  play(STORY[i][1], STORY[i][0], {btn, onend: () => setTimeout(() => { if (S.i === at && cur.blind && tk === BT) playBlind(btn, i + 1, tk); }, 320)});
}
const wordRow = (w, k) => `<div>${playBtn(`data-v="${k}"`, false, 'Escuchar ' + esc(w[0]))}<span><b lang="en">${esc(w[0])}</b><i>${esc(w[1])}</i><span lang="en">${esc(w[2]).replace(/\[(.+?)\]/, '<mark>$1</mark>')}</span></span></div>`;
const wireWords = (box, u) => box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const w = u.x.words[+b.dataset.v]; play(w[0], 'N', {btn: b, onend: () => setTimeout(() => play(plain(w[2]), 'N', {btn: b}), 350)}); });
const cardsHtml = G => G.cards.map(c => `<div class="card ${c.tip?'tip':''}"><h3>${fmt(c.h)}</h3>${c.p?`<p>${fmt(c.p)}</p>`:''}${c.axis?`<div class="axis" aria-hidden="true"><span style="left:8%">${esc(c.axis[0])}</span><span class="span" style="left:8%;width:84%"></span><span class="dot" style="left:92%"></span><span style="left:86%;top:30px">${esc(c.axis[1])}</span></div>`:''}${c.tl?`<div class="tl">${c.tl.map((col,j)=>`<div class="${j?'b':'a'}"><b>${fmt(col[0])}</b><br>${col[1].map(fmt).join('<br>')}</div>`).join('')}</div>`:''}${c.foot?`<p>${fmt(c.foot)}</p>`:''}</div>`).join('');
const SCREENS = {
  vocab(sc, go) {
    const W = U.x.words.slice(cur.from, cur.to);
    sc.innerHTML = `<h2 class="q" style="margin-bottom:4px">Palabras de hoy</h2><p class="kicker">Toca para oír la palabra y su frase. Repítela en voz alta.</p><div class="pal">${W.map((w, k) => wordRow(w, k + cur.from)).join('')}</div>`;
    wireWords(sc, U); foot(go('Jugar con ellas')); $('#next').onclick = next;
  },
  match(sc, go) {
    const idx = U.x.words.map((w, k) => k).slice(cur.from, cur.to), mixd = idx.slice().sort((a, b) => key(U.x.words[a][1], 'm', U.id) < key(U.x.words[b][1], 'm', U.id) ? -1 : 1);
    sc.innerHTML = `<h2 class="q">Une cada palabra con su significado</h2><div class="par" id="par">${idx.map((k, i) => `<button class="en" lang="en" data-e="${k}">${esc(U.x.words[k][0])}</button><button data-s="${mixd[i]}">${esc(U.x.words[mixd[i]][1])}</button>`).join('')}</div>`;
    let en = null, es = null, left = idx.length; const miss = new Set();
    foot(go('Continuar')); $('#next').disabled = true; $('#next').onclick = next;
    $$('#par button').forEach(b => b.onclick = () => {
      if (b.classList.contains('ok')) return;
      const isE = b.dataset.e != null; $$('#par button').forEach(x => { if ((x.dataset.e != null) === isE) x.classList.remove('sel'); x.classList.remove('bad'); }); b.classList.add('sel');
      if (isE) { en = b; play(U.x.words[+b.dataset.e][0], 'N'); } else es = b;
      if (!en || !es) return;
      if (en.dataset.e === es.dataset.s) { [en, es].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; }); sfx('ok'); const id = 'w:' + U.id + '.' + en.dataset.e; if (!S.cards[id]) S.cards[id] = [1, dn() + 1, miss.has(en.dataset.e) ? 1 : 0, dn()]; if (!--left) { S.nectar += 5; save(); bar(); bumpNectar(); $('#next').disabled = false; $('#next').focus(); } }
      else { miss.add(en.dataset.e); [en, es].forEach(x => { x.classList.remove('sel'); x.classList.add('bad'); }); sfx('bad'); }
      en = es = null;
    });
  },
  story(sc, go) {
    sc.innerHTML = `<p class="kicker">${esc(U.scene.replace(/ · /g, ': '))}</p><h2 class="q">${esc(U.ep)}</h2><button class="btn alt w cineb" id="cine">${ICON.film} Ver la escena en 3D</button>${ANI.prediccion(U)}<p class="kicker">Ahora lee mientras escuchas. Toca las palabras subrayadas para ver su significado. <button class="es" id="allES">Ver todo en español</button></p><div class="hist">${STORY.map((l,k)=> bubble(l, k, l[0]===STORY[0][0]?'':'r', `<span class="who">${esc(CAST[l[0]].name)}</span><p lang="en">${gloss(l[1])}</p><button class="es" data-e aria-label="Ver traducción">Español</button><small hidden>${esc(l[2])}</small>`, `data-k="${k}"`)).join('')}</div>`;
    $$('#screen .play').forEach(b => b.onclick = () => playSeq([+b.dataset.k]));
    const show = b => { b.nextElementSibling.hidden = false; b.remove(); };
    $$('#screen [data-e]').forEach(b => b.onclick = () => show(b));
    $('#cine').onclick = () => verEscena(U);
    $('#allES').onclick = e => { $$('#screen [data-e]').forEach(show); e.target.remove(); };
    $$('#screen .gl').forEach(b => b.onclick = () => { const w = U.x.words[+b.dataset.w]; toast(`${w[0]}: ${w[1]}`); play(w[0], 'N'); });
    foot(`<div class="row"><button class="btn alt" id="all">Escuchar todo</button><button class="btn" id="next">Entendido</button></div>`);
    $('#all').onclick = () => playSeq(STORY.map((x,k)=>k)); $('#next').onclick = next;
  },
  grammar(sc, go) { sc.innerHTML = `<h2 class="q">${fmt(U.grammar.q)}</h2>${cardsHtml(U.grammar)}`; foot(go('Practicar')); $('#next').onclick = next; },
  pron(sc, go) {
    const X = U.x.pron;
    sc.innerHTML = `<p class="kicker">Pronunciación</p><h2 class="q">${esc(X.h)}</h2><div class="card tip"><p>${fmt(X.p)}</p></div><p class="kicker">Toca y compara</p>${X.pairs.map((p, i) => `<div class="duo">${p.map((w, j) => `<button lang="en" data-p="${i},${j}">${esc(w)}</button>`).join('')}</div>`).join('')}`;
    $$('.duo button').forEach(b => b.onclick = () => { $$('.duo .on').forEach(x => x.classList.remove('on')); b.classList.add('on'); const [i, j] = b.dataset.p.split(','); play(X.pairs[i][j], 'N', {onend: () => b.classList.remove('on')}); });
    foot(go('Probar mi oído')); $('#next').onclick = next;
  },
  pair(sc, go) {
    const X = U.x.pron, V = window.CEIBA.PAIR_VOICES, R = Array.from({length: 6}, (_, r) => ({p: X.pairs[r % X.pairs.length], a: Math.random() < .5 ? 0 : 1, v: V[r % 3]})), res = [];
    if (R.every(r => r.a === R[0].a)) R[3].a = 1 - R[3].a;
    const draw = () => {
      const r = R[res.length]; cur.round = r;
      sc.innerHTML = `<h2 class="q">¿Cuál oyes?</h2><div class="puntos" aria-label="${res.filter(Boolean).length} aciertos">${R.map((x, i) => `<i class="${i < res.length ? res[i] ? 'y' : 'x' : ''}"></i>`).join('')}</div><div class="listen">${playBtn('id="rep"', true)}<p style="margin:0">Tres voces distintas. Escucha de nuevo si lo necesitas.</p></div><div class="duo">${r.p.map((w, j) => `<button lang="en" data-j="${j}">${esc(w)}</button>`).join('')}</div>`;
      const say = () => play(r.p[r.a], r.v, {btn: $('#rep')});
      $('#rep').onclick = say; if (res.length) setTimeout(say, 250);
      $$('.duo button').forEach(b => b.onclick = () => {
        if (b.disabled) return; const ok = +b.dataset.j === r.a; res.push(ok); sfx(ok ? 'ok' : 'bad');
        $$('.duo button').forEach((x, j) => { x.disabled = true; if (j === r.a) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
        if (!ok) setTimeout(() => play(r.p[r.a], r.v), 420);
        const end = res.length === R.length, n = res.filter(Boolean).length;
        if (end) { S.nectar += n * 2; save(); bar(); }
        foot(`${end ? `<p style="margin:0 0 10px;text-align:center">${n} de 6. ${n >= 5 ? 'Tu oído ya distingue estos sonidos.' : 'Con más escucha se afina: vuelve a este juego otro día.'}</p>` : ''}${go(end ? 'Continuar' : 'Otra')}`);
        $('#next').onclick = end ? next : draw; $('#next').focus();
      });
      foot('');
    };
    draw();
  },
  lee(sc, go) { leer(sc, go); },
  charla(sc, go) { charla(sc, go); },
  shadow(sc, go) { shadow(sc, go); },
  chat() { chat = chat || {k:0, pts:0, log:[], fixes:[]}; drawChat(); },
  write(sc, go) { writing(sc, go); },
  garden(sc, go) {
    const ks = Object.keys(ITEMS), t = dn(), when = c => { const d = c ? c[1] - t : 1; return d <= 0 ? 'hoy' : d === 1 ? 'mañana' : `en ${d} días`; };
    const nw = U.x.words.filter((w, k) => S.cards['w:' + U.id + '.' + k]).length;
    sc.innerHTML = `<h2 class="q">Lo que sembraste en esta unidad</h2><div class="garden">${ks.map(k => { const c = S.cards['g:' + mk(k)]; return `<div class="flower">${flower(cardLv(c))}${esc(ITEMS[k])}<span>vuelve ${when(c)}</span></div>`; }).join('')}</div><div class="card" style="margin-top:18px"><p>${nw ? `También sembraste <b>${nw} ${nw === 1 ? 'palabra' : 'palabras'}</b>. ` : ''}Todo queda en la pestaña Riego: cada acierto a tiempo aleja el siguiente repaso (1, 3, 7, 16, 35 y 90 días).</p></div>`;
    foot(go('Continuar')); $('#next').onclick = next;
  },
  cando(sc, go) {
    sc.innerHTML = `<h2 class="q">¿Qué puedes hacer ahora en inglés?</h2><p class="kicker">Marca solo lo que harías sin ayuda. Nadie te califica.</p><div class="cando">${U.cando.map((c,k)=>`<label lang="en"><input type="checkbox" id="cd${k}"> ${esc(c)}</label>`).join('')}</div>`;
    $$('.cando input').forEach(c => c.onchange = () => c.checked && sfx('ok'));
    foot(go('Terminar unidad')); $('#next').onclick = () => { S.canDo = $$('.cando input').map((c,k) => c.checked ? k : -1).filter(k => k >= 0); next(); };
  }
};
function checkFoot() { foot(`<button class="btn w" id="chk" disabled>${isTest() ? 'Siguiente' : 'Comprobar'}</button>`); $('#chk').onclick = check; }
function check() {
  if (answered) return; answered = true;
  let ok = false, slip = '', said = '';
  const quiet = isTest(), q = S.queue[S.i];
  if (cur.t==='mc'||cur.t==='cloze') { ok = picked===cur.a; said = cur.o[picked]; if (!quiet) { const bs=$$('#screen .opt'); bs[cur.a].classList.add('ok'); if(!ok) bs[picked].classList.add('bad'); if ($('#gap')) $('#gap').textContent = cur.o[cur.a]; } }
  if (['type','dict','kwt','wf'].includes(cur.t)) { const i = $('#ans'), j = judge(cur, i.value); said = i.value.trim(); ok = !!j; slip = typeof j === 'string' ? j : ''; i.disabled = true; if (!quiet) i.classList.add(ok?'ok':'bad'); }
  if (cur.t==='order') { said = built.map(k => cur.words[k]).join(' '); ok = said === cur.words.join(' '); }
  S.total++;
  const first = !S.requeued[q];
  if (first) S.first[q] = ok;
  if (first && (S.mode === 'lib' || (!S.mode && !cur.warm))) NOTAS.respuesta(cur, U.id, ok);
  if (quiet) {
    if (ok) S.correct++; sfx('tap'); (S.said = S.i ? S.said || {} : {})[q] = said;
    /* La ubicación se detiene cuando un nivel ya no se puede aprobar (dos fallos de cuatro) */
    if (S.mode === 'place' && LESSON.filter((x, k) => x.lv === cur.lv && S.first[k] === false).length >= 2) { S.early = 1; return finishTest(); }
    return next();
  }
  const card = cur.card || (cur.item && !cur.warm ? 'g:' + mk(cur.item) : ''), mkey = card.startsWith('g:') ? card.slice(2) : '';
  if (card && first) grade(card, ok);
  if (ok) { S.correct++; S.combo++; S.nectar += first ? 10 : 5; if (mkey) S.mastery[mkey] = Math.min(3, (S.mastery[mkey]||0) + (first?2:1)); S.top = Math.max(S.top || 0, S.combo); sfx('nota'); siembra(); if (S.combo % 5 === 0) petals(); }
  else { S.combo = 0; if (mkey) S.mastery[mkey] = S.mastery[mkey]||0; sfx('bad'); if (first) { S.requeued[q] = true; const g = S.queue.findIndex((k, p) => p > S.i && ['garden', 'charla'].includes(LESSON[k].t)); S.queue.splice(g > 0 ? g : S.queue.length, 0, q); } }
  try { if (navigator.vibrate && S.sfx) navigator.vibrate(ok ? 12 : [30, 40, 30]); } catch(e) {}
  save(); bar(); if (ok) bumpNectar();
  if (S.combo >= 2) { const c = document.createElement('div'); c.className = 'combo'; c.innerHTML = `<b>${S.combo}</b> notas seguidas`; $('#fx').appendChild(c); setTimeout(() => c.remove(), 1600); }
  const good = cur.t === 'order' ? cur.words.join(' ') : cur.m || (cur.o ? cur.o[cur.a] : '');
  let model = '';
  if (!ok && good) { if (['type','dict','order'].includes(cur.t) && !(cur.text && cur.text.includes('___'))) { const c = compare(good, said); model = c.words.map((w, k) => c.ok[k] ? esc(w) : `<mark>${esc(w)}</mark>`).join(' '); } else model = esc(good); }
  const head = slip ? '¡Bien! Cuida la ortografía' : ok ? ['¡Muy bien!','¡Exacto!','¡Así se dice!'][S.correct%3] : cur.disc ? 'Buena hipótesis, pero no' : cur.blind ? 'Escucha otra vez cuando quieras' : 'Aún no';
  foot(`<div class="fb ${ok?'good':'wrong'}" role="status">${quindi(ok?'happy':'')}<div><b>${head}</b>${slip ? `<span class="model">Se escribe <mark>${esc(slip)}</mark>.</span>` : ''}${model ? `<span class="model" lang="en">${model}</span>` : ''}${fmt(cur.ex || '')}${!ok && first ? '<small>Vuelve antes de terminar.</small>' : ''}</div></div><div class="row">${cur.m && !cur.blind ? playBtn('id="hear"', false, 'Escuchar la respuesta modelo') : ''}<button class="btn" id="next">Continuar</button></div>`, ok?'good':'wrong');
  if ($('#hear')) $('#hear').onclick = () => play(cur.m, 'N', {btn: $('#hear')});
  $('#next').onclick = next; $('#next').focus();
}

/* ---------- Pronunciación: repetir en sombra ---------- */
let REC = null, SPOKEN = null;
function stopRec() { if (REC) { try { REC.r.state !== 'inactive' && REC.r.stop(); } catch(e) {} REC.s.getTracks().forEach(t => t.stop()); REC = null; } }
function shadow(sc, go) {
  const canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let url = '';
  sc.innerHTML = `<p class="kicker">Repite en sombra</p><h2 class="q" style="margin-bottom:12px">Escucha y dilo con el mismo ritmo</h2><p class="dicho" id="dicho" lang="en">${esc(cur.say)}</p><div class="listen">${playBtn('id="rep"', true)}<button class="play txt" id="slow" aria-label="Escuchar lento"><span class="ic">${ICON.slow}</span>${wv}Lento</button></div>
  <div class="row" style="flex-wrap:wrap">${canRec ? `<button class="btn alt" id="grab">Grabarme</button>` : ''}${A.D ? `<button class="btn alt" id="oir">¿Me entiende?</button>` : ''}</div><p class="hint" id="hint" role="status"></p><p class="kicker">${canRec ? 'Tu grabación no sale de este equipo y se borra al continuar. ' : ''}${A.D ? '«¿Me entiende?» usa el dictado del navegador, que puede necesitar internet y equivocarse.' : canRec ? '' : 'Dila tres veces en voz alta, cada vez más parecida a la original.'}</p>`;
  $('#rep').onclick = () => play(cur.say, 'N', {btn: $('#rep')}); $('#slow').onclick = () => play(cur.say, 'N', {rate: 0.7, btn: $('#slow')});
  foot(go('Ya la dije')); $('#next').onclick = () => { stopAll(); if (url) URL.revokeObjectURL(url); S.nectar += 5; next(); };
  const g = $('#grab');
  if (g) g.onclick = async () => {
    if (REC) { REC.r.stop(); return; }
    stopAudio(); if (url) { URL.revokeObjectURL(url); url = ''; }
    try {
      const s = await navigator.mediaDevices.getUserMedia({audio: true}), r = new MediaRecorder(s), chunks = []; REC = {s, r};
      if (cur.t !== 'shadow') return stopRec();
      r.ondataavailable = e => chunks.push(e.data);
      r.onstop = () => { s.getTracks().forEach(t => t.stop()); REC = null; if (cur.t !== 'shadow' || !$('#grab')) return; url = URL.createObjectURL(new Blob(chunks, {type: r.mimeType})); $('#grab').textContent = 'Grabarme otra vez'; $('#hint').textContent = 'Primero la original y después tú.'; both(); };
      r.start(); g.textContent = 'Terminar'; $('#hint').textContent = 'Grabando… di la frase completa.'; setTimeout(() => { if (REC && REC.r === r) r.stop(); }, 12000);
    } catch(e) { stopRec(); $('#hint').textContent = 'No hay permiso de micrófono. Dila en voz alta y sigue.'; }
  };
  const both = () => play(cur.say, 'N', {onend: () => setTimeout(() => { if (!url) return; A.el.onended = A.el.onerror = null; A.el.src = url; A.el.playbackRate = 1; A.el.play().catch(() => {}); }, 300)});
  const o = $('#oir');
  if (o) o.onclick = () => {
    if (o.dataset.on) { A.D.stop().catch(() => {}); return; }
    stopAudio(); let text = '';
    const show = () => { if (cur.t !== 'shadow' || !$('#dicho')) return; const c = compare(cur.say, text); $('#dicho').innerHTML = c.words.map((w, k) => `<span class="${c.ok[k] ? 'y' : 'x'}">${esc(w)}</span>`).join(' '); $('#hint').textContent = c.n === c.words.length ? '¡Te entendió todo!' : `Entendió ${c.n} de ${c.words.length} palabras. Escucha las marcadas e inténtalo otra vez.`; };
    const off = () => { delete o.dataset.on; o.textContent = '¿Me entiende?'; };
    try { A.D.onPartial(() => {}); A.D.onFinal(({text: t}) => { if (cur.t !== 'shadow') return; text = (text + ' ' + t).trim(); show(); }); A.D.onState(({state, reason}) => { if (cur.t !== 'shadow') return; if (state !== 'listening') off(); if (reason && $('#hint')) $('#hint').textContent = reason === 'not_granted' ? 'Sin permiso de micrófono. Dila en voz alta y sigue.' : reason === 'network' ? 'El dictado necesita internet en este equipo. Usa «Grabarme».' : 'No te escuché bien. Inténtalo otra vez.'; }); } catch(e) {}
    o.dataset.on = 1; o.textContent = 'Terminar'; $('#hint').textContent = 'Te escucho…';
    const p = A.D.start(); if (p && p.catch) p.catch(() => { off(); $('#hint').textContent = 'No se pudo activar el dictado. Dila en voz alta y sigue.'; });
  };
}

/* ---------- Lecturas de la Biblioteca: se oyen y se leen oración por oración ---------- */
let RT = 0;
function leer(sc, go) {
  const F = U.paras.flat(), G = U.gl.map(g => [g[0], g[1]]).sort((a, b) => b[0].length - a[0].length), used = {};
  const marca = t => { let h = esc(t); G.forEach(([w], k) => { if (used[k]) return; const forms = w.split(', ').map(x => esc(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), re = new RegExp('(^|[^\\w>])((?:' + forms + ')(?:s|es|d|ed|ing)?)(?![\\w<])', 'i'); if (re.test(h)) { used[k] = 1; h = h.replace(re, `$1<button class="gl" data-g="${k}">$2</button>`); } }); return h; };
  let n = 0;
  sc.innerHTML = `<p class="kicker">${esc(U.genre)}, ${U.words} palabras. Voz: ${esc(U.who === 'N' ? 'narradora' : CAST[U.who].name)}</p><h2 class="q" lang="en" style="margin-bottom:8px">${esc(U.title)}</h2>
  <div class="lector"><button class="btn alt" id="oye">${ICON.film ? '' : ''}Escuchar</button><button class="btn alt" id="tapa" aria-pressed="false">Ocultar el texto</button></div>
  <p class="kicker">Escucha una vez sin leer. Después lee: toca una oración para oírla y las palabras subrayadas para ver su significado.</p>
  <article class="lectura" id="lec" lang="en">${U.paras.map(p => `<p>${p.map(t => `<span class="fr" data-f="${n++}">${marca(t)}</span>`).join(' ')}</p>`).join('')}</article>`;
  let on = -1, tk = 0;
  const at = S.i, art = $('#lec'), stop = () => { on = -1; tk = ++RT; stopAudio(); $('#oye').textContent = 'Escuchar'; $$('.fr.on').forEach(x => x.classList.remove('on')); };
  const say = (k, sigue) => {
    if (S.i !== at || cur.t !== 'lee' || tk !== RT) return; if (k >= F.length) return stop();
    on = k; $$('.fr.on').forEach(x => x.classList.remove('on')); const e = art.querySelector(`[data-f="${k}"]`); e.classList.add('on');
    if (sigue && !art.classList.contains('tapado')) { const r = e.getBoundingClientRect(), q = sc.getBoundingClientRect(); if (r.bottom > q.bottom - 40 || r.top < q.top) sc.scrollBy({top: r.top - q.top - q.height * .35, behavior: 'smooth'}); }
    const my = tk; play(F[k], U.who, {onend: () => { if (my !== RT) return; sigue ? setTimeout(() => say(k + 1, 1), 260) : stop(); }});
  };
  $('#oye').onclick = () => { if (on >= 0) return stop(); tk = ++RT; $('#oye').textContent = 'Detener'; say(0, 1); };
  $('#tapa').onclick = e => { const c = art.classList.toggle('tapado'); e.currentTarget.setAttribute('aria-pressed', c); e.currentTarget.textContent = c ? 'Mostrar el texto' : 'Ocultar el texto'; };
  art.onclick = e => { const g = e.target.closest('.gl'); if (g) { const [w, m] = G[+g.dataset.g]; toast(`${w}: ${m}`); return; } const f = e.target.closest('.fr'); if (f) { tk = ++RT; $('#oye').textContent = 'Detener'; say(+f.dataset.f, 0); } };
  foot(go('Responder preguntas')); $('#next').onclick = () => { RT++; next(); };
}
/* Después de leer: hablar y escribir sobre el tema */
function charla(sc, go) {
  const old = S.texts[U.id] || '';
  sc.innerHTML = `<p class="kicker">Ahora tú</p><h2 class="q">Habla o escribe sobre el texto</h2>${U.talk.map(t => `<p class="dicho" lang="en" style="font-size:18px;margin:0 0 10px">${esc(t)}</p>`).join('')}<p class="kicker">Primero respóndelas en voz alta, mejor con un compañero. Después escribe una respuesta corta.</p><textarea id="txt" lang="en" autocapitalize="sentences" aria-label="Tu respuesta en inglés" placeholder="I think...">${esc(old)}</textarea><p class="kicker" id="wn" style="margin-top:6px"></p><div id="wr"></div>`;
  const ta = $('#txt'), live = () => { const n = wc(ta.value); $('#wn').textContent = n ? `${n} ${n === 1 ? 'palabra' : 'palabras'}` : ''; $('#rev').disabled = n < 5; };
  const pie = () => { foot(`<div class="row"><button class="btn alt" id="rev">Revisar</button><button class="btn" id="next">Terminar</button></div>`); $('#next').onclick = () => { save(); next(); };
    $('#rev').onclick = () => { const e = errores(ta.value.trim()); if (!cur.paid) { cur.paid = 1; S.nectar += 15; sfx('win'); petals(); save(); bar(); } $('#wr').innerHTML = (e.length ? e.map(x => `<div class="err"><b lang="en">«${esc(x.said)}»</b>${esc(x.why)} <i lang="en">${esc(x.better)}</i></div>`).join('') : '<p>No encontré errores típicos. Eso no garantiza que esté perfecto: muéstraselo a tu profe.</p>') + (INCLAUDE ? '' : '<button class="btn alt w" id="env">Enviar a mi profe</button>'); if ($('#env')) $('#env').onclick = () => shareText(`Saray, ${U.level}. ${U.title}\n${U.talk.join('\n')}\n\n${ta.value.trim()}`); $('#wr').scrollIntoView({block: 'nearest', behavior: 'smooth'}); }; };
  pie(); live(); ta.oninput = () => { live(); S.texts[U.id] = ta.value.slice(0, 4000); clearTimeout(ta.t); ta.t = setTimeout(save, 500); };
}

/* ---------- Escritura ---------- */
const wc = s => (s.match(/[A-Za-z0-9’']+/g) || []).length;
function writing(sc, go) {
  const X = U.x.write, old = S.texts[U.id] || '';
  sc.innerHTML = `<p class="kicker">Escribe</p><h2 class="q">${esc(X.task)}</h2><textarea id="txt" lang="en" spellcheck="false" autocapitalize="sentences" aria-label="Tu texto en inglés" placeholder="${esc(X.starts[0])}">${esc(old)}</textarea><p class="kicker" id="wn" style="margin-top:6px"></p><ul class="lista" id="wl">${X.checks.map(c => `<li>${esc(c[0])}</li>`).join('')}</ul><details class="sug"><summary>Ideas para empezar</summary><div class="card">${X.starts.map(s => `<p lang="en">${esc(s)}</p>`).join('')}</div></details><div id="wr"></div>`;
  const ta = $('#txt');
  const live = () => { const n = wc(ta.value), t = expand(ta.value); $('#wn').textContent = n >= X.min ? `${n} palabras` : `${n} de ${X.min} palabras`; $$('#wl li').forEach((li, k) => li.classList.toggle('y', new RegExp(X.checks[k][1], 'i').test(t))); const b = $('#rev'); if (b) b.disabled = n < Math.min(8, X.min); };
  foot(`<div class="row"><button class="btn alt" id="skip">Ahora no</button><button class="btn" id="rev">Revisar mi texto</button></div>`);
  ta.oninput = () => { live(); S.texts[U.id] = ta.value.slice(0, 4000); clearTimeout(ta.t); ta.t = setTimeout(save, 500); };
  live();
  $('#skip').onclick = next;
  $('#rev').onclick = async () => {
    const text = ta.value.trim(), t = expand(text), n = wc(text), miss = X.checks.filter(c => !new RegExp(c[1], 'i').test(t)), errs = errores(text);
    S.texts[U.id] = ta.value.slice(0, 4000); if (!cur.paid) { cur.paid = 1; S.nectar += 25; sfx('win'); petals(); } save(); bar(); NOTAS.texto(U.id, X.task, text, X.min, X.model);
    const all = !miss.length && n >= X.min;
    $('#wr').innerHTML = `<h3 style="margin:6px 0 4px">${all && !errs.length ? 'Cumpliste la tarea' : 'Para mejorarlo'}</h3>${miss.length ? `<p>Falta: ${miss.map(c => esc(c[0].toLowerCase())).join(', ')}.</p>` : ''}${n < X.min ? `<p>Escribiste ${n} palabras; la meta es ${X.min}.</p>` : ''}${errs.map(e => `<div class="err"><b lang="en">«${esc(e.said)}»</b>${esc(e.why)} <i lang="en">${esc(e.better)}</i></div>`).join('')}${errs.length ? '' : '<p>No encontré errores típicos. Eso no garantiza que esté perfecto: compáralo con el modelo o muéstraselo a tu profe.</p>'}<div id="wai"></div><details class="sug"><summary>Ver un texto modelo</summary><div class="card" lang="en">${fmt(X.model)}</div></details>`;
    foot(`<div class="row">${INCLAUDE ? '' : '<button class="btn alt" id="env">Enviar a mi profe</button>'}<button class="btn" id="next">Continuar</button></div>`);
    if ($('#env')) $('#env').onclick = () => shareText(`Saray, ${U.level}.${U.n} ${U.title}\n${X.task}\n\n${ta.value.trim()}`);
    $('#next').onclick = next; $('#wr').scrollIntoView({block: 'start', behavior: 'smooth'});
    ta.oninput = () => { live(); S.texts[U.id] = ta.value.slice(0, 4000); if (!$('#rev2')) { foot(`<div class="row"><button class="btn alt" id="rev2">Revisar de nuevo</button><button class="btn" id="next">Continuar</button></div>`); $('#next').onclick = () => { save(); next(); }; $('#rev2').onclick = () => { const v = ta.value; S.texts[U.id] = v; writing(sc, go); $('#rev').click(); }; } };
    if (A.AI) { try { const v = await A.AI.json(`You are a kind English teacher. A Colombian teenager at CEFR ${U.level} wrote this for the task "${X.task}": ${JSON.stringify(text)}\nReply as JSON only: {"praise_es": string, "fixes": [{"said": string, "better": string, "why_es": string}]} with at most 3 important fixes. Spanish, max 25 words each.`, {modelTier: 'quick', cache: false}); if ($('#wai') && v && Array.isArray(v.fixes)) $('#wai').innerHTML = `<p>${esc(v.praise_es || '')}</p>` + v.fixes.slice(0, 3).map(f => `<div class="err"><b lang="en">«${esc(f.said)}»</b><i lang="en">${esc(f.better)}</i> ${esc(f.why_es)}</div>`).join(''); } catch(e) {} }
  };
}

/* ---------- Misión: conversación con un personaje ---------- */
const sim = (a, b) => { const A1 = new Set(toks(a)), B1 = new Set(toks(b)); let n = 0; A1.forEach(x => B1.has(x) && n++); return n / Math.max(1, new Set([...A1, ...B1]).size); };
/* El personaje responde: con IA si el visor la ofrece; si no, por reglas transparentes y el detector de errores típicos */
async function samReply(t, said) {
  const best = t.o.find(o => o[1] === 2)[0], who = CAST[cur.who].name;
  if (A.AI) {
    try {
      const v = await A.AI.json(`${cur.persona} You are chatting in English with a Colombian teenager whose level is CEFR ${U.level}. Use vocabulary and grammar suitable for ${U.level}.
You just asked: "${t.s}"
The learner answered (speech-to-text, may lack punctuation): ${JSON.stringify(said)}
Reply as JSON only: {"reply": string, "score": 0|1|2, "corrected": string, "tip_es": string}
- reply: ${who}'s natural answer, max 25 words. If the learner made a grammar error, recast it naturally (repeat their idea correctly) without saying "wrong". Do not ask a new question.
- score: 2 = understandable and accurate, 1 = understandable with errors, 0 = off-topic or not understandable.
- corrected: the learner's sentence corrected (empty string if already correct).
- tip_es: one short tip in Spanish (max 20 words) about the main error, or empty string.`, {modelTier: 'quick', cache: false});
      if (v && typeof v.reply === 'string') return {reply: v.reply.slice(0, 220), score: [0,1,2].includes(v.score) ? v.score : 1, corrected: String(v.corrected || '').slice(0, 200), tip: String(v.tip_es || '').slice(0, 200), ai: true};
    } catch(e) { if (e && e.code === 'not_granted') A.AI = null; }
  }
  if (t.o.some(o => o[1] === 2 && norm(o[0]) === norm(said))) return {reply: t.o.find(o => o[1] === 2)[2], score: 2, corrected: '', tip: ''};
  const bad = t.o.find(o => o[1] < 2 && norm(o[0]) === norm(said)); if (bad) return {reply: bad[2], score: bad[1], corrected: best, tip: ''};
  const errs = errores(said), m = t.o.filter(o => o[1] === 2).map(o => [sim(said, o[0]), o])[0];
  if (errs.length) return {reply: t.g, score: 1, corrected: errs[0].better, tip: errs[0].why + (errs[1] ? ' También: ' + errs[1].better.replace(/[.]+$/, '') + '. ' + errs[1].why : '')};
  if (m[0] >= 0.5) return {reply: m[1][2], score: 2, corrected: '', tip: ''};
  const hit = toks(said).length >= 3 && (cur.re ? new RegExp(cur.re, 'i').test(norm(said)) : true);
  return {reply: t.g, score: hit ? 2 : 1, corrected: hit ? '' : best, tip: hit ? '' : cur.tip};
}
function drawChat() {
  const sc = $('#screen'), t = cur.turns[chat.k], P = CAST[cur.who];
  sc.innerHTML = `<div class="mission">${cara(cur.who, 'xl')}<div><b>Tu misión:</b> ${esc(cur.goal)} ${A.D ? 'Toca el micrófono y responde en voz alta.' : 'Escribe tu respuesta o elige una sugerencia.'}</div></div><div class="hist">${chat.log.map((l, k) => bubble(l, k, l[0] === 'Y' ? 'r' : '', `<p lang="en">${esc(l[1])}</p>${l[2] ? `<small>${esc(l[2])}</small>` : ''}`, `data-c="${k}"`)).join('')}${t ? bubble([cur.who], 'x', '', `<p lang="en">${esc(t.s)}</p>`, 'id="sp"') : ''}</div>${t?`<div class="say"><label for="said" class="kicker" style="display:block;margin-top:16px">Tu respuesta</label><div class="row"><input type="text" id="said" lang="en" autocomplete="off" autocorrect="off" enterkeyhint="send" placeholder="${A.D?'Habla o escribe en inglés':'Escribe en inglés'}">${A.D?`<button class="mic" id="mic" aria-label="Hablar" aria-pressed="false">${ICON.mic}</button>`:''}</div><p class="hint" id="hint" role="status"></p><details class="sug" ${U.level === 'A1' ? 'open' : ''}><summary>Ver respuestas posibles (una es la mejor)</summary><div class="opts">${t.o.map((o,k)=>[key(o[0], 's', k), `<button class="opt" lang="en" data-k="${k}">${esc(o[0])}</button>`]).sort((a, b) => a[0] < b[0] ? -1 : 1).map(x => x[1]).join('')}</div></details></div>`:''}`;
  $$('#screen [data-c]').forEach(b => b.onclick = () => { const l = chat.log[+b.dataset.c]; play(l[1], l[0]==='Y'?'N':cur.who, {btn: b}); });
  sc.scrollTop = chat.k ? sc.scrollHeight : 0;
  if (!t) {
    const best = chat.pts >= 5, fixes = chat.fixes.filter(Boolean);
    S.mission = {pts: chat.pts, said: chat.log.filter(l => l[0] === 'Y').map(l => String(l[1]).slice(0, 200)), fixes: chat.fixes.map(f => String(f || '').slice(0, 240))}; NOTAS.mision(U.id, S.mission);
    S.nectar += 10 + chat.pts * 3; if (cur.item) { S.mastery[mk(cur.item)] = Math.min(3,(S.mastery[mk(cur.item)]||0)+(best?1:0)); grade('g:' + mk(cur.item), best); } save(); bar(); bumpNectar(); sfx(best?'win':'ok'); petals(24);
    foot(`<div class="fb ${best?'good':'wrong'}" role="status">${quindi('happy')}<div><b>${best?'¡Misión cumplida!':'Misión cumplida, con detalles'}</b>${fixes.length ? 'Para la próxima: ' + fixes.map(f => '<i>' + esc(f) + '</i>').join(' / ') : esc(P.name) + ' entendió tu mensaje y no encontré errores típicos.'}</div></div><button class="btn w" id="next">Continuar</button>`, best?'good':'');
    $('#next').onclick = next; return;
  }
  $('#sp').onclick = () => play(t.s, cur.who, {btn: $('#sp')});
  const inp = $('#said');
  const send = async (text, scored) => {
    text = text.trim(); if (!text || chat.busy) return;
    const mine = chat; chat.busy = true; stopAudio(); if (A.D) { try { await A.D.stop(); } catch(e) {} }
    foot(`<p style="margin:0;text-align:center;font-weight:700">${esc(P.name)} está pensando…</p>`);
    const r = scored ? {reply: scored[2], score: scored[1], corrected: scored[1] === 2 ? '' : t.o.find(o => o[1] === 2)[0], tip: ''} : await samReply(t, text);
    if (chat !== mine || cur.t !== 'chat' || S.view !== 'lesson') return;
    chat.pts += r.score; chat.fixes.push(r.corrected ? r.corrected + (r.tip ? ' (' + r.tip + ')' : '') : '');
    chat.log.push(['Y', text, r.corrected ? 'Mejor: ' + r.corrected + (r.tip ? '. ' + r.tip : '') : ''], [cur.who, r.reply]); chat.k++; chat.busy = false;
    sfx(r.score === 2 ? 'ok' : 'tap'); drawChat();
    const L = chat.log.length, sb = document.querySelector(`[data-c="${L-1}"]`);
    play(r.reply, cur.who, {btn: sb, onend: () => { if (chat === mine && cur.t === 'chat' && chat.k < cur.turns.length) play(cur.turns[chat.k].s, cur.who, {btn: $('#sp')}); }});
  };
  foot(`<button class="btn w" id="send" disabled>Enviar</button>`);
  const sendBtn = $('#send');
  inp.oninput = () => { sendBtn.disabled = !inp.value.trim(); };
  inp.onkeydown = e => { if (e.key === 'Enter') send(inp.value); };
  sendBtn.onclick = () => send(inp.value);
  $$('#screen .sug .opt').forEach(b => b.onclick = () => { const o = t.o[+b.dataset.k]; send(o[0], o); });
  const mic = $('#mic');
  if (mic && A.D) {
    let base = '';
    const setOn = on => { mic.classList.toggle('on', on); mic.setAttribute('aria-pressed', on); $('#hint').textContent = on ? 'Te escucho… toca otra vez para terminar.' : ''; };
    try { A.D.onPartial(({text}) => { if (cur.t === 'chat' && $('#said')) { $('#said').value = (base + ' ' + text).trim(); sendBtn.disabled = false; } }); A.D.onFinal(({text}) => { if ($('#said')) { base = (base + ' ' + text).trim(); $('#said').value = base; sendBtn.disabled = !base; } }); A.D.onState(({state, reason}) => { if ($('#mic')) setOn(state === 'listening'); const hn = $('#hint'); if (reason === 'not_granted') { A.D = null; if ($('#mic')) $('#mic').remove(); if (hn) hn.textContent = 'Sin permiso de micrófono: escribe tu respuesta. Puedes darlo en los ajustes del navegador.'; } else if (reason && hn) hn.textContent = reason === 'no-speech' ? 'No te escuché. Toca el micrófono y habla cerca del celular.' : reason === 'network' ? 'El micrófono necesita internet en este celular. Escribe tu respuesta.' : 'El micrófono se detuvo. Inténtalo otra vez o escribe.'; }); } catch(e) {}
    mic.onclick = () => {
      if (!A.D) return; if (mic.classList.contains('on')) { A.D.stop().catch(() => {}); return; }
      base = inp.value.trim();
      if (A.T) { try { A.T.stop(); } catch(e) {} }
      const p = A.D.start();
      setOn(true);
      if (p && p.catch) p.catch(e => { setOn(false); $('#hint').textContent = e && e.code === 'not_granted' ? 'Sin permiso de micrófono: escribe tu respuesta.' : 'No se pudo activar el micrófono. Inténtalo otra vez o escribe.'; if (e && e.code === 'not_granted') { A.D = null; mic.remove(); } });
    };
  }
}

/* ---------- Avanzar y cerrar ---------- */
/* Lo que invita a volver: porqué, plan, enigmas, juegos, cápsula de voz y predicciones */
const NOTAS = window.REGISTRO({S, $, $$, esc, sfx, petals, toast, sheet, closeSheets, UNITS, toastT: t => toastT(t), rid: () => rid(), fmtDate: d => fmtDate(d), inviteCard: () => inviteCard(), wireConnect: () => wireConnect(), instalable: () => IOS && canInstall(), render: () => render()});
const ANI = window.ANIMO({S, $, $$, esc, play, playBtn, sfx, petals, toast, sheet, closeSheets, save, home: () => home(), side, foot, bar, UNITS, LIB, SHELF, LEVELS, ICON, dn, stopAll, levelOf, startLib, verEscena: (u, o) => verEscena(u, o), quindi, appLink: () => appLink(), shareText: t => shareText(t), A, tickStreak, batches, puedeCompartir: !INCLAUDE});
function next() { stopAll(); S.i++; if (S.i >= S.queue.length) { isTest() ? finishTest() : S.mode === 'riego' ? finishReview() : S.mode === 'lib' ? finishLib() : finish(); return; } keepRun(); save(); render(); }
const accOf = f => { const v = Object.values(f); return v.length ? Math.round(v.filter(Boolean).length / v.length * 100) : 100; };
const done = (html, ft, cls) => { S.view = 'done'; S.juego = 0; bar(); $('#screen').scrollTop = 0; $('#screen').innerHTML = '<div class="cierre">' + html + (S.top > 3 ? `<button class="tonada" id="tonada">${ICON.play}<span><b>Oír mi melodía</b><small>${S.top} aciertos seguidos, ${S.top} notas${S.top > (S.mel || 0) && S.mel ? '. Es la más larga hasta hoy' : ''}</small></span></button>` : '') + anuncio() + ANI.pausa() + '</div>'; if (S.top > (S.mel || 0)) { S.mel = S.top; save(); } foot(ft, cls || ''); if ($('#tonada')) { const n = S.top; $('#tonada').onclick = () => melodia(n); } };
const premio = (a, title, extra) => `<div class="premio gana">${bird(a, {label: a.es})}<h2>${title}</h2><p><b>${esc(a.es)}</b>, <span lang="en">${esc(a.name)}</span></p>${extra || ''}</div>`;
const SHAREB = `<button class="btn alt w" id="share" style="margin:2px 0 14px">${ICON.share} Compartir mi ave</button>`;
function finish() {
  const acc = accOf(S.first), mins = Math.max(1, Math.round((Date.now() - (S.t0 || Date.now())) / 60000)), id = U.id, L = levelOf(U.level);
  const p = S.part[id] = S.part[id] || {done: [0, 0, 0], first: {}, ok: 0, n: 0, mins: 0};
  if (!Array.isArray(p.done)) p.done = [0, 0, 0];
  p.done[S.fl] = 1; p.mins += mins;
  LESSON.forEach((x, k) => { if (k in S.first && !x.warm) { p.n++; if (S.first[k]) p.ok++; if (x.pid != null && x.item) p.first[x.pid] = S.first[k]; } });
  if (S.mission) p.mission = S.mission; if (S.canDo.length) p.cando = S.canDo;
  const wasDone = unitDone(id), full = p.done.every(Boolean); NOTAS.vuelo(id, S.fl, acc);
  tickStreak(); S.run = null; sfx('win'); petals(30);
  const stats = `<div class="stats"><div><b>${acc}%</b>al primer intento</div><div><b>${mins}</b>${mins === 1 ? 'minuto' : 'minutos'}</div><div><b>${ANI.hechos()}/${ANI.plan().d}</b>días de tu semana</div></div>`;
  side(6, ['Cierre', 'Un vuelo corto con meta clara favorece sesiones frecuentes, que rinden más que una larga. Si aciertas entre 70 y 90 % al primer intento, el nivel te está exigiendo en su punto: más bajo pide repasar, más alto pide avanzar. Es una orientación práctica, no una ley.']);
  if (!full) {
    save(); const n = nextFlight(id);
    done(`<div class="premio">${bird(aveOf(id), {locked: true})}<h2>Vuelo ${S.fl + 1} cumplido</h2><p>${esc(aveOf(id).es)} se acerca: ${p.done.filter(x => !x).length === 1 ? 'falta un vuelo' : 'faltan dos vuelos'}.</p></div>${stats}<div class="card"><h3>Sigue: ${VUELOS[n][0]}</h3><p>${VUELOS[n][1]}. También puedes parar aquí y volver mañana: descansar entre vuelos ayuda a recordar.</p></div>${NOTAS.cierre(acc)}`,
      `<div class="row"><button class="btn alt" id="home">Parar aquí</button><button class="btn" id="goon">Vuelo ${n + 1}</button></div>`);
    $('#home').onclick = () => { S.view = 'home'; render(); }; $('#goon').onclick = () => start(id, n); return;
  }
  const uacc = p.n ? Math.round(p.ok / p.n * 100) : 100, prev = S.units[id] || {};
  S.units[id] = {done: true, best: Math.max(prev.best || 0, uacc), n: (prev.n || 0) + 1}; save();
  const a = aveOf(id), nx = L.units[U.n] || null;
  const rec = {at: Date.now(), u: id, mins: p.mins, acc: uacc, first: Object.assign({}, p.first), cando: p.cando || [], mission: p.mission || null};
  done(`${premio(a, wasDone ? 'Unidad repasada' : 'Llegó un ave nueva')}<div class="card"><p lang="en"><b>${esc(a.en)}</b></p><p>${esc(a.tr)}</p></div>${INCLAUDE ? '' : SHAREB}${stats}
  <div class="card tip"><h3>Ahora puedes</h3><p>${fmt(U.done)}</p></div><p>${nx ? `Se abrió la unidad ${L.id}.${nx.n}: <b>${esc(nx.title)}</b>.` : `Terminaste las unidades de ${L.id}. Sigue el <b>reto de nivel</b>, tipo ${esc(L.exam)}.`}</p>${ANI.intriga(nx)}${NOTAS.cierre(acc)}<p class="hint" id="sync" role="status"></p>`,
    `<div class="row"><button class="btn alt" id="home">Inicio</button><button class="btn" id="goon">${nx ? 'Seguir' : 'Reto'}</button></div>`);
  $('#home').onclick = () => { S.view='home'; render(); };
  $('#goon').onclick = () => nx ? start(nx.id) : startTest('test', L.id);
  if (nx) ANI.conecta(nx);
  sendRec(rec);
  const u0 = U;
  if ($('#share')) $('#share').onclick = () => shareBird(a, `Unidad ${L.id}.${u0.n}: ${u0.title}`, `${uacc} % al primer intento`, `Saray, inglés ${L.id}. Unidad ${L.id}.${u0.n} ${u0.title}\n${CLOUD.me ? CLOUD.me.alias + ', ' + CLOUD.me.course + '\n' : ''}Aciertos al primer intento: ${uacc} %\nMisión con ${CAST[u0.mission.who].name}: ${(p.mission || {}).pts ?? 0}/6\nCan Do: ${(p.cando || []).length}/${u0.cando.length}\nMinutos: ${p.mins}`);
}
function finishReview() {
  tickStreak(); save(); sfx('win'); petals(24);
  const acc = accOf(S.first), left = due().length;
  side(4, NOTES.review);
  done(`<div class="premio">${quindi('happy').replace('class="qd', 'style="width:190px;margin:0 auto" class="qd')}<h2>Jardín regado</h2><p>${acc} % al primer intento. ${left ? `Quedan ${left} tarjetas para hoy.` : 'No queda nada pendiente por hoy.'}</p></div><h3>Lo que regaste</h3><div class="garden" style="margin-top:10px">${LESSON.map(x => { const c = S.cards[x.card], [t, uid, it] = x.card.split(/[:.]/), d = c[1] - dn(); return `<div class="flower">${flower(cardLv(c))}${esc(t === 'w' ? UL(uid).x.words[+it][0] : UL(uid).items[it])}<span>${d <= 1 ? 'mañana' : `en ${d} días`}</span></div>`; }).join('')}</div>`,
    `<div class="row"><button class="btn alt" id="home">Inicio</button>${left ? '<button class="btn" id="goon">Regar más</button>' : ''}</div>`);
  $('#home').onclick = () => { S.mode = ''; S.view = 'home'; render(); }; if ($('#goon')) $('#goon').onclick = startReview;
}
/* Cierre de una sesión de la Biblioteca */
function finishLib() {
  const acc = accOf(S.first), u = U, part = S.lpart || 0, k = u.kind === 'v' ? batches(u).length : 1, p = S.lib[u.id] = S.lib[u.id] || {done: Array(k).fill(0), best: 0};
  while (p.done.length < k) p.done.push(0);
  p.done[part] = 1; p.best = Math.max(p.best || 0, acc); tickStreak(); save(); sfx('win'); petals(24);
  const nxt = p.done.findIndex(x => !x), ws = u.kind === 'v' ? batches(u)[part] : null;
  side(6, NOTES[u.kind === 'v' ? 'vocab' : u.kind === 'g' ? 'grammar' : 'read']);
  done(`<div class="premio">${quindi('happy').replace('class="qd', 'style="width:190px;margin:0 auto" class="qd')}<h2>${u.kind === 'l' ? 'Lectura terminada' : u.kind === 'g' ? 'Regla practicada' : 'Palabras sembradas'}</h2><p>${acc} % al primer intento.</p></div>${ws ? `<div class="card"><p>${ws[1] - ws[0]} palabras nuevas pasaron al Riego. Volverán mañana.</p></div><div class="pal">${u.x.words.slice(...ws).map((w, i) => wordRow(w, i + ws[0])).join('')}</div>` : u.kind === 'g' ? '<div class="card"><p>Esta estructura también entró al Riego: la app te la preguntará cuando empiece a olvidarse.</p></div>' : ''}`,
    `<div class="row"><button class="btn alt" id="home">Biblioteca</button>${nxt >= 0 ? `<button class="btn" id="goon">Tanda ${nxt + 1} de ${k}</button>` : ''}</div>`);
  if (ws) wireWords($('#screen'), u);
  $('#home').onclick = () => { S.mode = ''; S.view = 'biblio'; render(); }; if ($('#goon')) $('#goon').onclick = () => startLib(u.id, nxt);
}
function sendRec(rec) {
  if ((CLOUD.db || CLOUD.sheet) && CLOUD.me && !CLOUD.owner) { const s = $('#sync'); if (s) s.textContent = 'Enviando tu progreso al profesor…'; saveProgress(rec).then(r => { const e = $('#sync'); if (e) e.textContent = r === 'ok' ? 'Progreso enviado a tu profesor ✓' : r === 'queued' ? 'Sin internet: tu progreso se enviará solo cuando vuelvas a tener conexión.' : 'No se pudo enviar tu progreso. Avísale a tu profesor.'; }); }
}
/* Resultado de la prueba de ubicación: se aprueba un nivel con 3 de 4 aciertos; se empieza en el siguiente */
function placeResult() {
  const by = {};
  LESSON.forEach((x, k) => { by[x.lv] = by[x.lv] || [0, 0, 0]; by[x.lv][1]++; if (k in S.first) by[x.lv][2]++; if (S.first[k]) by[x.lv][0]++; });
  let last = -1;
  for (let i = 0; i < LEVELS.length; i++) { const b = by[LEVELS[i].id]; if (b && b[0] / b[1] >= 0.75) last = i; else break; }
  return {by, start: LEVELS[Math.min(last + 1, LEVELS.length - 1)], passed: last >= 0 ? LEVELS[last] : null};
}
const barRow = (name, sub, p, txt) => `<div class="hrow"><span><b>${name}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><div class="hbar"><i style="width:${p}%;background:${p >= 75 ? 'var(--verde)' : p >= 50 ? 'var(--sol2)' : 'var(--mal)'}"></i></div><b>${txt}</b></div>`;
/* Revisión al final: cada pregunta fallada con la respuesta dada, la correcta y el porqué */
const review = () => { const miss = LESSON.map((x, k) => [x, k]).filter(([x, k]) => S.first[k] === false); return miss.length ? `<h3 style="margin-top:16px">Para aprender de lo que falló</h3><ul class="miss">${miss.map(([x, k]) => `<li><span class="kicker">${esc(x.kick)}</span><br>${x.q || x.text ? `<span lang="en">${fmt(String(x.q || x.text).replace('___', '…'))}</span><br>` : ''}<b class="model" lang="en">${esc(x.o ? x.o[x.a] : x.t === 'kwt' ? x.m : x.acc[0])}</b>${(S.said || {})[k] ? `Respondiste: <i lang="en">${esc(S.said[k].replace(/[.]+$/, ''))}</i>. ` : ''}${fmt(x.ex || '')}</li>`).join('')}</ul>` : ''; };
function finishTest() {
  stopAll();
  const acc = accOf(S.first), mins = Math.max(1, Math.round((Date.now() - (S.t0 || Date.now())) / 60000));
  tickStreak(); sfx('win'); petals(30);
  if (S.mode === 'place') {
    const r = placeResult();
    S.placed = r.start.id; S.lvl = r.start.id; U.level = r.start.id; save();
    side(6, ['Ubicación', 'La prueba sube de nivel cada cuatro preguntas y se detiene cuando un nivel ya no se puede aprobar. Se da por superado con tres aciertos de cuatro; la sugerencia es empezar en el siguiente. Es una orientación, no un examen oficial.']);
    done(`<div class="premio">${quindi('happy').replace('class="qd', 'style="width:190px;margin:0 auto" class="qd')}<h2>Empieza en ${r.start.id}</h2><p>${esc(r.start.name)}. ${r.passed ? `Dominas lo esencial hasta ${r.passed.id}.` : 'Desde aquí tendrás una base firme.'}</p></div>
    <div class="bars">${LEVELS.map(l => { const b = r.by[l.id]; return b[2] ? barRow(l.id, l.name, Math.round(b[0] / b[1] * 100), `${b[0]}/${b[1]}`) : ''; }).join('')}</div><p class="small">Los niveles anteriores quedan abiertos para repasar y puedes cambiar de puerta cuando quieras.</p><p class="hint" id="sync" role="status"></p>`, `<button class="btn w" id="home">Ir al nivel ${r.start.id}</button>`);
    $('#home').onclick = () => { S.mode = ''; S.view = 'home'; render(); };
    NOTAS.prueba('ubicacion', acc, 'Ubicación: empieza en ' + r.start.id);
    sendRec({at: Date.now(), u: 'place', kind: 'place', mins, acc, lv: r.start.id, first: {}, cando: [], mission: null});
    return;
  }
  if (S.mode === 'saber') {
    const parts = {}; LESSON.forEach((x, k) => { const b = parts[x.part] = parts[x.part] || [0, 0, x.kick.replace(/^Parte \d: /, '')]; b[1]++; if (S.first[k]) b[0]++; });
    S.saber = {best: Math.max((S.saber || {}).best || 0, acc), at: dn()}; save(); NOTAS.prueba('saber', acc, 'Simulacro tipo Saber 11'); side(6, NOTES.saber);
    const weak = Object.keys(parts).sort((a, b) => parts[a][0] / parts[a][1] - parts[b][0] / parts[b][1])[0];
    done(`<div class="premio">${quindi('happy').replace('class="qd', 'style="width:190px;margin:0 auto" class="qd')}<h2>${acc} % de aciertos</h2><p>Simulacro terminado en ${mins} ${mins === 1 ? 'minuto' : 'minutos'}.</p></div><div class="bars">${Object.keys(parts).map(k => barRow('Parte ' + k, '', Math.round(parts[k][0] / parts[k][1] * 100), `${parts[k][0]}/${parts[k][1]}`)).join('')}</div><div class="card tip" style="margin-top:14px"><p>${acc === 100 ? 'Todo correcto.' : `Refuerza primero la parte ${weak}: ${esc(parts[weak][2])}.`} El examen real asigna puntajes con otro método, así que este porcentaje no se puede convertir en puntaje oficial.</p></div>${review()}`,
      `<div class="row">${INCLAUDE ? '' : '<button class="btn alt" id="share">Compartir</button>'}<button class="btn" id="home">Inicio</button></div>`);
    $('#home').onclick = () => { S.mode = ''; S.view = 'home'; render(); };
    if ($('#share')) $('#share').onclick = () => shareText(`Saray, simulacro de inglés Saber 11: ${acc} % de aciertos en ${mins} min.\n${Object.keys(parts).map(k => `Parte ${k}: ${parts[k][0]}/${parts[k][1]}`).join('\n')}`);
    return;
  }
  const L = levelOf(S.tlvl), prev = S.badges[L.id], a = aveOf('test-' + L.id);
  S.badges[L.id] = Math.max(prev || 0, acc); save(); NOTAS.prueba('examen', acc, 'Reto de nivel ' + L.id);
  const ok = acc >= 70, nxL = LEVELS[LEVELS.indexOf(L) + 1];
  side(6, ['Cierre del reto', 'La insignia pide 70 % de aciertos: una meta de Saray, no el punto de corte de un examen oficial. Las preguntas cambian en cada intento, así que repetir mide aprendizaje y no memoria.']);
  done(`${ok ? premio(a, `Insignia ${L.id} ganada`) + `<div class="card"><p lang="en"><b>${esc(a.en)}</b></p><p>${esc(a.tr)}</p></div>${INCLAUDE ? '' : SHAREB}` : `<div class="premio">${bird(a, {locked: true})}<h2>${acc} %: aún no</h2><p>La insignia ${L.id} llega con 70 %. Mira qué falló y vuelve: las preguntas cambian.</p></div>`}
  <div class="stats"><div><b>${acc}%</b>aciertos</div><div><b>${Math.max(prev || 0, acc)}%</b>tu mejor</div><div><b>${mins}</b>${mins === 1 ? 'minuto' : 'minutos'}</div></div>${review()}<p class="hint" id="sync" role="status"></p>`,
    `<div class="row"><button class="btn alt" id="home">Inicio</button><button class="btn" id="goon">${ok && nxL ? `Ir a ${nxL.id}` : 'Otra vez'}</button></div>`);
  $('#home').onclick = () => { S.mode = ''; S.view = 'home'; render(); };
  $('#goon').onclick = () => { if (ok && nxL) { S.mode = ''; S.lvl = nxL.id; save(); S.view = 'home'; render(); } else startTest('test', L.id); };
  if ($('#share')) $('#share').onclick = () => shareBird(a, `Insignia ${L.id}`, `${acc} % en el reto de nivel`, `Saray: gané la insignia ${L.id} de inglés con ${acc} %.`);
  const first = {}; LESSON.forEach((x, k) => first[x.pid] = !!S.first[k]);
  sendRec({at: Date.now(), u: 'test-' + L.id, kind: 'test', mins, acc, first, cando: [], mission: null});
}

/* ---------- Riego, cuaderno y álbum ---------- */
const cab = (k, t, p, arte) => `<header class="cab c-${k}"><div><h2>${t}</h2><p>${p}</p></div><div class="arte" aria-hidden="true">${arte}</div></header>`;
function riego() {
  side(4, NOTES.review);
  const d = due(), t = dn(), ids = Object.keys(S.cards), dow = (new Date().getDay() + 6) % 7;
  const semana = `<div class="semana" aria-label="Días practicados esta semana">${['L','M','M','J','V','S','D'].map((x, i) => `<div><i class="${S.days[t - dow + i] ? 'y' : ''} ${i === dow ? 'h' : ''}"></i>${x}</div>`).join('')}</div>`;
  const by = {}; ids.forEach(c => { const [k, uid, it] = c.split(/[:.]/); if (UL(uid) && (k !== 'w' || UL(uid).x.words[+it])) (by[uid] = by[uid] || []).push([k === 'w' ? UL(uid).x.words[+it][0] : UL(uid).items[it], S.cards[c], k]); });
  const soon = ids.filter(c => S.cards[c][1] === t + 1).length;
  $('#screen').innerHTML = !ids.length ? `<div class="premio">${quindi().replace('class="qd', 'style="width:190px;margin:0 auto" class="qd')}<h2>Tu jardín está por nacer</h2><p>Cada palabra y cada estructura que aprendas será una flor. Aquí las regarás para no olvidarlas.</p></div>${semana}`
    : `${cab('riego', d.length ? `${d.length} ${d.length === 1 ? 'flor necesita' : 'flores necesitan'} agua` : 'Jardín al día', d.length ? `Unos ${Math.max(1, Math.round(Math.min(d.length, 12) / 4))} minutos por tanda.` : soon ? `Mañana vuelven ${soon}.` : 'Tu memoria está al día.', flower(3) + flower(2) + flower(3))}${semana}${d.length ? '' : '<p>Repasar antes de tiempo ayuda poco. Mejor avanza en el Camino o lee tu Cuaderno.</p>'}
    ${Object.keys(by).map(uid => `<details class="cua" ${by[uid].some(x => dry(x[1])) || Object.keys(by).length === 1 ? 'open' : ''}><summary>${UNITS[uid] ? `${UNITS[uid].level}.${UNITS[uid].n}` : LIB[uid].level} ${esc(UL(uid).title)}</summary><div class="garden">${by[uid].map(([n, c]) => `<div class="flower ${dry(c) ? 'seca' : ''}">${flower(cardLv(c))}${esc(n)}<span>${c[1] <= t ? 'hoy' : c[1] === t + 1 ? 'mañana' : `en ${c[1] - t} días`}</span></div>`).join('')}</div></details>`).join('')}`;
  foot(ids.length && d.length ? `<button class="btn w" id="go">Regar ${Math.min(12, d.length)} ${d.length === 1 ? 'flor' : 'flores'}</button>` : `<button class="btn w" id="go">Ir al Camino</button>`);
  $('#go').onclick = () => ids.length && d.length ? startReview() : (S.view = 'home', render());
}
/* ---------- Biblioteca: cine, lecturas, palabras por temas y gramática ---------- */
const libPct = u => { const p = S.lib[u.id], k = u.kind === 'v' ? batches(u).length : 1; return p ? p.done.filter(Boolean).length / k : 0; };
const plano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function biblio() {
  const L = levelOf(S.lvl) || levelOf(nextUnit().level), sec = S.bsec || 'cine', SEC = [['cine', 'Cine'], ['l', 'Lecturas'], ['v', 'Palabras'], ['g', 'Gramática']];
  side(0, sec === 'v' ? NOTES.vocab : sec === 'g' ? NOTES.grammar : sec === 'l' ? NOTES.read : ['Cine en 3D', 'Ver la situación mientras se escucha da pistas de contexto, gesto y lugar que sostienen la comprensión. Empieza sin subtítulos, sigue en inglés y deja el español para el final.']);
  const list = SHELF[sec] ? SHELF[sec].filter(u => u.level === L.id) : [], nW = SHELF.v.reduce((n, u) => n + u.x.words.length, 0);
  const row = u => { const p = libPct(u), k = u.kind === 'v' ? batches(u).length : 1; return `<button class="libro ${p === 1 ? 'ok' : ''}" data-b="${u.id}"><span class="lomo k${u.n % 5}" aria-hidden="true">${p === 1 ? '✓' : u.n}</span><span><b ${u.kind === 'l' ? 'lang="en"' : ''}>${esc(u.title)}</b><small>${u.kind === 'v' ? `${u.x.words.length} palabras en ${k} ${k === 1 ? 'tanda' : 'tandas'}${p && p < 1 ? `, vas ${Math.round(p * k)} de ${k}` : ''}` : u.kind === 'l' ? `${esc(u.genre)}, ${u.words} palabras` : esc(u.grammar.q)}</small></span><span aria-hidden="true">›</span></button>`; };
  const cine = () => `<p>Los episodios de la historia, actuados en 3D. Puedes ver uno sin subtítulos, con inglés o con español.</p><div class="cartelera">${L.units.map(u => { const a = CAST[u.story[0][0]].color; return `<button class="cartel" data-c="${u.id}" style="--c:${a}"><span class="foto">${window.PORTADA ? PORTADA(u) : ''}<i>${ICON.film}</i></span><b lang="en">${esc(u.ep)}</b><small>${u.level}.${u.n}, ${esc(u.scene.replace(/^.*? · /, ''))}</small></button>`; }).join('')}</div>`;
  $('#screen').innerHTML = `${cab('biblio', 'Biblioteca', 'Cine, lecturas, palabras y gramática de tu nivel.', [34, 48, 40, 54, 44].map((h, i) => `<i class="k${i}" style="height:${h}px"></i>`).join(''))}<div class="seg" style="grid-template-columns:repeat(5,1fr)">${LEVELS.map(l => `<button data-l="${l.id}" aria-pressed="${l === L}">${l.id}</button>`).join('')}</div><div class="seg sec" style="grid-template-columns:repeat(4,1fr)">${SEC.map(([k, n]) => `<button data-s="${k}" aria-pressed="${k === sec}">${n}</button>`).join('')}</div>
  ${sec === 'cine' ? cine() : `${sec === 'v' ? `<label class="busca"><span class="kicker">Busca entre ${(nW + 250).toLocaleString('es-CO')} palabras, en inglés o en español</span><input type="search" id="bq" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ejemplo: bridge o puente"></label><div id="br" aria-live="polite"></div>` : `<p>${sec === 'l' ? 'Textos completos para escuchar, leer y conversar. Todos son originales.' : 'Estructuras que completan las de las unidades, contrastadas con el español.'}</p>`}<div class="estante" id="bl">${list.map(row).join('')}</div>`}`;
  const again = () => { save(); bar(); biblio(); };
  $$('#screen [data-l]').forEach(b => b.onclick = () => { sfx('tap'); S.lvl = b.dataset.l; again(); });
  $$('#screen [data-s]').forEach(b => b.onclick = () => { sfx('tap'); S.bsec = b.dataset.s; again(); });
  $$('#screen [data-b]').forEach(b => b.onclick = () => { const u = LIB[b.dataset.b]; if (u.kind === 'v' && batches(u).length > 1) return deckSheet(u); startLib(u.id, 0); });
  $$('#screen [data-c]').forEach(b => b.onclick = () => verEscena(UNITS[b.dataset.c]));
  const q = $('#bq');
  if (q) q.oninput = () => {
    const t = plano(q.value.trim()), out = []; $('#bl').hidden = t.length > 1; if (t.length < 2) { $('#br').innerHTML = ''; return; }
    [...Object.values(UNITS), ...SHELF.v].forEach(u => u.x && u.x.words.forEach((w, k) => { const en = plano(w[0]), es = plano(w[1]), r = en === t || es.split(/[,;(] ?/).some(x => x.trim() === t) ? 0 : en.startsWith(t) || es.startsWith(t) ? 1 : (' ' + en + ' ' + es).includes(' ' + t) ? 2 : 9; if (r < 9 && !out.some(o => o[1][0].toLowerCase() === w[0].toLowerCase())) out.push([r, w, u, k]); }));
    out.sort((a, b) => a[0] - b[0]); const top = out.slice(0, 12);
    $('#br').innerHTML = top.length ? `<div class="pal">${top.map(([, w], i) => wordRow(w, i)).join('')}</div>` : '<p>No está en Saray todavía. Prueba con otra forma de la palabra.</p>';
    wireWords($('#br'), {x: {words: top.map(o => o[1])}});
  };
  foot('');
}
function deckSheet(u) {
  sfx('tap'); const p = S.lib[u.id] || {done: []}, B = batches(u), now = B.findIndex((b, k) => !p.done[k]);
  const {d} = sheet(u.title, `<h3>${esc(u.title)}</h3><p class="tip">Cada tanda dura unos cinco minutos. Las palabras pasan luego al Riego.</p>${B.map(([a, b], k) => `<button class="vuelo ${p.done[k] ? 'y' : ''} ${k === now ? 'now' : ''}" data-p="${k}"><span class="k">${p.done[k] ? '✓' : k + 1}</span><span><b>Tanda ${k + 1}</b><small lang="en">${u.x.words.slice(a, a + 4).map(w => esc(w[0])).join(', ')}…</small></span><span aria-hidden="true">›</span></button>`).join('')}<div class="row"><button class="btn alt" data-close>Cerrar</button></div>`);
  d.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { closeSheets(); startLib(u.id, +b.dataset.p); });
}
/* El cine 3D se carga solo cuando se usa: pesa más que el resto de la app */
let CINE = null;
function verEscena(u, opt) {
  sfx('tap'); stopAll(); toast('Preparando la escena…');
  CINE = CINE || import('./cine/cine.js');
  prefetch(u.story.map(l => ({file: 'audio/' + key(l[1], l[0], 1) + '.mp3'})));
  return CINE.then(m => m.abrir(u, Object.assign({cast: CAST, play, stop: stopAudio, voz: () => A.el.paused ? null : A.el.duration > 0 ? A.el.currentTime / Math.max(.3, A.el.duration - .35) : 0, quiet: matchMedia('(prefers-reduced-motion: reduce)').matches}, opt))).catch(e => { CINE = null; console.error(e); toast('Este equipo no pudo abrir la escena en 3D. El episodio sigue disponible en texto y voz.'); });
}
function cuaderno() {
  side(1, ['Cuaderno', 'Reglas, palabras, pronunciación y tus textos, siempre a la mano. Volver a consultar es parte de aprender; esconder la regla no enseña.']);
  const L = levelOf(S.openU ? UNITS[S.openU].level : S.lvl) || levelOf(nextUnit().level);
  $('#screen').innerHTML = `${cab('cuaderno', 'Cuaderno', 'Reglas, palabras y tus textos, siempre a la mano.', '<svg viewBox="0 0 90 70"><g transform="rotate(-9 45 35)"><rect x="18" y="10" width="46" height="52" rx="5" fill="#fff"/><path d="M27 10v52" stroke="#ff8ab8" stroke-width="2.500"/><path d="M33 24h24M33 34h24M33 44h15" stroke="#8d80c9" stroke-width="3" stroke-linecap="round"/></g><path d="M52 58 78 20l8 6-26 38-10 3z" fill="#6b4bd6"/><path d="m52 58 8 6-10 3z" fill="#231a4f"/></svg>')}<div class="seg" style="grid-template-columns:repeat(5,1fr)">${LEVELS.map(l => `<button data-l="${l.id}" aria-pressed="${l === L}">${l.id}</button>`).join('')}</div>${L.units.map(u => `<details class="cua" data-u="${u.id}" ${S.openU === u.id ? 'open' : ''}><summary>${u.n}. ${esc(u.title)}<br><small style="font-family:Atkinson;font-weight:400;color:var(--soft)">${esc(u.sub)}</small></summary><div></div></details>`).join('')}<details class="cua"><summary>Errores típicos de quien habla español</summary><div>${window.CEIBA.ERRORES.slice(0, 40).map(e => e[2]).filter((x, i, a) => a.indexOf(x) === i).map(x => `<p>${esc(x)}</p>`).join('')}</div></details>`;
  const fill = d => { const u = UNITS[d.dataset.u], b = d.querySelector('div'); if (!u || b.firstChild) return; const P = u.x.pron; b.innerHTML = cardsHtml(u.grammar) + `<div class="card"><h3>${esc(P.h)}</h3><p>${fmt(P.p)}</p></div><div class="pal">${u.x.words.map(wordRow).join('')}</div>${S.texts[u.id] ? `<div class="card tip" style="margin-top:14px"><h3>Tu texto</h3><p lang="en">${fmt(S.texts[u.id])}</p></div>` : ''}`; wireWords(b, u); };
  $$('details.cua[data-u]').forEach(d => { d.ontoggle = () => d.open && fill(d); if (d.open) { fill(d); setTimeout(() => d.scrollIntoView({block: 'start'}), 60); } });
  S.openU = '';
  $$('#screen [data-l]').forEach(b => b.onclick = () => { S.lvl = b.dataset.l; save(); bar(); cuaderno(); });
  foot('');
}
function album() {
  side(5, ['Álbum de aves', 'Un premio con sentido: treinta aves que se ven en Colombia, el país con más especies de aves registradas. Cada una llega con un dato escrito en el inglés de su nivel, así que el premio también es lectura.']);
  const n = flock().length;
  $('#screen').innerHTML = `${cab('album', n ? `${n} de 30 aves` : 'Álbum de aves', 'Cada unidad completa trae un ave de Colombia; cada insignia, una más grande.', bird(flock().slice(-1)[0] || AVES[0], {locked: !n}))}${LEVELS.map(l => `<h3 class="reg-n" data-lv="${l.id}"><b>${l.id}</b> ${esc(l.name)}</h3><div class="album" data-lv="${l.id}">${AVES.filter(a => a.at.startsWith(l.id.toLowerCase()) || a.at === 'test-' + l.id).map(a => { const ok = won(a.at); return `<button class="${ok ? '' : 'no'}" data-a="${a.id}">${bird(a, {locked: !ok})}${ok ? esc(a.es) : /^test/.test(a.at) ? 'Reto ' + l.id : 'Unidad ' + UNITS[a.at].n}</button>`; }).join('')}</div>`).join('')}`;
  $$('#screen [data-a]').forEach(b => b.onclick = () => birdSheet(AVES.find(a => a.id === b.dataset.a)));
  foot('');
}
function birdSheet(a) {
  const ok = won(a.at);
  const {d} = sheet(ok ? a.es : 'Ave por descubrir', ok ? `<div style="width:220px;max-width:60%;margin:0 auto">${bird(a, {label: a.es})}</div><h3>${esc(a.es)}</h3><p class="tip"><span lang="en">${esc(a.name)}</span>, <i>${esc(a.sci)}</i></p><div class="bub" style="max-width:none;margin-bottom:14px">${playBtn('id="bsay"')}<div><p lang="en">${esc(a.en)}</p><button class="es" id="bes">Español</button><small hidden>${esc(a.tr)}</small></div></div><div class="row">${INCLAUDE ? '' : '<button class="btn alt" id="bsh">Compartir</button>'}<button class="btn" data-close>Cerrar</button></div>`
    : `<div style="width:200px;margin:0 auto">${bird(a, {locked: true})}</div><h3>Aún no la has visto</h3><p class="tip">${/^test/.test(a.at) ? `Llega cuando ganes la insignia ${a.at.slice(5)} con 70 % o más.` : `Llega cuando completes los tres vuelos de la unidad ${UNITS[a.at].level}.${UNITS[a.at].n}, ${esc(UNITS[a.at].title)}.`}</p><div class="row"><button class="btn" data-close>Entendido</button></div>`);
  if (!ok) return;
  d.querySelector('#bsay').onclick = e => { const b = e.currentTarget; play(a.name, 'N', {btn: b, onend: () => setTimeout(() => play(a.en, 'N', {btn: b}), 300)}); };
  d.querySelector('#bes').onclick = e => { e.target.nextElementSibling.hidden = false; e.target.remove(); };
  if (d.querySelector('#bsh')) d.querySelector('#bsh').onclick = () => shareBird(a, a.es, a.name, `${a.es} (${a.name}): ${a.en}`);
}

/* ---------- Compartir: la app, un texto o una tarjeta con tu ave ---------- */
const appLink = () => /^https?:/.test(location.href) && !INCLAUDE ? inviteLink() : 'https://jorgevillanueva-sketch.github.io/ceiba/';
function shareText(text) {
  if (navigator.share) navigator.share({text}).catch(() => {});
  else window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
}
function shareApp() {
  const link = appLink(), msg = 'Aprende inglés con Saray. Es gratis, funciona sin internet y no pide cuenta:';
  const {d} = sheet('Compartir Saray', `<h3>Comparte Saray</h3><p class="tip">Quien escanee este código la abre en su iPhone, Android o computador, sin tienda ni registro.</p><div class="qrmini">${qrSvg(link)}</div><p style="text-align:center;font-weight:700;word-break:break-all;margin:0 0 14px">${esc(link.replace(/^https?:\/\//, '').replace(/\?.*/, ''))}</p><div class="row" style="margin-bottom:10px">${navigator.share ? '<button class="btn" id="sh1">Enviar</button>' : '<button class="btn" id="sh2">Enviar por WhatsApp</button>'}<button class="btn alt" id="sh3">Copiar enlace</button></div><button class="btn alt w" data-close>Cerrar</button>`);
  if (d.querySelector('#sh1')) d.querySelector('#sh1').onclick = () => navigator.share({title: 'Saray, inglés A1 a C1', text: msg, url: link}).catch(() => {});
  if (d.querySelector('#sh2')) d.querySelector('#sh2').onclick = () => window.open('https://wa.me/?text=' + encodeURIComponent(msg + ' ' + link), '_blank', 'noopener');
  d.querySelector('#sh3').onclick = e => { const b = e.currentTarget; const bad = () => { b.textContent = 'Copia el enlace de arriba'; }; try { navigator.clipboard.writeText(link).then(() => { b.textContent = 'Enlace copiado ✓'; }, bad); } catch(err) { bad(); } };
}
/* Tarjeta 1080 x 1350 dibujada en el propio equipo: sin nombre ni datos del estudiante */
async function shareBird(a, title, sub, text) {
  try {
    const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d');
    try { await document.fonts.ready; } catch(e) {}
    g.fillStyle = '#bfe6f7'; g.fillRect(0, 0, 1080, 1350); g.fillStyle = '#ffc83d'; g.beginPath(); g.arc(880, 190, 96, 0, 7); g.fill();
    [['#a9d8b4', 700, 90], ['#6dbd86', 800, 70], ['#2f9159', 900, 40]].forEach(([f, y, h]) => { g.fillStyle = f; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y - h * 2, 700, y + h, 1080, y - h); g.lineTo(1080, 1350); g.lineTo(0, 1350); g.fill(); });
    const svg = bird(a).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="780" height="672" ');
    const im = new Image(); await new Promise((ok, no) => { im.onload = ok; im.onerror = no; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
    g.drawImage(im, 150, 210, 780, 672);
    g.fillStyle = '#ffffff'; g.fillRect(0, 960, 1080, 390); ['#c2185b', '#ffc83d', '#0c7f8c'].forEach((f, i) => { g.fillStyle = f; g.fillRect(0, 960 + i * 12, 1080, 12); });
    const line = (t, y, sz, w, col) => { g.fillStyle = col; let s = sz; do { g.font = `${w} ${s}px Bricolage, sans-serif`; s -= 2; } while (g.measureText(t).width > 960 && s > 24); g.fillText(t, 60, y); };
    line(title, 1090, 74, 800, '#231a4f'); line(`${a.es}, ${a.name}`, 1155, 40, 500, '#585181'); if (sub !== a.name) line(sub, 1210, 40, 500, '#585181');
    line('Saray', 1295, 58, 800, '#c2185b'); g.font = '500 34px Bricolage, sans-serif'; g.fillStyle = '#585181'; g.fillText('Inglés con historias, de A1 a C1', 240, 1291);
    const blob = await new Promise(r => c.toBlob(r, 'image/png')), file = new File([blob], 'saray-' + a.id + '.png', {type: 'image/png'});
    const full = text + '\n' + appLink();
    if (navigator.canShare && navigator.canShare({files: [file]})) { await navigator.share({files: [file], text: full}); return; }
    const url = URL.createObjectURL(blob);
    const {d} = sheet('Tu tarjeta', `<img src="${url}" alt="Tarjeta con ${esc(a.es)}" style="display:block;width:min(260px,70%);margin:0 auto 14px;border-radius:12px"><div class="row"><a class="btn" style="text-decoration:none;text-align:center;display:grid;place-items:center" download="ceiba-${a.id}.png" href="${url}">Guardar imagen</a><button class="btn alt" id="stx">Enviar texto</button></div>`);
    d.querySelector('#stx').onclick = () => shareText(full);
  } catch(e) { if (!e || e.name !== 'AbortError') shareText(text + '\n' + appLink()); }
}
/* ---------- Aula: registro del estudiante, progreso en la nube y panel docente ---------- */
const COURSES0 = (window.CEIBA_CONFIG && Array.isArray(CEIBA_CONFIG.cursos) && CEIBA_CONFIG.cursos.length) ? CEIBA_CONFIG.cursos.map(String) : ['10°A','10°B','10°C','11°A','11°B','11°C'];
const CLOUD = {sheet: '', key: '', tlive: false, db: null, user: null, uid: null, owner: false, me: null, loaded: false, cfg: null, students: [], demo: false, sel: null, filter: '', status: ''};
const fmtDate = t => { try { return new Date(t).toLocaleDateString('es-CO', {day:'numeric', month:'short'}); } catch(e) { return ''; } };
const recU = x => x.u || 'b1u1';
const PRAC = id => { const u = UNITS[id]; if (!u) return null; const seq = window.CEIBA.lesson(u); return {u, seq, idx: seq.map((x,k) => x.item && x.t !== 'chat' ? k : -1).filter(k => k >= 0)}; };
const uLabel = id => id === 'place' ? 'Ubicación' : /^test-/.test(id) ? 'Reto ' + id.slice(5) : UNITS[id] ? UNITS[id].level + '.' + UNITS[id].n : id;
if (window.claude?.use) {
  Promise.all([claude.use('db'), claude.use('user')]).then(async ([db, u]) => {
    if (!db || !u) return;
    CLOUD.db = db; CLOUD.user = u;
    try { CLOUD.owner = !!((await u.isOwner()) || (await u.canEdit())); } catch(e) {}
    try { CLOUD.uid = await u.id(); } catch(e) {}
    try { CLOUD.canWrite = await u.can('data.write'); } catch(e) { CLOUD.canWrite = null; }
    db.doc('config/course').onSnapshot(s => { CLOUD.cfg = s.exists ? Object.assign({}, s.data()) : null; refresh(); }, () => {});
    if (CLOUD.owner) {
      db.collection('progress').onSnapshot(q => { CLOUD.students = q.docs.map(d => Object.assign({}, d.data())).filter(x => x && x.alias); refresh(); }, () => { CLOUD.status = 'No se pudo leer el progreso del curso.'; refresh(); });
    }
    if (CLOUD.uid) {
      const timer = setTimeout(() => { CLOUD.loaded = true; refresh(); }, 10000);
      db.doc('progress/' + CLOUD.uid).get().then(s => { clearTimeout(timer); CLOUD.me = s.exists ? Object.assign({}, s.data()) : null; CLOUD.loaded = true; refresh(); }).catch(() => { clearTimeout(timer); CLOUD.loaded = true; refresh(); });
    }
    refresh();
  }).catch(() => {});
}
function refresh() { const t = $('#tmode'); if (t) t.hidden = !(CLOUD.owner || !INCLAUDE || location.hash === '#docente'); if (S.view === 'home') { bar(); home(); } if (S.view === 'teacher') teacher(); }
/* Sin curso conectado, la nota va al final de la página para no estorbar */
const offNote = () => NOTAS.on || CLOUD.db || CLOUD.sheet ? '' : `<p class="offline">${INCLAUDE ? 'Modo sin conexión con el curso: tu progreso se guarda solo en este equipo.' : 'Tu avance se guarda solo en este equipo.'}</p>`;
function classBanner() {
  const c = CLOUD.cfg;
  const ann = c && c.note ? `<div class="ann"><b>Anuncio del profesor</b>${esc(c.note)}${c.due ? `<span>Entrega: ${esc(fmtDate(c.due + 'T12:00:00'))}</span>` : ''}</div>` : '';
  if (!CLOUD.db && !CLOUD.sheet) return ann;
  if (CLOUD.owner) return ann + '<p class="offline">Eres el docente de esta página. Abre «Panel docente» (arriba) para ver a tu curso.</p>';
  if (!CLOUD.loaded) return ann + '<p class="offline">Conectando con tu curso…</p>';
  if (CLOUD.me) return ann + `<p class="offline">Conectado como <b>${esc(CLOUD.me.alias)}</b> · ${esc(CLOUD.me.course)}. Tu profesor ve tu progreso. <button class="link" id="forget">Borrar mis datos</button></p>`;
  if (CLOUD.canWrite === false) return ann + '<div class="reg"><h3>Falta un permiso</h3><p>Puedes practicar, pero tu progreso no llegará a tu profesor: tu acceso a esta página es solo de lectura. Pídele que te dé acceso para participar.</p></div>';
  const courses = (c && Array.isArray(c.courses) && c.courses.length ? c.courses : COURSES0).map(String);
  return ann + `<form class="reg" id="reg"><h3>Únete a tu curso</h3><p>Tu profesor seguirá tu avance. Escribe tu nombre y la inicial de tu apellido (sin documento ni correo).</p>
  <label for="ralias">Nombre</label><input type="text" id="ralias" maxlength="40" required placeholder="Ej.: Laura G.">
  <label for="rcourse">Curso</label><select id="rcourse">${courses.map(x => `<option>${esc(x)}</option>`).join('')}</select>
  <label class="ok"><input type="checkbox" id="rok" required> Entiendo que Saray guarda solo mi nombre, mi curso y mis resultados de práctica (respuestas, frases de la misión, Can Do y tiempo) para que mi profesor siga mi aprendizaje. No se guardan grabaciones de voz. Si soy menor de edad, el colegio cuenta con la autorización de mi acudiente.</label>
  <button class="btn" type="submit">Unirme</button><p class="hint" id="rmsg"></p></form>`;
}
function wireBanner() {
  const f = $('#reg');
  if (f) f.onsubmit = async e => {
    e.preventDefault();
    const alias = $('#ralias').value.trim().slice(0, 40), course = $('#rcourse').value;
    if (!alias || !$('#rok').checked) { $('#rmsg').textContent = 'Escribe tu nombre y acepta el aviso.'; return; }
    if (CLOUD.sheet) { const r = await sheetJoin(alias, course); sfx('win'); petals(20); home(); toast(r === 'ok' ? '¡Listo! Ya estás en tu curso.' : r === 'queued' ? 'Te uniste. Tu registro llegará al profesor cuando tengas internet.' : 'Te uniste en este celular, pero la hoja del profesor no respondió. Avísale.'); return; }
    const doc = {uid: CLOUD.uid, alias, course, consentAt: Date.now(), updated: Date.now(), sessions: [], mastery: {}, nectar: 0};
    try { await CLOUD.db.doc('progress/' + CLOUD.uid).set(doc); CLOUD.me = doc; sfx('win'); petals(20); home(); }
    catch(err) { $('#rmsg').textContent = 'No se pudo guardar. Pídele a tu profesor que te comparta la página con permiso para participar.'; }
  };
  const fg = $('#forget');
  if (fg) fg.onclick = async () => {
    if (fg.dataset.sure !== '1') { fg.dataset.sure = '1'; fg.textContent = 'Toca otra vez para confirmar'; return; }
    if (CLOUD.sheet) { const r = await shSend({type: 'forget', id: CLOUD.me.id, token: CLOUD.me.token}); if (r === 'ok' || r === 'queued') { CLOUD.me = null; LS('ceiba-yo', null); toast(r === 'ok' ? 'Tus datos se borraron de la hoja del profesor.' : 'Se borrarán de la hoja cuando tengas internet.'); home(); } else toast('No se pudo borrar. Inténtalo de nuevo.'); return; }
    try { await CLOUD.db.doc('progress/' + CLOUD.uid).delete(); CLOUD.me = null; home(); } catch(e) { toast('No se pudo borrar. Inténtalo de nuevo.'); }
  };
}
async function saveProgress(rec) {
  if (CLOUD.sheet && CLOUD.me) { const me = CLOUD.me; const r = await shSend({type: 'session', id: me.id, token: me.token, alias: me.alias, course: me.course, rec, mastery: S.mastery, nectar: S.nectar}); return r === 'ok' || r === 'queued' ? r : 'error'; }
  if (!CLOUD.db || !CLOUD.me || CLOUD.owner) return '';
  const me = Object.assign({}, CLOUD.me);
  me.sessions = [...(me.sessions || []), rec].slice(-80);
  me.mastery = Object.assign({}, S.mastery); me.nectar = S.nectar; me.updated = Date.now();
  try { await CLOUD.db.doc('progress/' + CLOUD.uid).set(me); CLOUD.me = me; return 'ok'; } catch(e) { return 'error'; }
}
/* Datos de ejemplo para conocer el panel antes de que entre el curso (inventados, no son estudiantes reales) */
function demoStudents() {
  const order = LEVELS.flatMap(l => l.units.map(u => u.id));
  const names = [['Laura G.','10°A','b1u1',92,6,['A2']],['Santiago R.','10°A','a2u3',64,4,[]],['Valeria M.','10°B','b1u2',85,5,['A2']],['Juan D.','10°B','a1u4',48,2,[]],['Mariana P.','11°A','b2u1',90,6,['A2','B1']],['Andrés C.','11°A','',0,0,[]]];
  const day = 864e5, now = Date.now();
  return names.map(([alias, course, upto, acc, mp, badges], j) => {
    if (!upto) return {uid:'demo'+j, alias, course, sessions:[], mastery:{}, updated: now - 3*day, demo: true};
    const start = badges.length ? order.indexOf(LEVELS[LEVELS.findIndex(l => l.id === badges.at(-1)) + 1].units[0].id) : 0;
    const ids = order.slice(Math.max(0, Math.min(start, order.indexOf(upto))), order.indexOf(upto) + 1).slice(-6);
    const sessions = [], mastery = {};
    badges.forEach((b, i) => sessions.push({at: now - (12 - i) * day, u: 'test-' + b, kind: 'test', mins: 9, acc: 72 + i * 6, first: {}, cando: [], mission: null}));
    ids.forEach((id, i) => {
      const P = PRAC(id), a = Math.max(30, Math.min(100, acc + (i - ids.length + 1) * 3));
      const first = {}; P.idx.forEach((k, n) => first[k] = ((n * 37 + j * 11) % 100) < a);
      Object.keys(UNITS[id].items).forEach((k, n) => mastery[id + '.' + k] = Math.min(3, (((n + j) % 3) ? 2 : 0) + (a > 70 ? 1 : 0)));
      const M = UNITS[id].mission, t = M.turns;
      sessions.push({at: now - (ids.length - i) * day / 2, u: id, mins: 10 + (j % 4) * 2, acc: a, first, cando: [0, 1, 2, 3].slice(0, Math.max(1, Math.round(a / 25))), mission: {pts: i === ids.length - 1 ? mp : 5, said: t.map(x => x.o[mp >= 5 ? 0 : 1][0]), fixes: t.map(x => mp >= 5 ? '' : x.o.find(o => o[1] === 2)[0])}});
    });
    return {uid:'demo'+j, alias, course, demo: true, mastery, updated: sessions.at(-1).at, sessions};
  });
}
function stats(s) {
  const all = s.sessions || [], ss = all.filter(x => !x.kind), last = ss.at(-1);
  const badges = {}; all.filter(x => x.kind === 'test').forEach(x => { const l = recU(x).slice(5); badges[l] = Math.max(badges[l] || 0, x.acc || 0); });
  const place = all.filter(x => x.kind === 'place').at(-1);
  const lu = last ? UNITS[recU(last)] : null;
  return {n: ss.length, last, cur: last ? recU(last) : '', units: new Set(ss.map(recU)).size, acc: last ? last.acc : null, cando: last ? (last.cando || []).length : 0, ncando: lu ? lu.cando.length : 4, mis: last && last.mission ? last.mission.pts : null, mins: Math.round(all.reduce((a,x) => a + (x.mins || 0), 0)), badges: Object.keys(badges).filter(l => badges[l] >= 70), place: place ? place.lv : ''};
}
const flag = st => !st.n ? ['Sin empezar','idle'] : st.acc < 60 || (st.mis !== null && st.mis < 3) ? ['Necesita apoyo','warn'] : st.acc >= 85 ? ['Va muy bien','good'] : ['En proceso','mid'];
function teacher() {
  if (NOTAS.on) return NOTAS.panel();
  S.view = 'teacher';
  document.querySelector('.wrap').classList.add('tmode');
  const T = $('#teacher'); T.hidden = false;
  const live = !!(CLOUD.db && CLOUD.owner) || CLOUD.tlive;
  if (!INCLAUDE && !CLOUD.tlive && CLOUD.key && CLOUD.sheet && !CLOUD.loading && !CLOUD.tried) teacherLoad();
  const all = CLOUD.demo ? demoStudents() : CLOUD.students;
  const courses = [...new Set(all.map(s => s.course))].sort();
  const list = all.filter(s => !CLOUD.filter || s.course === CLOUD.filter).map(s => Object.assign({st: stats(s)}, s)).sort((a, b) => (a.course + a.alias).localeCompare(b.course + b.alias));
  const started = list.filter(s => s.st.n), avg = started.length ? Math.round(started.reduce((a, s) => a + s.st.acc, 0) / started.length) : 0;
  const mins = list.reduce((a, s) => a + s.st.mins, 0), support = list.filter(s => flag(s.st)[1] === 'warn').length, unitsDone = list.reduce((a, s) => a + s.st.units, 0);
  /* Unidad que se analiza: la que eligió el docente o la más reciente del curso */
  const seen = {}; started.forEach(s => (s.sessions || []).filter(x => !x.kind).forEach(x => seen[recU(x)] = (seen[recU(x)] || 0) + 1));
  const ulist = Object.keys(UNITS).filter(id => seen[id]);
  const counts = {}; started.forEach(s => counts[s.st.cur] = (counts[s.st.cur] || 0) + 1);
  const uid = ulist.includes(CLOUD.unit) ? CLOUD.unit : Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  const P = uid ? PRAC(uid) : null;
  const lastOf = s => (s.sessions || []).filter(x => !x.kind && recU(x) === uid).at(-1);
  const took = started.map(lastOf).filter(Boolean);
  const hard = P ? P.idx.map(k => { const sn = took.filter(x => x.first && k in x.first); const bad = sn.filter(x => !x.first[k]).length; return {label: P.seq[k].kick, item: P.u.items[P.seq[k].item], pct: sn.length ? Math.round(bad / sn.length * 100) : 0}; }).sort((a, b) => b.pct - a.pct) : [];
  const cfg = CLOUD.cfg || {};
  const sel = list.find(s => s.uid === CLOUD.sel);
  T.innerHTML = `<div class="thead"><div><h2>Panel docente</h2><p>${CLOUD.demo ? 'Datos de ejemplo para conocer el panel. No son estudiantes reales.' : CLOUD.tlive ? 'Datos de tu hoja de Google' + (CLOUD.at ? ', traídos a las ' + new Date(CLOUD.at).toLocaleTimeString('es-CO', {hour: 'numeric', minute: '2-digit'}) : '') + '. Toca «Actualizar» para ver lo más reciente.' : live ? 'Datos en vivo de tu curso. Se actualizan solos cuando un estudiante termina una sesión.' : INCLAUDE ? 'Abre esta página en claude.ai, con tu cuenta, para ver a tu curso.' : CLOUD.loading ? 'Conectando con tu hoja de Google…' : 'Conecta tu hoja de Google para ver a tu curso, o toca «Ver ejemplo».'}</p></div>
  <div class="row"><select id="fcourse" aria-label="Filtrar por curso"><option value="">Todos los cursos</option>${courses.map(c => `<option ${c === CLOUD.filter ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select><button class="btn alt narrow" id="demo">${CLOUD.demo ? 'Ver mi curso' : 'Ver ejemplo'}</button>${CLOUD.tlive ? '<button class="btn alt narrow" id="reload">Actualizar</button>' : ''}<button class="btn alt narrow" id="csv">Copiar CSV</button><button class="btn narrow" id="back">Volver a la app</button></div></div>
  ${INCLAUDE || CLOUD.demo ? '' : connectCard()}
  <div class="kpis"><div><b>${list.length}</b>estudiantes</div><div><b>${started.length}</b>ya practican</div><div><b>${unitsDone}</b>unidades completadas</div><div><b>${started.length ? avg + '%' : '–'}</b>aciertos en su última sesión</div><div><b>${support}</b>necesitan apoyo</div><div><b>${mins}</b>minutos de práctica</div></div>
  <div class="tgrid"><div class="tcard"><h3>Lo que más le cuesta al curso</h3>${P ? `<label for="funit" class="small">Unidad</label><select id="funit">${ulist.map(id => `<option value="${id}" ${id === uid ? 'selected' : ''}>${esc(uLabel(id) + ' · ' + UNITS[id].title)} (${seen[id]})</option>`).join('')}</select>` + hard.map(h => `<div class="hrow"><span>${esc(h.label)}<small>${esc(h.item || '')}</small></span><div class="hbar"><i style="width:${h.pct}%;background:${h.pct >= 50 ? 'var(--mal)' : h.pct >= 25 ? 'var(--sol2)' : 'var(--verde)'}"></i></div><b>${h.pct}%</b></div>`).join('') + `<p class="small">Porcentaje de estudiantes que fallaron al primer intento en su última sesión de esta unidad (${took.length} estudiante${took.length === 1 ? '' : 's'}).</p>` : '<p class="small">Aparecerá cuando al menos un estudiante termine una unidad.</p>'}</div>
  <div class="tcard"><h3>Anuncio para el curso</h3><label for="anote" class="small">Mensaje que verán tus estudiantes al abrir la app</label><textarea id="anote" maxlength="300" rows="3" ${live ? '' : 'disabled'}>${esc(cfg.note || '')}</textarea>
  <div class="row"><div style="flex:1"><label for="adue" class="small">Fecha de entrega</label><input type="date" id="adue" value="${esc(cfg.due || '')}" ${live ? '' : 'disabled'}></div><div style="flex:1"><label for="acourses" class="small">Cursos (separados por coma)</label><input type="text" id="acourses" value="${esc((cfg.courses || COURSES0).join(', '))}" ${live ? '' : 'disabled'}></div></div>
  <button class="btn" id="asave" ${live ? '' : 'disabled'}>Publicar anuncio</button><p class="hint" id="amsg"></p></div></div>
  <div class="tcard"><h3>Estudiantes</h3>${list.length ? `<div class="scroll"><table><thead><tr><th>Estudiante</th><th>Curso</th><th>Estado</th><th>Va en</th><th class="num">Unidades</th><th class="num">Aciertos</th><th class="num">Can Do</th><th class="num">Misión</th><th>Insignias</th><th class="num">Minutos</th><th>Última vez</th></tr></thead><tbody>${list.map(s => { const st = s.st, fl = flag(st); return `<tr class="${s.uid === CLOUD.sel ? 'on' : ''}" data-u="${esc(s.uid)}" tabindex="0"><td><b>${esc(s.alias)}</b></td><td>${esc(s.course)}</td><td><span class="pill ${fl[1]}">${fl[0]}</span></td><td>${st.cur ? esc(uLabel(st.cur)) : st.place ? 'Ubicado en ' + esc(st.place) : '–'}</td><td class="num">${st.units}</td><td class="num">${st.n ? st.acc + '%' : '–'}</td><td class="num">${st.n ? st.cando + '/' + st.ncando : '–'}</td><td class="num">${st.mis !== null ? st.mis + '/6' : '–'}</td><td>${st.badges.join(' ') || '–'}</td><td class="num">${st.mins}</td><td>${s.updated ? esc(fmtDate(s.updated)) : '–'}</td></tr>`; }).join('')}</tbody></table></div><p class="small">«Aciertos», «Can Do» y «Misión» son de la última unidad que practicó. Toca un estudiante para ver su detalle.</p>` : `<div class="empty"><b>Aún no hay estudiantes registrados.</b><p>${INCLAUDE ? 'Comparte el enlace de esta página con tu curso. Cada estudiante entra con su cuenta, escribe su nombre, elige su curso y aparece aquí al instante.' : 'Proyecta el QR de «Invita a tu curso». Cada estudiante instala Saray, escribe su nombre, elige su curso y aparece aquí cuando toques «Actualizar».'} Mientras tanto, toca «Ver ejemplo» para conocer el panel.</p></div>`}</div>
  ${sel ? detail(sel) : ''}`;
  $('#fcourse').onchange = e => { CLOUD.filter = e.target.value; teacher(); };
  if ($('#funit')) $('#funit').onchange = e => { CLOUD.unit = e.target.value; teacher(); };
  wireConnect();
  $('#demo').onclick = () => { CLOUD.demo = !CLOUD.demo; CLOUD.sel = null; CLOUD.filter = ''; CLOUD.unit = ''; teacher(); };
  $('#back').onclick = () => { S.view = 'home'; document.querySelector('.wrap').classList.remove('tmode'); $('#teacher').hidden = true; if (location.hash === '#docente') history.replaceState(null, '', ' '); render(); };
  $('#csv').onclick = () => {
    const rows = [['Estudiante','Curso','Va en','Unidades completadas','Sesiones','Aciertos última sesión %','Can Do','Misión','Insignias','Nivel sugerido por la prueba','Minutos','Última vez'], ...list.map(s => [s.alias, s.course, s.st.cur ? uLabel(s.st.cur) : '', s.st.units, s.st.n, s.st.acc ?? '', s.st.n ? s.st.cando + '/' + s.st.ncando : '', s.st.mis ?? '', s.st.badges.join(' '), s.st.place, s.st.mins, s.updated ? new Date(s.updated).toLocaleDateString('es-CO') : ''])];
    const txt = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    try { navigator.clipboard.writeText(txt).then(() => toastT('CSV copiado: pégalo en Excel o Sheets.'), () => toastT('No se pudo copiar.')); } catch(e) { toastT('No se pudo copiar.'); }
  };
  T.querySelectorAll('tbody tr').forEach(r => { const go = () => { CLOUD.sel = CLOUD.sel === r.dataset.u ? null : r.dataset.u; teacher(); const d = $('#detail'); if (d) d.scrollIntoView({behavior: 'smooth', block: 'nearest'}); }; r.onclick = go; r.onkeydown = e => { if (e.key === 'Enter') go(); }; });
  const as = $('#asave');
  if (as) as.onclick = async () => {
    const courses = $('#acourses').value.split(',').map(x => x.trim()).filter(Boolean).slice(0, 20);
    if (CLOUD.tlive) { try { await shPost({type: 'config', key: CLOUD.key, note: $('#anote').value.trim().slice(0, 300), due: $('#adue').value || '', courses}); CLOUD.cfg = {note: $('#anote').value.trim(), due: $('#adue').value, courses}; $('#amsg').textContent = 'Anuncio publicado. Tus estudiantes lo verán al abrir la app con internet.'; } catch(e) { $('#amsg').textContent = e.code === 'clave' ? 'La clave no coincide con la de tu hoja.' : 'No se pudo publicar. Revisa tu conexión.'; } return; }
    try { await CLOUD.db.doc('config/course').set({note: $('#anote').value.trim().slice(0, 300), due: $('#adue').value || '', courses, updated: Date.now()}); $('#amsg').textContent = 'Anuncio publicado. Tus estudiantes lo verán al abrir la app.'; }
    catch(e) { $('#amsg').textContent = 'No se pudo publicar. Revisa tu conexión.'; }
  };
}
function toastT(m) { const d = document.createElement('div'); d.className = 'toast tt'; d.textContent = m; document.body.appendChild(d); setTimeout(() => d.remove(), 3000); }
function detail(s) {
  const st = s.st, ss = s.sessions || [], last = st.last;
  const P = last ? PRAC(recU(last)) : null;
  const misses = last && last.first && P ? P.idx.filter(k => last.first[k] === false).map(k => `<li>${esc(P.seq[k].kick)} · <i>${esc(P.u.items[P.seq[k].item] || '')}</i></li>`).join('') : '';
  const said = last && last.mission ? (last.mission.said || []).map((x, i) => `<li>«${esc(x)}»${last.mission.fixes && last.mission.fixes[i] ? `<br><small>Mejor: ${esc(last.mission.fixes[i])}</small>` : ''}</li>`).join('') : '';
  return `<div class="tcard" id="detail"><h3>${esc(s.alias)} · ${esc(s.course)}</h3>${!ss.length ? '<p>Aún no ha terminado ninguna sesión.</p>' : `<div class="dgrid">
  <div><h4>Sesiones</h4><ul>${ss.slice().reverse().slice(0, 12).map(x => `<li>${esc(fmtDate(x.at))} · ${esc(uLabel(recU(x)))}${UNITS[recU(x)] ? ' ' + esc(UNITS[recU(x)].title) : x.kind === 'place' ? ': sugiere ' + esc(x.lv || '') : ''}: ${x.acc}% · ${x.mins} min</li>`).join('')}</ul></div>
  ${P ? `<div><h4>Falló al primer intento (${esc(uLabel(recU(last)))})</h4>${misses ? `<ul>${misses}</ul>` : '<p>Nada: todo bien al primer intento.</p>'}</div>
  <div><h4>Can Do que marcó</h4><ul>${(last.cando || []).map(i => `<li>${esc(P.u.cando[i] || '')}</li>`).join('') || '<li>Ninguno</li>'}</ul></div>
  <div><h4>Lo que le dijo a ${esc(CAST[P.u.mission.who].name)}</h4>${said ? `<ul>${said}</ul>` : '<p>Sin registro.</p>'}</div>
  <div><h4>Jardín (dominio por tema)</h4><div class="garden">${Object.keys(P.u.items).map(k => `<div class="flower">${flower((s.mastery || {})[P.u.id + '.' + k] || 0)}${esc(P.u.items[k])}</div>`).join('')}</div></div>` : ''}</div>`}</div>`;
}
/* ---------- Instalar en Android, iPhone, Linux, Windows y Mac ---------- */
const CFG = window.CEIBA_CONFIG || {};
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const UA = navigator.userAgent, LINUX = !ANDROID && /Linux|X11/.test(UA) && !/CrOS/.test(UA), FIREFOX = /Firefox\//.test(UA), SAFARI = !IOS && /Macintosh/.test(UA) && /Safari\//.test(UA) && !/Chrom/.test(UA);
/* WhatsApp, Instagram y Facebook abren los enlaces en un navegador propio que no deja instalar */
const INAPP = /FBAN|FBAV|Instagram|; wv\)|WhatsApp|Line\//.test(UA);
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; if (S.view === 'home') render(); });
window.addEventListener('appinstalled', () => { deferredPrompt = null; S.installed = true; toast('Saray quedó instalada. Búscala entre tus aplicaciones.'); petals(24); if (S.view === 'home') render(); });
const SVG_SHARE = ICON.share, SVG_DOWN = I('<path d="M12 4v11M7.500 10.500 12 15l4.500-4.500M5 19h14"/>'), SVG_PLUS = I('<rect x="3.500" y="3.500" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>'), SVG_OK = I('<circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.600 2.600L16 9.700"/>');
const dotsIcon = v => `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor">${[5, 12, 19].map(n => `<circle cx="${v ? 12 : n}" cy="${v ? n : 12}" r="2"/>`).join('')}</g></svg>`;
const SVG_DOTS = dotsIcon(1), SVG_HDOTS = dotsIcon(0);
function canInstall() { return !INCLAUDE && !standalone() && !S.installed; }
function installCard() {
  if (!canInstall() || S.hideInstall || (!Object.keys(S.part).length && !unitsN() && !deferredPrompt)) return '';
  return `<div class="aviso div"><img src="icons/icon-192.png" alt=""><span><b>Instala Saray</b><small>Se abre como app y funciona sin internet.</small></span><button class="btn narrow" id="inst">Instalar</button></div>`;
}
async function doInstall() {
  if (deferredPrompt) { const p = deferredPrompt; deferredPrompt = null; p.prompt(); const c = await p.userChoice.catch(() => null); if (c && c.outcome === 'accepted') { S.installed = true; petals(20); } render(); }
  else installSheet();
}
function wireInstall() { const b = $('#inst'); if (b) b.onclick = () => { sfx('tap'); doInstall(); }; }
const OS = {
  android: ['Android', () => [[SVG_DOTS, 'Toca el menú <em>⋮</em> del navegador, arriba a la derecha.'], [SVG_PLUS, 'Elige <em>Instalar aplicación</em> o <em>Agregar a la pantalla principal</em>.'], [SVG_OK, 'Confirma con <em>Instalar</em>. Quindi aparecerá entre tus apps.']], 'Si abriste el enlace dentro de WhatsApp o Instagram, toca primero ⋮ y «Abrir en Chrome».'],
  ios: ['iPhone', () => [[SVG_SHARE, 'Toca <em>Compartir</em>. En iOS 26 o posterior puede estar dentro del botón <em>⋯</em> junto a la dirección.'], [SVG_PLUS, 'Baja en la lista y elige <em>Agregar a inicio</em>.'], [SVG_OK, 'Deja activado <em>Abrir como app web</em> y toca <em>Agregar</em>.']], 'Hazlo desde Safari. Si abriste el enlace dentro de WhatsApp o Instagram, toca primero «Abrir en Safari».'],
  linux: ['Linux', () => [[SVG_DOWN, 'Abre Saray en <em>Chrome, Chromium, Brave o Edge</em> y toca el ícono de instalar al final de la barra de direcciones.'], [SVG_DOTS, 'Si no lo ves: menú <em>⋮</em>, <em>Enviar, guardar y compartir</em>, <em>Instalar página como aplicación</em>.'], [SVG_OK, 'Saray queda en el menú de aplicaciones, con su ícono y su propia ventana.']], 'En Firefox depende de la versión: si no ofrece instalarla, úsala en una pestaña (también guarda tu avance) o ábrela en Chromium. No necesitas permisos de administrador.'],
  pc: ['Windows o Mac', () => [[SVG_DOWN, 'En Chrome o Edge, toca el ícono de instalar al final de la barra de direcciones.'], [SVG_DOTS, 'Si no lo ves: menú <em>⋮</em>, <em>Enviar, guardar y compartir</em>, <em>Instalar página como aplicación</em>.'], [SVG_SHARE, 'En Mac con Safari: <em>Archivo</em>, <em>Agregar al Dock</em>.']], 'Saray queda con su ícono y su propia ventana, como cualquier programa.']
};
function installSheet(os) {
  const k = os || (IOS ? 'ios' : ANDROID ? 'android' : LINUX ? 'linux' : 'pc'), [name, steps, tip] = OS[k];
  const {d} = sheet('Instalar Saray', `<h3>Instala Saray</h3><div class="seg two" style="margin-top:10px">${Object.keys(OS).map(x => `<button data-os="${x}" aria-pressed="${x === k}">${OS[x][0]}</button>`).join('')}</div>${INAPP ? '<p class="card tip">Estás dentro de otra aplicación. Abre primero este enlace en tu navegador para poder instalar.</p>' : ''}<ol class="steps">${steps().map(s => `<li>${s[0]}<span>${s[1]}</span></li>`).join('')}</ol><p class="tip">${tip}</p><div class="row"><button class="btn alt" id="ishare">Pasarla a otro equipo</button><button class="btn" data-close>Entendido</button></div>`);
  d.querySelectorAll('[data-os]').forEach(b => b.onclick = () => installSheet(b.dataset.os));
  d.querySelector('#ishare').onclick = shareApp;
}

/* ---------- Seguimiento docente con Google Sheets (fuera de claude.ai) ---------- */
const SHEET_RE = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+\/|macros\/)s\/[\w-]+\/exec$/;
const LS = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch(e) { return null; } };
const rid = () => { try { return crypto.randomUUID(); } catch(e) { return (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).slice(0, 40); } };
function sheetInit() {
  const q = new URLSearchParams(location.search).get('hoja');
  if (q && SHEET_RE.test(q)) LS('ceiba-hoja', q);
  const url = [q, LS('ceiba-hoja'), CFG.hoja].find(u => u && SHEET_RE.test(u)) || '';
  CLOUD.loaded = true;
  CLOUD.key = LS('ceiba-clave') || '';
  if (!url) return;
  CLOUD.sheet = url; CLOUD.me = LS('ceiba-yo'); CLOUD.cfg = LS('ceiba-anuncio');
  if (CLOUD.key) CLOUD.owner = true;
  fetch(url, {cache: 'no-store'}).then(r => r.json()).then(c => { if (c && !c.error) { CLOUD.cfg = c; LS('ceiba-anuncio', c); refresh(); } }).catch(() => {});
  flushQueue();
}
window.addEventListener('online', () => flushQueue());
async function shPost(d) {
  const r = await fetch(CLOUD.sheet, {method: 'POST', body: JSON.stringify(d)});
  let j; try { j = await r.json(); } catch(e) { throw new Error('respuesta'); }
  if (j && j.error) throw Object.assign(new Error(j.error), {code: j.error});
  return j;
}
async function shSend(d) {
  try { await shPost(d); return 'ok'; }
  catch(e) {
    if (e.code) return 'error:' + e.code;
    const q = LS('ceiba-cola') || []; q.push(d); LS('ceiba-cola', q.slice(-20)); return 'queued';
  }
}
let flushing = false;
async function flushQueue() {
  if (flushing || !CLOUD.sheet || navigator.onLine === false) return;
  const q = LS('ceiba-cola') || []; if (!q.length) return;
  flushing = true; const left = [];
  for (const d of q) { try { await shPost(d); } catch(e) { if (!e.code) left.push(d); } }
  LS('ceiba-cola', left.length ? left : null); flushing = false;
  if (!left.length) toast('Tu progreso pendiente ya llegó a tu profesor ✓');
}
async function sheetJoin(alias, course) {
  const me = {id: rid(), token: rid(), alias, course, consentAt: Date.now()};
  CLOUD.me = me; LS('ceiba-yo', me);
  const r = await shSend(Object.assign({type: 'join'}, me));
  return r === 'ok' || r === 'queued' ? r : 'error';
}
async function teacherLoad(url = CLOUD.sheet, key = CLOUD.key) {
  CLOUD.loading = true; CLOUD.tried = true; CLOUD.terr = '';
  if (S.view === 'teacher') teacher();
  try {
    const r = await fetch(url + '?action=list&key=' + encodeURIComponent(key), {cache: 'no-store'});
    let j; try { j = await r.json(); } catch(e) { throw new Error('respuesta'); }
    if (j.error) throw Object.assign(new Error(j.error), {code: j.error});
    CLOUD.students = (j.students || []).filter(x => x && x.alias);
    if (j.config) CLOUD.cfg = j.config;
    CLOUD.tlive = true; CLOUD.owner = true; CLOUD.at = Date.now(); CLOUD.sheet = url; CLOUD.key = key;
    LS('ceiba-hoja', url); LS('ceiba-clave', key);
    return 'ok';
  } catch(e) {
    CLOUD.tlive = false; CLOUD.turl = url;
    CLOUD.terr = e.code === 'clave' ? 'La clave no coincide con la que escribiste en tu hoja (línea 12 del código).' : 'Tu hoja no respondió. Revisa la dirección (termina en /exec), tu internet y que la implementación sea para «Cualquier persona».';
    return 'error';
  } finally { CLOUD.loading = false; if (S.view === 'teacher') teacher(); }
}
const inviteLink = () => location.origin + location.pathname + (CLOUD.sheet && CLOUD.sheet !== CFG.hoja ? '?hoja=' + encodeURIComponent(CLOUD.sheet) : '');
function qrSvg(text) {
  try { const q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({cellSize: 4, margin: 2, scalable: true, alt: 'Código QR para abrir Saray'}); } catch(e) { return ''; }
}
function inviteCard() {
  const link = inviteLink();
  return `<div class="tcard"><h3>Invita a tu curso</h3><div class="qrbox"><div class="qr">${qrSvg(link)}</div><div style="flex:1 1 220px"><p class="small">Proyecta este código en clase. Al escanearlo, cada estudiante abre Saray en su celular y la instala con el botón «Instalar».</p><code>${esc(link)}</code><div class="row" style="flex-wrap:wrap"><button class="btn narrow" id="qfull">Proyectar QR</button><button class="btn alt narrow" id="qcopy">Copiar enlace</button>${navigator.share ? '<button class="btn alt narrow" id="qshare">Compartir</button>' : ''}</div></div></div>${CLOUD.tlive ? '<p class="small">Este equipo está conectado a tu hoja de Google. <button class="link" id="cout">Desconectar este equipo</button></p>' : ''}</div>`;
}
function connectCard() {
  const invite = inviteCard();
  if (CLOUD.tlive) return invite;
  return `<div class="tcard conn"><h3>Conecta tu hoja de Google</h3><p class="small">Así ves el avance de tus estudiantes. Pega la dirección de tu aplicación web de Apps Script (termina en /exec) y tu clave de docente. Se guardan solo en este equipo.</p>
  <label for="curl" class="small">Dirección de tu hoja</label><input id="curl" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(CLOUD.turl || CLOUD.sheet)}">
  <label for="ckey" class="small">Clave de docente</label><input id="ckey" type="password" autocomplete="current-password">
  <button class="btn" id="cgo" ${CLOUD.loading ? 'disabled' : ''}>${CLOUD.loading ? 'Conectando…' : 'Conectar'}</button><p class="hint" id="cmsg" style="color:var(--mal)">${esc(CLOUD.terr || '')}</p>
  <p class="small">¿Aún no tienes la hoja? Sigue la <a href="docente/guia.html" target="_blank" rel="noopener">guía paso a paso</a>: 10 minutos, gratis, y los datos quedan en tu cuenta de Google.</p></div>` + invite;
}
function wireConnect() {
  const go = $('#cgo');
  if (go) go.onclick = () => {
    const url = $('#curl').value.trim(), key = $('#ckey').value;
    if (!SHEET_RE.test(url)) { $('#cmsg').textContent = 'La dirección debe empezar por https://script.google.com/ y terminar en /exec.'; return; }
    if (!key) { $('#cmsg').textContent = 'Escribe tu clave de docente.'; return; }
    teacherLoad(url, key);
  };
  const out = $('#cout');
  if (out) out.onclick = () => { LS('ceiba-clave', null); CLOUD.key = ''; CLOUD.tlive = false; CLOUD.owner = false; CLOUD.students = []; CLOUD.tried = false; teacher(); };
  const link = inviteLink();
  const cp = $('#qcopy');
  if (cp) cp.onclick = () => { try { navigator.clipboard.writeText(link).then(() => toastT('Enlace copiado. Pégalo en el grupo de tu curso.'), () => toastT('No se pudo copiar.')); } catch(e) { toastT('No se pudo copiar.'); } };
  const shr = $('#qshare');
  if (shr) shr.onclick = () => navigator.share({title: 'Saray · Inglés', text: 'Instala Saray para practicar inglés en clase:', url: link}).catch(() => {});
  const fu = $('#qfull');
  if (fu) fu.onclick = () => {
    const d = document.createElement('div'); d.className = 'qrfull'; d.tabIndex = -1;
    d.innerHTML = `<h2>Escanea y aprende inglés con Saray</h2><div class="qr">${qrSvg(link)}</div><p style="font-size:18px;font-weight:800;margin:0">${esc(link.replace(/^https:\/\//, '').replace(/\?.*/, ''))}</p><button class="btn" style="flex:none;padding:0 28px">Cerrar</button>`;
    document.body.appendChild(d); d.focus();
    const close = () => d.remove();
    d.querySelector('button').onclick = close; d.onkeydown = e => { if (e.key === 'Escape') close(); };
  };
  const rl = $('#reload'); if (rl) rl.onclick = () => teacherLoad();
}
if (!INCLAUDE) sheetInit();
if (!INCLAUDE && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

window.addEventListener('hashchange', () => { refresh(); if (location.hash === '#docente') { stopAudio(); teacher(); window.scrollTo({top: 0}); } });
document.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || $('.sheet') || S.view !== 'lesson' || answered) return;
  const n = +e.key; if (n >= 1 && n <= 4) { const o = document.querySelectorAll('.screen .opts > .opt')[n-1]; if (o) { o.click(); o.focus(); } }
});
/* Gancho para las pruebas automáticas (solo con ?prueba en la dirección) */
if (/[?&]prueba\b/.test(location.search)) window.__ceiba = {get cur() { return cur; }, get S() { return S; }, get U() { return U; }, get chat() { return chat; }, start, startTest, startReview, startLib, verEscena, ANI, NOTAS, get U0() { return LIB; }, begin, errores, judge, render: () => render()};
function render() { bar(); if (S.view==='teacher') return teacher(); if (S.view==='lesson') lesson(); else if (S.view==='biblio') biblio(); else if (S.view==='riego') riego(); else if (S.view==='cuaderno') cuaderno(); else if (S.view==='album') album(); else home(); }
applyTheme();
$('#hq').innerHTML = quindi();
$('#tmode').onclick = () => { stopAudio(); teacher(); window.scrollTo({top: 0}); };
if (location.hash === '#docente') $('#tmode').hidden = false;
const boot = d => { if (d && d.view) Object.assign(S, d); if (S.view==='done' || S.view==='teacher') S.view='home'; if (location.hash === '#riego') S.view = 'riego'; render(); if (location.hash === '#docente') teacher(); };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
}
