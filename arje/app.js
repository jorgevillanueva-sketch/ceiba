/* Arjé · aplicación. Datos en data.js, capitulos/, lecturas.js y gramatica.js; paisajes en viaje.js; motivación en animo.js; escenas en cine/ */
{
const D = window.ARJE, AMAP = window.ARJE_AUDIO || {};
const {PEOPLE, VOCAB, FORMS, LETTERS, ALPHA, ACRO, SCROLL, ROUTES, CHAPTERS, PICS, EXACT} = D;
const exactKey = w => w.normalize('NFD').toLowerCase().replace(/\u0300/g, '\u0301').normalize('NFC');
const formKey = w => EXACT[exactKey(w)] || FORMS[plain(w)];
const MOSAIC = [...new Set(CHAPTERS.flatMap(c => c.mosaic || []))].filter(k => VOCAB[k]);
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STEPS = [['Ἀνάγνωθι','lee y escucha'],['Σύνες','comprende'],['Εὑρέ','descubre'],['Γύμναζε','practica'],['Λάλει','habla'],['Μνημόνευε','recuerda'],['Φρόνει','reflexiona']];
/* [nominativo, español, vocativo] */
const RANKS = [['παιδίον','niño','παιδίον'],['μαθητής','discípulo','μαθητά'],['ἀναγνώστης','lector','ἀναγνῶστα'],['γραμματεύς','escriba','γραμματεῦ'],['διδάσκαλος','maestro','διδάσκαλε'],['φιλόλογος','filólogo','φιλόλογε']];
const LESSONS = {alpha: {list: ALPHA, title: 'Πρόθυρον · Τὰ γράμματα', es: 'El alfabeto'}};
CHAPTERS.forEach(ch => LESSONS[ch.key] = {list: ch.lesson, title: ch.title, es: ch.es, ch});
const CH = () => LESSONS[S.lesson]?.ch || CHAPTERS[0];
const GR = /[Ͱ-Ͽἀ-῿]/;
const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ς/g, 'σ');

/* Transliteración académica (estilo SBL), con la tilde en la sílaba tónica */
const translit = s => s.split(/(\s+)/).map(w => {
  if (!GR.test(w)) return w;
  const L = []; let rough = false, roughR = false;
  for (const ch of w.normalize('NFD')) {
    if (ch === '̔') { const last = L[L.length - 1]; if (last && last.b === 'ρ') roughR = true; else rough = true; continue; }
    if (/[́̀͂]/.test(ch)) { if (L.length) L[L.length - 1].acc = true; continue; }
    if (/[̀-ͯ]/.test(ch)) continue;
    const low = ch.toLowerCase(); L.push({b: low === 'ς' ? 'σ' : low, cap: ch !== low && GR.test(ch), acc: false, raw: ch});
  }
  const T = {α:'a',β:'b',γ:'g',δ:'d',ε:'e',ζ:'z',η:'ē',θ:'th',ι:'i',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'x',ο:'o',π:'p',ρ:'r',σ:'s',τ:'t',υ:'y',φ:'ph',χ:'ch',ψ:'ps',ω:'ō'};
  let out = '';
  L.forEach((x, i) => {
    const prev = L[i - 1]?.b, nxt = L[i + 1]?.b;
    let t = T[x.b] ?? x.raw;
    if (x.b === 'γ' && /[γκξχ]/.test(nxt || '')) t = 'n';
    if (x.b === 'υ' && /[αεηο]/.test(prev || '')) t = 'u';
    if (x.b === 'υ' && nxt === 'ι') t = 'u';
    if (x.b === 'ρ' && i === 0 && roughR) t = 'rh';
    if (x.acc) t = t.replace(/[aeēioōuy]/, m => (m + '́').normalize('NFC'));
    out += t;
  });
  if (rough) out = 'h' + out;
  if (L[0]?.cap) out = out[0].toUpperCase() + out.slice(1);
  return out;
}).join('');

/* ---------- Dibujos ---------- */
const ichthys = (cls='') => `<svg class="nc ${cls}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="fg${cls}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d8fc7"/><stop offset="1" stop-color="#1f5b99"/></linearGradient></defs>
  <circle class="bub1" cx="88" cy="30" r="3" fill="none" stroke="#6fb6d9" stroke-width="1.5"/><circle class="bub1" cx="82" cy="22" r="2" fill="none" stroke="#6fb6d9" stroke-width="1.2" style="animation-delay:1.2s"/>
  <ellipse cx="50" cy="92" rx="30" ry="4" fill="#0003"/>
  <g class="bd"><path class="tail" d="M28 54 L6 36 C 10 48, 10 60, 6 72 Z" fill="#e8b04a"/><path d="M26 54 C 34 30, 60 24, 80 40 C 88 47, 88 61, 80 68 C 60 84, 34 78, 26 54Z" fill="url(#fg${cls})"/>
  <path d="M30 58 C 42 72, 64 76, 80 66 C 64 70, 44 68, 30 58Z" fill="#cfe7f5"/>
  <path d="M46 36 C 52 26, 62 26, 66 32 C 58 30, 52 32, 46 36Z" fill="#e8b04a"/><path d="M50 64 C 54 72, 60 74, 64 72 C 60 70, 56 68, 50 64Z" fill="#e8b04a"/>
  <g stroke="#ffffff40" stroke-width="2" fill="none"><path d="M44 44 q4 6 0 12"/><path d="M52 42 q4 7 0 15"/></g>
  <circle cx="66" cy="45" r="9" fill="#fff"/><circle cx="67.5" cy="45" r="5" fill="#10263f"/><circle cx="69" cy="43.2" r="1.6" fill="#fff"/>
  <circle class="lid" cx="66" cy="45" r="9.5" fill="#2f7fb5"/>
  <path d="M76 56 q4 3 8 0" stroke="#10263f" stroke-width="2" fill="none" stroke-linecap="round"/></g></svg>`;
const PIC = {
  polis:`<rect width="120" height="90" fill="#cfe6f3"/><path d="M40 60 C 56 40, 66 22, 80 20 C 92 20, 104 32, 120 48 V90 H40Z" fill="#c9b48a"/><rect y="64" width="120" height="26" fill="#a88d5f"/><g fill="#f4efe4"><rect x="8" y="50" width="5" height="22"/><rect x="18" y="50" width="5" height="22"/><rect x="28" y="50" width="5" height="22"/><rect x="38" y="50" width="5" height="22"/><rect x="6" y="46" width="39" height="5"/></g><g fill="#f4efe4"><rect x="62" y="62" width="14" height="10"/><rect x="80" y="58" width="12" height="14"/><rect x="96" y="62" width="16" height="10"/></g><g fill="#b4532a"><path d="M60 62 l9 -5 l9 5z"/><path d="M78 58 l8 -5 l8 5z"/><path d="M94 62 l10 -5 l10 5z"/></g>`,
  hellas:`<rect width="120" height="90" fill="#9fd0ea"/><path d="M30 4 C 50 4, 70 8, 84 14 C 90 24, 80 30, 72 34 C 64 38, 58 40, 54 42 L50 46 C 44 44, 36 40, 30 30 C 26 22, 24 12, 30 4Z" fill="#e5d3a8" stroke="#8a6d3b" stroke-width="1.5"/><path d="M48 48 C 60 48, 70 56, 72 66 C 74 76, 66 86, 56 86 C 46 86, 38 78, 36 68 C 34 58, 40 50, 48 48Z" fill="#e5d3a8" stroke="#8a6d3b" stroke-width="1.5"/><path d="M50 46 L48 48" stroke="#8a6d3b" stroke-width="3"/><circle cx="50" cy="47" r="4" fill="#b4532a"/><text x="70" y="50" font-size="8" font-family="Noto Serif,serif" fill="#10263f">Κόρινθος</text><text x="90" y="80" font-size="7" font-family="Noto Serif,serif" fill="#10263f">θάλασσα</text>`,
  thalassa:`<rect width="120" height="90" fill="#cfe6f3"/><circle cx="96" cy="20" r="10" fill="#fff3c4"/><path d="M0 46 C 30 40, 70 50, 120 44 V90 H0Z" fill="#2f7fb5"/><g transform="translate(52 44)"><path d="M-22 0 H22 L16 8 H-16Z" fill="#6a3d1d"/><rect x="-1" y="-30" width="2" height="30" fill="#4a2a14"/><path d="M-15 -27 H15 V-8 H-15Z" fill="#f3e6c9"/><path d="M-15 -27 H15 V-23 H-15Z" fill="#b4532a"/></g><path d="M6 64 q10 -6 20 0 t20 0 M54 76 q10 -6 20 0 t20 0 M74 58 q10 -6 20 0 t20 0" stroke="#cfe7f5" stroke-width="3" fill="none"/>`,
  aner:`<rect width="120" height="90" fill="#efe6d4"/>${fig(60,1,'#9a4a1e','#3a2414',beard('#3a2414'))}`,
  grammateus:`<rect width="120" height="90" fill="#efe6d4"/>${fig(38,1,'#9a4a1e','#3a2414',beard('#3a2414'))}${scrollSvg(56,46,52,26,'<g stroke="#5a4630" stroke-width="1.6"><path d="M16 8 H44 M16 14 H40 M16 20 H30"/></g>')}<path d="M44 40 L70 56" stroke="#4a2a14" stroke-width="2.5"/>`,
  biblion:`<rect width="120" height="90" fill="#efe6d4"/>${scrollSvg(14,18,92,54,'<text x="16" y="20" font-size="10" font-family="Noto Serif,serif" fill="#3a2a14">ΒΙΒΛΙΟΝ</text><g stroke="#8a6d3b" stroke-width="1.4"><path d="M16 30 H74 M16 38 H70 M16 46 H60"/></g>')}`,
  gyne:`<rect width="120" height="90" fill="#f3e3ea"/>${fig(60,1,'#a03358','#2c1a10','<circle cx="0" cy="4" r="6" fill="#2c1a10"/>')}`,
  huios:`<rect width="120" height="90" fill="#dff0ec"/>${fig(60,.75,'#1f7a6d','#5a3a1e')}`,
  thygater:`<rect width="120" height="90" fill="#f6e3ef"/>${fig(60,.75,'#b0408a','#3a1b0c','<path d="M-11 14 q-4 14 2 22 M11 14 q4 14 -2 22" stroke="#3a1b0c" stroke-width="4" fill="none"/>')}`,
  familia:`<rect width="120" height="90" fill="#efe6d4"/>${fig(22,.95,'#9a4a1e','#3a2414',beard('#3a2414'))}${fig(48,.95,'#a03358','#2c1a10','<circle cx="0" cy="4" r="6" fill="#2c1a10"/>')}${fig(74,.7,'#1f7a6d','#5a3a1e')}${fig(98,.7,'#b0408a','#3a1b0c')}`,
  kyon:`<rect width="120" height="90" fill="#e8efd9"/><path d="M28 64 C 28 48, 44 44, 66 46 C 76 46, 80 40, 84 34 L 92 30 L 100 36 L 96 46 C 92 52, 88 56, 86 64 L 84 80 L 78 80 L 76 66 L 44 66 L 42 80 L 36 80 L 34 66 C 26 66, 20 60, 18 52 C 24 58, 28 60, 28 64Z" fill="#6d4a2a"/><path d="M86 30 L 84 20 L 92 28Z" fill="#4a3018"/><circle cx="92" cy="37" r="2" fill="#10263f"/><path d="M70 46 q4 6 10 4" stroke="#1f5b99" stroke-width="3" fill="none"/>`,
  hodos:`<rect width="120" height="90" fill="#efe6d4"/><path d="M40 90 L54 30 H66 L80 90Z" fill="#c2ab84"/><g stroke="#8d7a60" stroke-width="2" fill="none"><path d="M44 76 H76 M48 60 H72 M51 46 H69"/></g><rect x="10" y="30" width="26" height="30" fill="#f4efe4"/><path d="M7 30 l16 -9 l16 9z" fill="#b4532a"/><g transform="translate(70 50) scale(.45)"><path d="M28 64 C 28 48, 44 44, 66 46 C 76 46, 80 40, 84 34 L 92 30 L 100 36 L 96 46 C 92 52, 88 56, 86 64 L 84 80 L 78 80 L 76 66 L 44 66 L 42 80 L 36 80 L 34 66 C 26 66, 20 60, 18 52 C 24 58, 28 60, 28 64Z" fill="#6d4a2a"/></g>`,
  didaskalos:`<rect width="120" height="90" fill="#e4e6f4"/>${fig(52,1,'#4b4fb5','#d8d4cc',beard('#d8d4cc')+'<path d="M-14 36 L14 62" stroke="#f4efe4" stroke-width="7"/>')}${scrollSvg(74,40,34,20)}`,
  lxx:`<rect width="120" height="90" fill="#e4e6f4"/>${scrollSvg(10,16,100,58,'<text x="14" y="20" font-size="10" font-family="Noto Serif,serif" fill="#3a2a14">ΕΝ ΑΡΧΗ ΕΠΟΙΗΣΕΝ</text><text x="14" y="34" font-size="10" font-family="Noto Serif,serif" fill="#3a2a14">Ο ΘΕΟΣ ΤΟΝ ΟΥΡΑ</text><text x="14" y="48" font-size="10" font-family="Noto Serif,serif" fill="#3a2a14">ΝΟΝ ΚΑΙ ΤΗΝ ΓΗΝ</text>')}`,
  genesis:`<rect width="120" height="56" fill="#2a3f7a"/><g fill="#fff"><circle cx="20" cy="14" r="1.4"/><circle cx="44" cy="8" r="1"/><circle cx="70" cy="18" r="1.4"/><circle cx="100" cy="10" r="1"/></g><circle cx="88" cy="40" r="12" fill="#fff3c4"/><path d="M0 56 C 30 48, 80 60, 120 52 V90 H0Z" fill="#6f7d4a"/><path d="M0 70 C 40 64, 80 74, 120 68 V90 H0Z" fill="#2f7fb5"/><text x="8" y="30" font-size="9" font-family="Noto Serif,serif" fill="#fff">οὐρανός</text><text x="8" y="64" font-size="9" font-family="Noto Serif,serif" fill="#fff">γῆ</text>`,
  arche:`<rect width="120" height="90" fill="#f6ead0"/><text x="30" y="62" font-size="46" text-anchor="middle" font-family="Noto Serif,serif" fill="#1f5b99">Α</text><text x="90" y="62" font-size="46" text-anchor="middle" font-family="Noto Serif,serif" fill="#b4532a">Ω</text><path d="M46 46 H74 M68 40 l6 6 l-6 6" stroke="#8a6d3b" stroke-width="3" fill="none"/><text x="30" y="82" font-size="9" text-anchor="middle" font-family="Noto Serif,serif" fill="#3a2a14">ἀρχή</text><text x="90" y="82" font-size="9" text-anchor="middle" font-family="Noto Serif,serif" fill="#3a2a14">τέλος</text>`,
  ichthys:`<rect width="120" height="90" fill="#f6ead0"/><path d="M14 45 C 40 10, 80 10, 106 60 M14 45 C 40 80, 80 80, 106 30" stroke="#1f5b99" stroke-width="5" fill="none" stroke-linecap="round"/><text x="54" y="51" font-size="13" text-anchor="middle" font-family="Noto Serif,serif" fill="#b4532a">ΙΧΘΥΣ</text>`
};
Object.assign(PIC, PICS);
const pic = k => `<svg viewBox="0 0 120 90" aria-hidden="true">${PIC[k] || PIC.polis}</svg>`;
const ICON = {
  play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
  gear:'<svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.4 4.6l2-1.5-2-3.5-2.4.9a7.6 7.6 0 0 0-1.6-.9L16 5.5h-4l-.4 2.6c-.6.2-1.1.5-1.6.9l-2.4-.9-2 3.5 2 1.5a7.4 7.4 0 0 0 0 1.8l-2 1.5 2 3.5 2.4-.9c.5.4 1 .7 1.6.9l.4 2.6h4l.4-2.6c.6-.2 1.1-.5 1.6-.9l2.4.9 2-3.5-2-1.5c.1-.6.1-1.2 0-1.8z" fill="currentColor"/></svg>',
  close:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#e8b04a"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#b07d22" stroke-width="1.5"/><path d="M9 15.5c1-3 1.5-5 3-7 1.5 2 2 4 3 7" stroke="#8a5a14" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
  sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#f0a52c"/><g stroke="#f0a52c" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.2 5.2l1.8 1.8M17 17l1.8 1.8M5.2 18.8 7 17M17 7l1.8-1.8"/></g></svg>',
  mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke="currentColor" stroke-width="2" fill="none"/></svg>'
};
Object.assign(ICON, {
  viaje:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3v12M12 4c4 2 6 5 7 9h-7M10 6C8 8 6 11 5.500 13H10M3 16h18c-1 3-3 5-5 5H8c-2 0-4-2-5-5z"/></svg>',
  repaso:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M9 3h6M10 3c0 3-5 4-5 10 0 5 3 8 7 8s7-3 7-8c0-6-5-7-5-10M6 11h12M6.500 16h11"/></svg>',
  textos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 5h12v14H6zM4 3v18M20 3v18M9 9h6M9 12h6M9 15h4"/></svg>',
  cine:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 5c5 2 11 2 16 0v7c0 5-4 8-8 9-4-1-8-4-8-9zM8 10.500c1-1 2-1 3 0M13 10.500c1-1 2-1 3 0M8.500 15c2 2.500 5 2.500 7 0z"/></svg>',
  tesoro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7zM7.500 5.500v4M15 9l3-3M6 18l3-3M16.500 15v3"/></svg>',
  luna:'<svg viewBox="0 0 24 24"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z" fill="currentColor"/></svg>',
  rayo:'<svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6z" fill="currentColor"/></svg>',
  enigma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12c4-7 12-7 16 0-4 7-12 7-16 0z"/><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2"/></svg>',
  dos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="8" r="3.500"/><circle cx="17" cy="9" r="2.800"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M15.500 14.500c4 0 6.500 2 6.500 5.500"/></svg>'
});
const playBtn = (attrs, big) => `<button class="play ${big?'big':''}" ${attrs} aria-label="Escuchar">${ICON.play}</button>`;

