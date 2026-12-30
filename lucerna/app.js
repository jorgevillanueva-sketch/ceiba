/* Lucerna · la app. Sin dependencias: lee LUCERNA (data.js y contenidos) y dibuja todo.
   Partes: utilidades · estado · audio · lecciones (tres itinera por capítulo) · inicio (Via) · Verba · Lūdī ·
   Bibliothēca · Ego · eventos. El avance vive solo en este aparato (localStorage, clave «lucerna-v2»). */
(function () {
'use strict';
const L = window.LUCERNA, AUD = window.LUCERNA_AUDIO || {packs: [], m: {}};
const {PEOPLE, PIC, VOCAB, CH, RUTAE, GRADUS, plain} = L;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const RANKS = ['discipulus', 'quaestor', 'aedīlis', 'praetor', 'cōnsul', 'cēnsor'];
const BY = Object.fromEntries(CH.map(c => [c.key, c]));
const ROM = n => { let r = ''; for (const [v, s] of [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { r += s; n -= v; } return r || 'N'; };
const rng = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647;
const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const semana = (d = today()) => Math.floor((d + 3) / 7);             // de lunes a domingo
const BOX = [0, 1, 2, 4, 8, 16, 32];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const DEMO = !/github\.io$|localhost$|127\.0\.0\.1/.test(location.hostname);

/* ---------- Dibujos ---------- */
const noctua = (cls='') => `<svg class="nc ${cls}" viewBox="0 0 100 100" aria-hidden="true"><g class="bd"><ellipse cx="50" cy="94" rx="26" ry="4" fill="#0003"/><path d="M28 52 C 26 30, 38 18, 50 18 C 62 18, 74 30, 72 52 C 74 76, 64 90, 50 90 C 36 90, 26 76, 28 52Z" fill="#8a5a36"/><path d="M36 60 C 38 80, 62 80, 64 60 C 62 72, 38 72, 36 60Z" fill="#e8d2ae"/><g fill="#6d4426"><circle cx="42" cy="66" r="2"/><circle cx="50" cy="70" r="2"/><circle cx="58" cy="66" r="2"/><circle cx="46" cy="76" r="2"/><circle cx="54" cy="76" r="2"/></g><path d="M28 56 C 18 64, 22 80, 34 84 C 30 74, 30 64, 28 56Z" fill="#6d4426"/><path d="M72 56 C 82 64, 78 80, 66 84 C 70 74, 70 64, 72 56Z" fill="#6d4426"/><path d="M33 34 C 38 26, 46 28, 49 36 M67 34 C 62 26, 54 28, 51 36" stroke="#f4ead7" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="40" cy="44" r="11" fill="#fff6d8"/><circle cx="60" cy="44" r="11" fill="#fff6d8"/><circle cx="40" cy="44" r="7" fill="#f2b632"/><circle cx="60" cy="44" r="7" fill="#f2b632"/><circle cx="40" cy="44" r="3.6" fill="#1b120c"/><circle cx="60" cy="44" r="3.6" fill="#1b120c"/><circle cx="41.5" cy="42.5" r="1.2" fill="#fff"/><circle cx="61.5" cy="42.5" r="1.2" fill="#fff"/><g class="lid" fill="#8a5a36"><circle cx="40" cy="44" r="11.5"/><circle cx="60" cy="44" r="11.5"/></g><path d="M47 50 L50 58 L53 50Z" fill="#e0a12a"/><path d="M42 90 v4 M46 90 v4 M54 90 v4 M58 90 v4" stroke="#e0a12a" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
const lampSvg = lvl => `<svg class="lamp" viewBox="0 0 120 100" aria-hidden="true"><circle class="glow" cx="86" cy="30" r="${16+lvl*22}" fill="#f2b632" opacity="${.15+lvl*.35}"/><ellipse cx="58" cy="88" rx="44" ry="6" fill="#0003"/><path d="M14 66 C 14 50, 40 46, 60 48 C 76 50, 84 52, 92 50 C 100 48, 104 54, 100 60 C 96 66, 84 70, 72 74 C 56 80, 20 82, 14 66Z" fill="#c2693a"/><path d="M14 66 C 20 80, 56 80, 72 74 C 84 70, 96 66, 100 60 C 92 70, 60 84, 14 66Z" fill="#8f4422"/><ellipse cx="44" cy="56" rx="20" ry="7" fill="#a5532c"/><circle cx="44" cy="56" r="3" fill="#5a2a12"/><path d="M14 62 C 2 58, 2 44, 12 42 C 8 50, 10 56, 18 58" stroke="#c2693a" stroke-width="5" fill="none"/><path class="flame" d="M96 50 C 86 40, 92 26, 96 14 C 100 26, 110 38, 96 50Z" fill="#f7a524"/><path class="flame" d="M96 48 C 92 42, 94 34, 96 28 C 99 34, 102 42, 96 48Z" fill="#fff2b0"/></svg>`;
const pic = k => `<svg viewBox="0 0 120 90" aria-hidden="true">${PIC[k] || PIC.urbs}</svg>`;
const I = (d, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" ${extra || 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'}/></svg>`;
const ICON = {
  play: I('M7 4.5v15l12.5-7.5z', 'fill="currentColor"'), close: I('M6 6l12 12M18 6L6 18'), back: I('M15 5l-7 7 7 7'), next: I('M9 5l7 7-7 7'),
  mic: I('M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM6 11a6 6 0 0 0 12 0M12 17v4'), gear: I('M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M10 14v6'),
  slow: I('M4 16c0-5 3-8 7-8s7 3 7 8zM18 14c2 0 3-1 3-3M6 16v3M15 16v3'), film: I('M4 6h16v12H4zM8 6v12M16 6v12M4 12h4M16 12h4'), ok: I('M5 13l5 5L20 6'), lock: I('M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z'),
  via: I('M10 3L4 21M14 3l6 18M12 5v2M12 11v2M12 17v2'), verba: I('M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z'), ludi: I('M12 3l2.6 5.6 6 .7-4.500 4.100 1.200 6L12 16.400 6.700 19.400l1.200-6L3.400 9.300l6-.7z'),
  biblio: I('M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6'), ego: I('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-5 4-7 8-7s7 2 8 7')
};
const playBtn = (attrs, big) => `<button class="play ${big ? 'big' : ''}" ${attrs} aria-label="Escuchar">${ICON.play}</button>`;

/* ---------- Estado ---------- */
const KEY = 'lucerna-v2';
let deferred = null;
const st0 = () => ({cur: 'c1', oleum: 0, mastery: {}, ch: {}, mode: 'r', mac: true, rate: 1, sfx: true, aux: false, srs: {}, notes: {}, talks: 0, read: {}, best: {}});
let S;
const migrar = s => {                                               // de la versión publicada (diciembre de 2026) a esta
  s.v = s.v || 2;
  if (s.v < 3) {
    for (const k in s.ch) if (s.ch[k] && s.ch[k].done) s.ch[k].it = {1: 1, 2: 1, 3: 1};
      else if (s.ch[k] && s.ch[k].maxStep >= 4) s.ch[k].it = {1: 1, 2: 1};
      else if (s.ch[k] && s.ch[k].maxStep >= 2) s.ch[k].it = {1: 1};
    delete s.flamma; delete s.day; s.veterano = Object.values(s.ch).some(x => x && x.done);
    s.v = 3;
  }
  return Object.assign({meta: 3, sem: {}, enig: {}, voces: 'omnes', nox: 'auto', sv: {}, dies: {}, scripta: {}, cine: {}, lib: {}, dud: {}, pos: null, t: 0}, s);
};
try {
  const raw = localStorage.getItem(KEY);
  if (raw) S = Object.assign(st0(), JSON.parse(raw));
  else {
    S = st0();
    const old = JSON.parse(localStorage.getItem('lucerna-c1') || 'null');
    if (old) { ['oleum', 'mastery', 'mode', 'mac', 'rate', 'sfx'].forEach(k => { if (old[k] !== undefined) S[k] = old[k]; }); S.ch.c1 = {done: !!old.done, maxStep: old.maxStep || 0, cando: old.cando || {}}; }
  }
} catch (e) { S = st0(); }
S = migrar(S);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const M = s => S.mac ? String(s ?? '') : String(s ?? '').normalize('NFD').replace(/\u0304/g, '').normalize('NFC');
const chs = k => { const c = S.ch[k] || (S.ch[k] = {done: false, maxStep: 0, cando: {}}); c.it = c.it || {}; c.cando = c.cando || {}; return c; };
const label = c => c.kind === 'probatio' ? `Probātiō ${ROM(c.gradus)}` : `Capitulum ${c.n}`;
const nIt = c => c.kind === 'probatio' ? 1 : 3;
const hechos = c => Object.keys(chs(c.key).it).length;
const listo = c => chs(c.key).done || hechos(c) >= nIt(c);
const siguiente = () => CH.find(c => !listo(c)) || CH[CH.length - 1];
const abierto = c => { const i = CH.indexOf(c); return i === 0 || S.free || hechos(c) > 0 || S.abre?.[c.key] || (CH[i - 1].kind === 'probatio' ? listo(CH[i - 1]) || listo(CH[i - 2]) : hechos(CH[i - 1]) >= Math.min(2, nIt(CH[i - 1]))); };
const rankIdx = () => (listo(CH[0]) ? 1 : 0) + CH.filter(c => c.kind === 'probatio' && listo(c)).length;
const rank = () => RANKS[Math.min(RANKS.length - 1, rankIdx())];
const marcaDia = () => { const w = semana(), d = today(); (S.sem[w] = S.sem[w] || []).includes(d) || S.sem[w].push(d); };
const diasSem = () => (S.sem[semana()] || []).length;
const oleum = n => { S.oleum = (S.oleum || 0) + n; };

/* ---------- Audio ----------
   Los paquetes son MP3 de ritmo constante (32 kb/s, 24 kHz): cada trama ocupa 96 bytes y dura 24 ms.
   Así se recorta la frase sin decodificar el paquete entero, y la voz lenta conserva su tono. */
const A = {el: new Audio(), seq: 0, bufs: {}, url: null, ctx: null, map: AUD.m || AUD};
A.find = (text, who) => { const m = A.map; return (S.voces !== 'sara' && m[S.mode.toUpperCase() + '|' + who + '|' + text]) || m[S.mode + '|' + who + '|' + text] || m[S.mode + '|N|' + text] || m[S.mode + '|C|' + text]; };
A.ctxGet = () => (A.ctx = A.ctx || new (window.AudioContext || window.webkitAudioContext)());
A.stop = () => { A.seq++; A.el.onended = A.el.onerror = null; A.el.pause(); if (A.fin) { const f = A.fin; A.fin = null; f(); } try { speechSynthesis.cancel(); } catch (e) {} $$('.play.on,.playing').forEach(b => b.classList.remove('on', 'playing')); };
A.pack = p => A.bufs[p] || (A.bufs[p] = fetch('audio/' + AUD.packs[p]).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { delete A.bufs[p]; throw e; }));
A.blob = async f => {
  const b = await A.pack(f[0]), FR = 96, T = .024, u = new Uint8Array(b);
  let ini = 0; while (ini < 4096 && !(u[ini] === 0xff && (u[ini + 1] & 0xe0) === 0xe0)) ini++;
  const a = Math.max(0, Math.floor((f[1] + .025) / T) - 2), z = Math.ceil((f[1] + f[2] + .09) / T) + 2;
  return new Blob([b.slice(ini + a * FR, ini + z * FR)], {type: 'audio/mpeg'});
};
A.one = (text, who = 'N', rate = 1) => new Promise(async res => {
  const f = A.find(text, who), my = A.seq;
  if (!f) return speak(text, res, rate);
  try {
    const bl = await A.blob(f);
    if (my !== A.seq) return res();
    if (A.url) URL.revokeObjectURL(A.url);
    A.url = URL.createObjectURL(bl);
    const fin = () => { A.fin = null; res(); };
    A.fin = res; A.el.src = A.url; A.el.preservesPitch = A.el.webkitPreservesPitch = true;
    A.el.defaultPlaybackRate = A.el.playbackRate = S.rate * rate;
    A.el.onended = A.el.onerror = fin;
    await A.el.play();
  } catch (e) { if (my !== A.seq) return res(); if (e && (e.name === 'NotAllowedError' || e.name === 'AbortError')) return res(); speak(text, res, rate); }
});
const speak = (text, res, rate = 1) => {                              // respaldo: voz italiana del aparato, solo si existe
  try {
    const v = speechSynthesis.getVoices().find(v => /^it/i.test(v.lang));
    if (!v) { aviso('Este audio necesita internet la primera vez.'); return res(); }
    const u = new SpeechSynthesisUtterance(plain(text).replace(/ae/g, S.mode === 'e' ? 'e' : 'ai'));
    u.voice = v; u.lang = 'it-IT'; u.rate = .85 * S.rate * rate; u.onend = u.onerror = () => res(); speechSynthesis.speak(u);
    setTimeout(res, Math.min(30000, 2500 + text.length * 120));
  } catch (e) { res(); }
};
A.play = async (items, btn, rate) => {
  A.stop(); const my = A.seq;
  btn?.classList.add('on');
  for (const [text, who, el] of items) {
    if (my !== A.seq) return;
    el?.classList.add('playing'); if (el && items.length > 1) el.scrollIntoView({block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth'});
    await A.one(text, who, rate);
    el?.classList.remove('playing');
  }
  if (my === A.seq) btn?.classList.remove('on');
};
/* La melodía de los aciertos: la canción de Sícilo (Seikilos), grabada en una estela griega hacia los siglos I-II d. C.,
   la composición musical completa más antigua que se conserva. Transcripción moderna usual, con el ritmo simplificado. */
const SIC = [[440, 1], [659.3, 1], [659.3, 2], [554.4, .5], [587.3, .5], [659.3, 1], [587.3, 2], [554.4, .5], [587.3, .5], [659.3, 1], [587.3, .5], [554.4, .5], [392, 1], [440, 1], [392, .5], [370, 1.5], [440, 1], [554.4, 1], [659.3, 1], [587.3, .5], [554.4, .5], [587.3, 1], [554.4, 1], [440, 1], [392, .5], [370, 1.5], [440, 1], [554.4, 1], [392, 1], [587.3, 1], [659.3, 1], [554.4, 1], [440, 1], [440, .5], [370, .5], [329.6, 3]];
const nota = (f, t, d, v = .16) => { const c = A.ctxGet(), o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.type = 'triangle'; o2.frequency.value = f * 2; o2.type = 'sine'; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); o2.connect(g); g.connect(c.destination); o.start(t); o2.start(t); o.stop(t + d + .05); o2.stop(t + d + .05); };
const suena = ok => {
  if (!S.sfx) return;
  try { const c = A.ctxGet(); c.state === 'suspended' && c.resume(); const t = c.currentTime + .02;
    if (ok) { S.nota = ((S.nota || 0) + 2) % SIC.length; const i = S.nota; nota(SIC[i][0], t, .7); nota(SIC[(i + 1) % SIC.length][0], t + .16, .9); } else nota(196, t, .35, .07);
  } catch (e) {}
};
const cancion = () => { if (!S.sfx) return; try { const c = A.ctxGet(); c.resume(); let t = c.currentTime + .1; for (const [f, d] of SIC) { nota(f, t, d * .55 + .5, .13); t += d * .3; } } catch (e) {} };

/* ---------- Texto latino con palabras tocables ---------- */
const WRE = /^([^A-Za-zÀ-ɏ]*)([A-Za-zÀ-ɏ]+)(.*)$/s;
const words = (s, an) => String(s).split(/(\s+)/).map(t => {
  const m = t.match(WRE); if (!m) return esc(M(t));
  const k = L.find(m[2]), a = an && an[plain(m[2])];
  return (k || a) ? `${esc(M(m[1]))}<span class="w" ${k ? `data-k="${k}"` : ''} data-f="${esc(m[2])}" ${a ? `data-a="${esc(a)}"` : ''} role="button" tabindex="0">${esc(M(m[2]))}</span>${esc(M(m[3]))}` : esc(M(t));
}).join('');
const isLat = s => /[āēīōūȳĀĒĪŌŪ]/.test(s) && !/[¿¡ñáéíóú]/.test(s);
const ESP = /(^|[^\wāēīōūȳ])(el|los|las|una|unas|unos|del|que|y|con|para|por|se|piden|más|significa)(?![\wāēīōūȳ])/i, letra = s => isLat(s) && !ESP.test(s);
const lat1 = v => v.la.split(',')[0].trim();
const learn = (text, d = 1) => {
  const seen = new Set(), t = today();
  String(text).split(/[^A-Za-zÀ-ɏ]+/).forEach(w => {
    const k = w && L.find(w); if (!k || seen.has(k)) return; seen.add(k);
    S.mastery[k] = Math.max(0, Math.min(3, (S.mastery[k] || 0) + d));
    if (S.mastery[k] >= 1 && !S.srs[k]) S.srs[k] = {b: 0, d: t + 1};
  });
};
/* Respuesta escrita: no exige macrones ni distingue u/v, i/j o mayúsculas. */
const norm = s => plain(s).replace(/v/g, 'u').replace(/j/g, 'i').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
const completa = it => { const p = it.o[0].split(/\s*…\s*/); let k = 0; return it.text.replace(/___/g, () => p[Math.min(k++, p.length - 1)]).replace(/\s+/g, ' ').trim(); };
const orden = it => { const s = it.ans.join(' ').replace(/\s+([.,;:!?])/g, '$1').trim(); return /[.!?]$/.test(s) ? s : s + '.'; };

/* ---------- Mosaico: cada dibujo se convierte en teselas ---------- */
const COL = {};
const teselas = key => COL[key] || (COL[key] = new Promise(res => {
  const W = 24, H = 18, im = new Image();
  im.onload = () => { try { const c = document.createElement('canvas'); c.width = 240; c.height = 180; const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(im, 0, 0, 240, 180); const d = x.getImageData(0, 0, 240, 180).data, out = [];
    for (let r = 0; r < H; r++) for (let q = 0; q < W; q++) { let a = [0, 0, 0], n = 0; for (let j = 2; j < 9; j += 3) for (let i = 2; i < 9; i += 3) { const p = ((r * 10 + j) * 240 + q * 10 + i) * 4; a[0] += d[p]; a[1] += d[p + 1]; a[2] += d[p + 2]; n++; } out.push(a.map(v => v / n)); } res(out); } catch (e) { res(null); } };
  im.onerror = () => res(null);
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="240" height="180">${L.emblema(key)}</svg>`);
}));
const fracMos = c => { const n = nIt(c), h = Math.min(n, listo(c) ? n : hechos(c)); const ks = (c.mosaic || []).filter(k => VOCAB[k]); const w = ks.length ? ks.filter(k => (S.mastery[k] || 0) >= 2).length / ks.length : 1; return h >= n ? .7 + .3 * w : h / n * .7; };
const pinta = async (cv, key, frac, anima) => {
  const t = await teselas(key); if (!t || !cv.isConnected) return;
  const W = 24, H = 18, s = Math.max(4, Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1) / W)) || 8, r = rng(key.length * 97 + key.charCodeAt(1) * 31 + (key.charCodeAt(2) || 7));
  cv.width = W * s; cv.height = H * s; const x = cv.getContext('2d');
  const css = getComputedStyle(document.documentElement), junta = css.getPropertyValue('--junta'), vac = css.getPropertyValue('--vacia').trim().slice(1).match(/../g).map(h => parseInt(h, 16));
  const ord = shuffle([...Array(W * H).keys()], r).sort((a, b) => { const d = i => Math.abs(i % W - 11.5) / 12 + Math.abs(Math.floor(i / W) - 8.5) / 9; return d(a) - d(b) + (a * 7919 % 13 - b * 7919 % 13) * .03; });
  const J = t.map(() => [r(), r(), r(), r(), r()]);
  const uno = (i, on) => { const q = i % W, f = Math.floor(i / W), j = J[i], o = s * .13, X = q * s, Y = f * s; const v = 1 + (j[4] - .5) * .2; x.fillStyle = junta; x.fillRect(X, Y, s, s); x.fillStyle = `rgb(${t[i].map((c, z) => (on ? Math.min(255, c * v) : c * .2 + vac[z] * .8) | 0).join()})`; x.beginPath(); x.moveTo(X + o * j[0] + .5, Y + o * j[1] + .5); x.lineTo(X + s - o * j[2] - .5, Y + o * j[3] + .5); x.lineTo(X + s - o * j[1] - .5, Y + s - o * j[0] - .5); x.lineTo(X + o * j[3] + .5, Y + s - o * j[2] - .5); x.fill(); };
  const N = Math.round(frac * W * H), de = anima != null && !reduce.matches ? Math.round(anima * W * H) : N;
  ord.forEach((i, k) => uno(i, k < de));
  if (de < N) { let k = de; const paso = () => { if (!cv.isConnected) return; for (let z = 0; z < 5 && k < N; z++) uno(ord[k++], true); if (k < N) requestAnimationFrame(paso); }; setTimeout(paso, 350); }
};
const mos = (key, frac, extra = '') => `<canvas class="mos" data-mos="${key}" data-fr="${frac}" ${extra} role="img" aria-label="Mosaico de ${esc(BY[key].title)}: ${Math.round(frac * 100)} %"></canvas>`;
const verMos = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { verMos.unobserve(e.target); const d = e.target.dataset; pinta(e.target, d.mos, +d.fr, d.de == null ? null : +d.de); } }), {rootMargin: '200px'});
const mosaicos = () => $$('canvas[data-mos]').forEach(c => verMos.observe(c));

/* ---------- Marco ---------- */
let vista = 'via', cur = null, Q = null, pos = 0, ses = null, picked = null, built = [], ans = false, pr = null, talk = null, t0 = Date.now(), pausa = false, sub = null;
const TABS = [['via', 'Via', 'El camino'], ['verba', 'Verba', 'Palabras'], ['ludi', 'Lūdī', 'Juegos'], ['biblio', 'Bibliothēca', 'Lecturas'], ['ego', 'Ego', 'Tu avance']];
const vence = () => { const t = today(); return Object.keys(S.srs).filter(k => VOCAB[k] && S.srs[k].d <= t).length + Object.keys(S.sv).filter(k => S.sv[k].d <= t).length; };
const nav = () => { const v = vence(); $('#nav').innerHTML = `<div class="marca">${lampSvg(.8)}<b>Lucerna</b></div>` + TABS.map(([k, n, d]) => `<button data-tab="${k}" class="${vista === k ? 'on' : ''}" ${vista === k ? 'aria-current="page"' : ''}>${ICON[k]}<b>${n}</b><span>${d}</span>${k === 'verba' && v ? `<i aria-label="${v} palabras para repasar">${v}</i>` : ''}</button>`).join(''); };
const pagina = (v, html) => {
  A.stop(); cierra(); vista = v; Q = null; cur = null; ses = null; document.body.dataset.v = v; document.body.classList.remove('lec');
  $('#app').innerHTML = html; $('#pie').hidden = true; $('#pie').innerHTML = ''; nav(); mosaicos(); scrollTo(0, 0); save();
};
const aviso = t => { const d = $('#aviso'); d.textContent = t; d.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => d.classList.remove('on'), 3200); };
let foco = null;
const cierra = () => { $('#capa').innerHTML = ''; document.body.classList.remove('conh'); if (foco && foco.isConnected) foco.focus(); foco = null; };
const hoja = (html, cls = '') => { foco = document.activeElement; $('#capa').innerHTML = `<div class="velo" data-x="1"></div><div class="hoja ${cls}" role="dialog" aria-modal="true" tabindex="-1"><button class="ib x" data-x="1" aria-label="Cerrar">${ICON.close}</button>${html}</div>`; document.body.classList.add('conh'); $('.hoja').focus(); mosaicos(); };
const tema = () => { document.documentElement.dataset.nox = S.nox === 'nox' || (S.nox === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches) ? '1' : ''; $('meta[name=theme-color]').content = document.documentElement.dataset.nox ? '#141c33' : '#c8362b'; };

/* ---------- Armar una lección: tres itinera por capítulo ----------
   I Lege: apuesta, historia, comprensión, orden y oído. II Exercē: la regla y la práctica.
   III Loquere: conversar, leer más, escribir, repasar y pensar. */
const ITER = [['Lege', 'La historia', 'Leer y escuchar'], ['Exercē', 'La regla', 'Descubrir y practicar'], ['Loquere', 'Tu voz', 'Hablar, leer y escribir']];
const prepara = (key, it, seed) => {
  const c = BY[key], r = rng(seed), ls = c.lesson.map(x => ({...x})), q = [];
  const de = (...st) => ls.filter(x => st.includes(x.step));
  if (c.kind === 'probatio') q.push(...ls.filter(x => x.t !== 'cando'));
  else if (it === 1) {
    if (c.pre) q.push({t: 'pre', step: 0, q: c.pre.q, o: c.pre.o, ex: c.pre.rev});
    q.push(...de(0), ...de(1));
    const lin = c.story.filter(l => l.la.split(/\s+/).length <= 9);
    const nS = c.story.length, cu = [0, 1, 2, 3].map(i => Math.floor((i + r() * .8) * nS / 4));   // un momento de cada cuarto de la historia
    q.push({t: 'ordo', step: 1, kick: 'Ōrdō · reconstruye la historia', lines: cu.map(i => c.story[i])});
    shuffle(lin, r).slice(0, 2).forEach(l => q.push({t: 'auri', step: 1, kick: 'Audī · solo con el oído', la: l.la, w: l.w, es: l.es, o: [l.es, ...shuffle(c.story.filter(x => x.es !== l.es), r).slice(0, 2).map(x => x.es)]}));
  } else if (it === 2) {
    q.push(...de(2)); const pr = de(3), cz = pr.filter(x => x.t === 'cloze');
    if (c.order >= 4) cz.filter(x => /^[a-zāēīōūȳ]+$/i.test(x.o[0]) && !/___\S*\s*…/.test(x.text)).slice(-2).forEach(x => { x.t = 'typa'; });
    q.push(...pr);
    const d = shuffle(c.story.filter(l => { const n = l.la.split(/\s+/).length; return n >= 3 && n <= (c.order < 8 ? 6 : 8) && !/[«»…]/.test(l.la); }), r)[0];
    if (d) q.push({t: c.order < 6 ? 'dictf' : 'dict', step: 3, kick: 'Dictātum · escribe lo que oyes', la: d.la, w: d.w, es: d.es});
  } else {
    const s4 = de(4), s6 = de(6); q.push(...s4, ...de(5));
    if (c.altera) { q.push({t: 'altera', step: 4, alt: c.altera}); c.altera.q.forEach(x => q.push({t: 'mc', step: 4, kick: 'Intellege · ' + (c.order > 24 ? 'la lámpara cuenta' : 'Ferox cuenta'), q: x.q, o: x.o, a: 0, ex: x.ex || ''})); }
    const e = L.SCRIBE && L.SCRIBE[key]; if (e) q.push({t: 'scribe', step: 4, ...e});
    q.push(...s6);
  }
  q.forEach(x => {
    if (x.o) x.ord = shuffle(x.o.map((_, i) => i), r);
    if (x.t === 'build') x.ord = shuffle(x.words.map((_, i) => i), r);
    if (x.t === 'dictf') { x.ans = x.la.replace(/[.,;:!?]/g, '').split(/\s+/); x.words = [...x.ans]; x.ord = shuffle(x.words.map((_, i) => i), r); }
    if (x.t === 'pairs') x.ord = shuffle(x.pairs.map((_, i) => i), r);
    if (x.t === 'ordo') x.ord = shuffle([0, 1, 2, 3].slice(0, x.lines.length), r);
    if (x.t === 'pics') x.items = x.items.map(([w, o]) => [w, shuffle(o, r)]);
    if (x.t === 'talk') x.turns = x.turns.map(t => ({...t, ord: shuffle(t.o.map((_, i) => i), r)}));
    if (/te parece la más actual/.test(x.q || '')) x.libre = 1;
  });
  return q;
};
const PUNTUA = new Set(['mc', 'grammar', 'cloze', 'typa', 'pairs', 'build', 'dict', 'dictf', 'ordo', 'auri']);
const empieza = (key, it, desde) => {
  const c = BY[key], p = desde && S.pos && S.pos.key === key && S.pos.it === it ? S.pos : null;
  const seed = p ? p.seed : (Date.now() % 1e6) + 7;
  S.cur = key; ses = {key, it, seed, ok: p ? p.ok : 0, n: p ? p.n : 0, t: Date.now(), lit: [], fr0: fracMos(c), fallos: p ? p.f || [] : []};
  Q = prepara(key, it, seed); ses.f = p ? (p.f || []) : []; ses.f.forEach(i => Q[i] && Q.push({...Q[i], otra: 1}));
  pos = p ? Math.min(p.i, Q.length - 1) : 0; vista = 'lec'; marcaDia(); document.body.classList.add('lec'); document.body.dataset.v = it === 1 ? 'via' : it === 2 ? 'verba' : 'ludi';
  dibuja();
};
const guardaPos = () => { if (ses && ses.key) S.pos = {key: ses.key, it: ses.it, i: pos, seed: ses.seed, ok: ses.ok, n: ses.n, f: ses.f}; save(); };
const sigue = () => { pos++; if (pos >= Q.length) return ses.fin ? ses.fin() : termina(); dibuja(); };
const marcoLec = () => {
  const c = ses.key && BY[ses.key], pct = Math.round(100 * pos / Q.length);
  const nom = ses.titulo || (c.kind === 'probatio' ? label(c) : `${label(c)} · iter ${ROM(ses.it)}`);
  return `<div class="lcab"><button class="ib" data-act="sal" aria-label="Salir">${ICON.close}</button><div class="calz" role="progressbar" aria-label="Avance" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i><span class="can" style="left:${pct}%">${FEROX}</span></div><span class="cnt">${pos + 1}/${Q.length}</span></div>
  <div class="lfondo">${L.paisaje(ses.lugar || L.LUGAR[ses.key] || 'via', (c ? c.order * 2 | 0 : 3) + 1)}<div class="lnom"><small>${esc(M(nom))}</small><b>${esc(M(ses.sub || (c ? c.title : '')))}</b></div></div><section class="tarj" id="tj" tabindex="-1"></section>`;
};
const FEROX = '<svg viewBox="0 0 60 44" aria-hidden="true"><path d="M6 14 Q1 10 3 4 Q8 8 12 14 H34 L38 5 L43 10 L54 14 L52 20 L44 22 L42 28 V42 H37 V31 H17 V42 H12 V30 Q5 26 6 14Z" fill="#8a4f28"/><path d="M34 14 L40 24" stroke="#c8362b" stroke-width="4"/><circle cx="45" cy="13" r="1.800" fill="#1d1d1d"/></svg>';
const dibuja = () => {
  A.stop(); cierra(); cur = Q[pos]; picked = null; built = []; ans = false; pr = null;
  if (ses.key) { const c = chs(ses.key); c.maxStep = Math.max(c.maxStep || 0, cur.step || 0); guardaPos(); }
  $('#app').innerHTML = marcoLec(); $('#pie').hidden = false; $('#pie').className = '';
  (V[cur.t] || V.mc)(); scrollTo(0, 0); $('#tj').focus({preventScroll: true});
  if (!pausa && Date.now() - t0 > 25 * 6e4) { pausa = true; hoja(`${noctua('mid')}<h2>Llevas 25 minutos</h2><p>Buen trabajo. Descansa la vista, toma agua y camina un poco: el descanso también fija lo aprendido. Tu avance ya está guardado.</p><button class="btn" data-x="1">Seguir un rato más</button><button class="btn sec" data-act="sal2">Terminar por hoy</button>`); }
};
const T = h => { $('#tj').innerHTML = h; };
const pieB = (txt, id = 'sig', dis = false, extra = '') => { $('#pie').innerHTML = `${extra}<button class="btn" id="${id}" ${dis ? 'disabled' : ''}>${txt}</button>`; };
const quien = w => PEOPLE[w] || PEOPLE.N;
const kick = t => `<p class="kick">${esc(cur.otra ? 'Iterum · una que fallaste antes' : t)}</p>`;
const qh = q => (cur.lat || letra(q) || /^[A-Z][a-zā-ū]+ (est|sunt)\b/.test(q)) ? `<span class="lat">${words(q)}</span>` : esc(M(q));
const opciones = (o, ord) => `<div class="ops">${ord.map((k, i) => `<button class="op" data-o="${k}"><kbd>${i + 1}</kbd><span class="${letra(o[k]) || cur.lat ? 'lat' : ''}">${esc(M(o[k]))}</span></button>`).join('')}</div>`;
const nota2 = () => cur.note ? `<button class="porq" data-act="nota">¿Por qué esta actividad?</button>` : '';
const linea = (l, k, an) => `<div class="lin" data-w="${l.w || 'N'}">${l.pic ? `<span class="pic">${pic(l.pic)}</span>` : ''}<div class="lt">${l.w && l.w !== 'N' ? `<p class="qn" style="--q:${quien(l.w).color}">${esc(M(quien(l.w).name))}</p>` : ''}<p class="lat gr" id="l${k}">${words(l.la, an)}</p>${l.gl && l.gl.length ? `<p class="gl">${l.gl.map(g => `<span>${esc(M(g))}</span>`).join('')}</p>` : ''}<p class="tr" ${S.aux ? '' : 'hidden'}>${esc(l.es)}</p></div><div class="lb">${playBtn(`data-l="${k}"`)}<button class="ib tq" data-tr="${k}" aria-label="Ver la traducción">ES</button></div></div>`;
const herr = (cine) => `<div class="herr"><button class="chip" data-act="todo">${ICON.play} Audī omnia</button><button class="chip" data-act="lento">${ICON.slow} Lentē</button><button class="chip ${S.aux ? 'on' : ''}" data-act="aux" aria-pressed="${!!S.aux}">Traducción</button></div>`;
const lineas = () => cur.t === 'altera' ? cur.alt.lines : cur.t === 'reading' ? cur.lines : cur.story || BY[ses.key].story;
const CINE = () => window.LUCERNA_CINE !== false && ses.key;
const V = {
  pre() {
    T(`<p class="kick">Antes de leer · haz tu apuesta</p><h2>${esc(M(cur.q))}</h2><p class="mut">No hay respuesta mala: adivinar primero ayuda a fijarse después.</p>${opciones(cur.o, cur.ord)}`); pieB('Elige una', 'sig', true);
  },
  story() {
    const c = BY[ses.key];
    T(`${kick(cur.kick || 'Lege · la historia')}<h2 class="lat">${esc(M(c.title))}</h2><p class="mut">Mira el dibujo, escucha y adivina. Toca una palabra si te hace falta.</p>
    ${CINE() ? `<button class="cineb" data-act="cine"><img src="cine/carteles/${ses.key}.webp" alt="" loading="lazy" onerror="this.remove()"><span>${ICON.film}<b>Ver la escena en 3D</b><small>Con voces y subtítulos</small></span></button>` : ''}${herr()}<div class="hist">${lineas().map((l, k) => linea(l, k)).join('')}</div>`); pieB('Intellēxī · ya la entendí');
  },
  reading() {
    T(`${kick(cur.kick || 'Lege · texto antiguo')}<h2 class="lat">${esc(M(cur.title))}</h2><p class="fte">${esc(cur.src)}</p>${cur.intro ? `<p>${esc(M(cur.intro))}</p>` : ''}${herr()}<div class="hist rollo">${cur.lines.map((l, k) => linea({...l, w: cur.w || 'N'}, k, cur.an)).join('')}</div>`); pieB('Lēgī · ya lo leí');
    S.read[ses.key + ':' + cur.title] = 1;
  },
  altera() {
    T(`${kick('Lēctiō altera · léela sin prisa')}<h2 class="lat">${esc(M(cur.alt.title))}</h2><p class="mut">${esc(M(cur.alt.who))}. Todas las palabras están al alcance: tócalas si dudas.</p>${herr()}<div class="hist">${cur.alt.lines.map((l, k) => linea(l, k)).join('')}</div>`); pieB('Lēgī · ya lo leí');
  },
  mc() {
    const li = cur.listen, au = li || cur.w || isLat(cur.q) || cur.lat;
    T(`${kick(cur.kick || 'Intellege')}${cur.pic ? `<span class="pic gran">${pic(cur.pic)}</span>` : ''}<div class="preg">${au && A.find(cur.q, cur.w || 'C') ? playBtn('data-q="1"', li) : ''}<h2>${qh(cur.q)}</h2></div>${opciones(cur.o, cur.ord)}${nota2()}`);
    pieB(cur.libre ? 'Elige la tuya' : 'Elige una respuesta', 'sig', true); if (li) setTimeout(() => $('[data-q]')?.click(), 350);
  },
  auri() {
    T(`${kick(cur.kick)}<div class="oido">${playBtn('data-la="1"', 1)}<button class="chip" data-la="l">${ICON.slow} Lentē</button></div><h2>¿Qué dijo ${esc(M(quien(cur.w).name))}?</h2>${opciones(cur.o, cur.ord)}`); pieB('Elige una respuesta', 'sig', true); setTimeout(() => $('[data-la]')?.click(), 350);
  },
  grammar() {
    T(`${kick(cur.kick || 'Invenī · descubre la regla')}<div class="ej">${(cur.ex2 || []).map(p => `<div>${p.map(x => `<p class="lat">${M(x)}</p>`).join('')}</div>`).join('')}</div><h2>${esc(M(cur.q))}</h2>${opciones(cur.o, cur.ord)}${nota2()}`); pieB('Elige una respuesta', 'sig', true);
  },
  rule() {
    const c = BY[ses.key], R = cur.r != null ? [c.rules[cur.r]] : c.rules;
    T(`${kick('Rēgula · ahora sí, la regla')}${R.map(x => `<h2>${esc(M(x.title))}</h2>${regla(x)}`).join('')}${nota2()}`); pieB('Entendido');
  },
  cloze() {
    T(`${kick(cur.kick || 'Exercē')}<p class="lat hue">${esc(M(cur.text)).replace(/___/g, '<span class="hu">?</span>')}</p>${opciones(cur.o, cur.ord)}${nota2()}`); pieB('Elige una respuesta', 'sig', true);
  },
  typa() {
    T(`${kick('Scrībe · completa la palabra')}<p class="lat hue">${esc(M(cur.text)).replace('___', `<input id="in" class="lat" style="width:${Math.max(3, cur.o[0].length + 2)}ch" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Escribe lo que falta">`)}</p><p class="mut">No necesitas poner las rayitas (ā, ē). <button class="lk" data-act="pista">Ver opciones</button></p><div id="pst"></div>`); pieB('Comprobar', 'chk', true); setTimeout(() => $('#in')?.focus({preventScroll: true}), 200);
  },
  pairs() {
    const b = shuffle(cur.pairs.map((_, i) => i), rng(ses.seed + pos)); pr = {a: null, ok: 0, mal: 0};
    T(`${kick(cur.kick || 'Verba')}<h2>${esc(cur.q)}</h2><div class="pares"><div>${cur.ord.map(i => `<button class="op lat" data-pa="${i}">${esc(M(cur.pairs[i][0]))}</button>`).join('')}</div><div>${b.map(i => `<button class="op ${isLat(cur.pairs[i][1]) ? 'lat' : ''}" data-pb="${i}">${esc(M(cur.pairs[i][1]))}</button>`).join('')}</div></div>${nota2()}`); pieB('Une las parejas', 'sig', true);
  },
  build() { fichas(`${kick(cur.kick || 'Compōne')}<h2>${qh(cur.q)}</h2>`); },
  dictf() { fichas(`${kick(cur.kick)}<div class="oido">${playBtn('data-la="1"', 1)}<button class="chip" data-la="l">${ICON.slow} Lentē</button></div>`); setTimeout(() => $('[data-la]')?.click(), 350); },
  dict() {
    T(`${kick(cur.kick)}<div class="oido">${playBtn('data-la="1"', 1)}<button class="chip" data-la="l">${ICON.slow} Lentē</button></div><textarea id="in" class="lat" rows="2" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Scrībe hīc…" aria-label="Escribe lo que oyes"></textarea><p class="mut">Sin rayitas y sin miedo: cuentan las palabras, no la puntuación.</p>`); pieB('Comprobar', 'chk', true); setTimeout(() => $('[data-la]')?.click(), 350);
  },
  ordo() {
    T(`${kick(cur.kick)}<h2>¿En qué orden aparecen en la historia?</h2><p class="mut">Toca primero la que va al comienzo.</p><div class="ordo">${cur.ord.map(i => `<button class="op" data-or="${i}"><i></i><span><b class="lat">${esc(M(cur.lines[i].la))}</b></span></button>`).join('')}</div>`); pieB('Comprobar', 'chk', true);
  },
  talk() { talk = {k: 0, log: [], ok: 0}; charla(); },
  pics() { talk = {k: 0, ok: 0}; tarjeta(); },
  scribe() {
    const g = S.scripta[ses.key] || '';
    T(`${kick('Scrībe · tu propio latín')}<h2>${esc(cur.q)}</h2><p class="ayu">${cur.w.map(w => `<span class="lat">${esc(M(w))}</span>`).join('')}</p><textarea id="in" class="lat" rows="4" autocapitalize="sentences" autocorrect="off" spellcheck="false" placeholder="Scrībe hīc…" aria-label="Tu texto en latín">${esc(g)}</textarea><div id="mod"></div>`); pieB('Comparar con un modelo', 'mdl', !g, `<button class="btn sec" id="sig">Ahora no</button>`);
  },
  sent() {
    const s = cur.sent || BY[ses.key].sent, g = S.notes[ses.key] || '';
    T(`${kick('Cōgitā · sentencia antigua')}<blockquote class="senten">${playBtn('data-s="1"')}<p class="lat">${words(s.la)}</p><p class="tr">${esc(s.es)}</p><footer>${esc(s.src)}</footer></blockquote>${s.know && s.know.length ? `<p class="mut">Ya conocías: ${s.know.map(k => VOCAB[k] ? `<i class="lat">${esc(M(lat1(VOCAB[k])))}</i>` : '').filter(Boolean).join(', ')}.</p>` : ''}<h2>${esc(s.ask)}</h2><textarea id="in" rows="4" placeholder="Escribe lo que piensas, en español o en latín…" aria-label="Tu reflexión">${esc(g)}</textarea><p class="mut">Queda en tu cuaderno, solo en este aparato.</p>`); pieB('Continuar');
  },
  cando() {
    const c = BY[ses.key], d = chs(ses.key).cando;
    T(`${kick('Tū ipse · mírate')}<h2>¿Qué puedes hacer ya?</h2><div class="cando">${c.cando.map((x, i) => `<div><p>${esc(M(x))}</p><div class="tri" role="group">${['Todavía no', 'Con ayuda', 'Sí'].map((z, j) => `<button data-cd="${i}" data-v="${j}" class="${d[i] === j || (d[i] === true && j === 2) ? 'on' : ''}">${z}</button>`).join('')}</div></div>`).join('')}</div>`); pieB('Terminar');
  }
};
const regla = R => `${R.intro ? `<p>${esc(M(R.intro))}</p>` : ''}${R.rows ? `<div class="tsc" tabindex="0"><table><thead><tr>${R.rows[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${R.rows.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td class="lat">${esc(M(c))}</td>` : `<th scope="row">${esc(M(c))}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${R.es && R.es.length ? `<div class="ojo"><b>Ojo si hablas español</b><ul>${R.es.map(x => `<li>${esc(M(x))}</li>`).join('')}</ul></div>` : ''}`;
const fichas = cab => { cur._c = cab; T(`${cab}<div class="linea lat" id="bl" aria-live="polite">${built.map((i, k) => `<button class="fi" data-q0="${k}">${esc(M(cur.words[i]))}</button>`).join('') || '<span class="mut">Toca las fichas en orden</span>'}</div><div class="fis lat">${cur.ord.map(i => `<button class="fi" data-f0="${i}" ${built.includes(i) ? 'disabled' : ''}>${esc(M(cur.words[i]))}</button>`).join('')}</div>${nota2()}`); pieB('Comprobar', 'chk', !built.length); };

/* Conversación: se responde eligiendo, y luego se dice en voz alta. */
const charla = () => {
  const t = talk, u = cur.turns[t.k], ow = cur.w || 'C', o = quien(ow);
  T(`${kick('Loquere · conversa con ' + o.name)}<div class="chat">${t.log.map(([w, la, es]) => `<div class="glo ${w === 'Y' ? 'y' : ''}"><b style="--q:${quien(w).color}">${esc(M(quien(w).name))}</b><p class="lat">${words(la)}</p>${S.aux && es ? `<p class="tr">${esc(es)}</p>` : ''}</div>`).join('')}${u ? `<div class="glo"><b style="--q:${o.color}">${esc(M(o.name))}</b><div class="preg">${playBtn('data-tc="1"')}<p class="lat">${words(u.c)}</p></div><p class="tr" ${S.aux ? '' : 'hidden'}>${esc(u.es)}</p></div>` : `<p class="fin">Colloquium cōnfectum: conversación terminada.</p>`}</div>${u ? `<div class="ops" id="top">${u.ord.map((k, i) => `<button class="op" data-to="${k}"><kbd>${i + 1}</kbd><span class="lat">${esc(M(u.o[k]))}</span></button>`).join('')}</div><div id="gr"></div>` : ''}`);
  if (u) { pieB('Elige tu respuesta', 'sig', true); setTimeout(() => $('[data-tc]')?.click(), 300); } else { S.talks = (S.talks || 0) + 1; pieB('Continuar'); }
};
/* Tarjetas de memoria del capítulo. */
const tarjeta = () => {
  const x = cur.items[talk.k]; if (!x) return sigue();
  const v = VOCAB[x[0]]; ans = false;
  T(`${kick('Repete · ' + (talk.k + 1) + ' de ' + cur.items.length)}<div class="naip"><span class="pic gran">${v.pic ? pic(v.pic) : ''}</span>${v.def && !v.pic ? `<p class="lat">${esc(M(v.def))}</p>` : ''}<p class="mut">${v.pic ? esc(v.def ? M(v.def) : '') : ''}</p></div><h2>¿Qué palabra es?</h2><div class="ops">${x[1].map((k, i) => `<button class="op" data-pi="${k}"><kbd>${i + 1}</kbd><span class="lat">${esc(M(lat1(VOCAB[k])))}</span></button>`).join('')}</div>`); pieB('Elige una', 'sig', true);
};

/* ---------- Responder ---------- */
const BIEN = ['Optimē!', 'Rēctē!', 'Euge!', 'Bene!', 'Sīc est!'], MAL = ['Casi.', 'Todavía no.', 'Mira otra vez.'];
const enunciado = () => [cur.kick, cur.q || cur.text || cur.la || (cur.t === 'pairs' ? 'parejas' : cur.t === 'build' ? (cur.ans || []).join(' ') : '')].filter(Boolean).join(': ').slice(0, 220);
const veredicto = (ok, ex, buena, audio) => {
  ans = true; const re = cur.otra;
  if (!re && !cur.libre) { ses.n++; if (ses.key) reg.respuesta(ses.key, enunciado(), ok); if (ok) ses.ok++; else if (ses.key && !ses.f.includes(pos)) { ses.f.push(pos); Q.push({...cur, otra: 1, ord: cur.ord && shuffle(cur.ord)}); } }
  if (ok) oleum(re ? 1 : 2);
  suena(ok || cur.libre);
  const p = $('#pie'); p.className = cur.libre ? 'bien' : ok ? 'bien' : 'mal';
  p.innerHTML = `<div class="ver" role="status"><b class="${ok ? 'lat' : ''}">${cur.libre ? 'Tu elección vale' : ok ? BIEN[(pos + ses.n) % BIEN.length] : MAL[pos % MAL.length]}</b>${!ok && buena ? `<p>La respuesta es <strong class="lat">${esc(M(buena))}</strong></p>` : ''}${ex ? `<p>${esc(M(ex))}</p>` : ''}</div><button class="btn" id="sig">${pos + 1 >= Q.length ? 'Terminar' : 'Continuar'}</button>`;
  if (audio && A.find(audio[0], audio[1] || 'N')) setTimeout(() => ans && A.play([audio]), ok ? 450 : 700);
  if (ses.key) guardaPos(); $('#sig').focus({preventScroll: true});
};
const responde = k => {
  if (ans) return; const bs = $$('#tj [data-o]');
  if (cur.t === 'pre') { bs.forEach(b => b.classList.toggle('el', +b.dataset.o === k)); ans = true; ses.ap = k; ses.preRev = cur; $('#pie').className = 'bien'; $('#pie').innerHTML = `<div class="ver"><b>Apuesta guardada</b><p>Lee la historia y descubre si acertaste.</p></div><button class="btn" id="sig">Leer la historia</button>`; $('#sig').focus({preventScroll: true}); return; }
  const ok = cur.libre || k === (cur.a || 0);
  bs.forEach(b => { b.disabled = true; const v = +b.dataset.o; if (cur.libre) { if (v === k) b.classList.add('si'); } else if (v === (cur.a || 0)) b.classList.add('si'); else if (v === k) b.classList.add('no'); });
  let au = null;
  if (cur.t === 'cloze') { const f = completa(cur); $$('.hu').forEach((h, i) => { h.textContent = M(cur.o[0].split(/\s*…\s*/)[i] ?? cur.o[0]); h.classList.add('ok'); }); if (!/[ñáéíóú]/.test(f)) au = [f, 'N']; learn(f, ok ? 1 : 0); }
  else if (cur.t === 'auri') { au = [cur.la, cur.w]; learn(cur.la, ok ? 1 : 0); $('#tj').insertAdjacentHTML('beforeend', `<p class="lat gr rev">${words(cur.la)}</p>`); }
  else learn([cur.lat || isLat(cur.q || '') ? cur.q : '', isLat(cur.o[0]) ? cur.o[0] : ''].join(' '), ok ? 1 : 0);
  veredicto(ok, cur.ex, null, au);
};
const comprueba = () => {
  if (ans) return;
  if (cur.t === 'typa') { const v = $('#in').value, ok = norm(v) === norm(cur.o[0]); $('#in').disabled = true; $('#in').classList.add(ok ? 'si' : 'no'); const f = completa(cur); learn(f, ok ? 1 : 0); return veredicto(ok, cur.ex, ok ? null : cur.o[0], [f, 'N']); }
  if (cur.t === 'build' || cur.t === 'dictf') { const v = built.map(i => cur.words[i]).join(' '), ok = norm(v) === norm(cur.ans.join(' ')) || (cur.t === 'build' && cur.libreOrden && [...v].sort().join() === [...cur.ans.join(' ')].sort().join()); const f = cur.t === 'dictf' ? cur.la : orden(cur); $$('#tj .fi').forEach(b => { b.disabled = true; }); $('#bl').classList.add(ok ? 'si' : 'no'); learn(f, ok ? 1 : 0); const otro = !ok && cur.t === 'build' && norm(v).split(' ').sort().join() === norm(cur.ans.join(' ')).split(' ').sort().join(); 
    return veredicto(ok || otro, otro ? `Tus palabras son correctas y el latín permite ese orden. El más habitual sería: ${f}` : cur.ex || cur.es, ok || otro ? null : f, [f, cur.w || 'N']); }
  if (cur.t === 'dict') {
    const a = norm(cur.la).split(' '), b = norm($('#in').value).split(' '), n = a.length, m = Array.from({length: n + 1}, () => Array(b.length + 1).fill(0));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= b.length; j++) m[i][j] = a[i - 1] === b[j - 1] ? m[i - 1][j - 1] + 1 : Math.max(m[i - 1][j], m[i][j - 1]);
    const ok = m[n][b.length] / Math.max(n, b.length) >= .75, exa = norm(cur.la) === b.join(' '), set = new Set(b); $('#in').disabled = true; learn(cur.la, ok ? 1 : 0);
    $('#tj').insertAdjacentHTML('beforeend', `<p class="lat gr rev">${cur.la.split(/\s+/).map(w => `<span class="${set.has(norm(w)) ? 'tsi' : 'tno'}">${esc(M(w))}</span>`).join(' ')}</p>`);
    return veredicto(ok, exa ? cur.es : `${ok ? 'Bien oído. Compara con el original: ' : 'Compara con el original: '}${cur.es}`, null, [cur.la, cur.w]);
  }
  if (cur.t === 'ordo') { const ok = built.every((v, i) => v === i); $$('[data-or]').forEach(b => { b.disabled = true; const v = +b.dataset.or; b.classList.add(built[v] === v ? 'si' : 'no'); b.querySelector('i').textContent = v + 1; }); cur.lines.forEach(l => learn(l.la, 0)); return veredicto(ok, cur.lines.map((l, i) => `${i + 1}. ${l.es}`).join(' '), null); }
};
const pareja = b => {
  if (b.disabled) return; const la = b.dataset.pa, lb = b.dataset.pb;
  if (la != null) { $$('[data-pa]').forEach(x => x.classList.toggle('el', x === b)); pr.a = b; const w = cur.pairs[la][0]; if (A.find(w, 'N')) A.play([[w, 'N']]); }
  else { $$('[data-pb]').forEach(x => x.classList.toggle('el', x === b)); pr.b = b; }
  if (pr.a && pr.b) {
    const ok = pr.a.dataset.pa === pr.b.dataset.pb || cur.pairs[pr.a.dataset.pa][1] === cur.pairs[pr.b.dataset.pb][1], x = pr.a, y = pr.b; pr.a = pr.b = null; x.classList.remove('el'); y.classList.remove('el');
    if (ok) { x.classList.add('si'); y.classList.add('si'); x.disabled = y.disabled = true; learn(cur.pairs[x.dataset.pa].join(' '), 1); if (++pr.ok === cur.pairs.length) veredicto(pr.mal <= 1, pr.mal ? `Tuviste ${pr.mal} ${pr.mal === 1 ? 'tropiezo' : 'tropiezos'}. ${cur.ex || ''}` : cur.ex, null); else suena(true); }
    else { pr.mal++; suena(false); [x, y].forEach(z => { z.classList.add('no'); setTimeout(() => z.classList.remove('no'), 550); }); }
  }
};
const dice = k => {                                                   // turno de conversación
  const u = cur.turns[talk.k]; if (ans) return; ans = true; const ok = k === (u.a || 0);
  $$('[data-to]').forEach(b => { b.disabled = true; const v = +b.dataset.to; if (v === (u.a || 0)) b.classList.add('si'); else if (v === k) b.classList.add('no'); });
  suena(ok); if (ok) oleum(2); ses.n++; if (ok) ses.ok++; if (ses.key) reg.respuesta(ses.key, 'Conversación: ' + u.c, ok); learn(u.o[u.a || 0], ok ? 1 : 0);
  const p = $('#pie'); p.className = ok ? 'bien' : 'mal'; p.innerHTML = `<div class="ver" role="status"><b>${ok ? 'Bene respondistī!' : 'Mejor así'}</b><p>${esc(M(u.ex || ''))}</p></div><button class="btn" id="tsig">Continuar</button>`;
  $('#gr').innerHTML = graba(u.o[u.a || 0]); setTimeout(() => ans && A.play([[u.o[u.a || 0], 'Y']]), 450);
};
const graba = la => `<div class="grab"><p>Ahora dilo tú: escucha, grábate y compara.</p><div>${playBtn(`data-w="${esc(la)}"`)}<button class="chip" data-act="rec" data-la="${esc(la)}">${ICON.mic} Grabar mi voz</button><span id="rec"></span></div></div>`;
let mr = null;
const rec = async b => {
  if (mr && mr.state === 'recording') return mr.stop();
  try {
    A.stop(); const s = await navigator.mediaDevices.getUserMedia({audio: true}), ch = []; mr = new MediaRecorder(s);
    mr.ondataavailable = e => ch.push(e.data);
    mr.onstop = () => { s.getTracks().forEach(t => t.stop()); b.classList.remove('on'); b.innerHTML = ICON.mic + ' Grabar otra vez'; const h = $('#rec'); if (!h) return; const u = URL.createObjectURL(new Blob(ch, {type: mr.mimeType})); h.innerHTML = `<audio controls src="${u}"></audio><small>¿Las vocales con rayita te salieron más largas? Tu voz no sale de este aparato.</small>`; };
    mr.start(); b.classList.add('on'); b.textContent = 'Detener'; setTimeout(() => mr && mr.state === 'recording' && mr.stop(), 12000);
  } catch (e) { aviso('No pude usar el micrófono. Dilo en voz alta: también sirve.'); }
};

/* ---------- Terminar un iter ---------- */
const termina = () => {
  const c = BY[ses.key], pct = ses.n ? ses.ok / ses.n : 1, prob = c.kind === 'probatio', pasa = !prob || pct >= .6, st = chs(c.key), ant = rank();
  const era = listo(c), ya = !!st.it[ses.it]; if (pasa) { st.it[ses.it] = Math.max(st.it[ses.it] || 0, Math.round(pct * 100) / 100 || .01); if (hechos(c) >= nIt(c)) st.done = true; oleum(prob ? 30 : 15); }
  st.pct = Math.round(pct * 100); S.pos = null; S.t = (S.t || 0) + Math.min(60, Math.round((Date.now() - ses.t) / 6e4)); marcaDia(); save(); reg.tramo(c, ses.it, st.pct, pasa, ya);
  const fr = fracMos(c), de = ses.fr0, fal = ses.n - ses.ok, nuevoR = rank() !== ant, sg = pasa && ses.it < nIt(c) ? [c.key, ses.it + 1] : null, sc = pasa ? CH[CH.indexOf(c) + 1] : null;
  const apuesta = ses.preRev ? `<div class="apu"><b>${ses.ap === 0 ? 'Tu apuesta acertó' : 'Tu apuesta era otra, y así se aprende'}</b><p>${esc(M(ses.preRev.ex))}</p></div>` : '';
  const datos = ses; pagina('via', `<div class="finp"><div class="lfondo alto">${L.paisaje(L.LUGAR[c.key], (c.order * 2 | 0) + 1)}</div><div class="tarj fin1">
    <p class="kick">${esc(M(label(c)))}${prob ? '' : ' · iter ' + ROM(datos.it)}</p><h1 class="lat">${pasa ? (fal ? 'Bene factum!' : 'Sine ūllō errōre!') : 'Paene!'}</h1>
    <p>${!pasa ? `Acertaste ${datos.ok} de ${datos.n}. La prueba se aprueba con el 60 %. Repasa lo que dudaste y vuelve cuando quieras.` : fal ? `Acertaste ${datos.ok} de ${datos.n} a la primera, y volviste a intentar lo que fallaste.` : `Acertaste las ${datos.n} a la primera.`}</p>
    ${mos(c.key, fr, `data-de="${de}"`)}<p class="mut">${fr >= 1 ? 'Mosaico completo.' : listo(c) ? 'Las últimas teselas llegan cuando repasas las palabras de este capítulo.' : 'Cada iter que terminas coloca más teselas.'}</p>${apuesta}
    ${nuevoR ? `<p class="rango">Tu nuevo cargo: <b class="lat">${rank()}</b></p>` : ''}${prob && !pasa ? '' : `<p class="fin">${!era && listo(c) && c.end ? esc(M(c.end)) : ''}</p>`}
    <div class="bts">${sg ? `<button class="btn" data-ir="${sg.join()}">Seguir: ${ITER[sg[1] - 1][0]}</button>` : sc && pasa ? `<button class="btn" data-cap="${sc.key}">Próximo: ${esc(M(sc.title))}</button>` : prob ? `<button class="btn" data-ir="${c.key},1">Intentar otra vez</button>` : ''}<button class="btn sec" data-tab="via">Volver al camino</button></div></div></div>`);
  if (pasa) { cancion(); confeti(); }
};
const confeti = () => { if (reduce.matches) return; const f = $('#fx'); f.innerHTML = Array.from({length: 34}, (_, i) => `<i style="left:${(i * 37) % 100}%;background:var(--${['rub', 'oro', 'azu', 'ver', 'pur'][i % 5]});animation-delay:${i % 9 * .07}s;--g:${i % 2 ? 240 : -300}deg"></i>`).join(''); setTimeout(() => { f.innerHTML = ''; }, 3200); };

/* ---------- VIA: inicio y mapa ---------- */
const enigmaHoy = () => (today() * 7 + 3) % L.AENIGMATA.length;
const via = () => {
  const n = siguiente(), h = new Date().getHours(), sal = h < 5 || h >= 19 ? 'Bona nox' : 'Salvē', p = S.pos && BY[S.pos.key] ? S.pos : null, c = p ? BY[p.key] : n;
  const it = p ? p.it : [1, 2, 3].find(i => !chs(c.key).it[i]) || 1, dias = diasSem(), w = S.sem[semana()] || [], lun = semana() * 7 - 3, e = L.AENIGMATA[enigmaHoy()], eh = S.enig.d === today();
  const nuevo = !Object.keys(S.ch).some(k => hechos(BY[k] || CH[0]));
  const todo = CH.every(listo);
  pagina('via', `<header class="hero">${L.paisaje(L.LUGAR[c.key], (c.order * 2 | 0) + 1)}<div class="hin"><p class="sal lat">${sal}${S.nomen ? ', ' + esc(S.nomen) : ''}!</p><h1>${nuevo ? 'Aprende a leer a Roma en su propia lengua' : todo ? 'Llegaste al final de la calzada' : `<span class="lat">${esc(M(c.title))}</span>`}</h1><p>${nuevo ? 'Una familia de Emerita, un perro que se mete en todo y treinta y dos historias. Empieza en latín desde la primera línea.' : esc(M(c.desc))}</p>
    <button class="btn oro" data-ir="${c.key},${it}${p ? ',1' : ''}">${nuevo ? 'Empezar la primera historia' : p ? 'Seguir donde quedaste' : todo ? 'Repasar el último capítulo' : `${label(c)}: ${c.kind === 'probatio' ? 'empezar la prueba' : ITER[it - 1][0]}`}</button></div>${noctua('hn')}</header>
  <div class="cont rej"><div class="col1">
    ${reg.invita()}
    ${S.veterano && !S.vistoV3 ? `<div class="tarj nov"><b>Lucerna cambió por dentro</b><p>Tu avance sigue aquí. Ahora cada capítulo tiene tres tramos cortos, escenas en 3D, una lectura nueva y juegos.</p><button class="chip" data-act="vistoV3">Entendido</button></div>` : ''}
    ${GRADUS.map(g => mapa(g, c)).join('')}
  </div><aside class="col2">
    <section class="tarj"><h2>Tu semana</h2><p>Meta: ${S.meta} ${S.meta === 1 ? 'día' : 'días'}. ${dias >= S.meta ? 'Cumplida. Lo demás es por gusto.' : dias ? `Llevas ${dias}.` : 'Cualquier día sirve para empezar.'}</p><div class="sem">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, i) => `<span class="${w.includes(lun + i) ? 'on' : ''} ${lun + i === today() ? 'hoy' : ''}">${d}</span>`).join('')}</div>${S.plan ? `<p class="mut">Tu plan: ${esc(S.plan)}</p>` : ''}<button class="lk" data-act="plan">${S.quare ? 'Cambiar meta y plan' : 'Elegir mi meta y mi porqué'}</button></section>
    <section class="tarj enig"><h2>Enigma de hoy</h2>${noctua('mini')}<p class="eq">${esc(e.q)}</p>${eh ? `<p class="${S.enig.ok ? 'tsi' : ''}"><b>${S.enig.ok ? 'Lo resolviste.' : 'La respuesta: ' + esc(e.o[0]) + '.'}</b> ${esc(e.ex)}</p>` : `<div class="ops">${shuffle([0, 1, 2], rng(today())).map(i => `<button class="op" data-en="${i}"><span>${esc(e.o[i])}</span></button>`).join('')}</div>`}</section>
    ${vence() ? `<section class="tarj"><h2>Palabras que vuelven</h2><p>${vence()} ${vence() === 1 ? 'palabra está lista' : 'palabras están listas'} para repasar hoy.</p><button class="btn sec" data-act="repaso">Repasar</button></section>` : ''}
    ${instalada() ? '' : `<section class="tarj inst"><h2>Llévala en tu celular</h2><p>Se instala gratis, sin tienda, y funciona sin internet.</p><button class="btn sec" data-act="instalar">Cómo instalarla</button></section>`}
  </aside></div>`);
};
const mapa = (g, c) => {
  const ls = CH.filter(x => x.gradus === g.n), d = ls.filter(listo).length;
  return `<section class="reg g${g.n}"><div class="regc">${L.paisaje(['pons', 'forum', 'mare', 'roma'][g.n - 1], g.n * 5)}<div><small>Gradus ${ROM(g.n)}</small><h2 class="lat">${esc(M(g.la))}</h2><p>${esc(g.es)}</p><span class="cuen">${d} de ${ls.length}</span></div></div><ol class="calle">${ls.map((x, i) => { const op = abierto(x), li = listo(x), h = hechos(x), act = x === c; return `<li class="${i % 2 ? 'der' : ''} ${li ? 'li' : ''} ${act ? 'act' : ''} ${op ? '' : 'cer'}"><button data-cap="${x.key}" ${act ? 'aria-current="step"' : ''}>${mos(x.key, fracMos(x))}<span class="mil">${x.kind === 'probatio' ? 'P' : esc(x.n)}</span><span class="cn"><b class="lat">${esc(M(x.title))}</b><small>${li ? 'Terminado' : op ? h ? `${h} de ${nIt(x)} tramos` : x.kind === 'probatio' ? 'Prueba del nivel' : 'Por descubrir' : 'Más adelante'}</small></span></button></li>`; }).join('')}</ol></section>`;
};
const capitulo = c => {
  const op = abierto(c), p = c.kind === 'probatio';
  hoja(`<div class="capc">${mos(c.key, fracMos(c))}<div><small>${esc(M(label(c)))}</small><h2 class="lat">${esc(M(c.title))}</h2><p>${esc(M(c.desc))}</p></div></div>
  ${op ? '' : `<p class="ojo">Este capítulo usa palabras y reglas de los anteriores. Puedes abrirlo si ya sabes latín o tienes curiosidad.</p>`}
  <div class="iters">${(p ? [['Probātiō', 'Lee y demuestra lo aprendido. Se aprueba con el 60 %.', '']] : ITER).map((t, i) => { const v = chs(c.key).it[i + 1]; return `<button class="iter" data-ir="${c.key},${i + 1}" data-abre="1"><i>${v ? ICON.ok : ROM(i + 1)}</i><span><b class="lat">${t[0]}</b><small>${t[1]}${t[2] ? ' · ' + t[2] : ''}</small></span>${v ? `<em>${Math.round(v * 100)} %</em>` : ICON.next}</button>`; }).join('')}
  <button class="iter ci" data-cine="${c.key}"><i>${ICON.film}</i><span><b>Escena en 3D</b><small>Mírala, óyela o actúa un papel</small></span>${ICON.next}</button></div>`);
};
const plan = () => hoja(`<h2>Tu meta y tu porqué</h2><p>Nadie más lo ve. Cámbialo cuando quieras.</p><h3>¿Para qué quieres latín?</h3><div class="ele">${['Entender mejor el español', 'Filosofía y teología', 'Derecho', 'Leer a los clásicos', 'Curiosidad', 'Me lo pidieron'].map(x => `<button class="chip ${S.quare === x ? 'on' : ''}" data-qu="${x}">${x}</button>`).join('')}</div><h3>¿Cuántos días por semana?</h3><div class="ele">${[1, 2, 3, 4, 5].map(x => `<button class="chip ${S.meta === x ? 'on' : ''}" data-me="${x}">${x}</button>`).join('')}</div><h3>¿Cuándo y dónde?</h3><input id="pl" value="${esc(S.plan || '')}" maxlength="90" placeholder="Después de almorzar, en la biblioteca"><h3>¿Cómo te saludo? (opcional)</h3><input id="no" value="${esc(S.nomen || '')}" maxlength="24" placeholder="Un nombre o apodo"><button class="btn" data-act="planok">Guardar</button>`);

/* ---------- VERBA ---------- */
const grupoV = k => L.VERBA.find(g => g.k === k);
const palabraV = id => { const [k, i] = id.split(':'); const g = grupoV(k); return g && g.w[+i]; };
const infoK = id => id.includes(':') ? palabraV(id) : VOCAB[id];
const verba = () => {
  const v = vence(), sab = Object.keys(S.mastery).filter(k => VOCAB[k] && S.mastery[k] >= 1).length + Object.keys(S.sv).length, tot = Object.keys(VOCAB).length + L.VERBA.reduce((n, g) => n + g.w.length, 0);
  const caj = [0, 0, 0, 0, 0, 0, 0]; Object.values(S.srs).concat(Object.values(S.sv)).forEach(x => caj[Math.min(6, x.b)]++);
  pagina('verba', `<header class="cab"><h1 class="lat">Verba</h1><p>Has encontrado ${sab} de ${tot} palabras. Las que aciertas vuelven cada vez más tarde: 1, 2, 4, 8, 16 y 32 días.</p></header><div class="cont"><div class="dos">
  <section class="tarj desta"><h2>${v ? `${v} para hoy` : 'Nada pendiente hoy'}</h2><p>${v ? 'Diez minutos bastan.' : sab ? 'Puedes adelantar un repaso de las más difíciles.' : 'Las palabras llegan aquí cuando las aciertas en una historia.'}</p><button class="btn" data-act="repaso" ${sab ? '' : 'disabled'}>${v ? 'Repasar ahora' : 'Repaso libre'}</button></section>
  <section class="tarj"><h2>Tu memoria</h2><div class="cajas" role="img" aria-label="Palabras por caja: ${caj.join(', ')}">${caj.slice(0, 7).map((n, i) => `<div><i style="height:${Math.round(6 + 74 * n / Math.max(1, ...caj))}px"></i><b>${n}</b><small>${['nuevas', '1 d', '2 d', '4 d', '8 d', '16 d', '32 d'][i]}</small></div>`).join('')}</div></section></div>
  <h2 class="tit">Palabras por temas</h2><p class="mut">Un grupo de diez por capítulo. Empieza por el que te llame la atención.</p><div class="grs">${L.VERBA.map(g => { const h = g.w.filter((_, i) => S.sv[g.k + ':' + i]).length; return `<button class="gru" data-gv="${g.k}"><b class="lat">${esc(M(g.la))}</b><span>${esc(g.es)}</span><i style="--p:${h * 100 / g.w.length}%"></i></button>`; }).join('')}</div>
  <h2 class="tit">Rādīcēs: el latín escondido en tu español</h2><input id="bus" type="search" placeholder="Busca una palabra en latín o en español" aria-label="Buscar palabra"><div id="lis">${listaV('')}</div></div>`);
};
const listaV = q => {
  const n = plain(q.trim()), todo = Object.keys(VOCAB).map(k => VOCAB[k]).concat(L.VERBA.flatMap(g => g.w)), vist = new Set();
  const l = todo.filter(v => { const c = lat1(v); if (vist.has(c)) return false; const ok = n ? plain(v.la + ' ' + v.es + ' ' + (v.rad || '')).includes(n) : v.rad; if (ok) vist.add(c); return ok; });
  return (l.length ? l.slice(0, n ? 60 : 24).map(v => `<div class="fv">${playBtn(`data-w="${esc(lat1(v))}"`)}<p><b class="lat">${esc(M(v.la))}</b> ${esc(v.es)}${v.rad ? `<small>${esc(v.rad)}</small>` : ''}</p></div>`).join('') : '<p class="mut">No encontré esa palabra. Prueba con otra forma.</p>');
};
const grupo = k => { const g = grupoV(k); hoja(`<small>${esc(g.es)}</small><h2 class="lat">${esc(M(g.la))}</h2><div class="lisg">${g.w.map(w => `<div class="fv">${playBtn(`data-w="${esc(lat1(w))}"`)}<p><b class="lat">${esc(M(w.la))}</b> ${esc(w.es)}${w.rad ? `<small>${esc(w.rad)}</small>` : ''}</p></div>`).join('')}</div><button class="btn" data-pg="${k}">Practicar estas ${g.w.length}</button>`); };
/* Preguntas de repaso: cuatro formas distintas de recuperar la misma palabra. */
const pregunta = (id, r, forma) => {
  const v = infoK(id), pool = id.includes(':') ? L.VERBA.flatMap(g => g.w) : Object.values(VOCAB), otra = (f) => { const out = [], s = new Set([f(v)]); let n = 0; while (out.length < 3 && n++ < 300) { const x = pool[Math.floor(r() * pool.length)], y = f(x); if (y && !s.has(y) && !esSin(x, v)) { s.add(y); out.push(y); } } return out; };
  const b = (id.includes(':') ? S.sv[id] : S.srs[id])?.b || 0, f = forma ?? (b < 2 ? Math.floor(r() * 2) : Math.floor(r() * 4)), la = lat1(v), q = {t: 'mc', step: 5, id, a: 0, ex: v.la + ': ' + v.es + (v.rad ? '. En español: ' + v.rad : '') + '.'};
  if (f === 1) Object.assign(q, {kick: 'Verba · dilo en latín', q: `¿Cómo se dice «${v.es}»?`, o: [la, ...otra(lat1)], lat: 0});
  else if (f === 2) Object.assign(q, {t: 'auriv', kick: 'Verba · solo con el oído', la, o: [v.es, ...otra(x => x.es)]});
  else if (f === 3 && /^\S+$/.test(la)) Object.assign(q, {t: 'tipv', kick: 'Verba · escríbela', q: v.es, la, def: v.def});
  else Object.assign(q, {kick: 'Verba', q: la, o: [v.es, ...otra(x => x.es)], lat: 0, voz: la, w: 'N'});
  if (q.o) q.ord = shuffle(q.o.map((_, i) => i), r); return q;
};
const esSin = (x, v) => { const p = s => new Set(plain(s).split(/[^a-zñ]+/).filter(t => t.length > 2)); const a = p(x.es); return [...p(v.es)].some(t => a.has(t)); };
V.auriv = () => { T(`${kick(cur.kick)}<div class="oido">${playBtn(`data-w="${esc(cur.la)}"`, 1)}</div><h2>¿Qué significa?</h2>${opciones(cur.o, cur.ord)}`); pieB('Elige una respuesta', 'sig', true); setTimeout(() => $('.oido [data-w]')?.click(), 300); };
V.tipv = () => { T(`${kick(cur.kick)}<h2>${esc(cur.q)}</h2>${cur.def ? `<p class="lat mut">${esc(M(cur.def))}</p>` : ''}<input id="in" class="lat" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Escribe la palabra en latín" placeholder="Scrībe hīc…"><p class="mut">Empieza por «${esc(M(cur.la[0]))}».</p>`); pieB('Comprobar', 'chk', true); setTimeout(() => $('#in')?.focus({preventScroll: true}), 200); };
const anotaV = (id, ok) => { const t = today(), m = id.includes(':') ? S.sv : S.srs, x = m[id] || (m[id] = {b: 0, d: t + 1}); if (ok) x.b = Math.min(6, x.b + 1); else x.b = Math.max(0, x.b - 2); x.d = t + (BOX[x.b] || 1); if (!id.includes(':')) S.mastery[id] = Math.max(1, Math.min(3, (S.mastery[id] || 0) + (ok ? 1 : -1))); };
const repasa = (ids, tit, volver) => {
  const r = rng(Date.now() % 1e6 + 3); Q = ids.map(id => pregunta(id, r)); if (!Q.length) return aviso('Todavía no hay palabras para repasar.');
  pos = 0; ses = {titulo: 'Verba', sub: tit, lugar: 'biblio', ok: 0, n: 0, t: Date.now(), f: [], voc: 1, fin: () => finV(tit, volver)}; vista = 'lec'; marcaDia(); document.body.classList.add('lec'); document.body.dataset.v = 'verba'; dibuja();
};
const finV = (tit) => { const {ok, n} = ses; oleum(5); pagina('verba', `<div class="finp"><div class="lfondo alto">${L.paisaje('biblio', 4)}</div><div class="tarj fin1"><p class="kick">${esc(tit)}</p><h1 class="lat">${ok === n ? 'Memoria aurea!' : 'Bene!'}</h1><p>Recordaste ${ok} de ${n}. Las que fallaste vuelven mañana; las demás, más adelante.</p><div class="bts">${vence() ? '<button class="btn" data-act="repaso">Otras palabras</button>' : ''}<button class="btn sec" data-tab="verba">Volver a Verba</button></div></div></div>`); };
const repaso = () => { const t = today(), hoy = [...Object.keys(S.srs).filter(k => VOCAB[k] && S.srs[k].d <= t), ...Object.keys(S.sv).filter(k => S.sv[k].d <= t && infoK(k))]; const libre = Object.keys(S.srs).filter(k => VOCAB[k]).concat(Object.keys(S.sv).filter(infoK)); repasa(shuffle(hoy.length ? hoy : libre).slice(0, 12), hoy.length ? 'Repaso de hoy' : 'Repaso libre'); };

/* ---------- LŪDĪ ---------- */
const banco = hasta => CH.filter(c => c.order <= hasta && c.kind !== 'probatio').flatMap(c => c.lesson.filter(x => ['mc', 'cloze', 'grammar'].includes(x.t) && x.step >= 1 && x.o.length >= 2).map(x => ({...x, cap: c})));
const alcance = () => Math.max(1, ...CH.filter(c => hechos(c)).map(c => c.order));
const conoc = () => Object.keys(S.srs).filter(k => VOCAB[k]);
const ludi = () => pagina('ludi', `<header class="cab"><h1 class="lat">Lūdī</h1><p>Juegos cortos para ganar soltura, a solas o con tu curso.</p></header><div class="cont jue">
  <section class="tarj j1"><h2 class="lat">Fulmen</h2><p>Sesenta segundos. ¿Cuántas palabras reconoces? Compites contra tu propia marca.</p><p class="marca2">Tu marca: <b>${S.best.ful || 0}</b></p><button class="btn" data-act="fulmen">Jugar</button></section>
  <section class="tarj j2"><h2 class="lat">Duellum</h2><p>Diez preguntas. Envía el enlace y tu amistad responde las mismas diez. Nadie ve los resultados salvo ustedes.</p><button class="btn" data-act="duelo">Crear un duelo</button></section>
  <section class="tarj j3"><h2 class="lat">Certāmen</h2><p>Para el salón: proyecta la pantalla y juega por equipos. No guarda nombres ni puntajes.</p><button class="btn" data-act="certamen">Armar los equipos</button></section>
  <section class="tarj j4"><h2 class="lat">Dictātum</h2><p>Cinco frases de las historias que ya leíste. Escucha y escribe.</p><button class="btn" data-act="dictado">Escuchar</button></section>
  <section class="tarj j5"><h2 class="lat">Dēclīnā!</h2><p>Terminaciones al vuelo: diez huecos de los capítulos que ya abriste.</p><button class="btn" data-act="declina">Practicar</button></section>
  <section class="tarj j6"><h2 class="lat">Cinema</h2><p>Las escenas en 3D de todos los capítulos. También puedes hacer un papel.</p><button class="btn" data-act="cinema">Ver la cartelera</button></section></div>`);
let ful = null;
const fulmen = () => {
  let ids = conoc(); if (ids.length < 12) ids = [...new Set([...ids, ...CH[0].mosaic, ...CH[1].mosaic, ...CH[2].mosaic])].filter(k => VOCAB[k]);
  ful = {ids: shuffle(ids), i: 0, ok: 0, mal: 0, fin: Date.now() + 60000}; vista = 'ful'; document.body.classList.add('lec'); document.body.dataset.v = 'ludi'; $('#pie').hidden = true; fpaso(); clearInterval(ful.t);
  const f = ful; f.t = setInterval(() => { const s = Math.max(0, Math.ceil((f.fin - Date.now()) / 1000)), e = $('#ft'); if (ful !== f || !e) return clearInterval(f.t); e.textContent = s; $('#fb').style.width = s / 60 * 100 + '%'; if (!s) { clearInterval(f.t); fulFin(); } }, 250);
};
const fpaso = () => { const f = ful, id = f.ids[f.i % f.ids.length], v = VOCAB[id], r = rng(f.i * 31 + 5 + f.ids.length), al = (f.i % 2), pool = f.ids.map(k => VOCAB[k]), o = [v]; let n = 0; while (o.length < 4 && n++ < 200) { const x = pool[Math.floor(r() * pool.length)]; if (!o.some(y => esSin(x, y) || lat1(x) === lat1(y))) o.push(x); } f.id = id; f.al = al;
  $('#app').innerHTML = `<div class="ful"><div class="fcab"><button class="ib" data-tab="ludi" aria-label="Salir">${ICON.close}</button><div class="fbar"><i id="fb" style="width:${(f.fin - Date.now()) / 600}%"></i></div><b id="ft">${Math.ceil((f.fin - Date.now()) / 1000)}</b></div><p class="fok">${f.ok}</p><h2 class="${al ? '' : 'lat'}">${esc(M(al ? v.es : lat1(v)))}</h2><div class="ops">${shuffle(o, r).map((x, i) => `<button class="op" data-fu="${x === v ? 1 : 0}"><kbd>${i + 1}</kbd><span class="${al ? 'lat' : ''}">${esc(M(al ? lat1(x) : x.es))}</span></button>`).join('')}</div></div>`; };
const fulFin = () => { const f = ful, ant = S.best.ful || 0; ful = null; S.best.ful = Math.max(ant, f.ok); oleum(f.ok); marcaDia(); pagina('ludi', `<div class="finp"><div class="lfondo alto">${L.paisaje('theatrum', 3)}</div><div class="tarj fin1"><p class="kick">Fulmen</p><h1>${f.ok} ${f.ok === 1 ? 'palabra' : 'palabras'}</h1><p>${f.ok > ant && ant ? `Superaste tu marca de ${ant}.` : f.ok > ant ? 'Ya tienes una marca para superar.' : `Tu marca sigue en ${ant}.`} ${f.mal ? `Fallaste ${f.mal}; esas volverán en Verba.` : ''}</p><div class="bts"><button class="btn" data-act="fulmen">Otra vez</button><button class="btn sec" data-tab="ludi">Volver a Lūdī</button></div></div></div>`); };
const juego = (items, tit, lugar, fin) => { Q = items.map(x => ({...x, note: null, ord: x.o && shuffle(x.o.map((_, i) => i), rng((x.sd || 1) * 13 + 5))})); pos = 0; ses = {titulo: 'Lūdī', sub: tit, lugar, ok: 0, n: 0, t: Date.now(), f: [], fin}; vista = 'lec'; marcaDia(); document.body.classList.add('lec'); document.body.dataset.v = 'ludi'; dibuja(); };
const finJ = (tit, ex, bts) => { const {ok, n} = ses; oleum(5); pagina('ludi', `<div class="finp"><div class="lfondo alto">${L.paisaje('theatrum', 3)}</div><div class="tarj fin1"><p class="kick">${tit}</p><h1>${ok} de ${n}</h1>${ex}<div class="bts">${bts}<button class="btn sec" data-tab="ludi">Volver a Lūdī</button></div></div></div>`); };
const duelo = (sd, hasta, rival) => { const r = rng(sd), b = shuffle(banco(hasta).filter(x => !x.pic), r).slice(0, 10).map((x, i) => ({...x, sd: sd + i, t: x.t === 'cloze' ? 'cloze' : x.t, kick: 'Duellum · ' + (i + 1) + ' de 10'})); juego(b, 'Duellum', 'theatrum', () => { const {ok} = ses, u = location.href.split('#')[0] + `#duellum=${sd}.${hasta}.${ok}`; finJ('Duellum', rival == null ? '<p>Envía el enlace: quien lo abra responderá estas mismas diez preguntas.</p>' : `<p>${ok > rival ? `Ganaste: el otro resultado fue ${rival}.` : ok === rival ? `Empate a ${rival}. Merece revancha.` : `Esta vez ganó el otro lado, con ${rival}.`}</p>`, `<button class="btn" data-comp="${esc(u)}" data-tx="Te reto a un duelo de latín en Lucerna. Saqué ${ok} de 10.">${rival == null ? 'Enviar el reto' : 'Devolver el reto'}</button>`); }); };
/* Certāmen: juego de aula por equipos. */
let cer = null;
const certamen = () => hoja(`<h2 class="lat">Certāmen</h2><h3>¿Cuántos equipos?</h3><div class="ele" id="ce">${[2, 3, 4, 5].map(n => `<button class="chip ${n === 3 ? 'on' : ''}" data-ce="${n}">${n}</button>`).join('')}</div><h3>¿Hasta qué capítulo?</h3><select id="cc">${CH.filter(c => c.kind !== 'probatio').map(c => `<option value="${c.order}" ${c.order === Math.floor(alcance()) ? 'selected' : ''}>${esc(c.n)} · ${esc(M(c.title))}</option>`).join('')}</select><h3>¿Cuántas preguntas por equipo?</h3><div class="ele" id="cn">${[3, 5, 8].map(n => `<button class="chip ${n === 5 ? 'on' : ''}" data-ce="${n}">${n}</button>`).join('')}</div><button class="btn" data-act="cerya">Empezar</button>`);
const EQ = [['Aquilae', 'rub'], ['Lupī', 'azu'], ['Noctuae', 'pur'], ['Taurī', 'ver'], ['Leōnēs', 'och']];
const cpaso = () => {
  const c = cer, tot = c.eq.length * c.n; if (c.i >= tot) { const mx = Math.max(...c.eq.map(e => e.p)), g = c.eq.filter(e => e.p === mx); cer = null; pagina('ludi', `<div class="finp"><div class="lfondo alto">${L.paisaje('theatrum', 9)}</div><div class="tarj fin1"><p class="kick">Certāmen</p><h1 class="lat">${g.map(e => e.n).join(' et ')}!</h1><div class="mrc">${c.eq.map(e => `<span style="--c:var(--${e.c})"><b>${e.p}</b>${e.n}</span>`).join('')}</div><div class="bts"><button class="btn" data-act="certamen">Revancha</button><button class="btn sec" data-tab="ludi">Volver a Lūdī</button></div></div></div>`); cancion(); confeti(); return; }
  const e = c.eq[c.i % c.eq.length], x = c.q[c.i]; cur = x; ans = false; vista = 'cer'; document.body.classList.add('lec'); document.body.dataset.v = 'ludi'; $('#pie').hidden = true;
  $('#app').innerHTML = `<div class="cer" style="--c:var(--${e.c})"><div class="fcab"><button class="ib" data-tab="ludi" aria-label="Salir">${ICON.close}</button><div class="mrc">${c.eq.map(z => `<span class="${z === e ? 'on' : ''}" style="--c:var(--${z.c})"><b>${z.p}</b>${z.n}</span>`).join('')}</div></div><p class="kick">Turno de <b>${e.n}</b> · ronda ${Math.floor(c.i / c.eq.length) + 1} de ${c.n}</p>${x.ex2 ? `<div class="ej">${x.ex2.map(p => `<div>${p.map(z => `<p class="lat">${M(z)}</p>`).join('')}</div>`).join('')}</div>` : ''}<h2>${x.t === 'cloze' ? `<span class="lat">${esc(M(x.text)).replace(/___/g, '<span class="hu">?</span>')}</span>` : qh(x.q)}</h2><div class="ops">${x.ord.map((k, i) => `<button class="op" data-cq="${k}"><kbd>${i + 1}</kbd><span>${esc(M(x.o[k]))}</span></button>`).join('')}</div><div id="cx"></div></div>`;
};

/* ---------- BIBLIOTHĒCA ---------- */
const biblio = () => pagina('biblio', `<header class="cab"><h1 class="lat">Bibliothēca</h1><p>Latín de verdad, escrito hace siglos, con cada palabra explicada.</p></header><div class="cont">
  <h2 class="tit">Autores</h2><p class="mut">Textos auténticos. Toca una palabra para ver su significado y su análisis.</p><div class="rol">${L.BIBLIOTHECA.map(b => { const lista = listo(BY[b.at]) || hechos(BY[b.at]); return `<button data-li="${b.id}" class="${S.lib[b.id] ? 'li' : ''}"><small>${esc(b.ref.split(/,| \d|\(/)[0])}</small><b class="lat">${esc(M(b.la))}</b><span>${S.lib[b.id] ? 'Leído' : lista ? 'Ya puedes con él' : `Mejor desde el cap. ${BY[b.at].n}`}</span></button>`; }).join('')}</div>
  <h2 class="tit">Rutas</h2><div class="rut">${[['ius', 'Iūs', 'Brocardos y normas de Colombia'], ['phil', 'Philosophia', 'Sentencias de los pensadores'], ['chr', 'Latīnitās Christiāna', 'La Vulgata y la tradición']].map(([k, n, d]) => `<button class="gru r-${k}" data-ru="${k}"><b class="lat">${n}</b><span>${d}</span><small>${RUTAE.filter(r => r.r === k).length} tarjetas</small></button>`).join('')}</div>
  <h2 class="tit">Grammatica</h2><p class="mut">Todas las tablas, para consultar cuando quieras.</p><div class="gram">${CH.filter(c => c.rules).map(c => `<details><summary><span class="mil">${esc(c.n)}</span>${c.rules.map(r => esc(M(r.title))).join(' · ')}</summary>${c.rules.map(r => `<h3>${esc(M(r.title))}</h3>${regla(r)}`).join('')}</details>`).join('')}</div></div>`);
const junta = t => t.map(x => x[0]).join(' ').replace(/ ([.,;:!?])/g, '$1');
let li = null;
const lectura = id => {
  const b = li = L.BIBLIOTHECA.find(x => x.id === id);
  pagina('biblio', `<div class="cont est"><button class="chip" data-tab="biblio">${ICON.back} Bibliothēca</button><header class="lcb"><small>${esc(b.ref)}</small><h1 class="lat">${esc(M(b.la))}</h1></header><p>${esc(M(b.intro))}</p>${herr()}<div class="rollo ${b.verse ? 'ver2' : ''}">${b.v.map((v, i) => `<div class="lin"><div class="lt"><p class="lat gr" id="l${i}">${v.t.map((t, j) => t[2] ? `${j ? ' ' : ''}<span class="w" role="button" tabindex="0" data-an="${i},${j}">${esc(M(t[0]))}</span>` : (/[Ō]/.test(t[0]) ? (j ? ' ' : '') : '') + esc(t[0])).join('')}</p><p class="tr" ${S.aux ? '' : 'hidden'}>${esc(v.es)}</p></div><div class="lb">${playBtn(`data-bv="${i}"`)}<button class="ib tq" data-tr="${i}" aria-label="Ver la traducción">ES</button></div></div>`).join('')}</div>
  <h2 class="tit">Para mirar de cerca</h2>${b.focus.map(f => `<details class="fo"><summary>${esc(M(f[0]))}</summary><p>${esc(M(f[1]))}</p></details>`).join('')}
  <h2 class="tit">¿Lo entendiste?</h2><button class="btn" data-act="bq">Tres preguntas</button><h2 class="tit">Para pensar</h2><p>${esc(M(b.ask))}</p><textarea id="bn" rows="4" placeholder="Escribe lo que piensas…" aria-label="Tu reflexión">${esc(S.notes['b:' + id] || '')}</textarea><p class="lic">${esc(b.lic)}</p></div>`);
};
/* Etiquetas morfológicas del Latin Dependency Treebank (nueve posiciones) en palabras. */
const MOR = {pos: {n: 'sustantivo', v: 'verbo', t: 'participio', a: 'adjetivo', d: 'adverbio', c: 'conjunción', r: 'preposición', p: 'pronombre', m: 'numeral', i: 'interjección', e: 'interjección', g: 'partícula'}, te: {p: 'presente', i: 'imperfecto', r: 'perfecto', l: 'pluscuamperfecto', t: 'futuro perfecto', f: 'futuro'}, mo: {i: 'indicativo', s: 'subjuntivo', n: 'infinitivo', m: 'imperativo', p: 'participio', d: 'gerundio', g: 'gerundivo', u: 'supino'}, vo: {a: 'activa', p: 'pasiva', d: 'deponente'}, ca: {n: 'nominativo', g: 'genitivo', d: 'dativo', a: 'acusativo', b: 'ablativo', v: 'vocativo', l: 'locativo'}, ge: {m: 'masculino', f: 'femenino', n: 'neutro'}, nu: {s: 'singular', p: 'plural'}, gr: {c: 'comparativo', s: 'superlativo'}};
const morfo = tag => { const t = (tag || '').padEnd(9, '-'), o = [MOR.pos[t[0]]]; if ('vt'.includes(t[0])) { o.push(MOR.te[t[3]], MOR.mo[t[4]], t[5] !== '-' && 'voz ' + MOR.vo[t[5]]); if (t[1] !== '-') o.push(`${t[1]}.ª persona del ${MOR.nu[t[2]]}`); else o.push(MOR.ca[t[7]], MOR.nu[t[2]], MOR.ge[t[6]]); } else o.push(MOR.ca[t[7]], MOR.nu[t[2]], MOR.ge[t[6]], MOR.gr[t[8]]); return o.filter(Boolean).join(' · '); };
const ruta = k => { const n = {ius: 'Iūs', phil: 'Philosophia', chr: 'Latīnitās Christiāna'}[k]; pagina('biblio', `<div class="cont est"><button class="chip" data-tab="biblio">${ICON.back} Bibliothēca</button><header class="lcb"><h1 class="lat">${n}</h1></header>${RUTAE.filter(r => r.r === k).map(r => `<article class="tarj ru"><small>Cap. ${BY[r.at].n || 'P'}</small><p class="lat gr">${words(r.la)}</p><p><b>${esc(r.es)}</b></p>${r.src ? `<p class="fte">${esc(r.src)}</p>` : ''}<p>${esc(M(r.note || ''))}</p></article>`).join('')}</div>`); };

/* ---------- EGO ---------- */
const insig = () => { const w = Object.keys(S.mastery).filter(k => S.mastery[k] >= 1).length + Object.keys(S.sv).length, P = n => BY['p' + n] && listo(BY['p' + n]), e = S.enig.n || 0; return [
  ['Prīma lūx', 'Terminar el capítulo I', listo(CH[0])], ['Aedīlis', 'Aprobar la Probātiō I', P(1)], ['Praetor', 'Aprobar la Probātiō II', P(2)], ['Cōnsul', 'Aprobar la Probātiō III', P(3)], ['Cēnsor', 'Aprobar la Probātiō IV', P(4)],
  ['Memoria', '100 palabras', w >= 100], ['Thēsaurus', '500 palabras', w >= 500], ['Cōpia verbōrum', '1.000 palabras', w >= 1000], ['Lēctor', 'Leer 5 textos de autores', Object.keys(S.lib).length >= 5], ['Ōrātor', 'Terminar 10 conversaciones', (S.talks || 0) >= 10], ['Scrīptor', 'Escribir 10 textos en latín', Object.keys(S.scripta).length >= 10], ['Philosophus', 'Escribir 5 reflexiones', Object.values(S.notes).filter(x => (x || '').trim()).length >= 5], ['Oedipus', 'Resolver 10 enigmas', e >= 10], ['Spectātor', 'Ver 8 escenas en 3D', Object.keys(S.cine).length >= 8]].map(([n, d, on]) => ({n, d, on})); };
const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ego = () => {
  const w = Object.keys(S.mastery).filter(k => VOCAB[k] && S.mastery[k] >= 1).length + Object.keys(S.sv).length, b = insig();
  const cuad = [...CH.filter(c => (S.notes[c.key] || '').trim()).map(c => [M(c.title), c.sent.la, S.notes[c.key]]), ...L.BIBLIOTHECA.filter(x => (S.notes['b:' + x.id] || '').trim()).map(x => [M(x.la), '', S.notes['b:' + x.id]])], scr = CH.filter(c => (S.scripta[c.key] || '').trim());
  pagina('ego', `<header class="cab"><h1>${S.nomen ? esc(S.nomen) : 'Tu avance'}</h1><p class="lat gr">${rank()}</p></header><div class="cont">
  <div class="cif">${[[w, 'palabras'], [CH.filter(listo).length + '/' + CH.length, 'capítulos'], [Object.keys(S.lib).length, 'autores leídos'], [S.talks || 0, 'conversaciones'], [S.oleum || 0, 'gotas de aceite']].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
  <h2 class="tit lat">Cursus honōrum</h2><ol class="curs">${RANKS.map((r, i) => `<li class="${i < rankIdx() ? 'li' : i === rankIdx() ? 'act' : ''}"><b class="lat">${r}</b></li>`).join('')}</ol>
  <h2 class="tit">Tu pavimento de mosaicos</h2><div class="pav">${CH.map(c => `<button data-cap="${c.key}" aria-label="${esc(c.title)}">${mos(c.key, fracMos(c))}</button>`).join('')}</div>
  <h2 class="tit">Insignias</h2><div class="ins">${b.map(x => `<div class="${x.on ? 'on' : ''}"><b class="lat">${x.n}</b><span>${x.d}</span></div>`).join('')}</div>
  <h2 class="tit">Tu cuaderno</h2>${cuad.length || scr.length ? cuad.map(([t, l, n]) => `<div class="tarj cu"><b class="lat">${esc(t)}</b>${l ? `<p class="lat">${esc(M(l))}</p>` : ''}<p>${esc(n)}</p></div>`).join('') + scr.map(c => `<div class="tarj cu"><b>Scrībe · <span class="lat">${esc(M(c.title))}</span></b><p class="lat">${esc(S.scripta[c.key])}</p></div>`).join('') : '<p class="mut">Aquí se guardan tus reflexiones y lo que escribes en latín.</p>'}
  <div class="bts iz"><button class="btn sec" data-act="informe">Compartir mi avance</button><button class="btn sec" data-act="plan">Meta y porqué</button><button class="btn sec" data-act="instalar">Instalar la app</button></div>
  ${reg.cuenta()}
  <h2 class="tit">Ajustes</h2><div class="aj">
   ${aj('Pronunciación', 'mode', [['r', 'Clásica'], ['e', 'Eclesiástica']], 'En las dos, la c suena «ch» ante e, i, ae y oe, y gn suena «ñ».')}
   ${aj('Voces', 'voces', [['omnes', 'Voz femenina y masculina'], ['sara', 'Solo la femenina']])}
   ${aj('Velocidad', 'rate', [[.8, 'Lenta'], [1, 'Normal'], [1.15, 'Rápida']])}
   ${aj('Vocales largas (ā, ē)', 'mac', [[true, 'Mostrar'], [false, 'Ocultar']])}
   ${aj('Traducción a la vista', 'aux', [[false, 'Solo si la pido'], [true, 'Siempre']])}
   ${aj('Sonidos y melodía', 'sfx', [[true, 'Sí'], [false, 'No']], 'La melodía de los aciertos es la canción de Sícilo, la composición completa más antigua que se conserva (siglos I-II).')}
   ${aj('Colores', 'nox', [['auto', 'Como mi celular'], ['dies', 'Día'], ['nox', 'Noche']])}
   ${aj('Capítulos', 'free', [[false, 'En orden'], [true, 'Todos abiertos']])}
   <div><b>Audio sin internet</b><button class="chip" data-act="baja">Descargar todas las voces (${Math.round(AUD.packs.length * .33) || 30} MB aprox.)</button><span id="baj" class="mut" role="status"></span></div>
   <div><b>Guardar o pasar mi avance a otro aparato</b><button class="chip" data-act="exp">Guardar copia</button><label class="chip">Abrir una copia<input type="file" id="imp" accept="application/json,.json" hidden></label></div>
   <div><b>Empezar de cero</b><button class="chip pel" data-act="borra">Borrar mi avance</button></div></div>
  <details class="fo"><summary>Acerca de Lucerna</summary><p>Historias, dibujos y ejercicios originales, inspirados en el método natural (Hans H. Ørberg), sin reproducir su obra ni tener relación con sus editores. Los textos antiguos son de dominio público y llevan su fuente. El análisis de los autores viene en parte del Latin Dependency Treebank 2.1 de Perseus (CC BY-SA 3.0). Voces sintéticas Kokoro (Apache 2.0) guiadas por fonemas latinos: sirven de modelo, pero no son hablantes humanos. Letras Alegreya y Cinzel (OFL). Escenas con three.js (MIT).</p><p>Esta app enseña a leer latín con gusto y con base. Ninguna app garantiza por sí sola un nivel: habla, escribe y pregunta a tu profe.</p><p>Tu avance se guarda en este aparato. Solo si te registras llega también a la hoja de tu profesor.</p></details><button class="lk" data-act="docente">Soy docente: panel del profe</button></div>`);
};
const aj = (t, k, ops, n = '') => `<div><b>${t}</b><div class="ele" role="group" aria-label="${t}">${ops.map(([v, l]) => `<button class="chip ${(S[k] ?? false) === v ? 'on' : ''}" data-aj="${k}" data-vl='${JSON.stringify(v)}' aria-pressed="${(S[k] ?? false) === v}">${l}</button>`).join('')}</div>${n ? `<small>${n}</small>` : ''}</div>`;
const informe = () => { const w = Object.keys(S.mastery).filter(k => VOCAB[k] && S.mastery[k] >= 1).length + Object.keys(S.sv).length, d = CH.filter(listo), t = `Mi avance en Lucerna (latín)${S.nomen ? ' · ' + S.nomen : ''}\n${new Date().toLocaleDateString('es-CO', {day: 'numeric', month: 'long', year: 'numeric'})}\n\nCapítulos terminados: ${d.length} de ${CH.length}${d.length ? ' (último: ' + d[d.length - 1].title + ')' : ''}\nPalabras encontradas: ${w}\nTextos de autores: ${Object.keys(S.lib).length}\nConversaciones: ${S.talks || 0}\nTextos escritos: ${Object.keys(S.scripta).length}\nDías de estudio esta semana: ${diasSem()} (meta: ${S.meta})\n${CH.filter(c => c.kind === 'probatio' && listo(c)).map(c => `${label(c)}: aprobada${chs(c.key).pct ? ' con ' + chs(c.key).pct + ' %' : ''}`).join('\n')}`.trim(); hoja(`<h2>Mi avance</h2><p>Tú decides a quién se lo envías.</p><textarea rows="11" id="inf">${esc(t)}</textarea><button class="btn" data-act="infok">Compartir o copiar</button>`); };
const comparte = async (text, url) => { try { if (navigator.share) return await navigator.share(url ? {text, url} : {text}); } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(text + (url ? ' ' + url : '')); aviso('Copiado. Pégalo donde quieras.'); } catch (e) { hoja(`<h2>Copia este texto</h2><textarea rows="5">${esc(text + (url ? ' ' + url : ''))}</textarea>`); } };
const instalar = async () => {
  if (deferred) { deferred.prompt(); const r = await deferred.userChoice.catch(() => 0); deferred = null; if (r && r.outcome === 'accepted') return aviso('Listo: busca Lucerna en tu pantalla de inicio.'); }
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1), and = /Android/.test(ua), inapp = /FBAN|FBAV|Instagram|; wv\)|WhatsApp|Line\//.test(ua);
  const P = {i: ['iPhone y iPad', ['Abre esta página en Safari.', 'Toca Compartir: el cuadrado con una flecha hacia arriba.', 'Baja y toca «Agregar a inicio».', 'Toca «Agregar».']], a: ['Android', ['Abre esta página en Chrome.', 'Toca el menú de tres puntos, arriba a la derecha.', 'Toca «Instalar app» o «Agregar a la pantalla principal».', 'Confirma con «Instalar».']], c: ['Computador (Windows, Mac, Linux)', ['Abre esta página en Chrome o Edge.', 'Toca el ícono de instalar, a la derecha de la barra de direcciones.', 'Confirma con «Instalar». En Firefox, guárdala en marcadores.']]};
  const o = ios ? ['i', 'a', 'c'] : and ? ['a', 'i', 'c'] : ['c', 'a', 'i'];
  hoja(`<h2>Instalar Lucerna</h2>${instalada() ? '<p>Ya la tienes instalada en este aparato.</p>' : ''}${inapp ? '<p class="ojo">Abriste el enlace dentro de otra aplicación. Toca el menú y elige «Abrir en el navegador»: desde aquí no se puede instalar.</p>' : ''}${o.map((k, i) => `<details class="fo" ${i ? '' : 'open'}><summary>${P[k][0]}</summary><ol>${P[k][1].map(x => `<li>${x}</li>`).join('')}</ol></details>`).join('')}<p class="mut">Ábrela una vez con internet. Para usar todas las voces sin conexión, ve a Ego, Ajustes, «Descargar todas las voces».</p><button class="btn sec" data-comp="${esc(location.href.split('#')[0])}" data-tx="Lucerna, para aprender latín:">Enviar el enlace</button>`);
};
const baja = async () => { const e = $('#baj'); let n = 0, m = 0; if (window.LUCERNA_CINE !== false) for (const f of ['cine', 'escenas', 'gente', 'kit', 'three.module.min']) fetch('cine/' + f + '.js').catch(() => {}); for (const p of AUD.packs) { try { const r = await fetch('audio/' + p); if (!r.ok) throw 0; await r.arrayBuffer(); n++; } catch (x) { m++; } if (!e.isConnected) return; e.textContent = `${n} de ${AUD.packs.length}`; } e.textContent = m ? `Faltaron ${m}. Revisa la conexión y toca otra vez.` : 'Listo: todas las voces están guardadas.'; };

/* ---------- Cine ---------- */
let cineM = null;
const cine = async (key, desde) => {
  if (window.LUCERNA_CINE === false) return aviso('Las escenas no están en esta copia.');
  A.stop(); const c = BY[key], volver = ses; hoja('<p class="carga">Encendiendo las lámparas del teatro…</p>');
  try {
    cineM = cineM || await import('./cine/cine.js'); cierra();
    await cineM.abrir({key, titulo: M(c.title), sub: M(label(c)), story: c.story, gente: PEOPLE, M, voz: (t, w, r) => A.one(t, w, r), el: A.el, calla: A.stop, alver: () => { S.cine[key] = 1; save(); }, lento: () => S.rate, graba: null});
  } catch (e) { console.warn(e); hoja(`<h2>Esta escena no se pudo abrir</h2><p>${/webgl/i.test(e && e.message) ? 'Tu aparato no puede mostrar 3D ahora.' : 'Ábrela una vez con internet y quedará guardada.'} Tienes la misma historia con dibujos y voz en el primer tramo del capítulo.</p>`); }
};
const cinema = () => pagina('ludi', `<div class="cont"><button class="chip" data-tab="ludi">${ICON.back} Lūdī</button><header class="lcb"><h1 class="lat">Cinema</h1><p>Treinta y seis escenas. Míralas con subtítulos en latín, en latín y español, o sin nada.</p></header><div class="cart">${CH.map(c => `<button data-cine="${c.key}"><span class="cim"><img src="cine/carteles/${c.key}.webp" alt="" loading="lazy"></span><small>${esc(M(label(c)))}${S.cine[c.key] ? ' · vista' : ''}</small><b class="lat">${esc(M(c.title))}</b></button>`).join('')}</div></div>`);

/* ---------- Glosa de una palabra ---------- */
const glosa = el => {
  if (el.dataset.an) { const [i, j] = el.dataset.an.split(',').map(Number), t = li.v[i].t[j], l = L.BIB_LEX[t[1]]; pop(el, `<b class="lat">${esc(M(t[0]))}</b><p class="def">${esc(l[0])}</p><p>${esc(l[1])}</p><p class="mut">${esc(morfo(t[2]))}</p>`, t[0], true); return; }
  const k = el.dataset.k, v = VOCAB[k], an = el.dataset.a; if (!v && !an) return;
  pop(el, `${v ? `<b class="lat">${esc(M(v.la))}</b>${v.def ? `<p class="def lat">${esc(M(v.def))}</p>` : ''}` : `<b class="lat">${esc(M(el.dataset.f))}</b>`}${an ? `<p>${esc(M(an))}</p>` : ''}${v ? `<p id="pes" ${S.aux || !(v.def || v.pic) ? '' : 'hidden'}>${esc(v.es)}</p>${S.aux || !(v.def || v.pic) ? '' : '<button class="chip" data-act="pes">Ver en español</button>'}${v.rad ? `<p class="mut">En español: ${esc(v.rad)}</p>` : ''}` : ''}`, el.dataset.f, false, v && v.pic);
  if (v) learn(el.dataset.f, 0);
};
const pop = (el, html, f, b, p) => { $$('.w.on').forEach(x => x.classList.remove('on')); el.classList.add('on'); foco = el; $('#capa').innerHTML = `<div class="pop" role="dialog" aria-label="Palabra">${p ? `<span class="pic">${pic(p)}</span>` : ''}<div>${html}</div><div class="pb">${playBtn(`data-w="${esc(f)}"`)}<button class="ib" data-x="1" aria-label="Cerrar">${ICON.close}</button></div></div>`; A.play([[f, 'N']]); };

/* ---------- Eventos ---------- */
const ACT = {
  sal() { if (ses && ses.key) guardaPos(); const v = document.body.dataset.v; ses && ses.key ? via() : v === 'verba' ? verba() : ludi(); },
  sal2() { ACT.sal(); }, aux() { S.aux = !S.aux; save(); if (li && vista === 'biblio') { const y = scrollY; lectura(li.id); scrollTo(0, y); } else if (cur) { const y = scrollY; V[cur.t] && V[cur.t](); scrollTo(0, y); } },
  todo(b, r) { const I0 = li && vista === 'biblio' ? li.v.map((v, i) => [junta(v.t), 'N', $('#l' + i)]) : lineas().map((l, k) => [l.la, cur.t === 'story' ? l.w : cur.w || 'N', $('#l' + k)]); b.classList.contains('on') ? A.stop() : A.play(I0, b, r); },
  lento(b) { ACT.todo(b, .78); }, nota() { hoja(`<h2>${esc(cur.note[0])}</h2><p>${esc(cur.note[1])}</p>`); },
  pista() { const o = shuffle(cur.o); $('#pst').innerHTML = `<div class="ele">${o.map(x => `<button class="chip lat" data-pp="${esc(x)}">${esc(M(x))}</button>`).join('')}</div>`; },
  pes(b) { $('#pes').hidden = false; b.remove(); }, cine() { cine(ses.key); }, rec(b) { rec(b); }, plan, instalar, informe, repaso, fulmen, certamen, cinema, baja, vistoV3() { S.vistoV3 = 1; via(); },
  planok() { S.plan = $('#pl').value.trim(); S.nomen = $('#no').value.trim(); save(); cierra(); vista === 'ego' ? ego() : via(); },
  infok() { comparte($('#inf').value); },
  duelo() { duelo(1000 + Date.now() % 1e6, Math.max(3, Math.floor(alcance()))); },
  dictado() { const cs = CH.filter(c => hechos(c)), ls = shuffle((cs.length ? cs : [CH[0]]).flatMap(c => c.story).filter(l => { const n = l.la.split(/\s+/).length; return n >= 3 && n <= 7 && !/[«»…]/.test(l.la); })).slice(0, 5); juego(ls.map(l => ({t: 'dict', kick: 'Dictātum', la: l.la, w: l.w, es: l.es})), 'Dictātum', 'schola', () => finJ('Dictātum', '<p>El oído también se entrena.</p>', '<button class="btn" data-act="dictado">Otras cinco</button>')); },
  declina() { const h = Math.max(3, Math.floor(alcance())); juego(shuffle(banco(h).filter(x => x.t === 'cloze')).slice(0, 10).map((x, i) => ({...x, sd: i + Date.now() % 999, kick: 'Dēclīnā! · cap. ' + x.cap.n})), 'Dēclīnā!', 'schola', () => finJ('Dēclīnā!', '<p>Vuelve otro día: cada vez salen huecos distintos.</p>', '<button class="btn" data-act="declina">Otros diez</button>')); },
  cerya() { const n = +$('#ce .on').dataset.ce, k = +$('#cn .on').dataset.ce, h = +$('#cc').value; cierra(); const q = shuffle(banco(h)); while (q.length < n * k) q.push(...shuffle(banco(h))); cer = {n: k, i: 0, eq: EQ.slice(0, n).map(([a, c]) => ({n: a, c, p: 0})), q: q.map(x => ({...x, ord: shuffle(x.o.map((_, i) => i))}))}; cpaso(); },
  csig() { cer.i++; cpaso(); },
  bq() { const b = li; juego(b.q.map((x, i) => ({t: 'mc', step: 1, a: 0, kick: 'Intellege', sd: i + 3, ...x})), b.la, 'biblio', () => { S.lib[b.id] = Math.max(S.lib[b.id] || 0, ses.ok) || 1; const {ok, n} = ses; oleum(10); pagina('biblio', `<div class="finp"><div class="lfondo alto">${L.paisaje('biblio', 6)}</div><div class="tarj fin1"><p class="kick">${esc(b.ref)}</p><h1 class="lat">Lēctor!</h1><p>${ok} de ${n}. Acabas de leer un texto que tiene ${/Vulgata|Justiniano/.test(b.ref) ? 'unos quince siglos' : 'casi veinte siglos o más'}.</p><div class="bts"><button class="btn" data-li="${b.id}">Volver al texto</button><button class="btn sec" data-tab="biblio">Otros autores</button></div></div></div>`); }); document.body.dataset.v = 'biblio'; },
  exp() { const u = URL.createObjectURL(new Blob([JSON.stringify(S)], {type: 'application/json'})), a = document.createElement('a'); a.href = u; a.download = 'lucerna-avance.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); aviso('Copia guardada en tus descargas.'); },
  borra() { hoja('<h2>¿Borrar todo tu avance?</h2><p>No se puede deshacer. Si dudas, guarda antes una copia.</p><button class="btn pel" data-act="borraya">Sí, borrar</button><button class="btn sec" data-x="1">Cancelar</button>'); },
  borraya() { localStorage.removeItem(KEY); localStorage.removeItem('lucerna-c1'); S = migrar(st0()); tema(); cierra(); via(); }
};
const PAG = {via, verba, ludi, biblio, ego};
const reg = window.NOTAE({$, esc, hoja, cierra, aviso, CH, label, rank, pagina, S: () => S, vuelve: () => vista === 'ego' ? ego() : via()});
Object.assign(ACT, reg.act);
document.addEventListener('click', e => {
  const b = e.target.closest('button,.w,[data-x]'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.x) return cierra();
  if (b.classList.contains('w')) return glosa(b);
  if (d.tab) { ful && clearInterval(ful.t); ful = cer = null; reg.textos(); return PAG[d.tab](); }
  if (d.act) return ACT[d.act] && ACT[d.act](b);
  if (d.ir) { const [k, i, s] = d.ir.split(','); if (d.abre && !abierto(BY[k])) (S.abre = S.abre || {})[k] = 1; const p = S.pos && S.pos.key === k && S.pos.it === +i; cierra(); return empieza(k, +i, s || p); }
  if (d.cap) return capitulo(BY[d.cap]); if (d.cine) return cine(d.cine); if (d.li) return lectura(d.li); if (d.ru) return ruta(d.ru); if (d.gv) return grupo(d.gv);
  if (d.pg) { const g = grupoV(d.pg); cierra(); return repasa(shuffle(g.w.map((_, i) => d.pg + ':' + i)), g.es); }
  if (d.comp) return comparte(d.tx || '', d.comp);
  if (d.w) return A.play([[d.w, 'N']], b); if (d.bv) return A.play([[junta(li.v[d.bv].t), 'N', $('#l' + d.bv)]], b);
  if (d.tr) { const t = b.closest('.lin').querySelector('.tr'); t.hidden = !t.hidden; b.classList.toggle('on', !t.hidden); return; }
  if (d.l) { const l = lineas()[d.l]; learn(l.la, 0); return A.play([[l.la, cur.t === 'story' ? l.w : cur.w || 'N', $('#l' + d.l)]], b); }
  if (d.q) return A.play([[cur.q, cur.w || 'C']], b); if (d.la && !d.act) return A.play([[cur.la, cur.w || 'N']], b, d.la === 'l' ? .72 : 1); if (d.s) return A.play([[(cur.sent || BY[ses.key].sent).la, 'N']], b); if (d.tc) { const u = cur.turns[talk.k]; return A.play([[u.c, cur.w || 'C']], b); }
  if (d.o != null) return responde(+d.o); if (d.pa != null || d.pb != null) return pareja(b);
  if (d.f0 != null) { if (!ans) { built.push(+d.f0); const w = cur.words[+d.f0]; fichas(cur._c); A.find(w, 'N') && cur.t === 'build' && A.play([[w, 'N']]); } return; }
  if (d.q0 != null) { if (!ans) { built.splice(+d.q0, 1); fichas(cur._c); } return; }
  if (d.or != null) { if (ans) return; const v = +d.or, i = built.indexOf(v); i >= 0 ? built.splice(i, 1) : built.push(v); $$('[data-or]').forEach(z => { const k = built.indexOf(+z.dataset.or); z.classList.toggle('el', k >= 0); z.querySelector('i').textContent = k >= 0 ? k + 1 : ''; }); $('#chk').disabled = built.length < cur.lines.length; return; }
  if (d.to != null) return dice(+d.to);
  if (d.pi) { if (ans) return; ans = true; const x = cur.items[talk.k], ok = d.pi === x[0]; $$('[data-pi]').forEach(z => { z.disabled = true; if (z.dataset.pi === x[0]) z.classList.add('si'); else if (z === b) z.classList.add('no'); }); const v = VOCAB[x[0]]; ses.n++; if (ok) { ses.ok++; oleum(1); } learn(lat1(v), ok ? 1 : 0); suena(ok); const p = $('#pie'); p.className = ok ? 'bien' : 'mal'; p.innerHTML = `<div class="ver" role="status"><b class="lat">${esc(M(v.la))}</b><p>${esc(v.es)}${v.rad ? '. En español: ' + esc(v.rad) : ''}</p></div><button class="btn" id="psig">Continuar</button>`; A.play([[lat1(v), 'N']]); $('#psig').focus({preventScroll: true}); return; }
  if (d.pp) { $('#in').value = d.pp; $('#chk').disabled = false; return; }
  if (d.cd != null) { chs(ses.key).cando[d.cd] = +d.v; $$(`[data-cd="${d.cd}"]`).forEach(z => z.classList.toggle('on', z === b)); return save(); }
  if (d.en != null) { const i = +d.en; S.enig = {d: today(), ok: i === 0, n: (S.enig.n || 0) + (i === 0 ? 1 : 0)}; if (i === 0) oleum(5); suena(i === 0); marcaDia(); const y = scrollY; via(); return scrollTo(0, y); }
  if (d.qu) { S.quare = d.qu; $$('[data-qu]').forEach(z => z.classList.toggle('on', z === b)); return save(); } if (d.me) { S.meta = +d.me; $$('[data-me]').forEach(z => z.classList.toggle('on', z === b)); return save(); }
  if (d.ce) { [...b.parentNode.children].forEach(z => z.classList.toggle('on', z === b)); return; }
  if (d.fu != null) { const f = ful; if (!f || f.esp) return; const ok = d.fu === '1'; b.classList.add(ok ? 'si' : 'no'); ok ? f.ok++ : f.mal++; suena(ok); if (!ok) { $('[data-fu="1"]').classList.add('si'); if (S.srs[f.id]) anotaV(f.id, false); } f.esp = 1; setTimeout(() => { f.esp = 0; f.i++; ful === f && fpaso(); }, ok ? 160 : 850); return; }
  if (d.cq != null) { if (ans) return; ans = true; const c = cer, ok = +d.cq === (cur.a || 0); $$('[data-cq]').forEach(z => { z.disabled = true; const v = +z.dataset.cq; if (v === (cur.a || 0)) z.classList.add('si'); else if (z === b) z.classList.add('no'); }); if (ok) c.eq[c.i % c.eq.length].p++; suena(ok); $('#cx').innerHTML = `<p>${esc(M(cur.ex || ''))}</p><button class="btn" data-act="csig">Siguiente</button>`; $('#cx .btn').focus(); return; }
  if (d.aj) { S[d.aj] = JSON.parse(d.vl); tema(); const y = scrollY; ego(); return scrollTo(0, y); }
  if (b.id === 'sig') { if (cur && cur.id && ans) anotaV(cur.id, $('#pie').className === 'bien'); return sigue(); }
  if (b.id === 'chk') return cur.t === 'tipv' ? tipv() : comprueba();
  if (b.id === 'tsig') { const u = cur.turns[talk.k]; talk.log.push([cur.w || 'C', u.c, u.es], ['Y', u.o[u.a || 0], '']); talk.k++; ans = false; $('#pie').className = ''; return charla(); }
  if (b.id === 'psig') { talk.k++; $('#pie').className = ''; return tarjeta(); }
  if (b.id === 'mdl') { S.scripta[ses.key] = $('#in').value.trim(); oleum(5); learn(cur.m, 0); $('#mod').innerHTML = `<div class="mode"><b>Un modelo posible</b><div class="preg">${playBtn(`data-w="${esc(cur.m)}"`)}<p class="lat gr">${words(cur.m)}</p></div><p class="tr">${esc(cur.es)}</p><ul><li>¿El verbo concuerda con quien hace la acción?</li><li>¿Cada palabra termina como pide su función?</li><li>¿Te animas a leerlo en voz alta?</li></ul></div>`; pieB('Continuar'); $('#mod').scrollIntoView({block: 'nearest'}); return save(); }
});
const tipv = () => { const v = $('#in').value, ok = norm(v) === norm(cur.la); $('#in').disabled = true; $('#in').classList.add(ok ? 'si' : 'no'); veredicto(ok, cur.ex, ok ? null : cur.la, [cur.la, 'N']); };
document.addEventListener('input', e => {
  const t = e.target; if (t.id === 'in') { const c = $('#chk') || $('#mdl'); if (c) c.disabled = !t.value.trim(); if (cur && cur.t === 'sent') { S.notes[ses.key] = t.value; save(); } if (cur && cur.t === 'scribe') { S.scripta[ses.key] = t.value; if (!t.value.trim()) delete S.scripta[ses.key]; save(); } }
  if (t.id === 'bn') { S.notes['b:' + li.id] = t.value; save(); } if (t.id === 'bus') $('#lis').innerHTML = listaV(t.value);
});
document.addEventListener('change', async e => { if (e.target.id !== 'imp' || !e.target.files[0]) return; try { const o = JSON.parse(await e.target.files[0].text()); if (!o || typeof o !== 'object' || !o.ch || !o.mastery) throw 0; S = migrar(Object.assign(st0(), o)); save(); tema(); via(); aviso('Avance recuperado.'); } catch (x) { aviso('Ese archivo no es una copia de Lucerna.'); } });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') return $('#capa').innerHTML ? cierra() : null;
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('w')) { e.preventDefault(); return glosa(e.target); }
  if (e.key === 'Tab' && $('.hoja')) { const f = $$('.hoja button,.hoja input,.hoja select,.hoja textarea,.hoja summary').filter(x => !x.disabled); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } return; }
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { if (e.key === 'Enter' && e.target.id === 'in' && cur && ['typa', 'dict', 'tipv'].includes(cur.t)) { e.preventDefault(); ($('#sig') || $('#chk'))?.click(); } return; }
  if ($('#capa').innerHTML || !document.body.classList.contains('lec')) return;
  if (/^[1-9]$/.test(e.key)) $$('.ops .op')[+e.key - 1]?.click();
  else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') $('#pie .btn:not([disabled]):not(.sec)')?.click();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { A.stop(); save(); } });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', tema);
const enlace = () => { const pg = location.hash.slice(1); if (/^(verba|biblio|ludi|docente)$/.test(pg)) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} return pg === 'docente' ? reg.panel() : PAG[pg](); }
  const m = location.hash.match(/^#duellum=(\d+)\.(\d+)\.(\d+)$/); if (!m) return false; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} hoja(`${noctua('mid')}<h2>Te retaron a un duelo</h2><p>Son diez preguntas de latín. La otra persona acertó ${Math.min(10, +m[3])}.</p><button class="btn" id="acep">Aceptar</button><button class="btn sec" data-x="1">Ahora no</button>`); $('#acep').onclick = () => { cierra(); duelo(+m[1], +m[2], Math.min(10, +m[3])); }; return true; };
tema(); via(); enlace(); addEventListener('hashchange', enlace);
window.LUC = {get S() { return S; }, get Q() { return Q; }, get cur() { return cur; }, get pos() { return pos; }, A, empieza, prepara, CH, PAG, completa, orden, cine, reg};   // para las pruebas
if ('serviceWorker' in navigator && !DEMO) navigator.serviceWorker.register('sw.js').then(r => { document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); }); }).catch(() => {});
})();