/* ---------- Estado ---------- */
const KEY = 'arje-v1';
const PWA = /github\.io$|localhost$/.test(location.hostname);
const STANDALONE = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
const st0 = {view:'home', tab:'viaje', lesson:'alpha', i:0, queue:null, obol:20, days:1, mastery:{}, done:{}, mode:'e', acc:true, tl:false, rate:1, sfx:true, aux:false, maxStep:{}, cando:{}, srs:{}, notes:{}, free:false, agonBest:0, last:0, agon:null, seen:[], ses:{}, tes:{}, acum:{}, err:{}, pend:null, nota:0, pred:{}, hist:{}, meta:3, porque:'', plan:'', tema:'', eni:{}, rel:0, visto:{}, saludo:0};
let S;
const fresh = () => JSON.parse(JSON.stringify(st0));
const VOL = ['view','queue','i','lesson','agon','sc','t0','ses0','tab','aux'];
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e) { S = fresh(); }
S.view = 'home'; S.queue = null;
/* quien venía de la versión anterior conserva todo: capítulos terminados = tres travesías y mosaico completo */
const guardable = () => Object.fromEntries(Object.entries(S).filter(([k]) => !VOL.includes(k)));
let avisoG = false;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(guardable())); } catch(e) { if (!avisoG) { avisoG = true; toast('Este navegador no está guardando tu avance. Revisa si estás en modo privado o sin espacio.'); } } };
const toast = t => { document.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 4200); };
const tema = () => { const n = S.tema || (matchMedia('(prefers-color-scheme: dark)').matches ? 'noche' : 'dia'); document.documentElement.dataset.tema = n; document.querySelector('meta[name=theme-color]').content = n === 'noche' ? '#12233f' : '#ffffff'; return n; };
tema(); matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', tema);
let cur = {}, picked = null, built = [], answered = false, pairSel = null, pairDone = 0, talk = null;
const M = s => S.acc ? s : s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
/* ---------- Βαθμοί Β´-Δ´: lecturas auténticas, Λεξιλόγιον, Ἀγών, Θησαυρός ---------- */
const READINGS = D.READINGS || [], LEMMAS = D.LEMMAS || [], LEX = D.LEX || {}, TOP = D.TOP || [], GRAM = D.GRAM || [];
const NT_TOKENS = 137554;
const GRADES = {
  1: ['Βαθμὸς Α´', 'Θεμέλια · fundamentos', 'Corinto, año 51. Desde cero: el alfabeto y ocho capítulos con el artículo, los casos, las tres declinaciones, el presente, el pasado, la voz media, el futuro y el primer participio.'],
  2: ['Βαθμὸς Β´', 'Διηγήματα · relatos', 'Éfeso y Filipos, años 52-55. Aoristo segundo, pasiva, imperativo, perfecto, pronombres y participios. Cada capítulo cierra con un texto auténtico: Juan 1, Marcos 1, el Padrenuestro, Génesis 1, 1 Juan 4, Lucas 15, Marcos 4 y Hechos 16.'],
  3: ['Βαθμὸς Γ´', 'Λόγοι · discursos', 'Atenas, Jerusalén y Cesarea, años 55-59. Infinitivo, subjuntivo, aspecto verbal, discurso indirecto y lenguaje jurídico. Textos: Hechos 17, 1 Corintios 13, Mateo 5, Filipenses 2, Gálatas 3, Salmo 23, Hechos 22 y Hechos 25.'],
  4: ['Βαθμὸς Δ´', 'Ἀνάγνωσις ἐλευθέρα · lectura libre', 'Alejandría y Roma, años 59-62. Verbos en -μι, períodos, comparación, condicionales, optativo y paso al ático. Textos: Éxodo 3, Isaías 53, Lucas 1, Hebreos 1, Romanos 8, 1 Corintios 15, Platón y el final de Hechos.']};
READINGS.forEach(r => LESSONS['r-' + r.id] = {title: r.gr, es: r.es, reading: r, list: null});
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);

/* Análisis morfológico en español a partir de los códigos de MorphGNT */
const POS = {'N-':'sustantivo','V-':'verbo','A-':'adjetivo','RA':'artículo','RP':'pronombre personal','RD':'demostrativo','RR':'relativo','RI':'interrogativo / indefinido','C-':'conjunción','D-':'adverbio','P-':'preposición','I-':'interjección','X-':'partícula'};
const TENSE = {P:'presente',I:'imperfecto',F:'futuro',A:'aoristo',X:'perfecto',Y:'pluscuamperfecto'};
const VOICE = {A:'activa',M:'media',P:'pasiva'};
const MOOD = {I:'indicativo',D:'imperativo',S:'subjuntivo',O:'optativo',N:'infinitivo',P:'participio'};
const CASE = {N:'nominativo',G:'genitivo',D:'dativo',A:'acusativo',V:'vocativo'};
const NUM = {S:'singular',P:'plural'}, GEN = {M:'masculino',F:'femenino',N:'neutro'}, DEG = {C:'comparativo',S:'superlativo'};
const parseEs = code => {
  const pos = code.slice(0, 2), p = code.slice(2), out = [];
  if (pos === 'V-') {
    out.push(TENSE[p[1]], VOICE[p[2]], MOOD[p[3]]);
    if (p[0] !== '-') out.push(p[0] + '.ª ' + NUM[p[5]]);
    if (p[4] !== '-') out.push(CASE[p[4]], NUM[p[5]], GEN[p[6]]);
  } else {
    if (p[4] !== '-') out.push(CASE[p[4]]);
    if (p[5] !== '-') out.push(NUM[p[5]]);
    if (p[6] !== '-') out.push(GEN[p[6]]);
    if (p[7] !== '-') out.push(DEG[p[7]]);
  }
  return [POS[pos] || '', out.filter(Boolean).join(', ')];
};
const lemmaGloss = l => (LEX[l] || [''])[0];
const lemmaFreq = l => (LEX[l] || [0, 0])[1];
const lemmaLabel = l => l.replace('(ς)', 'ς').replace('(ν)', 'ν');

/* Texto de una lectura con palabras tocables y análisis */
const rWords = (v, ri, vi) => v.t.map(([f, li, c], k) => `<span class="w" data-ri="${ri}" data-vi="${vi}" data-ti="${k}" role="button" tabindex="0">${esc(M(f))}</span>`).join(' ');
const rText = v => v.t.map(x => x[0]).join(' ');

/* Ejercicios generados a partir de la lectura (distintos cada vez) */
const distract = (pool, right, n) => pick([...new Set(pool.filter(x => x && x !== right))], n);
/* Una forma griega puede tener dos análisis (βιβλία: nominativo o acusativo). Esa segunda lectura nunca se ofrece como error */
const dosLecturas = (f, a, b) => {
  const p = a.slice(2), q = b.slice(2), w = plain(f), son = (i, x) => x.includes(p[i]) && x.includes(q[i]) && p[i] !== q[i];
  if (p[4] !== '-' && ((p[6] === 'N' && son(4, 'NAV')) || (son(4, 'NAV') && /εισ$/.test(w)) || (son(4, 'GDV') && /ου$/.test(w)))) return true;
  if (a.startsWith('V-')) { if (son(2, 'MP') && 'PIXY'.includes(p[1])) return true; if (son(3, 'ID') && p[0] === '2' && p[5] === 'P') return true; if (son(3, 'IS') && (p[0] === '1' && /ω$/.test(w) || /[ᾳᾷᾶῶ]/.test(f.normalize('NFC')))) return true; }
  return false;
};
/* Qué formas verbales y casos ya se han visto, según el último capítulo terminado */
const visto = (code, n) => { const p = code.slice(2); if (!code.startsWith('V-')) return !'GD'.includes(p[4]) || n >= 3; return n >= ({P:2, I:6, A:6, F:8, X:13, Y:24}[p[1]] || 0) && n >= ({I:2, N:7, D:7, P:8, S:18, O:31}[p[3]] || 0) && n >= ({A:2, M:7, P:10}[p[2]] || 0); };
const tope = () => S.free ? 32 : Math.max(1, ...CHAPTERS.filter(c => S.done[c.key]).map(c => c.n));
const parseDistract = (code, f, n = 32) => {
  const pos = code.slice(0, 2), p = code.slice(2).split(''), outs = new Set();
  const alt = (i, opts) => { for (const o of shuffle(opts)) if (o !== p[i]) { const q = p.slice(); q[i] = o; outs.add(pos + q.join('')); } };
  if (pos === 'V-') { alt(1, p[3] === 'P' || p[3] === 'N' ? ['P','F','A','X'] : p[3] === 'I' ? ['P','I','F','A','X'] : ['P','A']); if (p[0] !== '-') alt(5, ['S','P']); else if (p[4] !== '-') alt(4, ['N','G','D','A']); if (p[0] !== '-') alt(3, ['I','S','D']); alt(2, ['A','M','P']); }
  else { alt(4, ['N','G','D','A']); alt(5, ['S','P']); }
  const L = shuffle([...outs].filter(c => c !== code && !dosLecturas(f, code, c) && !(c.startsWith('V-') && 'SD'.includes(c[5]) && !'PAX'.includes(c[3])) && !(c.startsWith('V-1') && c[5] === 'D')));
  return [...L.filter(c => visto(c, n)), ...L.filter(c => !visto(c, n))].slice(0, 2);
};
/* nombres hebreos sin declinar: no hay nada que analizar en la forma */
const declina = f => /[αεηιουωνρσςψξ]$/.test(plain(f));
const readingList = r => {
  const toks = r.v.flatMap((v, vi) => v.t.map((t, ti) => ({f: t[0].replace(/[^\p{L}\p{M}’]/gu, ''), l: LEMMAS[t[1]], c: t[2], vi, ti})));
  const content = toks.filter(t => /^(N-|V-|A-)/.test(t.c) && lemmaGloss(t.l));
  const glossPool = Object.values(LEX).map(x => x[0]).filter(Boolean);
  const items = [{t:'reading', step:0, note:['Lectura auténtica', r.intro]}];
  const lemmasSeen = new Set(); const vocab = [];
  for (const t of shuffle(content)) { if (lemmasSeen.has(t.l) || TOP.slice(0, 40).includes(t.l)) continue; lemmasSeen.add(t.l); vocab.push(t); if (vocab.length >= 3) break; }
  vocab.forEach(t => { const g = lemmaGloss(t.l), o = shuffle([g, ...distract(glossPool, g, 2)]);
    items.push({t:'mc', step:1, big:t.f, say:t.f, kick:'Σύνες · λέξις', q:`¿Qué significa ${lemmaLabel(t.l)}, el lema de «${t.f}»?`, o, a:o.indexOf(g), ex:`${lemmaLabel(t.l)}: ${g}. Aparece ${lemmaFreq(t.l).toLocaleString('es-CO')} veces en el NT.`, lexl:t.l, note:['Vocabulario en contexto','La palabra se aprende mejor dentro del texto que en una lista.']}); });
  const verbs = shuffle(toks.filter(t => t.c.startsWith('V-'))).slice(0, 3), nouns = shuffle(toks.filter(t => /^(N-|A-)/.test(t.c))).slice(0, 2);
  [...verbs, ...nouns].forEach(t => { const ds = parseDistract(t.c, t.f); if (ds.length < 2) return;
    const right = parseEs(t.c)[1], o = shuffle([right, ...ds.map(d => parseEs(d)[1])]);
    items.push({t:'mc', step:3, big:t.f, say:t.f, kick:'Γύμναζε · ἀνάλυσις', q:`Analiza «${t.f}» (de ${lemmaLabel(t.l)}).`, o, a:o.indexOf(right), ex:`${t.f}: ${parseEs(t.c).join(' · ')}.`, note:['Análisis morfológico','Identificar tiempo, modo, caso y número es la destreza central del filólogo. Toca la palabra en la lectura si dudas.']}); });
  const short = r.v.filter(v => v.t.length >= 3 && v.t.length <= 9);
  if (short.length) { const v = pick(short, 1)[0], words = v.t.map(x => x[0]);
    items.push({t:'build', step:3, kick:'Γύμναζε · τάξις', q:`Ordena el texto: «${v.es}»`, words, ans:words, ex:`${r.ref.split(' ')[0]} ${v.r}: ${rText(v)}`, note:['Orden de palabras','Reconstruir el texto obliga a reconocer la sintaxis: artículo con su sustantivo, preposición con su caso.']}); }
  if (r.v.length >= 3) { const vs = pick(r.v, 3), v = vs[0], o = shuffle(vs.map(x => x.es));
    items.push({t:'mc', step:1, kick:'Σύνες · μετάφρασις', q:rText(v), o, a:o.indexOf(v.es), ex:`${v.r}: ${v.es}`, isGrText:1, note:['Comprensión global','Elegir la traducción correcta exige entender toda la frase, no palabra por palabra.']}); }
  items.push({t:'focus', step:2, note:['Εὑρέ','Tres fenómenos de esta lectura que conviene mirar de cerca.']});
  items.push({t:'ask', step:6, note:['Φρόνει','La pregunta final une la lengua con la filosofía, la teología o el derecho. Escribe: lo que se escribe se piensa mejor.']});
  items.push({t:'cando', step:6, note:['Φρόνει · ya puedo…','La autoevaluación honesta guía el repaso: lo que no marques volverá en el Λεξιλόγιον y en el Ἀγών.'], cando:[`Ya leo ${r.ref} en griego con ayuda del análisis.`, ...r.focus.map(f => `Ya reconozco: ${f[0]}.`)]});
  return [items[0], ...shuffle(items.slice(1, -3)), ...items.slice(-3)];
};

/* Λεξιλόγιον: repaso espaciado (cajas de Leitner) sobre los lemas más frecuentes del NT */
const BOX = [0, 1, 2, 4, 8, 16, 32];
const srsDue = () => Object.entries(S.srs).filter(([l, x]) => x.d <= today()).map(([l]) => l);
const srsKnown = () => Object.entries(S.srs).filter(([l, x]) => x.b >= 1).map(([l]) => l);
const coverage = () => { const n = srsKnown().reduce((s, l) => s + lemmaFreq(l), 0); return Math.min(100, n / NT_TOKENS * 100); };
const VK = Object.keys(VOCAB), headw = k => VOCAB[k].gr.split(',')[0].trim();
/* una palabra de capítulo usa la ficha del NT si existe; si no, su propia ficha «v:» */
const ficha = k => LEX[headw(k)] ? headw(k) : 'v:' + k;
const srsG = l => l.startsWith('v:') ? VOCAB[l.slice(2)]?.es : lemmaGloss(l);
const srsT = l => l.startsWith('v:') ? headw(l.slice(2)) : lemmaLabel(l);
const vocabCap = ch => { const v = new Set(); ch.story.forEach(l => l.gr.split(/[^\p{L}\p{M}]+/u).forEach(w => { const k = w && formKey(w); if (k && VOCAB[k].es) v.add(k); })); return [...v]; };
const errDue = () => Object.entries(S.err).filter(([k, d]) => d <= today()).map(([k]) => k);
const itemDe = id => { const [k, n] = id.split('#'); const L = LESSONS[k]; return L && L.list && L.list[+n]; };
const srsItem = l => { const g = srsG(l), n = srsT(l), pool = l.startsWith('v:') ? VK.map(k => VOCAB[k].es) : TOP.map(lemmaGloss), nt = lemmaFreq(l), b = S.srs[l]?.b || 0;
  const base = {t:'mc', step:5, srs:l, ex:`${n}: ${g}.${nt ? ` ${nt.toLocaleString('es-CO')} veces en el NT.` : ''}`, note:['Repaso espaciado','Cada acierto aleja la próxima revisión: 1, 2, 4, 8, 16 y 32 días. Cada error la trae de vuelta mañana. Recordar con un poco de esfuerzo fija mejor que releer.']};
  if (b >= 2 && b % 2 === 0) { const o = shuffle([n, ...distract((l.startsWith('v:') ? VK.map(headw) : TOP.slice(0, 400).map(lemmaLabel)), n, 3)]); return {...base, kick:'Μνημόνευε · del español al griego', q:`¿Cómo se dice «${g}»?`, o, a:o.indexOf(n)}; }
  const o = shuffle([g, ...distract(pool.filter(Boolean), g, 3)]);
  if (b >= 3 && A.has(n, 'N')) return {...base, oir:n, who:'N', kick:'Μνημόνευε · solo de oído', q:'¿Qué palabra oíste?', o, a:o.indexOf(g)};
  return {...base, big:n, say:A.has(n, 'N') ? n : '', kick:'Μνημόνευε · λεξιλόγιον', q:S.srs[l] ? '¿Qué significa?' : '¿Qué significa? (palabra nueva)', o, a:o.indexOf(g)}; };
const srsList = () => {
  const due = shuffle(srsDue()).filter(srsG).slice(0, 10), fresh = TOP.filter(l => !S.srs[l] && lemmaGloss(l)).slice(0, Math.max(3, 10 - due.length));
  const fallos = shuffle(errDue()).map(id => [id, itemDe(id)]).filter(x => x[1]).slice(0, 4).map(([id, it]) => ({...it, step:5, eid:id, kick:'Μνημόνευε · lo que te costó'}));
  const pal = [...due, ...fresh].map(srsItem), r = []; pal.forEach((x, i) => { r.push(x); if (i % 3 === 2 && fallos.length) r.push(fallos.shift()); });
  return [...r, ...fallos];
};
const srsUpdate = (l, ok) => { const x = S.srs[l] || {b: 0, d: 0}; x.b = ok ? Math.min(BOX.length - 1, x.b + 1) : 0; x.d = today() + BOX[x.b]; S.srs[l] = x; };

/* Ἀγών: análisis contrarreloj con formas de las lecturas; solo tiempos, modos y casos ya vistos */
const AGON_SECS = 90;
const agonList = () => {
  const all = READINGS.flatMap(r => r.v.flatMap(v => v.t.map(t => ({f: t[0].replace(/[^\p{L}\p{M}’]/gu, ''), l: LEMMAS[t[1]], c: t[2], ref: r.ref}))));
  const n = tope(); return pick(all.filter(t => /^(V-|N-)/.test(t.c) && visto(t.c, n) && declina(t.f)), 60).map(t => { const ds = parseDistract(t.c, t.f, n); if (ds.length < 2) return null;
    const right = parseEs(t.c)[1], o = shuffle([right, ...ds.map(d => parseEs(d)[1])]);
    return {t:'mc', step:3, big:t.f, kick:'Ἀγών · ἀνάλυσις', q:`${lemmaLabel(t.l)}: ${lemmaGloss(t.l)}`, o, a:o.indexOf(right), agon:1, ex:`${t.f}: ${parseEs(t.c).join(' · ')}.`, note:['Ἀγών','Noventa segundos. Cada acierto vale 5 óbolos. Tu mejor marca queda guardada.']}; }).filter(Boolean);
};
let agonTimer = null;
const agonTick = () => {
  const left = Math.max(0, Math.ceil((S.agon.end - Date.now()) / 1000)), el = $('#agt');
  if (el) el.textContent = left + ' s';
  if (!left) { clearInterval(agonTimer); agonTimer = null; finish(); }
};

/* Θησαυρός: códices y logros */
const CODICES = [
  ['𝔓52', 'Papiro Rylands 457', 'Un fragmento de Juan 18 del tamaño de una tarjeta. Fechado por paleografía entre el 125 y el 175 d. C. (la fecha exacta se discute). Manchester, John Rylands Library.', () => S.done.alpha, 'Termina el Πρόθυρον'],
  ['𝔓66', 'Papiro Bodmer II', 'Casi todo el evangelio de Juan, hacia el año 200. Cologny (Ginebra), Fundación Bodmer.', () => S.done.c4, 'Termina el capítulo IV'],
  ['𝔓75', 'Papiro Bodmer XIV-XV', 'Lucas y Juan, hacia 175-225. Su texto es muy cercano al del Códice Vaticano. Hoy en la Biblioteca Vaticana.', () => S.done.c8, 'Termina el Βαθμὸς Α´'],
  ['𝔓46', 'Papiro Chester Beatty II', 'Las cartas de Pablo, hacia el año 200: la colección paulina más antigua. Dublín (Chester Beatty) y Universidad de Míchigan.', () => S.done.c12, 'Termina el capítulo XII'],
  ['01 (א‎)', 'Códice Sinaítico', 'Siglo IV. La Biblia griega completa más antigua del NT. Hallado en el monasterio de Santa Catalina; hoy repartido entre Londres, Leipzig, el Sinaí y San Petersburgo.', () => S.done.c16, 'Termina el Βαθμὸς Β´'],
  ['B 03', 'Códice Vaticano', 'Siglo IV. Base de la Septuaginta de Swete que lees en Arjé. Biblioteca Vaticana.', () => S.done.c24, 'Termina el Βαθμὸς Γ´'],
  ['A 02', 'Códice Alejandrino', 'Siglo V. Llegó a Inglaterra en 1627 como regalo del patriarca de Constantinopla. Londres, British Library.', () => S.done.c32, 'Termina el Βαθμὸς Δ´'],
  ['D 05', 'Códice de Beza', 'Siglo V, griego y latín en páginas enfrentadas, con el texto «occidental» de Hechos, más largo. Cambridge.', () => (S.agonBest || 0) >= 12, 'Logra 12 aciertos en el Ἀγών']
];
const BADGES = [
  ['Πρῶτα γράμματα', 'Leíste las 24 letras', () => S.done.alpha],
  ['Ἐπιστολεύς', 'Conjugas el presente', () => S.done.c2],
  ['Ἀγοραῖος', 'Dominas los casos', () => S.done.c3],
  ['Ναύτης', 'Sobreviviste a la 3.ª declinación', () => S.done.c5],
  ['Ἱστορικός', 'Narras en pasado', () => S.done.c6],
  ['Ἀθλητής', 'Voz media e imperativo', () => S.done.c7],
  ['Ἀναγνώστης', 'Terminaste el Βαθμὸς Α´', () => S.done.c8],
  ['Γραμματεύς', 'Terminaste el Βαθμὸς Β´', () => S.done.c16],
  ['Διδάσκαλος', 'Terminaste el Βαθμὸς Γ´', () => S.done.c24],
  ['Τέλειος', 'Terminaste los 32 capítulos', () => S.done.c32],
  ['Ἀλεξανδρεύς', 'Dominas los verbos en -μι', () => S.done.c26],
  ['Πρῶτον ἀνάγνωσμα', 'Leíste tu primer texto auténtico', () => READINGS.some(r => S.done['r-' + r.id])],
  ['Φιλόσοφος', 'Leíste a Platón en ático', () => S.done['r-apol']],
  ['Δικαστής', 'Recorriste la ruta Δίκαιον', () => S.done['r-ac22'] && S.done['r-ac25'] && S.done.c8],
  ['Λεξικογράφος', 'Dominas 50 lemas del NT', () => srsKnown().length >= 50],
  ['Θησαυροφύλαξ', 'Dominas 300 lemas del NT', () => srsKnown().length >= 300],
  ['Ἑβδομάς', 'Siete días de estudio, seguidos o no', () => Object.keys(S.hist).length >= 7 || S.days >= 7],
  ['Ταχύς', '10 aciertos en el Ἀγών', () => (S.agonBest || 0) >= 10],
  ['Φιλόλογος', 'Leíste los 24 textos auténticos', () => READINGS.every(r => S.done['r-' + r.id])]
];

/* Desbloqueo: los capítulos en orden; cada lectura auténtica, al terminar su capítulo (o todo, con el modo docente) */
const unlocked = key => {
  if (S.free || key === 'alpha' || key === 'c1') return true;
  if (/^c\d+$/.test(key)) { const n = +key.slice(1); return !!S.done['c' + (n - 1)]; }
  if (key.startsWith('r-')) { const r = LESSONS[key].reading; return !!S.done['c' + r.ch]; }
  return true;
};


/* ---------- Audio: MP3 generados (erasmiana / koiné) o voz griega del equipo ---------- */
const A = {el: new Audio(), seq: 0, ctx: null};
A.voz = () => A.src && A.ctx ? Math.min(1, (A.ctx.currentTime - A.t0) / A.dur) : null;
A.stop = () => { A.lento = false; A.seq++; A.el.pause(); try { A.src && A.src.stop(); } catch(e) {} A.src = null; document.querySelectorAll('.play.on,.txt.playing').forEach(b => b.classList.remove('on','playing')); };
const AP = AMAP.packs ? AMAP : {packs: [], m: {}};
A.buf = {};
A.ac = () => { try { A.ctx = A.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (A.ctx.state === 'suspended') A.ctx.resume(); } catch(e) {} return A.ctx; };
A.load = pi => A.buf[pi] = A.buf[pi] || fetch('audio/' + AP.packs[pi]).then(r => r.arrayBuffer()).then(b => new Promise((ok, ko) => A.ac().decodeAudioData(b, ok, ko)));
A.src = null;
A.one = (text, who='N') => new Promise(async res => {
  const e = AP.m[S.mode + '|' + who + '|' + text] || AP.m[S.mode + '|N|' + text] || AP.m[S.mode + '|P|' + text];
  if (!e) return res();
  const [pi, t0, dur] = e, my = A.seq;
  try {
    const ctx = A.ac(), buf = await A.load(pi);
    if (my !== A.seq) return res();
    const src = ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = 1;
    const v = A.lento ? .75 : S.rate; if (v !== 1) { src.buffer = estira(ctx, buf, Math.max(0, t0 - .03), dur + .12, v); src.connect(ctx.destination); A.src = src; A.t0 = ctx.currentTime; A.dur = (dur + .12) / v; src.onended = () => { if (A.src === src) A.src = null; res(); }; src.start(0); return; }
    src.connect(ctx.destination); src.onended = () => { if (A.src === src) A.src = null; res(); };
    A.src = src; A.t0 = ctx.currentTime; A.dur = dur + .12; src.start(0, Math.max(0, t0 - .03), dur + .12);
  } catch(err) {
    delete A.buf[pi]; toast(navigator.onLine ? 'No se pudo cargar este audio. Inténtalo de nuevo.' : 'Este audio no está descargado. Conéctate una vez, o descárgalo todo en Ajustes.'); res();
  }
});
A.has = (text, who='N') => !!(AP.m[S.mode + '|' + who + '|' + text] || AP.m[S.mode + '|N|' + text] || AP.m[S.mode + '|P|' + text]);
/* más lento sin volver grave la voz: solapa trozos cortos eligiendo el empalme que mejor encaja */
const estira = (ctx, buf, t0, dur, v) => {
  const sr = buf.sampleRate, x = buf.getChannelData(0).subarray(Math.floor(t0 * sr), Math.floor((t0 + dur) * sr)), N = Math.floor(sr * .04), H = N >> 1, B = Math.floor(sr * .008), n = Math.floor(x.length / v), y = ctx.createBuffer(1, n + N, sr), Y = y.getChannelData(0); let prev = 0;
  for (let o = 0; o + N < n; o += H) { let p = Math.floor(o * v); if (o) { let mej = -1e9, q = p; const ref = prev + H; for (let d = -B; d <= B; d += 4) { const k = p + d; if (k < 0 || k + H >= x.length || ref + H >= x.length) continue; let c = 0; for (let i = 0; i < H; i += 6) c += x[k + i] * x[ref + i]; if (c > mej) { mej = c; q = k; } } p = q; } prev = p; for (let i = 0; i < N && p + i < x.length; i++) Y[o + i] += x[p + i] * (.5 - .5 * Math.cos(2 * Math.PI * i / N)); }
  return y;
};
A.play = async (items, btn, lento) => {
  A.stop(); A.lento = !!lento; const my = A.seq;
  if (btn) btn.classList.add('on');
  for (const [text, who, el] of items) {
    if (my !== A.seq) return;
    el?.classList.add('playing');
    await A.one(text, who);
    el?.classList.remove('playing');
  }
  if (my === A.seq && btn) btn.classList.remove('on');
};
const cuerda = (semi, t = 0, vol = .2) => { const c = A.ctx; if (!c) return; const f = 440 * 2 ** (semi / 12), n = c.currentTime + t; [[1, 1], [2, .45], [3, .22], [4.02, .1]].forEach(([m, g]) => { const o = c.createOscillator(), a = c.createGain(); o.type = m === 1 ? 'triangle' : 'sine'; o.frequency.value = f * m; a.gain.setValueAtTime(.0001, n); a.gain.exponentialRampToValueAtTime(vol * g, n + .008); a.gain.exponentialRampToValueAtTime(.0001, n + 1.1 / m ** .5); o.connect(a).connect(c.destination); o.start(n); o.stop(n + 1.2); }); };
const tone = ok => { try { if (ok) { S.nota = (S.nota || 0) + 1; } if (!S.sfx) return; A.ac(); if (ok) cuerda(D.SICILO[(S.nota - 1) % D.SICILO.length]); else cuerda(-17, 0, .16); } catch(e) {} };
const sicilo = () => { A.stop(); A.ac(); const n = Math.min(S.nota || 0, D.SICILO.length); D.SICILO.slice(0, n).forEach((x, i) => cuerda(x, i * .36)); };
/* ---------- Texto griego con palabras tocables ---------- */
const words = s => s.split(/(\s+)/).map(t => {
  const m = t.match(/^([^\p{L}\p{M}]*)([\p{L}\p{M}]+)(.*)$/u);
  if (!m || !GR.test(m[2])) return esc(M(t));
  const k = formKey(m[2]);
  return k ? `${esc(M(m[1]))}<span class="w" data-k="${k}" data-f="${esc(m[2])}" role="button" tabindex="0">${esc(M(m[2]))}</span>${esc(M(m[3]))}` : esc(M(t));
}).join('');
const gr = s => GR.test(s) ? `<span class="gr">${esc(M(s))}</span>` : esc(s);
const tlLine = s => S.tl ? `<p class="tl">${esc(translit(s))}</p>` : '';
const learn = (text, d=1) => {
  const seen = new Set();
  plain(text).split(/[^\p{L}]+/u).forEach(w => { const k = FORMS[w]; if (k && !seen.has(k)) { seen.add(k); S.mastery[k] = Math.max(0, Math.min(3, (S.mastery[k] || 0) + d)); } });
};

/* ---------- Barra y panel ---------- */
const rank = () => { const nr = READINGS.filter(r => S.done['r-' + r.id]).length;
  return RANKS[S.done.c32 && nr >= READINGS.length ? 5 : S.done.c24 ? 4 : S.done.c16 ? 3 : S.done.c8 ? 2 : S.done.alpha ? 1 : 0]; };
const SES = [['Ἄκουε','Escucha'],['Εὑρέ','Descubre'],['Λάλει','Habla y escribe']];
const nCap = key => /^c\d+$/.test(key) ? +key.slice(1) : key.startsWith('r-') ? LESSONS[key].reading.ch : 0;
const hechas = key => S.done[key] ? 3 : (S.ses[key] || 0);
for (const k in S.maxStep) if (!S.done[k] && !S.ses[k] && /^(c\d+|alpha)$/.test(k) && !S.pend) S.ses[k] = S.maxStep[k] >= 4 ? 2 : S.maxStep[k] >= 2 ? 1 : 0;
const foto = n => (D.CARTELES || []).includes(n) ? `<img src="cine/cartel/c${n}.webp" alt="" loading="lazy">` : D.paisaje(n);
const bar = () => {
  const inL = S.view === 'lesson', pct = inL ? Math.round(100 * S.i / S.queue.length) : 0, noche = document.documentElement.dataset.tema === 'noche';
  $('#app').classList.toggle('leccion', inL); $('#app').dataset.sec = inL ? (['srs','agon'].includes(S.lesson) ? 'repaso' : S.lesson.startsWith('r-') ? 'textos' : 'viaje') : S.tab;
  $('#bar').innerHTML = inL
    ? `<button class="ib" id="quit" aria-label="Salir y guardar">${ICON.close}</button><div class="ruta" role="progressbar" aria-label="Avance" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i><svg viewBox="-75 -100 150 120" style="left:${3 + pct * .94}%">${D.barco(0, 0, 1)}</svg></div>${S.lesson === 'agon' ? `<span class="chip" id="agt">${AGON_SECS} s</span>` : ''}<span class="chip" id="obol" title="Óbolos">${ICON.coin}${S.obol}</span>`
    : `<span class="logo">${ichthys('lg')}<span>Arjé</span></span><span class="grow"></span><span class="chip" id="obol" title="Óbolos: suman siempre, no se gastan ni se pierden">${ICON.coin}${S.obol}</span><button class="ib" id="tema" aria-label="${noche ? 'Pasar a modo día' : 'Pasar a modo noche'}">${noche ? ICON.sun : ICON.luna}</button><button class="ib" id="gear" aria-label="Ajustes">${ICON.gear}</button>`;
  $('#nav').innerHTML = `<div class="marca"><span class="logo">${ichthys('nv')}<span>Arjé</span></span><p>Griego bíblico, del alfabeto a los textos originales.</p></div>${TABS.map(([k, t]) => `<button data-tab="${k}" data-sec="${k}" class="${S.tab === k ? 'on' : ''}" ${S.tab === k ? 'aria-current="page"' : ''}>${ICON[k]}<span>${t}</span></button>`).join('')}<div class="navx">Rango: <b>${rank()[0]}</b><br>${rank()[1]}</div>`;
};
const TABS = [['viaje','Viaje'],['repaso','Repaso'],['textos','Textos'],['cine','Cine'],['tesoro','Tesoro']];
const side = ya => {
  if (S.view !== 'lesson') return $('#lado').innerHTML = '';
  const it = S.queue[S.i], n = nCap(S.lesson), L = LESSONS[S.lesson], tarea = /^(mc|cloze|build|pairs|pics|talk|write|grammar|abc)$/.test(it.t), nota = tarea && !ya ? ['Primero, intenta','La explicación aparece aquí cuando respondas. Equivocarse también enseña.'] : it.note || (it.t === 'cando' ? ['Ya puedo…','Marca con honestidad: lo que dejes sin marcar te dice qué repasar.'] : ['Escucha primero','El griego se aprende oyéndolo y entendiéndolo; la regla llega después, cuando la historia ya la mostró.']);
  $('#lado').innerHTML = `${foto(n)}<p><b>${esc(n ? D.DONDE[n][1] : 'Corinto')}</b></p><h2>${esc(M(L.title))}</h2><h3>${esc(nota[0])}</h3><p>${esc(nota[1])}</p>`;
};

/* ---------- Mosaicos: cada acierto pone teselas; nunca se caen ---------- */
const NT = 48, ORDEN = {};
const orden = n => { if (ORDEN[n]) return ORDEN[n]; let x = 7 + n * 31; const a = [...Array(NT).keys()]; for (let i = NT - 1; i > 0; i--) { x = (x * 1103515245 + 12345) & 0x7fffffff; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return ORDEN[n] = a; };
const teselas = n => { const k = n ? 'c' + n : 'alpha'; return S.done[k] ? NT : Math.min(NT, S.tes[k] || 0); };
const JUNTAS = (() => { let r = ''; for (let i = 1; i < 24; i++) r += `M${i * 5} 0V90`; for (let j = 1; j < 18; j++) r += `M0 ${j * 5}H120`; return r; })();
const teja = (n, hasta) => { const h = hasta ?? teselas(n), falta = orden(n).slice(h); return `<span class="teja">${foto(n)}<svg class="juntas" viewBox="0 0 120 90" preserveAspectRatio="none" aria-hidden="true"><path d="${JUNTAS}" stroke="#2b1c0a" stroke-width=".55" opacity=".32"/>${falta.map(c => `<rect x="${c % 8 * 15}" y="${Math.floor(c / 8) * 15}" width="15.2" height="15.2" fill="#d9cdb4"/><path d="M${c % 8 * 15} ${Math.floor(c / 8) * 15}h15M${c % 8 * 15} ${Math.floor(c / 8) * 15 + 7.5}h15M${c % 8 * 15 + 7.5} ${Math.floor(c / 8) * 15}v15" stroke="#b9a984" stroke-width=".5"/>`).join('')}</svg></span>`; };

/* ---------- Inicio y secciones ---------- */
const actual = () => ['alpha', ...CHAPTERS.map(c => c.key)].find(k => !S.done[k]) || 'c32';
const semana = () => { const t = today(), dow = (new Date().getDay() + 6) % 7, a = []; for (let i = 0; i < 7; i++) { const d = t - dow + i; a.push([['L','M','M','J','V','S','D'][i], S.hist[d] || 0, d === t]); } return a; };
const PORQUES = ['Leer el Nuevo Testamento sin traductor','Entender la filosofía desde sus palabras','Descubrir el griego escondido en mi español','Ponerme un reto que casi nadie se pone'];
const instala = () => PWA && !STANDALONE ? `<section class="pan" style="order:9"><h3>Lleva Arjé contigo</h3><p>Se instala sin tienda de aplicaciones y funciona sin internet en Android, iPhone y computador.</p><button class="btn gold sm" id="inst">Cómo instalarla</button></section>` : '';
const pips = k => `<span class="pips" aria-label="${hechas(k)} de 3 travesías">${[1, 2, 3].map(i => `<i class="${hechas(k) >= i ? 'y' : ''}"></i>`).join('')}</span>`;
const capMini = k => { const n = nCap(k), ch = LESSONS[k].ch, op = unlocked(k), hoy = k === actual();
  return `<button class="mini ${op ? '' : 'lock'} ${hoy ? 'now' : ''}" id="t-${k}" ${op ? `data-cap="${k}"` : 'disabled'}><span class="foto">${foto(n)}</span><span><b>${esc(ch ? ch.es.replace(/^Capítulo /, '') : 'El alfabeto')}</b><small>${op ? esc(ch ? ch.small.split('·').pop().trim().replace(/^./, c => c.toUpperCase()) : 'Las 24 letras') : 'Se abre al terminar el anterior'}</small>${pips(k)}</span></button>`; };
const leeMini = r => { const k = 'r-' + r.id, op = unlocked(k); return `<button class="mini rd ${op ? '' : 'lock'}" ${op ? `data-go="${k}"` : 'disabled'}><span class="foto">${ICON.textos}</span><span><b>${esc(r.ref)}${S.done[k] ? ' ✓' : ''}</b><small>${op ? `<span class="gr">${esc(M(r.gr))}</span> · ${esc(r.es)}` : 'Se abre al terminar el capítulo ' + r.ch}</small></span></button>`; };
const VISTAS = {
  viaje() {
    const k = actual(), L = LESSONS[k], n = nCap(k), h = Math.min(2, hechas(k)), P = S.pend, todo = S.done.c32, sem = semana(), van = sem.reduce((s, x) => s + x[1], 0), g = CHAPTERS[Math.max(0, n - 1)].grade;
    const learned = MOSAIC.filter(x => (S.mastery[x] || 0) >= 1).length, nW = Math.round(SCROLL.length * learned / MOSAIC.length), due = srsDue().length + errDue().length, en = enigmaHoy();
    const titulo = P ? LESSONS[P.lesson] : L, sig = P && nCap(P.lesson) !== n ? nCap(P.lesson) : n;
    return `<div class="ancho"><div>
    <section class="partida" style="order:1">${foto(sig)}<small>${P ? 'Quedaste a mitad de camino' : todo ? 'Llegaste a Roma' : n ? 'Próxima parada: ' + esc(D.DONDE[n][1]) : 'Antes de zarpar'}</small><h2>${esc(P ? (titulo.reading ? titulo.reading.ref : titulo.es.replace(/^Capítulo [^·]+· /, '')) : todo ? 'Los 32 capítulos, completos' : n ? L.es.replace(/^Capítulo [^·]+· /, '') : 'Ya conoces medio alfabeto')}</h2>
      ${P ? `<p>Te faltan ${P.queue.length - P.i} pasos. Todo quedó guardado.</p><button class="btn gold" id="sigue">Continuar</button>` : todo ? `<p>Sigue con los textos auténticos, o vuelve a cualquier puerto.</p><button class="btn gold" data-tab="textos">Ir a los textos</button>` : `<p>${esc(n ? L.ch.desc : 'α, β, π, Σ… las viste en matemáticas y en física. En tres travesías cortas vas a leer griego.')}</p>
      <ol class="tramos">${SES.map(([gr, es], i) => `<li class="${i < h ? 'y' : i === h ? 'on' : ''}"><span class="gr">${gr}</span><br>${es}${i < h ? ' ✓' : ''}</li>`).join('')}</ol><button class="btn gold" data-go="${k}">Zarpar: ${SES[h][1].toLowerCase()}</button>`}</section>
    <section style="order:2"><h2 class="sec" style="margin-top:4px">Para hoy</h2><div class="hoy">
      <button data-sec="repaso" id="srs">${ICON.repaso}<b>Repaso</b><span>${due ? due + (due === 1 ? ' cosa te espera' : ' cosas te esperan') : 'Diez palabras del Nuevo Testamento'}</span></button>
      <button data-sec="tesoro" id="enigma">${ICON.enigma}<b>Enigma del día</b><span>${S.eni[today()] != null ? 'Resuelto. Mañana hay otro.' : esc(en.q.length > 96 ? en.q.slice(0, 92).replace(/\s\S*$/, '…') : en.q)}</span></button>
      <button data-sec="cine" id="relam">${ICON.rayo}<b>Relámpago</b><span>60 segundos de palabras. Tu marca: ${S.rel || 0}</span></button>
      <button data-sec="textos" id="duelo">${ICON.dos}<b>Dos en un celular</b><span>Un duelo con las mismas palabras, o todo el salón en equipo</span></button></div></section>
    <section style="order:4"><h2 class="sec">Los 32 puertos</h2>${capMini('alpha').replace('class="mini', 'style="margin-bottom:12px" class="mini')}
      ${[1, 2, 3, 4].map(q => { const cs = CHAPTERS.filter(c => c.grade === q), f = cs.filter(c => S.done[c.key]).length; return `<details class="grado" ${q === g ? 'open' : ''}><summary><span><b>Grado ${q} · ${esc(GRADES[q][1].split('·')[1].trim())}</b><span>${esc(GRADES[q][2].split('.')[0])}.</span></span><i>${f} de 8</i></summary><div class="caps">${cs.map(c => capMini(c.key) + READINGS.filter(r => r.ch === c.n).map(leeMini).join('')).join('')}</div></details>`; }).join('')}</section></div>
    <div><section style="order:3"><h2 class="sec">Tu ruta</h2><div class="mapa">${D.mapaSVG(0, n || 1, n <= 16 ? '360 70 330 236' : '')}</div></section>
      <section class="pan" style="order:5"><h3>${S.porque ? 'Tu rumbo' : 'Elige tu rumbo'}</h3>${S.porque ? `<p>${esc(S.porque)}.${S.plan ? ' ' + esc(S.plan) : ''}</p>` : '<p>Saber por qué empiezas ayuda a volver.</p>'}<div class="semana">${sem.map(([d, c, y]) => `<div class="${y ? 'hoyd' : ''}"><i class="${c ? 'y' : ''}">${c || ''}</i>${d}</div>`).join('')}</div><p>${van >= S.meta ? `Meta de la semana cumplida: ${van} de ${S.meta}. Lo demás es por gusto.` : `Esta semana: ${van} de ${S.meta} travesías.`}</p><button class="btn ghost sm" id="rumbo">${S.porque ? 'Cambiar' : 'Elegir'}</button></section>
      <section style="order:6"><h2 class="sec">Tu copia de Juan 1,1</h2><div class="rollo"><small>${nW} de ${SCROLL.length} palabras copiadas con lo que ya reconoces</small><p>${SCROLL.map((w, i) => `<span class="${i < nW ? 'yes' : 'no'}">${esc(M(w))}</span>`).join(' ')}</p></div></section>
      ${instala()}
      <section class="small" style="order:10"><p>Historia, dibujos y ejercicios originales. NT: SBLGNT (© 2010 Society of Biblical Literature y Logos Bible Software, CC BY 4.0). Análisis y frecuencias: MorphGNT (CC BY-SA 3.0). Septuaginta: H. B. Swete (dominio público). Platón: J. Burnet, vía Perseus (CC BY-SA). Costas: Natural Earth. Voz: sintética, con Kokoro (Apache 2.0); sirve de modelo, pero no es un hablante humano.</p></section></div></div>`;
  },
  repaso() {
    const due = srsDue().length, er = errDue().length, cov = coverage();
    return `<div class="ancho"><div><section class="partida" style="min-height:300px">${D.paisaje(4)}<small>${due + er ? 'Hoy vuelven' : 'Todo al día'}</small><h2>${due + er ? `${due ? due + ' palabras' : ''}${due && er ? ' y ' : ''}${er ? er + (er === 1 ? ' ejercicio' : ' ejercicios') + ' que te costó' + (er === 1 ? '' : 'aron').replace('óaron', 'aron') : ''}` : 'Aprende diez palabras nuevas'}</h2><p>Cada palabra vuelve justo antes de olvidarla: al día siguiente, a los 2, 4, 8, 16 y 32 días.</p><button class="btn gold" id="srs">Repasar ahora</button></section>
      <section class="pan" style="margin-top:14px"><h3><span class="gr">Δοκιμή</span> · Prueba</h3><p>Quince preguntas de tus últimos capítulos, sin reloj. ${S.prueba ? `Tu mejor resultado: <b>${S.prueba} %</b>.` : 'Puedes repetirla: cuenta la mejor.'}</p><button class="btn ghost sm" id="prueba">${S.prueba ? 'Intentar mejorar' : 'Presentar la prueba'}</button></section><h2 class="sec">Juegos de práctica</h2><div class="hoy"><button data-sec="repaso" id="agon">${ICON.rayo}<b>Ἀγών</b><span>Analiza formas durante 90 segundos. Tu marca: ${S.agonBest || 0}</span></button><button data-sec="cine" id="relam">${ICON.rayo}<b>Relámpago</b><span>Palabras en 60 segundos. Tu marca: ${S.rel || 0}</span></button><button data-sec="viaje" id="dicta">${ICON.textos}<b>Dictado</b><span>Escucha y escribe con letras griegas</span></button><button data-sec="textos" id="duelo">${ICON.dos}<b>Duelo o equipo</b><span>Con alguien al lado, o con el salón</span></button></div></div>
      <div><section class="pan"><h3>Cuánto entiendes ya</h3><i class="meter"><i style="width:${cov.toFixed(1)}%"></i></i><p>Las ${srsKnown().filter(l => !l.startsWith('v:')).length} palabras del NT que dominas suman el <b>${cov.toFixed(1)} %</b> de todo su texto. Entender una frase pide además la gramática y el contexto.</p></section>
      <section class="pan" style="margin-top:14px"><h3>Melodía de Sícilo</h3><p>Cada acierto toca una nota de la canción completa más antigua que se conserva: está grabada en una lápida de Trales, siglo I o II.</p><div class="musica" aria-hidden="true">${D.SICILO.map((x, i) => `<i class="${i < (S.nota || 0) ? 'y' : ''}" style="height:${14 + (x + 5) * 3.4}px"></i>`).join('')}</div><p style="margin-top:8px">${Math.min(S.nota || 0, 37)} de 37 notas</p><button class="btn ghost sm" id="sicilo" ${S.nota ? '' : 'disabled'}>Escuchar lo que llevas</button><p class="small" style="margin-top:8px">Transcripción moderna habitual. La letra empieza Ὅσον ζῇς φαίνου: «mientras vivas, brilla».</p></section></div></div>`;
  },
  textos() {
    return `<div class="ancho"><div><h1>Textos auténticos</h1><p>Veinticuatro lecturas sin adaptar. Toca cualquier palabra y verás su análisis.</p><div class="caps">${READINGS.map(leeMini).join('')}</div></div><div><h2 class="sec" style="margin-top:4px">Gramática de consulta</h2><div class="glist">${GRAM.map(x => `<button class="gitem" data-gram="${x.id}"><b>${esc(M(x.t))}</b><span>${esc(x.i.split('. ')[0]).slice(0, 120)}</span></button>`).join('')}</div></div></div>`;
  },
  cine() {
    return `<h1>El cine de Arjé</h1><p>Treinta y dos escenas en 3D con las voces de la historia. Puedes verlas con subtítulos, sin ellos, o actuar un papel. Cada una se estrena al terminar la primera travesía de su capítulo.</p><div class="rejilla">${CHAPTERS.map(c => { const op = S.free || hechas(c.key) >= 1; return `<button class="cinta" ${op ? `data-cine="${c.n}"` : 'disabled'}>${foto(c.n)}<span>${esc(c.es.replace(/^Capítulo /, ''))}<small>${op ? esc(D.DONDE[c.n][1]) + (S.visto[c.n] ? ' · vista' : '') : 'Próximo estreno'}</small></span></button>`; }).join('')}</div>`;
  },
  tesoro() {
    const r = rank(), got = CODICES.filter(c => c[3]()).length, bg = BADGES.filter(b => b[2]()).length, notas = Object.entries(S.notes).filter(([k, v]) => v);
    return `<h1>Tu tesoro</h1><p>Todo lo que ganas se queda: nada se gasta ni se pierde.</p>${window.ARJE_DOC?.tarjeta?.() || ''}<h2 class="sec">Tu camino</h2><ol class="pasos4">${RANKS.map(([g, e]) => `<li class="${g === r[0] ? 'on' : ''}"><span class="gr">${g}</span> ${e}</li>`).join('')}</ol>
      <h2 class="sec">Mosaicos</h2><p>Cada acierto coloca teselas en el mosaico de su capítulo.</p><div class="rejilla">${CHAPTERS.map(c => `<div class="mos">${teja(c.n)}<b>${esc(c.es.replace(/^Capítulo [^·]+· /, ''))}</b><small>${teselas(c.n)} de ${NT}</small></div>`).join('')}</div>
      <h2 class="sec">Manuscritos reales: ${got} de ${CODICES.length}</h2><div class="codex">${CODICES.map(([s, n, d, f, how]) => { const ok = f(); return `<div class="${ok ? 'on' : 'off'}"><b class="gr">${esc(s)}</b><i>${esc(n)}</i><p>${ok ? esc(d) : esc(how) + '.'}</p></div>`; }).join('')}</div>
      <h2 class="sec">Insignias: ${bg} de ${BADGES.length}</h2><div class="badges">${BADGES.map(([n, d, f]) => `<div class="${f() ? 'on' : 'off'}"><b class="gr">${esc(n)}</b><span>${esc(d)}</span></div>`).join('')}</div>
      <h2 class="sec">Tu cuaderno</h2>${notas.length ? notas.map(([k, v]) => { const q = READINGS.find(x => x.id === k); return `<div class="focus"><b>${esc(q ? q.ref : LESSONS[k]?.es || k)}</b><p>${esc(v)}</p></div>`; }).join('') : '<p class="small">Aquí aparecerán tus respuestas a las preguntas para pensar de cada capítulo y cada lectura.</p>'}
      <h2 class="sec">Rutas que cruzan el curso</h2><div class="mods">${ROUTES.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('')}</div><p class="small" style="margin-top:14px">Fechas y lugares de los manuscritos según las fichas del INTF (Münster) y de las bibliotecas que los custodian; las de los papiros son aproximadas.</p>`;
  }
};
const T_APP = Date.now(); let pausa = false;
const home = t => {
  if (typeof t === 'string') S.tab = t;
  S.view = 'home'; A.stop(); $('#popl').innerHTML = ''; if (juegoT) { clearInterval(juegoT); juegoT = null; }
  if (agonTimer) { clearInterval(agonTimer); agonTimer = null; }
  bar(); side(); $('#suelo').innerHTML = ''; $('#foot').innerHTML = ''; $('#foot').hidden = true;
  $('#screen').innerHTML = (!pausa && Date.now() - T_APP > 25 * 60000 ? (pausa = true, '<div class="apuesta" style="order:0"><b>Llevas 25 minutos.</b><p>Buen momento para una pausa: lo aprendido se asienta mientras descansas. Tu avance queda guardado.</p></div>') : '') + VISTAS[S.tab](); $('#screen').scrollTop = 0;
  save(); if (window.ARJE_DOC && S.tab === 'viaje') window.ARJE_DOC.home();
};

/* ---------- Lección en tres travesías cortas ---------- */
const mezcla = it => { const x = {...it}; if (x.o && x.a != null) { const r = x.o[x.a]; x.o = shuffle(x.o); x.a = x.o.indexOf(r); } if (x.turns) x.turns = x.turns.map(t => { if (t.o.length < 2) return {...t}; const r = t.o[t.a], o = shuffle(t.o); return {...t, o, a: o.indexOf(r)}; }); return x; };
const oido = (ch, m) => { const c = shuffle(ch.story.filter(l => l.es.length < 95 && l.gr.split(' ').length > 1 && A.has(l.gr, l.w))).slice(0, m); return c.map(l => { const o = shuffle([l.es, ...distract(ch.story.map(x => x.es).filter(x => x.length < 110), l.es, 2)]); return {t:'mc', step:1, oir:l.gr, who:l.w, kick:'Ἄκουε · de oído', q:'¿Qué oíste?', o, a:o.indexOf(l.es), ex:l.gr + ' · ' + l.es, note:['Solo de oído','Sin leer, el oído trabaja más. Puedes repetir la frase y oírla lenta cuantas veces quieras.']}; }); };
const palabras = (ch, m) => { const v = shuffle(vocabCap(ch).filter(k => VOCAB[k].es.length < 40)), otros = v.map(k => VOCAB[k].es); return v.slice(0, m).map(k => { const n = headw(k), g = VOCAB[k].es, o = shuffle([g, ...distract(otros.concat(VK.slice(0, 200).map(q => VOCAB[q].es)), g, 2)]); return {t:'mc', step:1, big:n, say:A.has(n) ? n : '', kick:'Σύνες · palabras de la historia', q:'¿Qué significa?', o, a:o.indexOf(g), srs:ficha(k), ex:`${VOCAB[k].gr}: ${g}.${VOCAB[k].rad ? ' En español: ' + VOCAB[k].rad + '.' : ''}`, note:['Raíces que ya usas', VOCAB[k].rad ? `${n} vive en ${VOCAB[k].rad}.` : 'Las palabras de la historia pasan a tu repaso y vuelven mañana.']}; }); };
const ordena = (ch, m) => shuffle(ch.story.filter(l => { const n = l.gr.split(/\s+/).length; return n >= 3 && n <= 7 && A.has(l.gr, l.w); })).slice(0, m).map(l => { const w = l.gr.replace(/[.,;··!«»—]/g, '').split(/\s+/).filter(Boolean); return {t:'build', step:3, kick:'Γύμναζε · escucha y arma', q:'Arma la frase que oyes.', say:l.gr, who:l.w, oye:1, words:w, ans:w, ex:l.es, note:['Orden de las palabras','En griego el orden es libre, porque las terminaciones dicen quién hace qué. Aquí sigue el orden que oyes.']}; });
const dictado = (ch, m) => { const v = shuffle(vocabCap(ch).map(headw).filter((x, i, a) => a.indexOf(x) === i && !/\s/.test(x) && x.length > 2 && x.length < 11 && A.has(x))); return v.slice(0, m).map((w, i) => { const k = VK.find(q => headw(q) === w), g = VOCAB[k].es; return {t:'write', step:4, ans1:w, oye:i % 2 === 0, say:w, kick:'Γράφε · ' + (i % 2 ? 'escribe en griego' : 'dictado'), q:i % 2 ? `«${g}»` : 'Escribe la palabra que oyes', ex:`${VOCAB[k].gr}: ${g}.`, note:['Escribir fija','Basta con las letras: los acentos te los muestra la corrección. En computador, escribe con tu teclado: a = α, b = β, h = η, u = θ.']}; }); };
const armar = (key, n) => {
  const L = LESSONS[key], T = L.list.map((x, i) => mezcla({...x, id: key + '#' + i}));
  if (key === 'alpha') return n === 1 ? T.slice(0, 6) : n === 2 ? T.slice(6, 11) : T.slice(11);
  const ch = L.ch, esT2 = x => x.step === 2 || (x.step === 3 && x.t !== 'build'), p = (D.PRED || {})[ch.n];
  if (n === 1) return [...(p ? [mezcla({t:'pred', step:0, id:'p' + ch.n, q:p[0], o:p[1], a:0, note:['Apuesta antes de ver','Quien se arriesga a predecir recuerda mejor lo que pasa, aunque falle. No cuenta como error.']})] : []), ...T.filter(x => x.step === 0), ...T.filter(x => x.step === 1), ...oido(ch, 2), ...palabras(ch, 2)];
  if (n === 2) { const a = T.filter(esT2); return [...a.filter(x => x.step === 2), ...a.filter(x => x.step === 3), ...ordena(ch, 1)]; }
  const r = T.filter(x => x.step > 0 && x.step !== 1 && !esT2(x)), fin = r.filter(x => x.t === 'sent' || x.t === 'cando');
  return [...r.filter(x => !fin.includes(x)), ...dictado(ch, 2), ...fin];
};
const start = (key, ses) => {
  if (agonTimer) { clearInterval(agonTimer); agonTimer = null; }
  const L = LESSONS[key];
  S.lesson = key; S.ses0 = ses || (L.list ? Math.min(3, (S.done[key] ? 0 : hechas(key)) + 1) : 0);
  S.queue = (key === 'srs' ? srsList() : key === 'agon' ? agonList() : key === 'dicta' ? dictaList() : key === 'prueba' ? pruebaList() : L.reading ? readingList(L.reading) : armar(key, S.ses0)).map(x => Object.assign({}, x));
  if (!S.queue.length) return toast(key === 'prueba' ? 'La prueba se abre al terminar dos travesías del capítulo I.' : 'Todavía no hay nada aquí. Empieza por el primer capítulo.');
  S.i = 0; S.view = 'lesson'; S.t0 = Date.now(); S.sc = {ok: 0, n: 0, miss: []}; talk = null;
  if (key === 'agon') { S.agon = {end: Date.now() + AGON_SECS * 1000, ok: 0, n: 0}; agonTimer = setInterval(agonTick, 500); }
  render();
};
const reanudar = () => { const P = S.pend; if (!P || !LESSONS[P.lesson]) { S.pend = null; return home(); } Object.assign(S, {lesson: P.lesson, ses0: P.ses, queue: P.queue, i: P.i, sc: P.sc, t0: Date.now(), view: 'lesson'}); talk = null; render(); };
const dictaList = () => { const cs = CHAPTERS.filter(c => hechas(c.key) >= 1); return shuffle((cs.length ? cs : [CHAPTERS[0]]).slice(-6).flatMap(c => dictado(c, 3))).slice(0, 8); };
LESSONS.srs = {title: 'Μνημόνευε', es: 'Repaso espaciado'}; LESSONS.agon = {title: 'Ἀγών', es: 'Análisis contrarreloj'}; LESSONS.dicta = {title: 'Γράφε', es: 'Dictado'}; LESSONS.prueba = {title: 'Δοκιμή', es: 'Prueba'};
/* Δοκιμή: 15 preguntas de los últimos capítulos recorridos, sin reloj. Se puede repetir y cuenta el mejor resultado. */
const pruebaCaps = () => CHAPTERS.filter(c => hechas(c.key) >= 2).slice(-6);
const pruebaList = () => { const cs = pruebaCaps(); if (!cs.length) return []; const reg = shuffle(cs.map(c => shuffle(LESSONS[c.key].list.map((x, i) => ({...x, id: c.key + '#' + i})).filter(x => (x.t === 'cloze' || x.t === 'build' || (x.t === 'mc' && (x.step === 2 || x.step === 3))))))), r = [];
  for (let i = 0; r.length < 11 && reg.some(a => a.length > i); i++) for (const a of reg) if (a[i] && r.length < 11) r.push(a[i]);
  const p = shuffle(cs.flatMap(c => palabras(c, 4))).filter((x, i, a) => a.findIndex(y => y.big === x.big) === i).slice(0, 15 - r.length);
  return shuffle([...r.map(mezcla), ...p]).map(x => ({...x, prueba: 1, srs: undefined})); };
/* en el celular, el puerto del capítulo asoma al fondo cuando el ejercicio deja sitio */
const suelo = () => { const f = $('#suelo'), n = nCap(S.lesson), e = $('#screen'), u = e.lastElementChild; if (S.view !== 'lesson' || !u) return f.innerHTML = ''; const libre = e.getBoundingClientRect().bottom - u.getBoundingClientRect().bottom; if (libre < 110) return f.innerHTML = ''; f.style.height = Math.min(300, libre - 14) + 'px'; if (f.dataset.n !== '' + n || !f.innerHTML) { f.dataset.n = n; f.innerHTML = D.paisaje(n, document.documentElement.dataset.tema === 'noche' ? 'noche' : ''); } };
const next = () => { if (cur && (cur.t === 'sent' || cur.t === 'ask') && $('#note2')) reflexion(); S.i++; if (S.i >= S.queue.length) return finish(); render(); };
const render = () => {
  A.stop(); $('#popl').innerHTML = '';
  cur = S.queue[S.i]; picked = null; built = []; answered = false; pairSel = null; pairDone = 0;
  S.maxStep[S.lesson] = Math.max(S.maxStep[S.lesson] ?? 0, cur.step);
  $('#foot').hidden = false; $('#foot').className = '';
  bar(); side(); (VIEWS[cur.t] || VIEWS.mc)(); $('#screen').scrollTop = 0; suelo();
  if (S.lesson !== 'agon') S.pend = {lesson: S.lesson, ses: S.ses0, queue: S.queue, i: S.i, sc: S.sc};
  save();
};
const footCheck = (label='Comprobar', enabled=false) => { $('#foot').innerHTML = `<button class="btn wide" id="check" ${enabled ? '' : 'disabled'}>${label}</button>`; };
const footNext = (label='Seguir') => { $('#foot').innerHTML = `<button class="btn wide" id="next">${label}</button>`; };
const enable = () => { const b = $('#check'); if (b) b.disabled = false; };
const kick = s => esc(s).replace(/^(\S+)/, '<span class="gr">$1</span>');

/* Reflexión escrita: una por capítulo y por lectura. Cuenta si dice algo (ocho palabras distintas o más) y no repite otra del cuaderno. */
const claveNota = () => LESSONS[S.lesson]?.reading?.id || S.lesson;
const cuaderno = () => `<label class="small" for="note2" style="display:block;margin-top:12px">Escribe con tus palabras lo que piensas. Queda en tu cuaderno.${window.ARJE_DOC?.unido?.() ? ' Tu profesor podrá leerla.' : ''}</label><textarea id="note2" class="notebox" rows="5" maxlength="1500">${esc(S.notes[claveNota()] || '')}</textarea>`;
const reflexion = () => { const k = claveNota(), t = (S.notes[k] || '').trim(), pal = x => (x.toLowerCase().match(/\p{L}+/gu) || []); if (new Set(pal(t)).size < 8) return; const m = pal(t).join(' '); if (Object.entries(S.notes).some(([q, v]) => q !== k && v && pal(v).join(' ') === m)) return toast('Esa reflexión ya está en tu cuaderno. Escribe una nueva para esta pregunta.'); S.env = S.env || {}; if (S.env[k] === t) return; S.env[k] = t; evento('reflexion', S.lesson, {pregunta: LESSONS[S.lesson].reading ? LESSONS[S.lesson].reading.ask : (CH().sents[cur.sent] || Object.values(CH().sents)[0]).ask, texto: t}); };
/* Estación: una travesía («c3-2») o una lectura («r-…»). Solo cuenta la primera vez que se recorre; repetir es práctica y no cambia la nota. */
const estacion = () => LESSONS[S.lesson].list ? S.lesson + '-' + S.ses0 : S.lesson;
const nueva = () => { const L = LESSONS[S.lesson]; return L.list ? !S.done[S.lesson] && hechas(S.lesson) < S.ses0 : !!L.reading && !S.done[S.lesson]; };
/* Lo que cuenta para la nota sale por aquí hacia docente.js, que lo guarda y lo envía a la hoja */
const evento = (tipo, item, x) => { try { window.ARJE_DOC?.evento?.(tipo, item, x || {}); } catch(e) { console.error(e); } };

const VIEWS = {
  story(){
    $('#screen').innerHTML = `<p class="kick">${kick('Ἀνάγνωθι · toca una palabra para ver qué significa')}</p>
      ${S.pred[CH().n] ? `<div class="apuesta"><b>Tu apuesta:</b> ${esc(S.pred[CH().n])}</div>` : ''}<button class="estreno" data-cine="${CH().n}">${foto(CH().n)}<span><em>${ICON.play}</em>Ver la escena en 3D</span></button>
      <div class="tools"><button class="tog" id="all">${ICON.play.replace('<svg','<svg width="14" height="14"')} Oír todo</button><button class="tog ${S.tl ? 'on' : ''}" id="tlb">Letras latinas</button><button class="tog ${S.aux ? 'on' : ''}" id="aux">Traducción</button></div>
      ${CH().story.map((l, k) => `<div class="line" style="animation-delay:${Math.min(k, 6) * .05}s"><span class="pic">${pic(l.pic)}</span><div>
        <p class="who" style="--q:${PEOPLE[l.w].color}"><i></i>${PEOPLE[l.w].es}</p>
        <div class="lrow">${playBtn(`data-line="${k}"`)}<p class="txt" id="l${k}">${words(l.gr)}</p></div>
        ${tlLine(l.gr)}
        <div class="gl">${l.gl.map(g => `<span>${esc(M(g))}</span>`).join('')}</div>
        ${l.src ? `<p class="src">Texto auténtico: ${esc(l.src)}</p>` : ''}
        ${S.aux ? `<p class="tr">${esc(l.es)}</p>` : ''}</div></div>`).join('')}${S.pred[CH().n] && D.PRED[CH().n] ? `<div class="apuesta" style="margin-top:14px"><b>Lo que pasó:</b> ${esc(D.PRED[CH().n][1][0])}${S.pred[CH().n] === D.PRED[CH().n][1][0] ? ' ¡Acertaste!' : ' La sorpresa ayuda a recordarlo.'}</div>` : ''}`;
    footNext('Entendí la historia');
  },
  mc(){
    const isGr = GR.test(cur.q);
    const head = cur.big
      ? `<div class="row" style="justify-content:center;gap:14px">${cur.say ? playBtn('data-say="big"') : ''}<p class="big ${cur.big.length > 6 ? 'long' : ''}">${esc(M(cur.big))}</p></div>${S.tl && cur.say ? `<p class="tl" style="text-align:center;margin-top:-8px">${esc(translit(cur.say))}</p>` : ''}`
      : '';
    const q = cur.oir ? `<div class="oye">${playBtn('data-say="o"', true)}<button class="lento" data-say="o" data-len="1">Más lento</button><p class="q es" style="margin:0">${esc(cur.q)}</p></div>`
      : cur.listen ? `<div class="oye">${playBtn('data-say="q"', true)}<button class="lento" data-say="q" data-len="1">Más lento</button><p class="q ${S.aux ? 'txt' : 'es'}" style="margin:0">${S.aux ? words(cur.q) : 'Escucha la pregunta y responde'}</p></div>`
      : `<p class="q ${isGr ? 'txt' : 'es'}">${isGr ? words(cur.q) : esc(cur.q)}</p>${isGr ? tlLine(cur.q) : ''}`;
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick)}</p>
      ${cur.pic ? `<span class="picq">${pic(cur.pic)}</span>` : ''}${head}${q}
      <div class="opts">${cur.o.map((o, k) => `<button class="opt" data-o="${k}">${gr(o)}</button>`).join('')}</div>`;
    footCheck();
    if (cur.oir) setTimeout(() => S.view === 'lesson' && A.play([[cur.oir, cur.who || 'N']], $('[data-say]')), 400);
    else if (cur.listen) setTimeout(() => S.view === 'lesson' && A.play([[cur.q, 'P']], $('[data-say]')), 400);
    else if (cur.say) setTimeout(() => S.view === 'lesson' && A.play([[cur.say, 'N']], $('[data-say]')), 400);
  },
  grammar(){
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick)}</p><p class="q es">${esc(cur.q)}</p>
      <div class="cmp">${cur.ex2.map(([a, b]) => `<div><span>${M(a)}</span><span>${M(b)}</span></div>`).join('')}</div>
      <div class="opts">${cur.o.map((o, k) => `<button class="opt" data-o="${k}">${esc(M(o))}</button>`).join('')}</div>`;
    footCheck();
  },
  rule(){
    const RULE = CH().rules[cur.rule] || Object.values(CH().rules)[0];
    $('#screen').innerHTML = `<div class="fb" style="margin-bottom:6px"><span class="nc">${ichthys()}</span><div><p class="kick">${kick('Εὑρέ · la regla')}</p><h3 >${esc(RULE.title)}</h3></div></div>
      <div class="tscroll"><table class="tbl"><thead><tr>${RULE.rows[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${RULE.rows.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(M(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="kick">Ojo, hispanohablante</p><ul class="es-list">${RULE.es.map(x => `<li>${esc(M(x))}</li>`).join('')}</ul>`;
    footNext('Entendí');
  },
  info(){
    $('#screen').innerHTML = `<div class="fb" style="margin-bottom:6px"><span class="nc">${ichthys()}</span><div><p class="kick">${kick(cur.kick)}</p><h3 >${esc(cur.title)}</h3></div></div>
      <table class="tbl"><thead><tr>${cur.rows[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${cur.rows.slice(1).map(r => `<tr><td>${esc(r[0])}</td><td>${esc(M(r[1]))}</td><td class="es">${esc(r[2])}</td></tr>`).join('')}</tbody></table>
      <div class="row" style="margin-bottom:12px">${cur.say.map(w => `<button class="tog" data-word="${esc(w)}">${ICON.play.replace('<svg','<svg width="12" height="12"')} <span class="gr">${esc(M(w))}</span></button>`).join('')}</div>
      <ul class="es-list">${cur.es.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    footNext('Entendí');
  },
  abc(){
    $('#screen').innerHTML = `<p class="kick">${kick('Ἀνάγνωθι · τὰ γράμματα')}</p><p class="q es">Las 24 letras. Toca cada una: oirás su nombre y verás cómo suena.</p>
      <div class="legend"><span>★ ya la conoces de matemáticas o ciencias</span><span style="color:var(--coral)">▢ falso amigo</span></div>
      <div class="abc">${LETTERS.map((l, k) => `<button data-abc="${k}" class="${l[7] ? 'k' : ''} ${l[8] ? 'f' : ''}"><b>${l[0]} ${l[1].split(' ')[0]}</b><span>${l[3]}</span></button>`).join('')}</div>
      <div class="abcinfo" id="abcinfo">Mira: el alfabeto (ἄλφα + βῆτα) es el antepasado del latino, que es el que usas. Toca una letra.</div>`;
    footNext('Seguir');
  },
  acro(){
    $('#screen').innerHTML = `<p class="kick">${kick('Φρόνει · un mensaje secreto')}</p><span class="picq" style="max-width:200px">${pic('ichthys')}</span>
      <p class="q es">ἰχθύς significa «pez». Pero sus cinco letras esconden una frase. Toca cada una.</p>
      <div class="acro">${ACRO.map(([l, w, e], k) => `<button data-acro="${k}" style="animation-delay:${k*.12}s"><b>${l}</b><span><span class="gr">${esc(M(w))}</span><small>${esc(translit(w))} · ${esc(e)}</small></span></button>`).join('')}</div>
      <div class="row">${playBtn('data-say="acro"')}<span style="font-weight:700;color:var(--soft)">Escuchar la frase completa</span></div>`;
    footNext('Seguir');
  },
  cloze(){
    const [a, b] = cur.text.split('___');
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick)}</p><p class="cloze">${esc(M(a))}<span class="gap" id="gap">&nbsp;</span>${esc(M(b))}</p>${cur.pista ? `<p class="pista">${esc(cur.pista)}</p>` : ''}
      <div class="chips">${cur.o.map((o, k) => `<button class="tile" data-o="${k}">${esc(M(o))}</button>`).join('')}</div>`;
    footCheck();
  },
  pairs(){
    const L = cur.pairs.map(p => p[0]), R = shuffle(cur.pairs.map(p => p[1]));
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick)}</p><p class="q es">${esc(cur.q)}</p>
      <div class="pairs">${L.map((w, k) => `<button class="tile" data-l="${esc(w)}">${esc(M(w))}</button><button class="tile" data-r="${esc(R[k])}">${esc(M(R[k]))}</button>`).join('')}</div>`;
    $('#foot').innerHTML = `<p style="margin:0;color:var(--soft);font-weight:700;text-align:center">Toca una ficha de la izquierda y luego su pareja de la derecha.</p>`;
  },
  build(){
    const ws = shuffle(cur.words.map((w, k) => [w, k])), isGr = GR.test(cur.q), son = cur.say ? 'o' : isGr && A.has(cur.q, 'P') ? 'q' : '';
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick || 'Γύμναζε · escribe')}</p>${cur.oye ? `<div class="oye">${playBtn('data-say="o"', true)}<button class="lento" data-say="o" data-len="1">Más lento</button><p class="q es" style="margin:0">${esc(cur.q)}</p></div>` : `<div class="row" style="margin-bottom:8px;flex-wrap:nowrap">${son ? playBtn(`data-say="${son}"`) : ''}<p class="q ${isGr ? 'txt' : 'es'}" style="margin:0">${isGr ? words(cur.q) : esc(cur.q)}</p></div>`}
      <div class="ans ${cur.join === '' ? 'tight' : ''}" id="ans"></div><div class="chips">${ws.map(([w, k]) => `<button class="tile" data-b="${k}" data-w="${esc(w)}">${esc(M(w))}</button>`).join('')}</div>`;
    footCheck(); if (cur.oye) setTimeout(() => S.view === 'lesson' && A.play([[cur.say, cur.who || 'N']], $('[data-say]')), 400);
  },
  write(){
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick)}</p>${cur.oye ? `<div class="oye">${playBtn('data-say="o"', true)}<button class="lento" data-say="o" data-len="1">Más lento</button><p class="q es" style="margin:0">${esc(cur.q)}</p></div>` : `<p class="q es">${esc(cur.q)}</p>`}
      <input class="hoja" id="hoja" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" lang="grc" aria-label="Tu respuesta en letras griegas" placeholder="Toca las letras">
      <div class="tec">${['ςερτυθιοπ','ασδφγηξκλ','ζχψωβνμ'].map((f, i) => `<div>${[...f].map(c => `<button data-tec="${c}">${c}</button>`).join('')}${i === 2 ? '<button data-tec="<" aria-label="Borrar">⌫</button>' : ''}</div>`).join('')}</div>`;
    footCheck(); if (matchMedia('(hover:hover)').matches) $('#hoja').focus(); if (cur.oye) setTimeout(() => S.view === 'lesson' && A.play([[cur.say, 'N']], $('[data-say]')), 400);
  },
  pred(){
    $('#screen').innerHTML = `<p class="kick">Antes de escuchar</p><p class="q es">${esc(cur.q)}</p><div class="opts">${cur.o.map((o, k) => `<button class="opt" data-pred="${k}">${esc(o)}</button>`).join('')}</div><p class="small" style="margin-top:14px">Es una apuesta: no hay respuesta mala.</p>`;
    $('#foot').innerHTML = '<button class="btn ghost wide" id="next">Prefiero no apostar</button>';
  },
  talk(){
    talk = talk && talk.it === cur ? talk : {it: cur, k: 0, log: []};
    drawTalk();
  },
  pics(){
    cur.j = cur.j || 0;
    const [w, opts] = cur.items[cur.j];
    const sh = shuffle(opts);
    cur.sh = sh;
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick)} · ${cur.j + 1} de ${cur.items.length}</p>
      <div class="row" style="margin-bottom:14px">${playBtn('data-say="w"', true)}<p class="q" style="margin:0" lang="grc">${esc(M(VOCAB[w].gr.split(',')[0]))}</p></div>
      <div class="picopts">${sh.map((o, k) => `<button class="opt" data-o="${k}" aria-label="Imagen ${k + 1}">${pic(VOCAB[o].pic)}</button>`).join('')}</div>`;
    footCheck();
  },
  sent(){
    const SENT = CH().sents[cur.sent] || Object.values(CH().sents)[0];
    $('#screen').innerHTML = `<p class="kick">${kick('Φρόνει · ῥῆσις ἀρχαία')}</p>
      <div class="sent"><div class="row" style="justify-content:center;margin-bottom:8px">${playBtn('data-say="s"', true)}</div><p class="txt">${words(SENT.gr)}</p>${tlLine(SENT.gr)}
      ${S.aux ? `<p class="tr">${esc(SENT.es)}</p>` : `<button class="tog" id="aux2">Ver traducción</button>`}<small>${esc(SENT.src)}</small></div>
      <div class="fb" style="margin-top:14px"><span class="nc">${ichthys()}</span><div><h3>Para pensar</h3><p>${esc(SENT.ask)}</p></div></div>${cuaderno()}`;
    footNext();
  },
  cando(){
    const C = S.cando[S.lesson] || {};
    $('#screen').innerHTML = `<p class="kick">${kick('Φρόνει · ya puedo…')}</p><p class="q es">Marca lo que ya puedes hacer. Sé honesto: esto le dice a tu profe qué reforzar.</p>
      <div class="cando">${cur.cando.map((c, k) => `<label><input type="checkbox" data-c="${k}" ${C[k] ? 'checked' : ''}><span>${esc(M(c))}</span></label>`).join('')}</div>`;
    footNext('Terminar');
  }
};


const parsePop = (ri, vi, ti) => {
  const r = READINGS[ri], t = r.v[vi].t[ti], l = LEMMAS[t[1]], [pos, det] = parseEs(t[2]), f = t[0].replace(/[^\p{L}\p{M}’]/gu, '');
  document.querySelectorAll('.w.on').forEach(x => x.classList.remove('on')); $(`[data-ri="${ri}"][data-vi="${vi}"][data-ti="${ti}"]`)?.classList.add('on');
  const inSrs = !!S.srs[l];
  $('#popl').innerHTML = `<div class="pop" role="dialog" aria-label="Análisis"><span class="pic" style="display:grid">${esc(M(f)[0] || '')}</span>
    <div><b class="pl">${esc(M(f))}</b><span class="def">lema: ${esc(M(lemmaLabel(l)))}</span><div class="es">${esc(lemmaGloss(l) || '—')}</div><div class="rad"><b>${esc(pos)}</b>${det ? ' · ' + esc(det) : ''}</div>${lemmaFreq(l) ? `<div class="nt">${lemmaFreq(l).toLocaleString('es-CO')} veces en el Nuevo Testamento</div>` : '<div class="nt">No aparece en el NT</div>'}
    ${lemmaGloss(l) ? `<button class="tog" data-addl="${esc(l)}" style="min-height:30px;padding:2px 10px;margin-top:4px" ${inSrs ? 'disabled' : ''}>${inSrs ? 'Ya está en tu Λεξιλόγιον' : '+ Λεξιλόγιον'}</button>` : ''}</div>
    <div style="display:grid;gap:6px">${playBtn(`data-word="${esc(f)}"`)}<button class="ib" id="popx" aria-label="Cerrar" style="width:40px;height:40px">${ICON.close}</button></div></div>`;
  A.play([[f, 'N']], $('#popl [data-word]'));
};
Object.assign(VIEWS, {
  reading(){
    const r = LESSONS[S.lesson].reading, ri = READINGS.indexOf(r);
    $('#screen').innerHTML = `<p class="kick">${kick('Ἀνάγνωθι · ' + r.ref)}</p><h2 class="rt">${esc(M(r.gr))}</h2><p class="entra">${esc(r.intro)}</p>
      <div class="tools"><button class="tog" id="rall">${ICON.play.replace('<svg','<svg width="14" height="14"')} Oír todo</button><button class="tog ${S.tl ? 'on' : ''}" id="tlb">Letras latinas</button><button class="tog ${S.aux ? 'on' : ''}" id="aux">Traducción</button></div>
      <p class="small" style="margin:0 0 10px">Toca cualquier palabra: verás su lema, su significado, su análisis completo y cuántas veces sale en el NT.</p>
      ${r.v.map((v, vi) => `<div class="verse"><div class="lrow">${playBtn(`data-rv="${vi}"`)}<p class="txt" id="v${vi}"><sup>${esc(v.r)}</sup> ${rWords(v, ri, vi)}</p></div>${tlLine(rText(v))}${S.aux ? `<p class="tr">${esc(v.es)}</p>` : ''}</div>`).join('')}
      <p class="lic">${esc(r.lic)}</p>`;
    footNext('Ya lo leí');
  },
  focus(){
    const r = LESSONS[S.lesson].reading;
    $('#screen').innerHTML = `<div class="fb" style="margin-bottom:6px"><span class="nc">${ichthys()}</span><div><p class="kick">${kick('Εὑρέ · lupa de filólogo')}</p><h3 >${esc(r.ref)}</h3></div></div>
      ${r.focus.map(([t, x]) => `<div class="focus"><b>${esc(M(t))}</b><p>${esc(M(x))}</p></div>`).join('')}`;
    footNext('Entendí');
  },
  ask(){
    const r = LESSONS[S.lesson].reading;
    $('#screen').innerHTML = `<p class="kick">${kick('Φρόνει · para pensar y escribir')}</p>
      <div class="fb"><span class="nc">${ichthys()}</span><div><h3>${esc(r.ref)}</h3><p>${esc(r.ask)}</p></div></div>
      ${cuaderno()}`;
    footNext('Seguir');
  }
});

/* Páginas: Γραμματική, Θησαυρός, cuaderno */
const page = (title, html) => {
  S.view = 'page'; A.stop(); $('#popl').innerHTML = ''; $('#screen').onclick = null;
  $('#screen').innerHTML = `<div style="max-width:880px;margin:0 auto">${html}</div>`;
  $('#foot').hidden = false; $('#foot').className = ''; $('#foot').innerHTML = `<button class="btn ghost wide" id="home">Volver</button>`;
  bar(); side(); $('#screen').scrollTop = 0;
};
const gramPage = id => {
  const g = GRAM.find(x => x.id === id);
  if (!g) return page('Γραμματική · consulta', `<p class="q es">La gramática completa de Arjé, para consultar cuando la necesites. Las tablas siguen el SBLGNT y las gramáticas de referencia citadas en cada sección.</p><div class="glist">${GRAM.map(x => `<button class="gitem" data-gram="${x.id}"><b>${esc(M(x.t))}</b><span>${esc(x.i).slice(0, 110)}…</span></button>`).join('')}</div>`);
  page('Γραμματική · ' + g.t, `<h1>${esc(M(g.t))}</h1><p class="q es" style="font-size:16px">${esc(M(g.i))}</p>${g.tabs.map(tb => `${tb.c ? `<p class="kick" style="margin-top:10px">${esc(M(tb.c))}</p>` : ''}<div class="tscroll"><table class="tbl gtbl"><thead><tr>${tb.r[0].map(h => `<th>${esc(M(h))}</th>`).join('')}</tr></thead><tbody>${tb.r.slice(1).map(row => `<tr>${row.map(c => `<td>${esc(M(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}
    <ul class="es-list">${g.n.map(x => `<li>${esc(M(x))}</li>`).join('')}</ul>`);
};
/* ---------- Λάλει ---------- */
const drawTalk = () => {
  const t = talk, turn = cur.turns[t.k], w = turn && (turn.w || 'P'), solo = turn && turn.o.length < 2;
  $('#screen').innerHTML = `<p class="kick">${kick('Λάλει · conversa con ' + PEOPLE[cur.turns[0].w || 'P'].es)}</p>
    <div class="chat">${t.log.map(([who, g, es]) => `<div class="bub ${who !== 'Y' ? 'c' : 'y'}"><p class="who" style="--q:${PEOPLE[who].color}"><i></i>${PEOPLE[who].es}</p><p class="txt">${words(g)}</p>${S.aux && es ? `<p class="tr">${esc(es)}</p>` : ''}</div>`).join('')}
    ${turn ? `<div class="bub c"><p class="who" style="--q:${PEOPLE[w].color}"><i></i>${PEOPLE[w].es}</p><div class="lrow">${playBtn('data-say="c"')}<p class="txt" id="cl">${words(turn.c)}</p></div>${tlLine(turn.c)}${S.aux ? `<p class="tr">${esc(turn.es)}</p>` : ''}</div>` : ''}</div>
    ${turn ? solo ? `<p class="kick">Te toca decir</p><div class="bub y" style="justify-self:end"><p class="txt">${words(turn.o[0])}</p></div>` : `<p class="kick">Responde</p><div class="opts">${turn.o.map((o, k) => `<button class="opt" data-o="${k}">${gr(o)}</button>`).join('')}</div>` : ''}
    <div id="recbox"></div>`;
  if (turn) { if (solo) { recBox(turn.o[0]); footNext('Ya lo dije'); } else footCheck(); setTimeout(() => S.view === 'lesson' && A.play([[turn.c, w, $('#cl')]], $('[data-say="c"]')), 350); $('#screen').scrollTop = 1e5; }
  else footNext();
  suelo();
};
const recBox = text => {
  $('#recbox').innerHTML = `<div class="rec"><p><b>Dilo en voz alta.</b> Escucha el modelo, grábate y compara. La grabación no sale de tu dispositivo.</p>
    <div class="row">${playBtn('data-say="y"')}<button class="tog" id="rec">${ICON.mic.replace('<svg','<svg width="16" height="16"')} Grabarme</button><button class="tog" id="mine" hidden>Oír mi voz</button></div><p id="recmsg"></p></div>`;
  $('#recbox').dataset.text = text;
};
let mediaRec = null, myUrl = null;
const record = async () => {
  const btn = $('#rec'), msg = $('#recmsg');
  if (mediaRec && mediaRec.state === 'recording') { mediaRec.stop(); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({audio: true});
    const chunks = []; mediaRec = new MediaRecorder(stream);
    mediaRec.ondataavailable = e => chunks.push(e.data);
    mediaRec.onstop = () => { stream.getTracks().forEach(t => t.stop()); if (myUrl) URL.revokeObjectURL(myUrl); myUrl = URL.createObjectURL(new Blob(chunks)); btn.innerHTML = 'Grabar otra vez'; $('#mine').hidden = false; msg.textContent = 'Compara: ¿cargaste la voz en la sílaba con tilde? ¿Alargaste las vocales largas?'; };
    mediaRec.start(); btn.innerHTML = '<span class="dot"></span> Detener'; msg.textContent = 'Grabando…';
    setTimeout(() => mediaRec && mediaRec.state === 'recording' && mediaRec.stop(), 8000);
  } catch(e) { msg.textContent = 'Este navegador no permite grabar aquí. Dilo en voz alta tras el modelo: la app instalada sí permite grabar.'; btn.hidden = true; }
};

/* ---------- Comprobar ---------- */
const check = () => {
  let ok = false, right = '';
  const t = cur.t;
  if (t === 'mc' || t === 'grammar') { ok = picked === cur.a; right = cur.o[cur.a]; mark('.opt', cur.a); }
  else if (t === 'cloze') { ok = picked === cur.a; right = cur.o[cur.a]; $('#gap').textContent = M(cur.o[picked]); document.querySelectorAll('.tile').forEach((b, k) => b.classList.add(k === cur.a ? 'ok' : k === picked && !ok ? 'bad' : 'used')); }
  else if (t === 'build') { const j = cur.join ?? ' ', norm = a => plain(a.join(j)).replace(/[^\p{L} ]/gu, ''); ok = [cur.ans, ...(cur.alt || [])].some(a => norm(a) === norm(built)); right = cur.ans.join(j); }
  else if (t === 'pics') { ok = cur.sh[picked] === cur.items[cur.j][0]; mark('.opt', cur.sh.indexOf(cur.items[cur.j][0])); right = VOCAB[cur.items[cur.j][0]].gr.split(',')[0]; }
  else if (t === 'talk') { const turn = cur.turns[talk.k]; ok = picked === turn.a; right = turn.o[turn.a]; mark('.opt', turn.a); }
  let casi = '';
  if (t === 'write') { const x = plain($('#hoja').value).trim(), y = plain(cur.ans1); ok = x === y; right = cur.ans1; $('#hoja').readOnly = true; $('.tec').hidden = true; if (!ok && Math.abs(x.length - y.length) < 2) { let d = 0; for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) d++; if (d === 1) casi = 'Casi: te faltó una sola letra. '; } }
  answered = true; tone(ok);
  if (!cur.retry && S.sc) { S.sc.n++; if (ok) S.sc.ok++; else S.sc.miss.push(cur.kick || (STEPS[cur.step] || STEPS[3])[0]); }
  if (!cur.retry && !cur.agon && !cur.prueba && nueva()) evento('respuesta', estacion(), {ok, detalle: String(cur.q || cur.kick || '').replace(/<[^>]+>/g, '').slice(0, 160)});
  if (cur.srs) srsUpdate(cur.srs, ok);
  if (cur.id && !ok) S.err[cur.id] = today() + 1;
  if (cur.eid && !cur.retry) { if (ok) delete S.err[cur.eid]; else S.err[cur.eid] = today() + 1; }
  if (ok && !cur.retry && /^(c\d+|alpha)$/.test(S.lesson)) S.tes[S.lesson] = Math.min(NT, (S.tes[S.lesson] || 0) + 2);
  if (cur.lexl && ok && !S.srs[cur.lexl]) srsUpdate(cur.lexl, true);
  if (cur.agon) { S.agon.n++; if (ok) S.agon.ok++; }
  const textForLearn = t === 'cloze' ? cur.text.replace('___', cur.o[cur.a]) : t === 'pics' ? VOCAB[cur.items[cur.j][0]].gr.split(',')[0] : t === 'talk' ? cur.turns[talk.k].o[cur.turns[talk.k].a] : t === 'build' ? cur.ans.join(' ') : t === 'write' ? cur.ans1 : cur.o[cur.a] + ' ' + (cur.q || '');
  learn(textForLearn, ok ? 1 : 0);
  if (ok) { S.obol += cur.agon ? 5 : 10; sparks(); const o = $('#obol'); if (o) { o.innerHTML = ICON.coin + S.obol; o.classList.add('bump'); } }
  else if (t !== 'talk' && t !== 'pics' && !cur.retry && !cur.agon && !cur.prueba) { const q = Math.max(S.i + 1, Math.min(S.queue.length, S.i + 4)); S.queue.splice(S.queue[q] ? q : S.queue.length, 0, mezcla({...cur, retry: 1, id: undefined, eid: undefined})); }
  const exp = t === 'talk' ? cur.turns[talk.k].ex : t === 'pics' ? `${M(VOCAB[cur.items[cur.j][0]].gr)}: ${VOCAB[cur.items[cur.j][0]].es}.` : cur.ex;
  const praise = ['Καλῶς!', 'Εὖγε!', 'Ὀρθῶς!', 'Ἄριστα!'][Math.floor(Math.random() * 4)];
  $('#foot').className = ok ? 'ok' : 'bad';
  $('#foot').innerHTML = `<div class="fb"><span class="nc ${ok ? 'happy' : ''}">${ichthys()}</span><div><h3>${ok ? `<span class="gr">${praise}</span>` : 'La respuesta era: ' + gr(right)}</h3><p>${casi}${esc(M(exp || ''))}</p></div></div><button class="btn wide ${ok ? '' : 'gold'}" id="next">${ok ? 'Seguir' : 'Entendido'}</button>`;
  if (t === 'talk') { const turn = cur.turns[talk.k]; talk.log.push([turn.w || 'P', turn.c, turn.es], ['Y', turn.o[turn.a], '']); recBox(turn.o[turn.a]); talk.k++; }
  side(true); suelo(); save();
};
const mark = (sel, a) => document.querySelectorAll(sel).forEach((b, k) => { b.disabled = true; if (k === a) b.classList.add('ok'); else if (k === picked) b.classList.add('bad'); });
const sparks = () => { const fx = $('#fx'), r = $('#screen').getBoundingClientRect(), z = $('#app').getBoundingClientRect(), C = ['#f2b134','#c8562c','#2f8f9b','#7b2d6b','#fff']; fx.innerHTML = Array.from({length: 16}, (_, k) => `<i class="spark" style="background:${C[k % 5]};left:${r.left - z.left + r.width / 2}px;top:${r.bottom - z.top - 20}px;--x:${Math.cos(k * 1.7) * 150}px;--y:${-70 - Math.abs(Math.sin(k * 1.7)) * 190}px;animation-delay:${k * .015}s"></i>`).join(''); setTimeout(() => fx.innerHTML = '', 1100); };

const finish = () => {
  if (agonTimer) { clearInterval(agonTimer); agonTimer = null; }
  const key = S.lesson, L = LESSONS[key], n = nCap(key), sc = S.sc || {ok: 0, n: 0}, td = today(), n1 = S.ses0, nota0 = S.nota || 0;
  S.hist[td] = (S.hist[td] || 0) + 1; S.days = Math.max(S.days, Object.keys(S.hist).length); S.last = td; S.pend = null; S.view = 'end'; A.stop(); $('#suelo').innerHTML = '';
  const pc = sc.n ? Math.round(100 * sc.ok / sc.n) : null; let tit = '¡Llegaste!', txt = '', prize = 20, sig = '';
  const juicio = pc == null ? '' : pc === 100 ? `Acertaste todo a la primera: ${sc.ok} de ${sc.n}.` : `Acertaste ${sc.ok} de ${sc.n} a la primera. ${pc >= 70 ? 'Buen ritmo: los errores vuelven en tu repaso de mañana.' : 'Fue exigente. Lo que falló vuelve mañana en tu repaso; oír otra vez la historia ayuda mucho.'}`;
  if (key === 'agon') { const q = S.agon?.ok || 0, best = q > (S.agonBest || 0); S.agonBest = Math.max(S.agonBest || 0, q); prize = 0; tit = best ? '¡Nueva marca!' : 'Se acabó el tiempo'; txt = `Analizaste ${S.agon?.n || 0} formas y acertaste ${q}. Tu mejor marca es ${S.agonBest}.`; }
  else if (key === 'srs') { tit = 'Repaso hecho'; txt = juicio + ' Vuelve mañana: el repaso funciona por días, no por horas.'; }
  else if (key === 'prueba') { const mejor = Math.max(S.prueba || 0, pc || 0), sube = pc > (S.prueba || 0); S.prueba = mejor; prize = 30; tit = sube ? 'Tu mejor resultado' : 'Prueba terminada'; txt = `Acertaste ${sc.ok} de ${sc.n}. ${sube ? '' : `Tu mejor resultado sigue siendo ${mejor} %. `}Puedes repetirla con otras preguntas: siempre cuenta la mejor.`; evento('juego', 'examen', {puntaje: pc || 0}); }
  else if (key === 'dicta') { tit = 'Dictado terminado'; txt = juicio; }
  else if (L.reading) { if (nueva()) evento('reto', key, {ok: true}); S.done[key] = true; prize = 50; tit = 'Lo leíste en el original'; txt = `${L.reading.ref}, sin adaptar. ${juicio}`; }
  else {
    if (nueva()) evento('reto', estacion(), {ok: true}); if (!S.done[key]) S.ses[key] = Math.max(S.ses[key] || 0, n1);
    const a = S.acum[key] || {ok: 0, n: 0, miss: []}; S.acum[key] = {ok: a.ok + sc.ok, n: a.n + sc.n, miss: [...a.miss, ...(sc.miss || [])].slice(-12)};
    S.tes[key] = Math.min(NT, (S.tes[key] || 0) + 4);
    if (n1 === 1 && L.ch) vocabCap(L.ch).slice(0, 14).forEach(k => { const f = ficha(k); if (!S.srs[f]) S.srs[f] = {b: 0, d: td + 1}; });
    if (n1 === 3) { S.done[key] = true; S.maxStep[key] = 7; S.sc = S.acum[key]; delete S.acum[key]; prize = 50; tit = key === 'alpha' ? 'Ya lees griego' : L.ch.end[0]; txt = (key === 'alpha' ? 'Las 24 letras, los falsos amigos y un acróstico de los primeros cristianos. Ahora, a Corinto. ' : L.ch.end[1] + ' ') + juicio; }
    else { tit = 'Travesía completa'; txt = juicio + (n1 === 1 && L.ch ? ' Las palabras de la historia ya están en tu repaso.' : ''); sig = `<button class="btn gold wide" data-ir="${key}|${n1 + 1}">Seguir: ${SES[n1][1].toLowerCase()}</button>`; }
  }
  S.obol += prize; const newC = CODICES.filter(c => c[3]()).filter(c => !(S.seen || []).includes(c[0])); S.seen = [...(S.seen || []), ...newC.map(c => c[0])];
  const capi = /^(c\d+|alpha)$/.test(key), prox = capi && n1 === 3 && CHAPTERS[n];
  bar(); side(); $('#app').classList.remove('leccion');
  $('#screen').innerHTML = `<div class="fin">${capi && n ? teja(n) : `<div style="width:170px;margin:10px auto">${ichthys('happy')}</div>`}<h2>${esc(tit)}</h2><p>${esc(txt)}</p>
    ${capi && n ? `<p class="small">Tu mosaico lleva ${teselas(n)} de ${NT} grupos de teselas.</p>` : ''}
    ${n1 === 1 && n ? `<button class="estreno" data-cine="${n}" style="margin-top:14px">${foto(n)}<span><em>${ICON.play}</em>Estreno: mira la escena en 3D</span></button>` : ''}
    ${newC.map(c => `<div class="codex"><div class="on new"><b class="gr">${esc(c[0])}</b><i>${esc(c[1])}</i><p>Un manuscrito real entra a tu tesoro. ${esc(c[2])}</p></div></div>`).join('')}
    ${n1 === 3 && READINGS.some(r => r.ch === n && !S.done['r-' + r.id]) ? `<div class="caps" style="text-align:left">${READINGS.filter(r => r.ch === n).map(leeMini).join('')}</div>` : ''}
    ${prox ? `<p style="margin-top:14px"><b>Próximo puerto: ${esc(D.DONDE[n + 1][1])}.</b> ${esc(prox.desc)}</p>` : ''}${window.ARJE_DOC?.linea?.() || ''}</div>`;
  $('#foot').hidden = false; $('#foot').className = ''; $('#foot').innerHTML = `${sig}<button class="btn ${sig ? 'ghost' : ''} wide" id="home" style="${sig ? 'margin-top:10px' : ''}">Volver al viaje</button>`;
  $('#screen').scrollTop = 0; save();
  window.ARJE_DOC?.fin?.(Math.min(3600, Math.round((Date.now() - (S.t0 || Date.now())) / 1000)));
};

/* ---------- Enigma, relámpago, duelo y equipo ---------- */
const enigmaHoy = () => D.ENIGMAS[today() % D.ENIGMAS.length];
const enigma = () => { const e = enigmaHoy(), o = mezcla({o: e.o, a: 0}), ya = S.eni[today()];
  const fin = p => { $('#eopts').innerHTML = `<div class="apuesta"><b>${p == null ? '' : p ? '¡Lo resolviste!' : 'La respuesta: ' + esc(e.o[0])}</b><p>${esc(M(e.x))}</p></div>`; };
  page('Enigma del día', `<div style="max-width:640px;margin:0 auto"><h1>${esc(M(e.q))}</h1><div id="eopts" style="margin-top:18px"><div class="opts">${o.o.map((x, i) => `<button class="opt" data-e="${i}">${gr(x)}</button>`).join('')}</div></div><p class="small" style="margin-top:18px">Mañana hay otro. Si faltas un día no pierdes nada.</p></div>`);
  if (ya != null) return fin(ya); $('#eopts').onclick = ev => { const b = ev.target.closest('[data-e]'); if (!b) return; const ok = +b.dataset.e === o.a; S.eni = {...Object.fromEntries(Object.entries(S.eni).slice(-30)), [today()]: ok}; if (ok) S.obol += 10; tone(ok); save(); bar(); fin(ok); }; };
let juegoT = null;
const semilla = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mazo = seed => { const r = semilla(seed), cs = CHAPTERS.filter(c => hechas(c.key) >= 1), ks = [...new Set((cs.length ? cs : [CHAPTERS[0]]).flatMap(vocabCap))].filter(k => VOCAB[k].es.length < 34).map(k => [headw(k), VOCAB[k].es]), u = [...new Map(ks).entries()], ba = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }; const L = []; while (L.length < 90) L.push(...ba(u)); return L.map(([w, g]) => { const d = []; let q = 0; while (d.length < 3 && q++ < 60) { const x = u[Math.floor(r() * u.length)][1]; if (x !== g && !d.includes(x)) d.push(x); } const o = ba([g, ...d]); return {w, g, o, a: o.indexOf(g)}; }); };
/* una ronda: segundos, mazo, título y qué hacer al final con {ok, n, fallos} */
const ronda = (seg, M0, titulo, alfin, metaE) => { let i = 0, ok = 0, fallos = [], fin = Date.now() + seg * 1000, quieto = false; S.view = 'page';
  $('#foot').hidden = true;
  const pinta = () => { const c = M0[i]; $('#screen').innerHTML = `<div style="max-width:680px;margin:0 auto"><div class="row" style="justify-content:space-between"><p class="kick">${esc(titulo)}</p><span class="chip" id="jt"></span></div>${metaE ? `<i class="meter" style="height:16px"><i style="width:${Math.min(100, ok / metaE * 100)}%"></i></i><p><b>${ok}</b> de ${metaE} entre todos</p>` : `<p><b>${ok}</b> ${ok === 1 ? 'acierto' : 'aciertos'}</p>`}<p class="big ${c.w.length > 7 ? 'long' : ''}" style="margin:16px 0 22px">${esc(M(c.w))}</p><div class="opts">${c.o.map((o, k) => `<button class="opt" data-j="${k}">${esc(o)}</button>`).join('')}</div></div>`; reloj(); };
  const reloj = () => { const q = Math.max(0, Math.ceil((fin - Date.now()) / 1000)); const e = $('#jt'); if (e) e.textContent = q + ' s'; if (!q) acaba(); };
  const acaba = () => { clearInterval(juegoT); juegoT = null; $('#screen').onclick = null; alfin({ok, n: i, fallos}); };
  $('#screen').onclick = e => { const b = e.target.closest('[data-j]'); if (!b || quieto || !juegoT) return; const c = M0[i], bien = +b.dataset.j === c.a; tone(bien); if (bien) ok++; else fallos.push(c); quieto = true; document.querySelectorAll('[data-j]').forEach((x, k) => { if (k === c.a) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); }); setTimeout(() => { quieto = false; if (!juegoT) return; i++; if (metaE && ok >= metaE) return acaba(); pinta(); }, bien ? 260 : 1100); };
  clearInterval(juegoT); juegoT = setInterval(reloj, 250); pinta(); };
const repasaF = f => f.length ? `<h2 class="sec">Para mirar otra vez</h2>${[...new Map(f.map(c => [c.w, c.g])).entries()].slice(0, 10).map(([w, g]) => `<div class="focus"><b>${esc(M(w))}</b><p>${esc(g)}</p></div>`).join('')}` : '';
const relampago = () => { page('Relámpago', ''); ronda(60, mazo(Date.now()), 'Relámpago', r => { const mejor = r.ok > (S.rel || 0); S.rel = Math.max(S.rel || 0, r.ok); r.fallos.forEach(c => { const k = VK.find(q => headw(q) === c.w), f = k && ficha(k); if (f) S.srs[f] = {b: 0, d: today() + 1}; }); save(); page('Relámpago', `<div style="max-width:640px;margin:0 auto"><h1>${mejor ? '¡Nueva marca! ' : ''}${r.ok} aciertos en un minuto</h1><p>Tu mejor marca: ${S.rel}. Lo que falló vuelve mañana en tu repaso.</p><button class="btn" id="relam">Otra vez</button>${repasaF(r.fallos)}</div>`); }); };
const duelo = () => { page('Juega con alguien', `<div style="max-width:640px;margin:0 auto"><h1>Dos en un celular</h1><p>Los dos reciben las mismas palabras, 45 segundos cada uno. Se pasan el celular.</p><label>Jugador 1<input class="docin" id="j1" maxlength="16" autocomplete="off" placeholder="Nombre o apodo"></label><label>Jugador 2<input class="docin" id="j2" maxlength="16" autocomplete="off" placeholder="Nombre o apodo"></label><button class="btn wide" id="d1">Empezar el duelo</button><h1 style="margin-top:34px">Todo el salón en equipo</h1><p>Con el computador o el televisor del aula: el grupo responde a una voz y busca 30 aciertos en 4 minutos. Se gana o se pierde entre todos.</p><button class="btn ghost wide" id="d2">Empezar en equipo</button></div>`);
  $('#d1').onclick = () => { const a = $('#j1').value.trim() || 'Jugador 1', b = $('#j2').value.trim() || 'Jugador 2', sd = Date.now(); const turno = (n, sig) => { S.view = 'page'; $('#foot').hidden = true; $('#screen').innerHTML = `<div class="fin" style="padding-top:14vh"><h1>Turno de ${esc(n)}</h1><p>45 segundos. Mismas palabras para los dos.</p><button class="btn" id="ya">Listo</button></div>`; $('#ya').onclick = e => { e.stopPropagation(); ronda(45, mazo(sd), n, sig); }; };
    turno(a, ra => turno(b, rb => { save(); page('Duelo', `<div class="fin"><h1>${ra.ok === rb.ok ? 'Empate' : 'Gana ' + esc(ra.ok > rb.ok ? a : b)}</h1><p>${esc(a)}: <b>${ra.ok}</b> · ${esc(b)}: <b>${rb.ok}</b></p><button class="btn" id="duelo">Revancha</button><div style="text-align:left">${repasaF([...ra.fallos, ...rb.fallos])}</div></div>`); })); };
  $('#d2').onclick = () => ronda(240, mazo(Date.now()), 'El salón contra el reloj', r => { save(); page('Equipo', `<div class="fin"><h1>${r.ok >= 30 ? '¡Lo lograron!' : 'Llegaron a ' + r.ok}</h1><p>${r.ok >= 30 ? 'Treinta aciertos entre todos.' : 'Faltaron ' + (30 - r.ok) + '. Repasen estas palabras y vuelvan a intentarlo.'}</p><button class="btn" id="duelo">Jugar otra vez</button><div style="text-align:left">${repasaF(r.fallos)}</div></div>`); }, 30); };
const rumbo = () => { const b = hoja('Tu rumbo', `<h4>¿Para qué quieres griego?</h4><div class="opts" id="rq">${PORQUES.map(p => `<button class="opt ${S.porque === p ? 'sel' : ''}" data-r="${esc(p)}">${p}</button>`).join('')}</div><label><h4>O escríbelo con tus palabras</h4><input class="docin" id="rp" maxlength="80" value="${PORQUES.includes(S.porque) ? '' : esc(S.porque)}"></label><label><h4>¿Cuándo y dónde? Por ejemplo: después del almuerzo, en mi cuarto</h4><input class="docin" id="rl" maxlength="80" value="${esc(S.plan)}"></label><h4>Travesías por semana</h4><div class="seg" id="rm">${[2, 3, 5, 7].map(x => `<button data-v="${x}" class="${S.meta === x ? 'on' : ''}">${x}</button>`).join('')}</div><p class="small">Se guarda solo en este aparato.</p><button class="btn wide" id="rok">Guardar</button>`); let q = S.porque, m = S.meta;
  b.addEventListener('click', e => { const r = e.target.closest('[data-r]'), v = e.target.closest('#rm button'); if (r) { q = r.dataset.r; $('#rp').value = ''; b.querySelectorAll('[data-r]').forEach(x => x.classList.toggle('sel', x === r)); } if (v) { m = +v.dataset.v; b.querySelectorAll('#rm button').forEach(x => x.classList.toggle('on', x === v)); } if (e.target.id === 'rok') { S.porque = $('#rp').value.trim() || q; S.plan = $('#rl').value.trim(); S.meta = m; save(); b.remove(); home('viaje'); } }); };
const hoja = (tit, html) => { const box = document.createElement('div'); box.className = 'sheet'; box.innerHTML = `<div role="dialog" aria-modal="true" aria-label="${esc(tit)}"><div class="row"><h3 class="grow">${esc(tit)}</h3><button class="ib" data-x aria-label="Cerrar">${ICON.close}</button></div>${html}</div>`; $('#app').appendChild(box); box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-x]')) box.remove(); }); box.querySelector('[data-x]').focus(); return box; };
/* capítulo ya empezado: elegir travesía */
const abreCap = k => { const h = hechas(k), n = nCap(k), L = LESSONS[k]; if (!h) return start(k); const b = hoja(n ? L.es.replace(/^Capítulo /, '') : 'El alfabeto', `<div class="opts" style="margin-top:12px">${SES.map(([g, e], i) => `<button class="opt" data-ir="${k}|${i + 1}" ${i > h ? 'disabled style="opacity:.55"' : ''}><span class="gr">${g}</span> · ${e} ${i < h ? '✓' : ''}</button>`).join('')}${n ? `<button class="opt" data-cine="${n}">Ver la escena en 3D</button>` : ''}</div>`); b.addEventListener('click', e => { if (e.target.closest('[data-ir],[data-cine]')) setTimeout(() => b.remove()); }); };
/* cine: se carga solo al abrir una escena */
const cine = async n => { A.stop(); const c = CHAPTERS[n - 1]; toast('Preparando la escena…'); try { const m = await import('./cine/cine.js'); document.querySelector('.toast')?.remove(); await m.abrir({n, id: 'c' + n, ep: c.es.replace(/^Capítulo [^·]+· /, ''), scene: D.DONDE[n][1], story: c.story.map(l => [l.w, l.gr, l.es])}, {cast: PEOPLE, play: (t, w, o) => { A.play([[t, w]]).then(() => o?.onend?.()); }, stop: A.stop, voz: A.voz, quiet: matchMedia('(prefers-reduced-motion:reduce)').matches, alfin: () => { S.visto[n] = 1; save(); }}); } catch (e) { console.warn(e); toast('Este aparato no pudo mostrar la escena en 3D. La historia sigue completa en texto y voz.'); } };

/* ---------- Ajustes ---------- */
const settings = () => {
  const box = document.createElement('div'); box.className = 'sheet'; box.id = 'sheet'; const tam = (AP.mb || {})[S.mode];
  const seg = (id, opts, val) => `<div class="seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(val) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  box.innerHTML = `<div role="dialog" aria-label="Ajustes"><div class="row"><h3 class="grow">Ajustes</h3><button class="ib" id="sx" aria-label="Cerrar">${ICON.close}</button></div>
    <h4>Pronunciación</h4>${seg('smode', [['e','Erasmiana (académica)'],['k','Koiné del siglo I']], S.mode)}
    <p class="small"><b>Erasmiana:</b> la de la mayoría de seminarios y gramáticas: η = e larga, ει = ei, αι = ai, υ = ü francesa, θ = z castellana, χ = j suave, y se oye la h del espíritu áspero. <b>Koiné reconstruida</b> (sistema de Randall Buth): cercana a como se hablaba en tiempos de Pablo, sin h, con ει = i, αι = e y β = v suave.</p>
    <h4>Apariencia</h4>${seg('stema', [['','Como el aparato'],['dia','Día'],['noche','Noche']], S.tema)}
    <h4>Acentos y espíritus</h4>${seg('sacc', [['1','Mostrar'],['0','Ocultar']], S.acc ? 1 : 0)}
    <h4>Letras latinas bajo el griego</h4>${seg('stl', [['1','Sí'],['0','No']], S.tl ? 1 : 0)}
    <h4>Velocidad de la voz</h4>${seg('srate', [['0.8','Lenta'],['1','Normal']], S.rate)}
    <h4>Notas de lira al acertar</h4>${seg('ssfx', [['1','Sí'],['0','No']], S.sfx ? 1 : 0)}
    <h4>Modo docente: abrir todos los capítulos y lecturas</h4>${seg('sfree', [['1','Sí'],['0','No']], S.free ? 1 : 0)}
    <p>Útil para preparar clase o para estudiantes que ya saben griego. Con «No», cada capítulo se abre al terminar el anterior.</p>
    <h4>Voz sin internet</h4><p class="small">La voz se guarda a medida que la escuchas. Para tenerla toda${tam ? ` (${tam} MB)` : ''}, descárgala con wifi.</p><button class="btn ghost wide" id="dla">Descargar la pronunciación elegida</button><p id="dlam" role="status"></p>
    ${PWA && !STANDALONE ? '<h4>Instalar</h4><button class="btn ghost wide" id="inst">Cómo instalar Arjé</button>' : ''}
    <h4>Tu avance</h4><p class="small">Vive solo en este aparato. Guarda una copia para pasarla a otro.</p><div class="row"><button class="btn ghost sm" id="copia">Guardar copia</button><label class="btn ghost sm" style="display:inline-grid;place-items:center">Traer copia<input type="file" id="trae" accept=".json,application/json" hidden></label></div>
    <h4>Mi curso y mi nota</h4><div id="docset"></div>
    <button class="btn ghost wide" id="reset" style="margin-top:6px">Reiniciar el progreso</button></div>`;
  $('#app').appendChild(box); box.querySelector('#sx').focus();
  box.querySelector('#trae').onchange = async e => { try { const j = JSON.parse(await e.target.files[0].text()); if (j.app !== 'arje' || !j.datos || typeof j.datos.done !== 'object') throw 0; if (!confirm('Esto reemplaza el avance de este aparato por el de la copia. ¿Seguimos?')) return; S = Object.assign(fresh(), j.datos); save(); tema(); box.remove(); home('viaje'); toast('Listo: tu avance está aquí.'); } catch (x) { toast('Ese archivo no es una copia de Arjé.'); } };
  if (window.ARJE_DOC) window.ARJE_DOC.settings(box.querySelector('#docset'));
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) { if (e.target === box) box.remove(); return; }
    if (b.closest('#docset')) return;
    if (b.id === 'sx') return box.remove();
    if (b.id === 'inst') return box.remove();
    if (b.id === 'copia') { const u = URL.createObjectURL(new Blob([JSON.stringify({app: 'arje', datos: guardable()})], {type: 'application/json'})), a = document.createElement('a'); a.href = u; a.download = 'arje-avance.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); return; }
    if (b.id === 'reset') { if (!confirm('¿Borrar todo tu progreso en este dispositivo?')) return; S = fresh(); save(); box.remove(); return home(); }
    if (b.id === 'dla') { const ps = AP.packs.filter(x => x.startsWith(AP.pre?.[S.mode] || S.mode + '-')); let n = 0, k = 0; b.disabled = true; const paso = async () => { while (k < ps.length) { const f = ps[k++]; try { const r = await fetch('audio/' + f); if (!r.ok) throw 0; await r.arrayBuffer(); n++; } catch (e) {} const m = $('#dlam'); if (m) m.textContent = `${n} de ${ps.length} paquetes`; } };
      return Promise.all([paso(), paso(), paso()]).then(() => { const m = $('#dlam'); if (m) m.textContent = n === ps.length ? 'Listo: ya suena sin internet.' : `Faltaron ${ps.length - n} paquetes. Inténtalo de nuevo con conexión.`; b.disabled = false; }); }
    const g = b.parentElement.id, v = b.dataset.v;
    if (g === 'smode') S.mode = v; if (g === 'stema') { S.tema = v; tema(); } if (g === 'sacc') S.acc = v === '1'; if (g === 'stl') S.tl = v === '1'; if (g === 'srate') S.rate = +v; if (g === 'ssfx') S.sfx = v === '1'; if (g === 'sfree') S.free = v === '1';
    b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    if (g === 'smode') A.play([['Χαῖρε, μαθητά. Ἐν ἀρχῇ ἦν ὁ λόγος.', 'P']]);
    save(); if (S.view === 'home') home(); else if (S.view === 'lesson' && !answered && !['talk','ask','write','build','pairs','pred'].includes(cur.t)) (VIEWS[cur.t] || VIEWS.mc)();
  });
};

/* ---------- Instalar (Android / iPhone) ---------- */
const install = async () => {
  if (deferred) { deferred.prompt(); try { await deferred.userChoice; } catch(e) {} deferred = null; return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), and = /android/i.test(navigator.userAgent);
  const G = {and: ['Android', ['Abre esta página en <b>Chrome</b>.', 'Toca el menú <b>⋮</b>, arriba a la derecha.', 'Elige <b>Agregar a la pantalla principal</b> y después <b>Instalar</b>.']], ios: ['iPhone', ['Abre esta página en <b>Safari</b>.', 'Toca <b>Compartir</b>: el cuadrado con la flecha hacia arriba.', 'Baja y elige <b>Agregar a inicio</b>. Confirma con <b>Agregar</b>.']], pc: ['Computador', ['En Linux o Windows, abre esta página en <b>Chrome</b>, <b>Chromium</b> o <b>Edge</b>.', 'Al final de la barra de direcciones aparece un ícono de <b>instalar</b>. Tócalo y confirma.', 'Si no aparece: menú <b>⋮</b>, <b>Transmitir, guardar y compartir</b>, <b>Instalar página como aplicación</b>. En Firefox, úsala como página: también funciona.']]};
  let k = ios ? 'ios' : and ? 'and' : 'pc'; const cu = () => `<div class="seg">${Object.entries(G).map(([q, [n]]) => `<button data-q="${q}" class="${q === k ? 'on' : ''}">${n}</button>`).join('')}</div><ol class="pasoins">${G[k][1].map(x => `<li><span>${x}</span></li>`).join('')}</ol><p class="small">Los nombres de los menús pueden cambiar un poco según la versión. Después, abre Arjé una vez con internet y quedará lista para usar sin conexión.</p>`;
  const b = hoja('Instalar Arjé', `<div id="gi">${cu()}</div>`); b.addEventListener('click', e => { const q = e.target.closest('[data-q]'); if (q) { k = q.dataset.q; $('#gi').innerHTML = cu(); } });
};

/* ---------- Glosa emergente ---------- */
const showPop = el => {
  const k = el.dataset.k, v = VOCAB[k]; if (!v) return;
  document.querySelectorAll('.w.on').forEach(x => x.classList.remove('on')); el.classList.add('on');
  learn(el.dataset.f, 0);
  $('#popl').innerHTML = `<div class="pop" role="dialog" aria-label="Glosa">${v.pic ? `<span class="pic">${pic(v.pic)}</span>` : `<span class="pic" style="display:grid">${esc(M(v.gr)[0])}</span>`}
    <div><b class="pl">${esc(M(v.gr))}</b><span class="def">${esc(M(v.def))}</span><div class="es" id="pes">${S.aux ? esc(v.es) : '<button class="tog" id="pesb" style="min-height:32px;padding:2px 10px">Ver en español</button>'}</div>${v.rad ? `<div class="rad">Español: ${esc(v.rad)}</div>` : ''}${v.nt ? `<div class="nt">${v.nt.toLocaleString('es-CO')} veces en el Nuevo Testamento</div>` : ''}</div>
    <div style="display:grid;gap:6px">${playBtn(`data-word="${esc(el.dataset.f)}"`)}<button class="ib" id="popx" aria-label="Cerrar glosa" style="width:40px;height:40px">${ICON.close}</button></div></div>`;
  A.play([[el.dataset.f, 'N']], $('#popl [data-word]'));
};

/* ---------- Eventos ---------- */
document.addEventListener('pointerdown', () => A.ac(), {once: true});
document.addEventListener('click', e => {
  const b = e.target.closest('button, .w');
  if (!b) return;
  if (b.classList.contains('w')) return b.dataset.ri !== undefined ? parsePop(+b.dataset.ri, +b.dataset.vi, +b.dataset.ti) : showPop(b);
  const id = b.id, d = b.dataset;
  if (d.go) return start(d.go);
  if (d.tab) return home(d.tab);
  if (d.cap) return abreCap(d.cap);
  if (d.ir) { const [k, n] = d.ir.split('|'); return start(k, +n); }
  if (d.cine) return cine(+d.cine);
  if (id === 'sigue') return reanudar();
  if (id === 'tema') { S.tema = document.documentElement.dataset.tema === 'noche' ? 'dia' : 'noche'; tema(); save(); return bar(); }
  if (id === 'enigma') return enigma();
  if (id === 'relam') return relampago();
  if (id === 'duelo') return duelo();
  if (id === 'dicta') return start('dicta'); if (id === 'prueba') return start('prueba');
  if (id === 'rumbo') return rumbo();
  if (id === 'sicilo') return sicilo();
  if (d.pred !== undefined) { S.pred[CH().n] = cur.o[+d.pred]; save(); return next(); }
  if (d.tec) { const h = $('#hoja'); if (answered) return; h.value = d.tec === '<' ? h.value.slice(0, -1) : h.value + d.tec; const ck = $('#check'); if (ck) ck.disabled = !h.value.trim(); return; }
  if (id === 'gear') return settings();
  if (id === 'srs') return start('srs');
  if (id === 'agon') return start('agon');
  if (d.gram) return gramPage(d.gram);
  if (d.addl) { srsUpdate(d.addl, false); S.srs[d.addl].d = today(); save(); b.textContent = 'Añadida a tu Λεξιλόγιον'; b.disabled = true; return; }
  if (id === 'rall') { const r = LESSONS[S.lesson].reading; return A.play(r.v.map((v, vi) => [rText(v), 'N', $('#v' + vi)]), b); }
  if (d.rv !== undefined) { const v = LESSONS[S.lesson].reading.v[+d.rv]; return A.play([[rText(v), 'N', $('#v' + d.rv)]], b); }
  if (id === 'inst') return install();
  if (id === 'quit' || id === 'home') return home();
  if (id === 'next' && cur.agon && answered) { if (S.i + 1 >= S.queue.length) return finish(); return next(); }
  if (id === 'next' && cur.t === 'talk' && !answered && cur.turns[talk.k]) { const u = cur.turns[talk.k]; talk.log.push([u.w || 'P', u.c, u.es], ['Y', u.o[0], '']); talk.k++; if (cur.turns[talk.k]) return drawTalk(); return next(); }
  if (id === 'next') { if (cur.t === 'talk' && cur.turns[talk.k]) { answered = false; picked = null; $('#foot').className = ''; drawTalk(); return; } if (cur.t === 'pics' && answered && cur.j + 1 < cur.items.length) { cur.j++; return render(); } return next(); }
  if (id === 'check') return check();
  if (id === 'aux' || id === 'aux2') { S.aux = !S.aux; save(); return (VIEWS[cur.t])(); }
  if (id === 'tlb') { S.tl = !S.tl; save(); return (VIEWS[cur.t])(); }
  if (id === 'popx') { $('#popl').innerHTML = ''; document.querySelectorAll('.w.on').forEach(x => x.classList.remove('on')); return; }
  if (id === 'pesb') { $('#pes').textContent = VOCAB[document.querySelector('.w.on')?.dataset.k]?.es || ''; return; }
  if (id === 'all') return A.play(CH().story.map((l, k) => [l.gr, l.w, $('#l' + k)]), b);
  if (id === 'rec') return record();
  if (id === 'mine') { A.stop(); A.el.src = myUrl; A.el.play().catch(() => {}); return; }
  if (d.abc !== undefined) {
    const l = LETTERS[+d.abc]; document.querySelectorAll('[data-abc]').forEach(x => x.classList.toggle('on', x === b));
    $('#abcinfo').innerHTML = `<b class="gr">${l[0]} ${l[1]} · ${esc(M(l[2]))}</b> (${l[3]}) · se transcribe <b>${l[4]}</b><br>Erasmiana: ${l[5]} · Koiné: ${l[6]}${l[7] ? `<br>★ ${esc(l[7])}` : ''}${l[8] ? `<br><span style="color:var(--coral);font-weight:800">Cuidado: ${esc(l[8])}.</span>` : ''}`;
    return A.play([[l[2], 'N']]);
  }
  if (d.acro !== undefined) { const a = ACRO[+d.acro]; b.style.borderColor = 'var(--gold)'; return A.play([[a[1], 'N']]); }
  if (d.line !== undefined) { const l = CH().story[+d.line]; return A.play([[l.gr, l.w, $('#l' + d.line)]], b); }
  if (d.say) { const map = {o: [cur.oir || cur.say, cur.who || 'N'], q: [cur.q, 'P'], big: [cur.say, 'N'], s: [(CH().sents[cur.sent] || Object.values(CH().sents)[0]).gr, 'N'], acro: [ACRO.map(a => a[1]).join(' '), 'N'], c: [cur.turns?.[talk?.k]?.c, cur.turns?.[talk?.k]?.w || 'P'], y: [$('#recbox')?.dataset.text, 'Y'], w: [VOCAB[cur.items?.[cur.j]?.[0]]?.gr.split(',')[0], 'N']}[d.say]; return map && map[0] && A.play([map], b.classList.contains('play') ? b : null, d.len); }
  if (d.word) return A.play([[d.word, 'N']], b);
  if (answered) return;
  if (d.o !== undefined) {
    picked = +d.o;
    document.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('sel', x === b));
    if (cur.t === 'cloze') $('#gap').textContent = M(cur.o[picked]);
    return enable();
  }
  if (d.b !== undefined) {
    if (b.parentElement.id === 'ans') { built.splice([...b.parentElement.children].indexOf(b), 1); b.remove(); document.querySelector(`.chips [data-b="${d.b}"]`).classList.remove('used'); }
    else { built.push(d.w); b.classList.add('used'); const c = b.cloneNode(true); c.classList.remove('used'); $('#ans').appendChild(c); }
    const ck = $('#check'); if (ck) ck.disabled = !built.length; return;
  }
  if (d.l !== undefined) { document.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('sel', x === b)); pairSel = d.l; return; }
  if (d.r !== undefined && pairSel) {
    const good = cur.pairs.find(p => p[0] === pairSel)[1] === d.r;
    const lb = document.querySelector(`[data-l="${CSS.escape(pairSel)}"]`);
    if (good) { [lb, b].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); }); pairDone++; tone(true); learn(pairSel + ' ' + d.r); S.obol += 5; $('#obol').innerHTML = ICON.coin + S.obol; }
    else { b.classList.add('bad'); tone(false); setTimeout(() => b.classList.remove('bad'), 400); }
    pairSel = null;
    if (pairDone === cur.pairs.length) { answered = true; sparks(); $('#foot').className = 'ok'; $('#foot').innerHTML = `<div class="fb"><span class="nc happy">${ichthys()}</span><div><h3 class="gr">Ἄριστα!</h3><p class="gr">${esc(M(cur.done))}</p></div></div><button class="btn wide" id="next">Seguir</button>`; }
  }
});
const TEC = {q:'',w:'ς',e:'ε',r:'ρ',t:'τ',y:'υ',u:'θ',i:'ι',o:'ο',p:'π',a:'α',s:'σ',d:'δ',f:'φ',g:'γ',h:'η',j:'ξ',k:'κ',l:'λ',z:'ζ',x:'χ',c:'ψ',v:'ω',b:'β',n:'ν',m:'μ'};
document.addEventListener('input', e => { if (e.target.id === 'hoja') { e.target.value = [...e.target.value.toLowerCase()].map(c => TEC[c] ?? c).join(''); const ck = $('#check'); if (ck) ck.disabled = !e.target.value.trim(); } if (e.target.id === 'note2') { S.notes[claveNota()] = e.target.value; save(); } });
document.addEventListener('change', e => { const c = e.target.closest('[data-c]'); if (c) { (S.cando[S.lesson] = S.cando[S.lesson] || {})[c.dataset.c] = c.checked; save(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const s = document.querySelector('.sheet'); if (s) s.remove(); else if ($('#popl').innerHTML) $('#popl').innerHTML = ''; } if (S.view === 'lesson' && !e.target.closest?.('textarea,.sheet,dialog,button,.w')) { if (e.key === 'Enter') { const n = $('#next') || $('#check'); if (n && !n.disabled) { e.preventDefault(); n.click(); } } else if (/^[1-4]$/.test(e.key) && e.target.id !== 'hoja') { const o = document.querySelectorAll('.opt[data-o], .tile[data-o]')[e.key - 1]; if (o) o.click(); } } if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('w')) { e.preventDefault(); e.target.click(); } });

const boot = () => home();
window.ARJE_APP = {re: () => render(), start, armar, cine, unlocked, has: (t, w) => A.has(t, w), cur: () => cur, home, S: () => S, LESSONS, CHAPTERS, READINGS, esc, rank, save, nivel: () => RANKS.findIndex(x => x[0] === rank()[0]) + 1};
boot();
if ('serviceWorker' in navigator && PWA) navigator.serviceWorker.register('sw.js').catch(() => {});
}
