/* Lucerna · motor de la app. Adaptado del motor de Arjé (griego), hermano de este curso.
   Contenido: data.js (personajes, dibujos, capítulo I), capitula/*.js (capítulos II-XLVIII), lectiones.js (textos auténticos
   del Latin Dependency Treebank), lexicon.js (glosas y frecuencias), grammatica.js, rutae.js, probationes.js. */
{
const D = window.LUCERNA, AMAP = window.LUCERNA_AUDIO || {};
D.finish();
const {PEOPLE, VOCAB, FORMS, PARSE, CHAPTERS, PICS} = D;
const LECT = D.LECTIONES || [], LEMMAS = D.LEMMAS || [], LEX = D.LEX || {}, GRAM = D.GRAM || [], PROB = D.PROBATIONES || [], RUTAE = D.RUTAE || {};
const CORPUS = D.CORPUS || 1;
const plain = window.LMORPH.plain;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STEPS = [['Lege','lee y escucha'],['Intellege','comprende'],['Invenī','descubre'],['Exercē','practica'],['Loquere','habla'],['Repete','repasa'],['Cōgitā','reflexiona']];
/* Cursus honōrum: [cargo, español, cuándo, ficha histórica] */
const RANKS = [
  ['discipulus','estudiante','al empezar','En Roma no había cargos para estudiantes: el discipulus aprendía con un magister o un paedagōgus.'],
  ['quaestor','cuestor','capítulo VI','El primer escalón del cursus honōrum: administraba el tesoro. Desde Sila hacía falta tener 30 años.'],
  ['aedīlis','edil','Gradus I (cap. XII)','Cuidaba calles, mercados, templos y juegos públicos. De aedēs, «edificio»: de ahí «edil» y «edificio».'],
  ['praetor','pretor','Gradus II (cap. XXIV)','Administraba justicia. Su edicto anual fue una de las grandes fuentes del derecho romano.'],
  ['cōnsul','cónsul','Gradus III (cap. XXXVI)','Dos cónsules gobernaban un año y daban nombre al año: «en el consulado de…».'],
  ['cēnsor','censor','Gradus IV y las 12 probātiōnēs','Hacía el censo de ciudadanos y vigilaba las costumbres (cūra mōrum). De ahí «censo» y «censura».']];
const GRADUS = {
  1: ['Gradus I · Fundāmenta', 'La casa', 'Desde cero en Emerita Augusta: los casos, la 1.ª y 2.ª declinación, el presente de las cuatro conjugaciones, el imperativo, los pronombres y los números.'],
  2: ['Gradus II · Urbs', 'La ciudad', 'Termas, anfiteatro y un viaje a Roma: la 3.ª, 4.ª y 5.ª declinación, todos los tiempos del indicativo, la voz pasiva, el relativo, la comparación y los participios. Cierra con las fábulas de Fedro.'],
  3: ['Gradus III · Prōvincia', 'El imperio', 'Adriano en Hispania y cartas desde la frontera: el subjuntivo, ut, nē y cum, el estilo indirecto, el ablativo absoluto, deponentes, gerundio y gerundivo. Cierra con César y la Vulgata.'],
  4: ['Gradus IV · Auctōrēs', 'Los autores', 'Textos originales, sin adaptar: Cicerón, Catulo, Ovidio, Virgilio, Horacio, Séneca, Salustio, Augusto, Tácito, Agustín, el Evangelio de Juan y el derecho de Justiniano. Métrica (hexámetro, dístico, endecasílabo, asclepiadeo) y figuras retóricas.']};
const LESSONS = {};
CHAPTERS.sort((a, b) => a.n - b.n).forEach(ch => LESSONS[ch.key] = {title: ch.title, es: ch.es, ch, list: ch.lesson});
PROB.forEach(p => LESSONS[p.key] = {title: p.title, es: p.es, prob: p, list: p.lesson});
const ADD = D.ADDITAE || [];  // lecturas añadidas (opcionales): se comportan como capítulos de lectura, fuera de los 48
ADD.forEach(a => LESSONS[a.key] = {title: a.title, es: a.es, ch: a, list: []});
const CH = () => LESSONS[S.lesson]?.ch || LESSONS[S.lesson]?.prob || CHAPTERS[0];
const roman = n => { const R = [[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]; let s = ''; for (const [v, r] of R) while (n >= v) { s += r; n -= v; } return s; };
const MOSAIC_G = g => [...new Set(CHAPTERS.filter(c => c.grade === g).flatMap(c => c.mosaic || []))].filter(k => VOCAB[k]);

/* ---------- Dibujos ---------- */
const noctua = (cls='') => `<svg class="nc ${cls}" viewBox="0 0 100 100" aria-hidden="true"><g class="bd"><ellipse cx="50" cy="94" rx="26" ry="4" fill="#0003"/><path d="M28 52 C 26 30, 38 18, 50 18 C 62 18, 74 30, 72 52 C 74 76, 64 90, 50 90 C 36 90, 26 76, 28 52Z" fill="#8a5a36"/><path d="M36 60 C 38 80, 62 80, 64 60 C 62 72, 38 72, 36 60Z" fill="#e8d2ae"/><g fill="#6d4426"><circle cx="42" cy="66" r="2"/><circle cx="50" cy="70" r="2"/><circle cx="58" cy="66" r="2"/><circle cx="46" cy="76" r="2"/><circle cx="54" cy="76" r="2"/></g><path d="M28 56 C 18 64, 22 80, 34 84 C 30 74, 30 64, 28 56Z" fill="#6d4426"/><path d="M72 56 C 82 64, 78 80, 66 84 C 70 74, 70 64, 72 56Z" fill="#6d4426"/><path d="M33 34 C 38 26, 46 28, 49 36 M67 34 C 62 26, 54 28, 51 36" stroke="#f4ead7" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="40" cy="44" r="11" fill="#fff6d8"/><circle cx="60" cy="44" r="11" fill="#fff6d8"/><circle cx="40" cy="44" r="7" fill="#f2b632"/><circle cx="60" cy="44" r="7" fill="#f2b632"/><circle cx="40" cy="44" r="3.6" fill="#1b120c"/><circle cx="60" cy="44" r="3.6" fill="#1b120c"/><circle cx="41.5" cy="42.5" r="1.2" fill="#fff"/><circle cx="61.5" cy="42.5" r="1.2" fill="#fff"/><g class="lid" fill="#8a5a36"><circle cx="40" cy="44" r="11.5"/><circle cx="60" cy="44" r="11.5"/></g><path d="M47 50 L50 58 L53 50Z" fill="#e0a12a"/><path d="M42 90 v4 M46 90 v4 M54 90 v4 M58 90 v4" stroke="#e0a12a" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
const lampSvg = lvl => `<svg class="lamp" viewBox="0 0 120 100" aria-hidden="true"><circle class="glow" cx="86" cy="30" r="${16+lvl*22}" fill="#f2b632" opacity="${.15+lvl*.35}"/><ellipse cx="58" cy="88" rx="44" ry="6" fill="#0003"/><path d="M14 66 C 14 50, 40 46, 60 48 C 76 50, 84 52, 92 50 C 100 48, 104 54, 100 60 C 96 66, 84 70, 72 74 C 56 80, 20 82, 14 66Z" fill="#c2693a"/><path d="M14 66 C 20 80, 56 80, 72 74 C 84 70, 96 66, 100 60 C 92 70, 60 84, 14 66Z" fill="#8f4422"/><ellipse cx="44" cy="56" rx="20" ry="7" fill="#a5532c"/><circle cx="44" cy="56" r="3" fill="#5a2a12"/><path d="M14 62 C 2 58, 2 44, 12 42 C 8 50, 10 56, 18 58" stroke="#c2693a" stroke-width="5" fill="none"/><path class="flame" d="M96 50 C 86 40, 92 26, 96 14 C 100 26, 110 38, 96 50Z" fill="#f7a524"/><path class="flame" d="M96 48 C 92 42, 94 34, 96 28 C 99 34, 102 42, 96 48Z" fill="#fff2b0"/></svg>`;
const pic = k => `<svg viewBox="0 0 120 90" aria-hidden="true">${PICS[k] || PICS.urbs || ''}</svg>`;
const ICON = {
  play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
  gear:'<svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.4 4.6l2-1.5-2-3.5-2.4.9a7.6 7.6 0 0 0-1.6-.9L16 5.5h-4l-.4 2.6c-.6.2-1.1.5-1.6.9l-2.4-.9-2 3.5 2 1.5a7.4 7.4 0 0 0 0 1.8l-2 1.5 2 3.5 2.4-.9c.5.4 1 .7 1.6.9l.4 2.6h4l.4-2.6c.6-.2 1.1-.5 1.6-.9l2.4.9 2-3.5-2-1.5c.1-.6.1-1.2 0-1.8z" fill="currentColor"/></svg>',
  close:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  oil:'<svg viewBox="0 0 24 24"><path d="M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z" fill="#f2b632"/><path d="M9 15a3 3 0 0 0 3 3" stroke="#b9831a" stroke-width="2" fill="none"/></svg>',
  flame:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#e0662c"/><path d="M12 12c2 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#f7c948"/></svg>',
  mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke="currentColor" stroke-width="2" fill="none"/></svg>'
};
const playBtn = (attrs, big) => `<button class="play ${big?'big':''}" ${attrs} aria-label="Escuchar">${ICON.play}</button>`;

/* ---------- Estado (solo en este dispositivo: Lucerna no envía datos a ningún servidor) ---------- */
const KEY = 'lucerna-v2';
const PWA = /github\.io$|localhost$/.test(location.hostname);
const STANDALONE = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
const st0 = {view:'home', lesson:'c1', i:0, queue:null, oleum:40, days:1, mastery:{}, done:{}, mode:'r', mac:true, rate:1, sfx:true, aux:false, maxStep:{}, cando:{}, srs:{}, notes:{}, free:false, best:0, last:0, cert:null, prob:{}, team:null};
let S;
const fresh = () => JSON.parse(JSON.stringify(st0));
try {
  S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}'));
  // Migración del prototipo de un solo capítulo
  const old = JSON.parse(localStorage.getItem('lucerna-c1') || 'null');
  if (old && !localStorage.getItem(KEY)) { S.oleum = old.oleum || S.oleum; S.mastery = old.mastery || {}; if (old.done) S.done.c1 = true; S.mode = old.mode || 'r'; }
} catch(e) { S = fresh(); }
const save = () => { try { const {oleum, days, mastery, done, mode, mac, rate, sfx, maxStep, cando, srs, notes, free, best, last, prob} = S; localStorage.setItem(KEY, JSON.stringify({oleum, days, mastery, done, mode, mac, rate, sfx, maxStep, cando, srs, notes, free, best, last, prob})); } catch(e) {} };
window.claude?.hot?.snapshot?.(() => S);
let cur = {}, picked = null, built = [], answered = false, pairSel = null, pairDone = 0, talk = null;
const M = s => S.mac ? s : String(s).normalize('NFD').replace(/̄/g, '').normalize('NFC');
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const LAT = /[āēīōūȳĀĒĪŌŪ]|\b(est|sunt|et|in|nōn|non|quis|ubi|cūr|quid|estne)\b/i;

/* ---------- Análisis morfológico de los textos auténticos (etiquetas del Latin Dependency Treebank) ---------- */
const POS = {n:'sustantivo', v:'verbo', t:'participio', a:'adjetivo', d:'adverbio', c:'conjunción', r:'preposición', p:'pronombre', m:'numeral', i:'interjección', e:'exclamación', g:'partícula', u:'puntuación', '-':''};
const PERS = {1:'1.ª persona', 2:'2.ª persona', 3:'3.ª persona'};
const NUM = {s:'singular', p:'plural'};
const TENSE = {p:'presente', i:'pretérito imperfecto', r:'pretérito perfecto', l:'pretérito pluscuamperfecto', t:'futuro perfecto', f:'futuro'};
const MOOD = {i:'indicativo', s:'subjuntivo', n:'infinitivo', m:'imperativo', p:'participio', d:'gerundio', g:'gerundivo', u:'supino'};
const VOICE = {a:'activa', p:'pasiva', d:'deponente'};
const GEN = {m:'masculino', f:'femenino', n:'neutro'};
const CASE = {n:'nominativo', g:'genitivo', d:'dativo', a:'acusativo', b:'ablativo', v:'vocativo', l:'locativo'};
const DEG = {c:'comparativo', s:'superlativo'};
const parseL = tag => {
  const t = (tag || '---------').padEnd(9, '-').split(''), out = [];
  if (t[0] === 'v' || t[0] === 't') {
    if (t[3] !== '-') out.push(TENSE[t[3]]);
    if (t[4] !== '-') out.push(MOOD[t[4]]);
    if (t[5] !== '-') out.push('voz ' + VOICE[t[5]]);
    if (t[1] !== '-') out.push(PERS[t[1]] + ' del ' + NUM[t[2]]);
    else { if (t[7] !== '-') out.push(CASE[t[7]]); if (t[2] !== '-') out.push(NUM[t[2]]); if (t[6] !== '-') out.push(GEN[t[6]]); }
  } else {
    if (t[7] !== '-') out.push(CASE[t[7]]);
    if (t[2] !== '-') out.push(NUM[t[2]]);
    if (t[6] !== '-') out.push(GEN[t[6]]);
    if (t[8] !== '-') out.push(DEG[t[8]]);
  }
  return [POS[t[0]] || '', out.filter(Boolean).join(', ')];
};
const parseDistract = tag => {
  const t = tag.padEnd(9, '-').split(''), outs = new Set();
  const alt = (i, opts) => { for (const o of shuffle(opts)) if (o !== t[i]) { const q = t.slice(); q[i] = o; outs.add(q.join('')); if (outs.size >= 3) return; } };
  if (t[0] === 'v') { alt(3, ['p','i','f','r','l']); if (t[1] !== '-') alt(2, ['s','p']); alt(4, t[4] === 'i' ? ['i','s'] : ['i','s']); if (t[1] !== '-') alt(1, ['1','2','3']); alt(5, ['a','p']); }
  else if (t[7] !== '-') { alt(7, ['n','g','d','a','b']); alt(2, ['s','p']); alt(7, ['n','g','d','a','b']); }
  return [...outs].filter(c => c !== tag && parseL(c)[1] !== parseL(tag)[1]).slice(0, 2);
};
const lemmaLabel = l => (l || '').replace(/\d+$/, '');
const vocabByLemma = {};
Object.entries(VOCAB).forEach(([k, v]) => { const l = v.lem || plain(v.la.split(/[ ,]/)[0]); if (!vocabByLemma[l]) vocabByLemma[l] = k; });
const lemmaGloss = l => (LEX[l] || LEX[plain(l)] || [''])[0] || (vocabByLemma[plain(l)] ? VOCAB[vocabByLemma[plain(l)]].es : '');
const lemmaFreq = l => (LEX[l] || LEX[plain(l)] || [0, 0])[1] || 0;

/* Texto auténtico con palabras tocables */
const rWords = (v, ri, vi) => v.t.map(([f], k) => /^[\p{P}]+$/u.test(f) ? esc(f) : `<span class="w" data-ri="${ri}" data-vi="${vi}" data-ti="${k}" role="button" tabindex="0">${esc(M(f))}</span>`).join(' ').replace(/ ([,.;:?!)\]»])/g, '$1').replace(/([(«\[]) /g, '$1');
const rText = v => v.t.map(x => x[0]).join(' ').replace(/ ([,.;:?!)\]»])/g, '$1').replace(/([(«\[]) /g, '$1');
const distract = (pool, right, n) => pick([...new Set(pool.filter(x => x && x !== right))], n);
const readingList = (r, ch) => {
  const toks = r.v.flatMap((v, vi) => v.t.map((t, ti) => ({f: t[0], l: LEMMAS[t[1]], c: t[2] || '', vi, ti}))).filter(t => /\p{L}/u.test(t.f));
  const content = toks.filter(t => /^[nvat]/.test(t.c) && lemmaGloss(t.l));
  const glossPool = Object.values(LEX).map(x => x[0]).filter(Boolean);
  const items = [{t:'reading', step:0, note:['Lectura auténtica', r.intro]}];
  const seen = new Set(), vocab = [];
  for (const t of shuffle(content)) { if (seen.has(t.l) || lemmaFreq(t.l) > 400) continue; seen.add(t.l); vocab.push(t); if (vocab.length >= 3) break; }
  vocab.forEach(t => { const g = lemmaGloss(t.l), o = shuffle([g, ...distract(glossPool, g, 2)]);
    items.push({t:'mc', step:1, big:t.f, say:t.f, kick:'Intellege · verbum', q:`¿Qué significa ${lemmaLabel(t.l)}, el lema de «${t.f}»?`, o, a:o.indexOf(g), ex:`${lemmaLabel(t.l)}: ${g}.`, lexl:t.l, note:['Vocabulario en contexto','La palabra se aprende mejor dentro del texto que en una lista.']}); });
  const verbs = shuffle(toks.filter(t => t.c[0] === 'v' && t.c[1] !== '-')).slice(0, 3), nouns = shuffle(toks.filter(t => /^[na]/.test(t.c) && t.c[7] !== '-')).slice(0, 2);
  [...verbs, ...nouns].forEach(t => { const ds = parseDistract(t.c); if (ds.length < 2) return;
    const right = parseL(t.c)[1], o = shuffle([right, ...ds.map(d => parseL(d)[1])]);
    items.push({t:'mc', step:3, big:t.f, say:t.f, kick:'Exercē · analysis', q:`Analiza «${t.f}» (de ${lemmaLabel(t.l)}).`, o, a:o.indexOf(right), ex:`${t.f}: ${parseL(t.c).join(' · ')}.`, note:['Análisis morfológico','Identificar caso, número, tiempo y modo es la destreza central del lector de latín. Toca la palabra en la lectura si dudas.']}); });
  const short = r.v.filter(v => v.t.filter(x => /\p{L}/u.test(x[0])).length >= 3 && v.t.length <= 10);
  if (short.length) { const v = pick(short, 1)[0], words = v.t.map(x => x[0]).filter(x => /\p{L}/u.test(x));
    items.push({t:'build', step:3, kick:'Exercē · ōrdō verbōrum', q:`Ordena el texto: «${v.es}»`, words, ans:words, ex:`${r.ref.split(' ')[0]} ${v.r}: ${rText(v)}`, note:['Orden de palabras','Reconstruir el texto obliga a reconocer la sintaxis: qué palabras concuerdan entre sí y qué preposición rige cada caso.']}); }
  if (r.v.length >= 3) { const vs = pick(r.v, 3), v = vs[0], o = shuffle(vs.map(x => x.es));
    items.push({t:'mc', step:1, kick:'Intellege · interpretātiō', q:rText(v), o, a:o.indexOf(v.es), ex:`${v.r}: ${v.es}`, isLat:1, note:['Comprensión global','Elegir la traducción correcta exige entender toda la frase, no palabra por palabra.']}); }
  items.push({t:'focus', step:2, note:['Invenī','Fenómenos de esta lectura que conviene mirar de cerca: sintaxis, métrica, retórica.']});
  (ch?.extra || []).forEach(x => items.push(Object.assign({}, x)));
  // Loquere: recitar en voz alta un verso o una frase de la lectura, con el modelo y la grabación propia
  const wc = v => v.t.filter(x => /\p{L}/u.test(x[0])).length;
  const rv = (ch && ch.recite != null ? r.v[ch.recite] : null) || r.v.filter(v => wc(v) >= 5 && wc(v) <= 22).sort((a, b) => wc(a) - wc(b))[0] || r.v[0];
  const tail = [{t:'recite', step:4, kick:'Loquere · recitā', say:rText(rv), es:rv.es, ref:`${r.ref.split(' ')[0]} ${rv.r}`, note:['Leer en voz alta','Los romanos leían en voz alta: así se oye el ritmo, la cantidad de las vocales y el orden de las palabras. Escucha el modelo, grábate y compárate.']}];
  // Repete: el vocabulario de este capítulo y palabras de capítulos anteriores
  const brev = es => String(es).split(/[;(]/)[0].trim();
  const own = Object.values(ch?.vocab || {}).filter(v => !v.nolex && v.es), seenEs = new Set();
  const pv = shuffle(own).filter(v => { const k = brev(v.es); if (seenEs.has(k)) return false; seenEs.add(k); return true; }).slice(0, 5);
  if (pv.length >= 3) tail.push({t:'pairs', step:5, kick:'Repete · verba', pairs:pv.map(v => [v.la.split(',')[0], brev(v.es)]), ex:'Las palabras de esta lectura pasan a tu Lexicon para repasarlas en los próximos días.', note:['Repaso','Unir palabra y significado justo después de leer fija el vocabulario nuevo.']});
  const prev = CHAPTERS.filter(c => ch && c.n < ch.n).flatMap(c => Object.values(c.vocab || {}).filter(v => !v.nolex && v.es));
  const prevPool = [...new Set(prev.map(v => brev(v.es)))];
  pick(prev, 2).forEach(v => { const g = brev(v.es), o = shuffle([g, ...distract(prevPool, g, 2)]), head = v.la.split(/\s+\(/)[0];
    tail.push({t:'mc', step:5, big:head, say:head.split(',')[0], kick:'Repete · verba priōra', q:'¿Qué significa? (de un capítulo anterior)', o, a:o.indexOf(g), ex:`${head}: ${v.es}.`, note:['Repaso espaciado','Las palabras de capítulos anteriores vuelven para que no se olviden (Cepeda et al., 2006).']}); });
  if (ch && ch.sents && Object.keys(ch.sents).length) tail.push({t:'sent', step:6, sent:Object.keys(ch.sents)[0], note:['Sententia antīqua','Una frase célebre del mismo autor u obra, para pensar y discutir.']});
  tail.forEach(x => { x.keep = 1; });
  items.push(...tail);
  items.push({t:'ask', step:6, note:['Cōgitā','La pregunta final une la lengua con la filosofía, la teología o el derecho. Escribe: lo que se escribe se piensa mejor.']});
  items.push({t:'cando', step:6, note:['Cōgitā · ya puedo…','La autoevaluación honesta guía el repaso.'], cando:[`Ya leo ${r.ref} en latín con ayuda del análisis.`, ...r.focus.map(f => `Ya reconozco: ${f[0]}.`)]});
  const head = items[0], end = items.slice(-2), mid = items.slice(1, -2);
  const fixed = mid.filter(x => x.t === 'focus'), rest = shuffle(mid.filter(x => x.t !== 'focus' && !x.keep)), late = mid.filter(x => x.keep);
  return [head, ...fixed, ...rest, ...late, ...end];
};

/* ---------- Lexicon: repaso espaciado (cajas de Leitner) ---------- */
const BOX = [0, 1, 2, 4, 8, 16, 32];
const srsDue = () => Object.entries(S.srs).filter(([l, x]) => x.d <= today()).map(([l]) => l);
const srsKnown = () => Object.entries(S.srs).filter(([l, x]) => x.b >= 1).map(([l]) => l);
const coverage = () => { const n = srsKnown().reduce((s, l) => s + lemmaFreq(l), 0); return Math.min(100, n / CORPUS * 100); };
const lemmaOfKey = k => VOCAB[k] ? (VOCAB[k].lem || plain(VOCAB[k].la.split(/[ ,]/)[0])) : k;
const newWords = () => { // primero el vocabulario de los capítulos ya hechos y sus verba frequentiōra (verba.js), luego los lemas más frecuentes del corpus
  const fromCh = CHAPTERS.filter(c => S.done[c.key]).flatMap(c => [...Object.keys(c.vocab || {}).filter(k => !VOCAB[k].nolex).map(lemmaOfKey), ...((D.VERBA || {})[c.key] || [])]);
  return [...new Set([...fromCh, ...(D.TOP || [])])].filter(l => !S.srs[l] && lemmaGloss(l));
};
const srsList = () => {
  const due = shuffle(srsDue()).slice(0, 8), fr = newWords().slice(0, Math.max(3, 10 - due.length));
  const glossPool = [...new Set([...due, ...fr, ...(D.TOP || []).slice(0, 300)].map(lemmaGloss).filter(Boolean))];
  return [...due, ...fr].map(l => { const g = lemmaGloss(l), o = shuffle([g, ...distract(glossPool, g, 3)]);
    const k = vocabByLemma[plain(l)], head = k ? VOCAB[k].la.split(/\s+\(/)[0] : lemmaLabel(l);
    return {t:'mc', step:5, big:head, say:head.split(',')[0], kick:'Repete · lexicon', q:S.srs[l] ? '¿Qué significa?' : '¿Qué significa? (palabra nueva)', o, a:o.indexOf(g), srs:l, ex:`${head}: ${g}.${lemmaFreq(l) ? ` Aparece ${lemmaFreq(l).toLocaleString('es-CO')} veces en el corpus de autores clásicos.` : ''}`, note:['Repaso espaciado','Cada acierto aleja la próxima revisión (1, 2, 4, 8, 16, 32 días); cada error la trae de vuelta. Es el método de Leitner, apoyado por la investigación sobre el efecto de espaciamiento (Cepeda et al., 2006).']}; });
};
const srsUpdate = (l, ok) => { const x = S.srs[l] || {b: 0, d: 0}; x.b = ok ? Math.min(BOX.length - 1, x.b + 1) : 0; x.d = today() + BOX[x.b]; S.srs[l] = x; };

/* ---------- Certāmen: análisis de formas contrarreloj (solo o por equipos) ---------- */
const CERT_SECS = 90;
const certPool = () => {
  const done = CHAPTERS.filter(c => S.done[c.key] || S.free);
  const items = [];
  // formas de los episodios ya leídos, analizadas con el motor morfológico
  done.forEach(c => (c.story || []).forEach(l => l.la.split(/\s+/).forEach(w => {
    const f = w.replace(/[^\p{L}\p{M}]/gu, ''), p = plain(f), k = FORMS[p], an = PARSE[p];
    if (!k || !an || an.length !== 1 || /invariable|adverbio/.test(an[0]) || f.length < 3) return;
    const all = Object.entries(PARSE).filter(([q, a]) => FORMS[q] === k && a.length === 1 && a[0] !== an[0]).map(([q, a]) => a[0]);
    const ds = distract(all, an[0], 2); if (ds.length < 2) return;
    const o = shuffle([an[0], ...ds]);
    items.push({t:'mc', step:3, big:f, kick:'Certāmen · analysis', q:`${VOCAB[k].la.split(/\s+\(/)[0]} · ${c.title.split('·')[0].trim()}`, o, a:o.indexOf(an[0]), cert:1, ex:`${f}: ${an[0]} de ${VOCAB[k].la.split(',')[0]}.`, note:['Certāmen','Noventa segundos. Cada acierto vale 5 gotas de oleum. Tu mejor marca queda guardada.']});
  })));
  LECT.filter(r => done.some(c => c.lectio === r.id)).forEach(r => r.v.forEach(v => v.t.forEach(t => {
    if (!/^[vn]/.test(t[2] || '')) return; const ds = parseDistract(t[2]); if (ds.length < 2) return;
    const right = parseL(t[2])[1], o = shuffle([right, ...ds.map(d => parseL(d)[1])]);
    items.push({t:'mc', step:3, big:t[0], kick:'Certāmen · analysis', q:`${lemmaLabel(LEMMAS[t[1]])} · ${r.ref}`, o, a:o.indexOf(right), cert:1, ex:`${t[0]}: ${parseL(t[2]).join(' · ')}.`, note:['Certāmen','Noventa segundos. Cada acierto vale 5 gotas de oleum.']});
  })));
  const seen = new Set();
  return shuffle(items).filter(x => !seen.has(x.big) && seen.add(x.big));
};
let certTimer = null;
const certTick = () => {
  const left = Math.max(0, Math.ceil((S.cert.end - Date.now()) / 1000)), el = $('#cdt');
  if (el) el.textContent = left + ' s';
  if (!left) { clearInterval(certTimer); certTimer = null; finish(); }
};

/* ---------- Insignias (Tabulārium) ---------- */
const nDone = g => CHAPTERS.filter(c => (!g || c.grade === g) && S.done[c.key]).length;
const BADGES = [
  ['Prīma lūx', 'Terminaste el capítulo I', () => S.done.c1],
  ['Familia', 'Dominas el genitivo', () => S.done.c2],
  ['Domus', 'Dominas el acusativo', () => S.done.c3],
  ['Grammaticus', 'Conjugas el presente', () => S.done.c7],
  ['Aedīlis', 'Terminaste el Gradus I', () => nDone(1) >= 12],
  ['Viātor', 'Llegaste a Roma', () => S.done.c19],
  ['Fābulātor', 'Leíste a Fedro en el original', () => S.done.c24],
  ['Praetor', 'Terminaste el Gradus II', () => nDone(2) >= 12],
  ['Mīles', 'Leíste a César', () => S.done.c35],
  ['Cōnsul', 'Terminaste el Gradus III', () => nDone(3) >= 12],
  ['Ōrātor', 'Leíste a Cicerón', () => S.done.c37],
  ['Poēta', 'Escandiste un hexámetro', () => S.done.c40 || S.done.c41],
  ['Iūris prūdēns', 'Leíste a Justiniano', () => S.done.c48],
  ['Probātus', 'Aprobaste una probātiō', () => Object.values(S.prob).some(x => x >= 60)],
  ['Lexicographus', 'Dominas 100 palabras', () => srsKnown().length >= 100],
  ['Hebdomas', 'Siete días de estudio', () => S.days >= 7],
  ['Vēlōx', '10 aciertos en el Certāmen', () => (S.best || 0) >= 10],
  ['Cēnsor', 'Terminaste los 48 capítulos', () => nDone() >= 48]
];

/* Desbloqueo: capítulos en orden; cada probātiō tras su cuarto capítulo; todo abierto en modo docente */
const unlocked = key => {
  if (S.free || key === 'c1') return true;
  if (/^c\d+$/.test(key)) { const n = +key.slice(1); return !!S.done['c' + (n - 1)]; }
  if (/^p\d+$/.test(key)) { const n = +key.slice(1); return !!S.done['c' + (n * 4)]; }
  if (/^a\d+$/.test(key)) { const a = ADD.find(x => x.key === key); return !!(a && S.done['c' + a.after]); }
  return true;
};

/* ---------- Audio: MP3 generados (restituta / eclesiástica) ---------- */
const A = {el: new Audio(), seq: 0, ctx: null};
A.stop = () => { A.seq++; A.el.pause(); try { A.src && A.src.stop(); } catch(e) {} A.src = null; try { speechSynthesis.cancel(); } catch(e) {} document.querySelectorAll('.play.on,.lat.playing').forEach(b => b.classList.remove('on','playing')); };
const AP = AMAP.packs ? AMAP : {packs: [], m: {}};
A.buf = {};
A.ac = () => { try { A.ctx = A.ctx || new (window.AudioContext || window.webkitAudioContext)(); if (A.ctx.state === 'suspended') A.ctx.resume(); } catch(e) {} return A.ctx; };
A.load = pi => A.buf[pi] = A.buf[pi] || fetch('audio/' + AP.packs[pi]).then(r => r.arrayBuffer()).then(b => new Promise((ok, ko) => A.ac().decodeAudioData(b, ok, ko)));
A.src = null;
const akey = t => String(t).normalize('NFC').trim();
A.one = (text, who='N') => new Promise(async res => {
  const e = AP.m[S.mode + '|' + who + '|' + akey(text)] || AP.m[S.mode + '|N|' + akey(text)];
  if (!e) return speak(text, res);
  const [pi, t0, dur] = e, my = A.seq;
  try {
    const ctx = A.ac(), buf = await A.load(pi);
    if (my !== A.seq) return res();
    const src = ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = S.rate;
    src.connect(ctx.destination); src.onended = () => { if (A.src === src) A.src = null; res(); };
    A.src = src; src.start(0, Math.max(0, t0 - .03), dur + .12);
  } catch(err) {
    A.el.src = 'audio/' + AP.packs[pi]; A.el.playbackRate = S.rate;
    const stop = () => { A.el.pause(); res(); };
    A.el.onloadedmetadata = () => { A.el.currentTime = t0; A.el.play().then(() => setTimeout(stop, (dur + .1) * 1000 / S.rate)).catch(() => speak(text, res)); };
    A.el.onerror = () => speak(text, res);
  }
});
const speak = (text, res) => {
  try {
    const u = new SpeechSynthesisUtterance(plain(text).replace(/ae/g, S.mode === 'e' ? 'e' : 'ai'));
    const v = speechSynthesis.getVoices().find(v => /^it/i.test(v.lang));
    if (v) u.voice = v; u.lang = 'it-IT'; u.rate = .9 * S.rate;
    u.onend = u.onerror = () => res(); speechSynthesis.speak(u);
    setTimeout(res, 9000);
  } catch(e) { res(); }
};
A.play = async (items, btn) => {
  A.stop(); const my = A.seq;
  if (btn) btn.classList.add('on');
  for (const [text, who, el] of items) {
    if (my !== A.seq) return;
    el?.classList.add('playing');
    await A.one(text, who);
    el?.classList.remove('playing');
  }
  if (my === A.seq && btn) btn.classList.remove('on');
};
const tone = ok => {
  if (!S.sfx) return;
  try {
    A.ac(); if (!A.ctx) return;
    const t = A.ctx.currentTime, notes = ok ? [659, 880] : [220, 180];
    notes.forEach((f, i) => { const o = A.ctx.createOscillator(), g = A.ctx.createGain(); o.frequency.value = f; o.type = ok ? 'triangle' : 'sine'; g.gain.setValueAtTime(.0001, t + i*.11); g.gain.exponentialRampToValueAtTime(.18, t + i*.11 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i*.11 + .25); o.connect(g).connect(A.ctx.destination); o.start(t + i*.11); o.stop(t + i*.11 + .3); });
  } catch(e) {}
};

/* ---------- Texto latino con palabras tocables ---------- */
const words = s => String(s).split(/(\s+)/).map(t => {
  const m = t.match(/^([^\p{L}]*)([\p{L}\p{M}]+)(.*)$/u);
  if (!m) return esc(M(t));
  const [k] = window.LMORPH.find(FORMS, m[2]);
  return k ? `${esc(M(m[1]))}<span class="w" data-k="${k}" data-f="${esc(m[2])}" role="button" tabindex="0">${esc(M(m[2]))}</span>${esc(M(m[3]))}` : esc(M(t));
}).join('');
const la = s => `<span class="la">${esc(M(s))}</span>`;
const learn = (text, d=1) => {
  const seen = new Set();
  plain(String(text)).split(/[^a-z]+/).forEach(w => { const [k] = w ? window.LMORPH.find(FORMS, w) : [null]; if (k && !seen.has(k)) { seen.add(k); S.mastery[k] = Math.max(0, Math.min(3, (S.mastery[k] || 0) + d)); } });
};

/* ---------- Barra y panel ---------- */
const rank = () => {
  const allP = PROB.length && PROB.every(p => (S.prob[p.key] || 0) >= 60);
  return RANKS[nDone() >= 48 && allP ? 5 : S.done.c36 ? 4 : S.done.c24 ? 3 : S.done.c12 ? 2 : S.done.c6 ? 1 : 0];
};
const bar = () => {
  const inL = S.view === 'lesson';
  const pct = inL ? Math.round(100 * S.i / S.queue.length) : 0;
  $('#bar').innerHTML = inL
    ? `<button class="ib" id="quit" aria-label="Salir de la lección">${ICON.close}</button><div class="prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>${S.lesson === 'cert' ? `<span class="chip" id="cdt">${CERT_SECS} s</span>` : ''}<span class="chip" id="oil">${ICON.oil}${S.oleum}</span>`
    : `<span class="chip" title="Días seguidos (flamma)">${ICON.flame}${S.days}</span><span class="chip" id="oil" title="Oleum">${ICON.oil}${S.oleum}</span><span class="grow"></span><button class="ib" id="gear" aria-label="Ajustes">${ICON.gear}</button>`;
};
const side = () => {
  const it = S.view === 'lesson' ? S.queue[S.i] : null;
  const step = it ? it.step : -1;
  $('#cycle').innerHTML = STEPS.map(([l, d], k) => `<li class="${k === step ? 'on' : k < step ? 'done' : ''}"><b>${l}</b>${d}</li>`).join('');
  const n = it && it.note ? it.note : it && it.t === 'cando' ? ['Cōgitā · ya puedo…', 'La autoevaluación honesta guía el repaso: lo que no marques conviene repasarlo antes de seguir.'] : ['Cómo funciona', 'Lucerna aplica el método natural: primero se lee latín ilustrado y comprensible; la regla aparece después, cuando el texto ya la mostró. Cada acierto da oleum a la lámpara y cada palabra dominada coloca una tesela en el mosaico de su gradus.'];
  $('#note').innerHTML = `<h3>${esc(n[0])}</h3><p>${esc(n[1])}</p>`;
};

/* ---------- Inicio ---------- */
const capCard = (key) => {
  const L = LESSONS[key], ch = L.ch, now = S.done[key] ? 7 : (S.maxStep[key] ?? -1) + (S.maxStep[key] != null ? 0 : 1);
  return `<div class="cap g${ch.grade}"><small>${esc(ch.small)}</small><h3>${esc(M(ch.title))}</h3><p>${esc(ch.desc)}</p>
    <ol class="path">${STEPS.map(([l], k) => `<li class="${S.done[key] || k < now ? 'done' : k === now ? 'now' : ''}"><i>${S.done[key] || k < now ? '✓' : k + 1}</i>${l}</li>`).join('')}</ol>
    <button class="btn gold wide" data-go="${key}">${S.done[key] ? 'Iterum · repasar' : (S.maxStep[key] != null ? 'Perge · continuar' : 'Incipe · empezar')}</button></div>`;
};
const mosaicHtml = g => {
  const W = MOSAIC_G(g), learned = W.filter(k => (S.mastery[k] || 0) >= 1).length;
  const tileCol = [['#c2693a','#f2b632','#1f6f78','#e9cf9f'], ['#7a4a2a','#e9cf9f','#a8322d','#f4f1ea'], ['#1f6f78','#f2b632','#3d8f97','#e9cf9f'], ['#3b2a1e','#f2b632','#a8322d','#f4f1ea']][g - 1];
  const tiles = Array.from({length: 48}, (_, j) => {
    const r = Math.floor(j / 12), c = j % 12, on = W.length && j < Math.round(48 * learned / W.length);
    const col = ((r + c) % 4 === 0) ? tileCol[1] : (r === 0 || r === 3 || c === 0 || c === 11) ? tileCol[0] : (Math.abs(r - 1.5) + Math.abs(c - 5.5) < 2.2) ? tileCol[2] : tileCol[3];
    return `<span style="${on ? 'background:' + col : ''}"></span>`;
  }).join('');
  return `<div class="mosaic" aria-label="Mosaico del ${GRADUS[g][0]}: ${learned} de ${W.length} teselas">${tiles}</div><p class="small" style="margin:4px 0 0">${learned} de ${W.length} teselas</p>`;
};
const home = () => {
  S.view = 'home'; A.stop(); $('#popl').innerHTML = '';
  if (certTimer) { clearInterval(certTimer); certTimer = null; }
  const r = rank(), lit = Math.min(1, S.oleum / 2000);
  const curKey = CHAPTERS.map(c => c.key).find(k => !S.done[k] && unlocked(k));
  const chCard = ch => { const k = ch.key, open = unlocked(k);
    if (k === curKey && open) return capCard(k);
    return `<button class="mini ${S.done[k] ? 'done' : ''} ${open ? '' : 'lock'}" ${open ? `data-go="${k}"` : 'disabled'}><span class="num">${S.done[k] ? '✓' : open ? roman(ch.n) : '🔒'}</span><span><b>${esc(M(ch.title))}</b><small>${esc(ch.es)}</small></span></button>`; };
  const prCard = p => { const k = p.key, open = unlocked(k), sc = S.prob[k];
    return `<button class="mini rd ${sc >= 60 ? 'done' : ''} ${open ? '' : 'lock'}" ${open ? `data-go="${k}"` : 'disabled'}><span class="num">${sc >= 60 ? '✓' : open ? '✎' : '🔒'}</span><span><b>${esc(M(p.title))}</b><small>${esc(p.es)}${sc != null ? ` · última nota: ${sc} %` : ''}</small></span></button>`; };
  const adCard = a => { const k = a.key, open = unlocked(k);
    return `<button class="mini rd ${S.done[k] ? 'done' : ''} ${open ? '' : 'lock'}" ${open ? `data-go="${k}"` : 'disabled'}><span class="num">${S.done[k] ? '✓' : open ? '❧' : '🔒'}</span><span><b>${esc(M(a.title))}</b><small>${esc(a.es)} · opcional</small></span></button>`; };
  const due = srsDue().length, cov = coverage();
  const nr = Object.values(RUTAE).flat().filter(x => !x.c || S.done['c' + x.c] || S.free).length, tr = Object.values(RUTAE).flat().length;
  $('#screen').innerHTML = `
    ${PWA && !STANDALONE ? `<div class="inst"><b>Instala Lucerna en tu celular</b><span>Funciona sin internet y sin tiendas de apps.</span><button class="btn gold" id="inst">Instalar</button></div>` : ''}
    <div class="hero">${lampSvg(lit)}<div><h2>Salvē, ${esc(r[0])}!</h2><p>Tu lucerna tiene ${S.oleum} gotas de oleum. Cargo: <b>${esc(r[0])}</b> (${r[1]}). Capítulos: ${nDone()} de ${CHAPTERS.length}.</p></div></div>
    <div class="tgrid">
      <button class="tg" id="srs"><b>Lexicon</b><span>${due ? `${due} palabras para repasar hoy` : 'Repaso espaciado del vocabulario'}</span><i class="meter"><i style="width:${cov.toFixed(1)}%"></i></i><small>Entiendes el ${cov.toFixed(1)} % de las palabras de los autores clásicos</small></button>
      <button class="tg" id="cert"><b>Certāmen</b><span>Analiza formas en 90 segundos, solo o por equipos</span><small>Mejor marca: ${S.best || 0}</small></button>
      <button class="tg" id="gram"><b>Grammatica</b><span>Todas las tablas, para consultar</span><small>${GRAM.length} secciones</small></button>
      <button class="tg" id="rut"><b>Viae</b><span>Rādīcēs, Iūs, Philosophia, Latīnitās Christiāna</span><small>${nr} de ${tr} tarjetas abiertas</small></button>
      <button class="tg wide2" id="tab"><b>Tabulārium</b><span>Tus insignias y tu cuaderno de reflexiones</span><small>${BADGES.filter(b => b[2]()).length} de ${BADGES.length} insignias</small></button>
    </div>
    ${[1, 2, 3, 4].map(g => `<h3 class="sec">${GRADUS[g][0]} · ${esc(GRADUS[g][1])}</h3><p class="small" style="margin:-4px 0 8px">${esc(GRADUS[g][2])}</p>
      ${CHAPTERS.filter(c => c.grade === g).map((c, i, arr) => chCard(c) + ADD.filter(a => a.after === c.n).map(adCard).join('') + (PROB.find(p => p.after === c.n) ? prCard(PROB.find(p => p.after === c.n)) : '')).join('')}
      ${MOSAIC_G(g).length ? `<p class="kick" style="margin-top:8px">Mosaicum · ${esc(GRADUS[g][1].toLowerCase())}</p>${mosaicHtml(g)}` : ''}`).join('')}
    <h3 class="sec">Cursus honōrum</h3>
    <div class="ranks">${RANKS.map(([g, e]) => `<span class="${g === r[0] ? 'on' : ''}" title="${e}">${g}</span>`).join('')}</div>
    <p class="small" style="margin-top:6px">${RANKS.map(x => `${x[0]} (${x[2]})`).join(' → ')}.</p>
    <p class="small">${esc(r[3])}</p>`;
  $('#foot').innerHTML = ''; $('#foot').className = 'foot'; $('#foot').hidden = true;
  bar(); side(); save();
  if (window.LUCERNA_DOC) window.LUCERNA_DOC.home();
};

/* ---------- Lección ---------- */
const start = key => {
  if (certTimer) { clearInterval(certTimer); certTimer = null; }
  const L = LESSONS[key];
  let list;
  if (key === 'srs') list = srsList();
  else if (key === 'cert') list = certPool().slice(0, 60);
  else if (L.ch && L.ch.lectio) { const r = LECT.find(x => x.id === L.ch.lectio); list = r ? readingList(r, L.ch) : (L.list || []); if (L.ch.pre) list = [...L.ch.pre, ...list]; }
  else list = L.list;
  if (!list || !list.length) { toast(key === 'cert' ? 'Termina primero un capítulo: el Certāmen usa sus formas.' : 'Aún no hay ejercicios aquí.'); return; }
  S.lesson = key; S.queue = list.map(x => Object.assign({}, x)); S.i = 0; S.view = 'lesson'; S.pscore = {ok: 0, n: 0}; S.pmiss = []; S.t0 = Date.now();
  if (key === 'cert') { S.cert = {end: Date.now() + CERT_SECS * 1000, ok: 0, n: 0}; certTimer = setInterval(certTick, 500); }
  render();
};
LESSONS.srs = {title: 'Lexicon', es: 'Repaso espaciado'}; LESSONS.cert = {title: 'Certāmen', es: 'Análisis contrarreloj'};
const next = () => { S.i++; if (S.i >= S.queue.length) return finish(); render(); };
const render = () => {
  A.stop(); $('#popl').innerHTML = '';
  cur = S.queue[S.i]; picked = null; built = []; answered = false; pairSel = null; pairDone = 0;
  S.maxStep[S.lesson] = Math.max(S.maxStep[S.lesson] ?? 0, cur.step || 0);
  $('#foot').hidden = false; $('#foot').className = 'foot';
  bar(); side();
  (VIEWS[cur.t] || VIEWS.mc)();
  $('#screen').scrollTop = 0;
  save();
};
const footCheck = (label='Comprobar', enabled=false) => { $('#foot').innerHTML = `<button class="btn wide" id="check" ${enabled ? '' : 'disabled'}>${label}</button>`; };
const footNext = (label='Perge · seguir') => { $('#foot').innerHTML = `<button class="btn wide" id="next">${label}</button>`; };
const enable = () => { const b = $('#check'); if (b) b.disabled = false; };
const kick = s => esc(s).replace(/^([^·]+)/, '<span class="la">$1</span>');
const isLat = s => cur.isLat || (/[āēīōū]/.test(s) && !/[¿¡ñáéíóú]/.test(s)) || (!/[¿¡ñáéíóú]/.test(s) && /\b(est|sunt|estne|quis|ubi|quid|cūr|quō|unde|quot)\b/.test(s));
const tbl = (rows) => `<div class="tscroll"><table class="tbl"><thead><tr>${rows[0].map(h => `<th>${esc(M(h))}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map(c => `<td>${M(String(c)).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])).replace(/\*(.+?)\*/g, '<b>$1</b>')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const VIEWS = {
  story(){
    const st = CH().story;
    $('#screen').innerHTML = `<p class="kick">${kick('Lege · toca una palabra para ver su glosa y su análisis')}</p>
      ${CH().scene ? `<p class="scene-note">${esc(CH().scene)}</p>` : ''}
      <div class="tools"><button class="tog" id="all">${ICON.play.replace('<svg','<svg width="14" height="14"')} Audī omnia</button><button class="tog ${S.aux ? 'on' : ''}" id="aux">Auxilium (traducción)</button></div>
      ${st.map((l, k) => `${l.h ? `<h3 class="sub">${esc(M(l.h))}</h3>` : ''}<div class="line" style="animation-delay:${Math.min(k, 6) * .05}s"><span class="pic">${pic(l.pic)}</span><div>
        <p class="who" style="color:${PEOPLE[l.w].color}">${esc(M(PEOPLE[l.w].name))}</p>
        <div class="lrow">${playBtn(`data-line="${k}"`)}<p class="lat" id="l${k}">${words(l.la)}</p></div>
        ${l.gl && l.gl.length ? `<div class="gl">${l.gl.map(g => `<span>${esc(M(g))}</span>`).join('')}</div>` : ''}
        ${l.src ? `<p class="src">Texto auténtico: ${esc(l.src)}</p>` : ''}
        ${S.aux ? `<p class="tr">${esc(l.es)}</p>` : ''}</div></div>`).join('')}
      ${CH().culture ? `<div class="focus cult"><b>${esc(M(CH().culture[0]))}</b><p>${esc(CH().culture[1])}</p></div>` : ''}`;
    footNext('Intellēxī · entendí');
  },
  mc(){
    const L = isLat(cur.q);
    const head = cur.big ? `<div class="row" style="justify-content:center;gap:14px">${cur.say ? playBtn('data-say="big"') : ''}<p class="big ${cur.big.length > 9 ? 'long' : ''}">${esc(M(cur.big))}</p></div>` : '';
    const q = cur.listen
      ? `<div class="row" style="margin-bottom:14px">${playBtn('data-say="q"', true)}<span class="q" style="margin:0">${S.aux ? words(cur.q) : '<span style="color:var(--soft);font-size:18px;font-family:Nunito">Escucha la pregunta</span>'}</span></div>`
      : `<p class="q ${L ? 'lat' : 'es'}">${L ? words(cur.q) : esc(cur.q)}</p>`;
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick || 'Intellege')}</p>
      ${cur.pic ? `<span class="picq">${pic(cur.pic)}</span>` : ''}${head}${q}
      <div class="opts">${cur.o.map((o, k) => `<button class="opt" data-o="${k}">${/[āēīōū]/.test(o) || cur.olat ? la(o) : esc(M(o))}</button>`).join('')}</div>`;
    footCheck();
    if (cur.listen) setTimeout(() => A.play([[cur.q, cur.w || 'C']], $('[data-say]')), 400);
    else if (cur.say) setTimeout(() => A.play([[cur.say, 'N']], $('[data-say]')), 400);
  },
  grammar(){
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick || 'Invenī · descubre la regla')}</p><p class="q es">${esc(cur.q)}</p>
      <div class="cmp">${cur.ex2.map(r => `<div>${r.map(c => `<span>${M(c)}</span>`).join('')}</div>`).join('')}</div>
      <div class="opts">${cur.o.map((o, k) => `<button class="opt" data-o="${k}">${esc(M(o))}</button>`).join('')}</div>`;
    footCheck();
  },
  rule(){
    const R = (CH().rules || {})[cur.rule] || Object.values(CH().rules || {})[0];
    $('#screen').innerHTML = `<div class="fb" style="margin-bottom:6px"><span class="nc">${noctua()}</span><div><p class="kick">${kick('Invenī · la regla')}</p><h3 style="font-family:Cinzel,serif;font-size:24px">${esc(M(R.title))}</h3></div></div>
      ${R.intro ? `<p>${esc(M(R.intro))}</p>` : ''}${R.rows ? tbl(R.rows) : ''}${(R.more || []).map(t => (t.c ? `<p class="kick" style="margin-top:6px">${esc(M(t.c))}</p>` : '') + tbl(t.r)).join('')}
      <p class="kick">Ojo, hispanohablante</p><ul class="es-list">${R.es.map(x => `<li>${esc(M(x))}</li>`).join('')}</ul>`;
    footNext('Intellēxī · entendí');
  },
  info(){
    $('#screen').innerHTML = `<div class="fb" style="margin-bottom:6px"><span class="nc">${noctua()}</span><div><p class="kick">${kick(cur.kick)}</p><h3 style="font-family:Cinzel,serif;font-size:22px">${esc(M(cur.title))}</h3></div></div>
      ${cur.text ? cur.text.map(p => `<p>${esc(M(p))}</p>`).join('') : ''}${cur.rows ? tbl(cur.rows) : ''}
      ${cur.say ? `<div class="row" style="margin-bottom:12px">${cur.say.map(w => `<button class="tog" data-word="${esc(w)}">${ICON.play.replace('<svg','<svg width="12" height="12"')} ${la(w)}</button>`).join('')}</div>` : ''}
      ${cur.es ? `<ul class="es-list">${cur.es.map(x => `<li>${esc(M(x))}</li>`).join('')}</ul>` : ''}`;
    footNext('Intellēxī · entendí');
  },
  cloze(){
    const [a, b] = cur.text.split('___');
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick || 'Exercē · formae')}</p>${cur.hint ? `<p class="small" style="margin:0 0 6px">${esc(cur.hint)}</p>` : ''}<p class="cloze">${esc(M(a))}<span class="gap" id="gap">&nbsp;</span>${esc(M(b))}</p>
      <div class="chips">${cur.o.map((o, k) => `<button class="tile" data-o="${k}">${esc(M(o))}</button>`).join('')}</div>`;
    footCheck();
  },
  pairs(){
    const L = cur.pairs.map(p => p[0]), R = shuffle(cur.pairs.map(p => p[1]));
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick || 'Exercē · verba')}</p><p class="q es">${esc(cur.q)}</p>
      <div class="pairs">${L.map((w, k) => `<button class="tile" data-l="${esc(w)}">${esc(M(w))}</button><button class="tile" data-r="${esc(R[k])}">${esc(M(R[k]))}</button>`).join('')}</div>`;
    $('#foot').innerHTML = `<p style="margin:0;color:var(--soft);font-weight:700;text-align:center">Toca una palabra de la izquierda y luego su pareja.</p>`;
  },
  build(){
    const ws = shuffle(cur.words.map((w, k) => [w, k]));
    const L = isLat(cur.q);
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick || 'Exercē · respōnsa')}</p><div class="row" style="margin-bottom:8px">${L ? playBtn('data-say="q"') : ''}<p class="q ${L ? 'lat' : 'es'}" style="margin:0">${L ? words(cur.q) : esc(cur.q)}</p></div>
      <div class="ans" id="ans"></div><div class="chips">${ws.map(([w, k]) => `<button class="tile" data-b="${k}" data-w="${esc(w)}">${esc(M(w))}</button>`).join('')}</div>`;
    footCheck();
  },
  talk(){ talk = talk && talk.it === cur ? talk : {it: cur, k: 0, log: []}; drawTalk(); },
  pics(){
    cur.j = cur.j || 0;
    const [w, opts] = cur.items[cur.j];
    const sh = shuffle(opts); cur.sh = sh;
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick || 'Repete · tesserae')} · ${cur.j + 1} de ${cur.items.length}</p>
      <div class="row" style="margin-bottom:14px">${playBtn('data-say="w"', true)}<p class="q" style="margin:0;font-size:32px">${esc(M(VOCAB[w].la.split(',')[0]))}</p></div>
      <div class="picopts">${sh.map((o, k) => `<button class="opt" data-o="${k}" aria-label="Imagen ${k + 1}">${pic(VOCAB[o].pic)}</button>`).join('')}</div>`;
    footCheck();
  },
  recite(){
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick)}</p><p class="q es" style="font-size:18px">Lee en voz alta este pasaje, como un lector romano. Escucha primero el modelo.</p>
      <div class="verse"><div class="lrow">${playBtn('data-say="big"', true)}<p class="lat">${words(cur.say)}</p></div>${S.aux && cur.es ? `<p class="tr">${esc(cur.es)}</p>` : ''}<small>${esc(cur.ref || '')}</small></div>
      <div id="recbox"></div>`;
    recBox(cur.say); footNext();
  },
  sent(){
    const SE = (CH().sents || {})[cur.sent] || Object.values(CH().sents || {})[0];
    $('#screen').innerHTML = `<p class="kick">${kick('Cōgitā · sententia antīqua')}</p>
      <div class="sent"><div class="row" style="justify-content:center;margin-bottom:8px">${playBtn('data-say="s"', true)}</div><p class="lat">${words(SE.la)}</p>
      ${S.aux ? `<p class="tr">${esc(SE.es)}</p>` : `<button class="tog" id="aux2">Ver traducción</button>`}<small>${esc(SE.src)}</small></div>
      <div class="fb" style="margin-top:14px"><span class="nc">${noctua()}</span><div><h3>Para pensar</h3><p>${esc(M(SE.ask))}</p></div></div>`;
    footNext();
  },
  cando(){
    const C = S.cando[S.lesson] || {};
    const list = cur.cando || CH().cando || [];
    $('#screen').innerHTML = `<p class="kick">${kick('Cōgitā · ya puedo…')}</p><p class="q es">Marca lo que ya puedes hacer. Sé honesto: esto te dice qué repasar.</p>
      <div class="cando">${list.map((c, k) => `<label><input type="checkbox" data-c="${k}" ${C[k] ? 'checked' : ''}><span>${esc(M(c))}</span></label>`).join('')}</div>`;
    footNext('Fīnis · terminar');
  },
  ptext(){
    const P = CH();
    $('#screen').innerHTML = `<p class="kick">${kick(cur.kick || 'Probātiō · texto inédito')}</p><h2 class="rt">${esc(M(cur.title || P.title))}</h2><p class="q es" style="font-size:16px">${esc(cur.intro || '')}</p>
      <div class="tools"><button class="tog" id="pall">${ICON.play.replace('<svg','<svg width="14" height="14"')} Audī omnia</button></div>
      ${cur.paras.map((p, k) => `<div class="lrow" style="align-items:flex-start;margin-bottom:10px">${playBtn(`data-para="${k}"`)}<p class="lat" id="pp${k}">${words(p)}</p></div>`).join('')}
      ${cur.gl ? `<div class="gl">${cur.gl.map(g => `<span>${esc(M(g))}</span>`).join('')}</div>` : ''}
      <p class="small">${cur.alt ? 'Lectura de repaso: solo usa palabras que ya conoces y repite varias veces cada palabra nueva de este capítulo. Toca cualquier palabra para ver su glosa.' : 'Lee el texto completo antes de seguir. Las preguntas vienen a continuación y puedes volver a verlo con el botón «Ver el texto».'}</p>`;
    footNext(cur.alt ? 'Perge · seguir' : 'Ad quaestiōnēs · a las preguntas');
  }
};

/* Glosa emergente de una palabra de lectura auténtica */
const parsePop = (ri, vi, ti) => {
  const r = LECT[ri], t = r.v[vi].t[ti], l = LEMMAS[t[1]], [pos, det] = parseL(t[2]), f = t[0];
  document.querySelectorAll('.w.on').forEach(x => x.classList.remove('on')); $(`[data-ri="${ri}"][data-vi="${vi}"][data-ti="${ti}"]`)?.classList.add('on');
  const inSrs = !!S.srs[l];
  $('#popl').innerHTML = `<div class="pop" role="dialog" aria-label="Análisis"><span class="pic" style="display:grid;place-items:center;font-family:Alegreya;font-size:28px;font-weight:700;color:var(--red)">${esc(M(f)[0] || '')}</span>
    <div><b>${esc(M(f))}</b><span class="def">lema: ${esc(M(lemmaLabel(l)))}</span><div class="es">${esc(lemmaGloss(l) || '—')}</div><div class="rad"><b style="font-family:Nunito;font-size:13px;display:inline">${esc(pos)}</b>${det ? ' · ' + esc(det) : ''}</div>${lemmaFreq(l) ? `<div class="nt">${lemmaFreq(l).toLocaleString('es-CO')} veces en el corpus de autores clásicos</div>` : ''}
    ${lemmaGloss(l) ? `<button class="tog" data-addl="${esc(l)}" style="min-height:30px;padding:2px 10px;margin-top:4px" ${inSrs ? 'disabled' : ''}>${inSrs ? 'Ya está en tu Lexicon' : '+ Lexicon'}</button>` : ''}</div>
    <div style="display:grid;gap:6px">${playBtn(`data-word="${esc(f)}"`)}<button class="ib" id="popx" aria-label="Cerrar" style="width:40px;height:40px">${ICON.close}</button></div></div>`;
  A.play([[f, 'N']], $('#popl [data-word]'));
};
Object.assign(VIEWS, {
  reading(){
    const r = LECT.find(x => x.id === CH().lectio), ri = LECT.indexOf(r);
    $('#screen').innerHTML = `<p class="kick">${kick('Lege · ' + r.ref)}</p><h2 class="rt">${esc(M(r.la))}</h2><p class="q es" style="font-size:16px">${esc(r.intro)}</p>
      <div class="tools"><button class="tog" id="rall">${ICON.play.replace('<svg','<svg width="14" height="14"')} Audī omnia</button><button class="tog ${S.aux ? 'on' : ''}" id="aux">Auxilium (traducción)</button></div>
      <p class="small" style="margin:0 0 10px">Toca cualquier palabra: verás su lema, su significado y su análisis completo.</p>
      ${r.v.map((v, vi) => `<div class="verse ${r.verse ? 'poem' : ''}"><div class="lrow">${playBtn(`data-rv="${vi}"`)}<p class="lat" id="v${vi}"><sup>${esc(v.r)}</sup> ${rWords(v, ri, vi)}</p></div>${v.sc && S.scan ? `<p class="scan">${esc(v.sc)}</p>` : ''}${S.aux ? `<p class="tr">${esc(v.es)}</p>` : ''}</div>`).join('')}
      ${r.verse ? `<button class="tog ${S.scan ? 'on' : ''}" id="scanb">Mostrar la escansión</button>` : ''}
      <p class="lic">${esc(r.lic)}</p>`;
    footNext('Lēgī · ya lo leí');
  },
  focus(){
    const r = LECT.find(x => x.id === CH().lectio);
    $('#screen').innerHTML = `<div class="fb" style="margin-bottom:6px"><span class="nc">${noctua()}</span><div><p class="kick">${kick('Invenī · la lupa del filólogo')}</p><h3 style="font-family:Cinzel,serif;font-size:22px">${esc(r.ref)}</h3></div></div>
      ${r.focus.map(([t, x]) => `<div class="focus"><b>${esc(M(t))}</b><p>${esc(M(x))}</p></div>`).join('')}`;
    footNext('Intellēxī · entendí');
  },
  ask(){
    const r = LECT.find(x => x.id === CH().lectio), q = cur.q || r.ask, id = cur.id || r.id;
    $('#screen').innerHTML = `<p class="kick">${kick('Cōgitā · para pensar y escribir')}</p>
      <div class="fb"><span class="nc">${noctua()}</span><div><h3>${esc(r ? r.ref : '')}</h3><p>${esc(q)}</p></div></div>
      <textarea id="note2" class="notebox" rows="6" data-id="${esc(id)}" placeholder="Escribe aquí tu respuesta. Se guarda solo en tu dispositivo, en tu cuaderno de Lucerna.">${esc(S.notes[id] || '')}</textarea>`;
    footNext('Perge · seguir');
  },
  meter(){
    $('#screen').innerHTML = `<div class="fb" style="margin-bottom:6px"><span class="nc">${noctua()}</span><div><p class="kick">${kick('Invenī · metrum')}</p><h3 style="font-family:Cinzel,serif;font-size:22px">${esc(cur.title)}</h3></div></div>
      ${cur.text.map(p => `<p>${esc(M(p))}</p>`).join('')}
      ${cur.lines.map((l, k) => `<div class="verse poem"><div class="lrow">${playBtn(`data-ml="${k}"`)}<p class="lat">${esc(M(l[0]))}</p></div>${l[1].split(' · ').map(x => `<p class="scan">${esc(x)}</p>`).join('')}</div>`).join('')}
      <p class="small">— sílaba larga · ∪ sílaba breve · | cesura o división de pies · × sílaba indiferente (anceps).</p>`;
    footNext('Intellēxī · entendí');
  }
});

/* Páginas: Grammatica, Viae, Tabulārium */
const page = (title, html) => {
  S.view = 'page'; A.stop(); $('#popl').innerHTML = '';
  $('#screen').innerHTML = `<p class="kick">${kick(title)}</p>${html}`;
  $('#foot').hidden = false; $('#foot').className = 'foot'; $('#foot').innerHTML = `<button class="btn wide" id="home">Domum · volver al inicio</button>`;
  bar(); side(); $('#screen').scrollTop = 0;
};
const gramPage = id => {
  const g = GRAM.find(x => x.id === id);
  if (!g) return page('Grammatica · consulta', `<p class="q es">La gramática de Lucerna, para consultar cuando la necesites. Cada sección dice en qué capítulo se estudia.</p><div class="glist">${GRAM.map(x => `<button class="gitem" data-gram="${x.id}"><b>${esc(M(x.t))}</b><span>${x.c ? `Capítulo ${roman(x.c)} · ` : ''}${esc(M(x.i)).slice(0, 100)}…</span></button>`).join('')}</div>`);
  page('Grammatica · ' + g.t, `<p class="q es" style="font-size:16px">${esc(M(g.i))}</p>${g.tabs.map(tb => `${tb.c ? `<p class="kick" style="margin-top:10px">${esc(M(tb.c))}</p>` : ''}<div class="tscroll"><table class="tbl gtbl"><thead><tr>${tb.r[0].map(h => `<th>${esc(M(h))}</th>`).join('')}</tr></thead><tbody>${tb.r.slice(1).map(row => `<tr>${row.map(c => `<td>${esc(M(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}
    <ul class="es-list">${g.n.map(x => `<li>${esc(M(x))}</li>`).join('')}</ul><button class="tog" data-gram="__">← Todas las secciones</button>`);
};
const VIAE = [['radices','Rādīcēs','Del latín al español: cómo cambiaron los sonidos y de dónde vienen las palabras.'],['ius','Iūs','Latín jurídico: brocardos, la Constitución de 1991 y la jurisprudencia colombiana.'],['philosophia','Philosophia','Sentencias filosóficas en su contexto, para debatir en clase.'],['christiana','Latīnitās Christiāna','Vulgata, liturgia, Agustín y Tomás, con pronunciación eclesiástica.']];
const viaPage = id => {
  const v = VIAE.find(x => x[0] === id);
  if (!v) return page('Viae · rutas transversales', `<p class="q es">Cuatro rutas responden a la pregunta «¿para qué me sirve el latín?». Cada tarjeta se abre con el capítulo indicado; elige la ruta que quieras.</p><div class="glist">${VIAE.map(([k, t, d]) => { const L = RUTAE[k] || [], o = L.filter(x => !x.c || S.done['c' + x.c] || S.free).length; return `<button class="gitem" data-via="${k}"><b>${esc(t)}</b><span>${esc(d)} · ${o} de ${L.length} abiertas</span></button>`; }).join('')}</div>`);
  const L = RUTAE[id] || [];
  page('Viae · ' + v[1], `<p class="q es" style="font-size:16px">${esc(v[2])}</p>${L.map((x, k) => { const open = !x.c || S.done['c' + x.c] || S.free;
    return open ? `<div class="focus via"><div class="lrow">${x.la ? playBtn(`data-vw="${esc(x.la)}"`) : ''}<b class="la">${esc(M(x.la || x.t))}</b></div>${x.es ? `<p><i>${esc(x.es)}</i></p>` : ''}${x.src ? `<p class="src">${esc(x.src)}</p>` : ''}${(x.p || []).map(p => `<p>${esc(M(p))}</p>`).join('')}${x.ask ? `<p class="ask">💭 ${esc(x.ask)}</p>` : ''}</div>`
      : `<div class="focus lock"><b>🔒 ${esc(x.lockt || 'Tarjeta bloqueada')}</b><p>Se abre al terminar el capítulo ${roman(x.c)}.</p></div>`; }).join('')}
    <button class="tog" data-via="__">← Todas las rutas</button>`);
};
const tabPage = () => {
  const bg = BADGES.filter(b => b[2]()).length;
  const notes = Object.entries(S.notes).filter(([k, v]) => v);
  const title = k => { const r = LECT.find(x => x.id === k); if (r) return r.ref; const c = CHAPTERS.find(x => x.key === k.split(':')[0]); return c ? c.title : k; };
  page('Tabulārium · tu archivo', `<p class="q es">Llevas ${bg} de ${BADGES.length} insignias y ${nDone()} de ${CHAPTERS.length} capítulos.</p>
    <h3 class="sec">Insignia · insignias</h3><div class="badges">${BADGES.map(([n, d, f]) => `<div class="${f() ? 'on' : 'off'}"><b class="la">${esc(n)}</b><span>${esc(d)}</span></div>`).join('')}</div>
    <h3 class="sec">Probātiōnēs · tus notas</h3>${PROB.length ? `<div class="badges">${PROB.map(p => `<div class="${(S.prob[p.key] || 0) >= 60 ? 'on' : 'off'}"><b class="la">${esc(p.title.split('·')[0])}</b><span>${S.prob[p.key] != null ? S.prob[p.key] + ' %' : 'sin presentar'}</span></div>`).join('')}</div>` : ''}
    <h3 class="sec">Commentārius · tu cuaderno</h3>${notes.length ? notes.map(([k, v]) => `<div class="focus"><b>${esc(title(k))}</b><p>${esc(v)}</p></div>`).join('') : '<p class="small">Aquí aparecerán tus respuestas a las preguntas Cōgitā de las lecturas.</p>'}
    <p class="small">Todo esto se guarda solo en este dispositivo: Lucerna no envía datos personales a ningún servidor (Ley 1581 de 2012).</p>`);
};
/* Certāmen por equipos: para proyectar en clase */
const teamPage = () => {
  const T = S.team;
  const it = T.q[T.i];
  page('Certāmen · turmae', it ? `<div class="teams"><div><b>${esc(T.names[0])}</b><span>${T.sc[0]}</span><button class="btn" data-pt="0">+1</button></div><div><b>${esc(T.names[1])}</b><span>${T.sc[1]}</span><button class="btn gold" data-pt="1">+1</button></div></div>
    <p class="kick">Pregunta ${T.i + 1} de ${T.q.length}</p><p class="big long">${esc(M(it.big))}</p><p class="q es" style="text-align:center">¿Qué forma es? <small>(${esc(it.q)})</small></p>
    <div class="opts">${it.o.map((o, k) => `<div class="opt ${T.show && k === it.a ? 'ok' : ''}">${String.fromCharCode(65 + k)}. ${esc(o)}</div>`).join('')}</div>
    <div class="row" style="margin-top:12px"><button class="btn ghost" id="tshow">${T.show ? 'Ocultar' : 'Mostrar'} respuesta</button><button class="btn" id="tnext">Siguiente</button></div>
    ${T.show ? `<p class="small">${esc(it.ex)}</p>` : ''}` : `<h2>Fīnis certāminis!</h2><p class="q es">${T.sc[0] === T.sc[1] ? 'Empate: ¡los dos equipos ganan!' : `Gana ${esc(T.names[T.sc[0] > T.sc[1] ? 0 : 1])}: ${Math.max(...T.sc)} a ${Math.min(...T.sc)}.`}</p>`);
};

/* ---------- Loquere ---------- */
const drawTalk = () => {
  const t = talk, turn = cur.turns[t.k], w0 = cur.turns[0].w || 'C';
  $('#screen').innerHTML = `<p class="kick">${kick('Loquere · conversa con ' + M(PEOPLE[w0].name))}</p>
    <div class="chat">${t.log.map(([who, g, es]) => `<div class="bub ${who !== 'Y' ? 'c' : 'y'}"><p class="who" style="color:${PEOPLE[who].color}">${esc(M(PEOPLE[who].name))}</p><p class="lat">${words(g)}</p>${S.aux && es ? `<p class="tr">${esc(es)}</p>` : ''}</div>`).join('')}
    ${turn ? `<div class="bub c"><p class="who" style="color:${PEOPLE[turn.w || w0].color}">${esc(M(PEOPLE[turn.w || w0].name))}</p><div class="lrow">${playBtn('data-say="c"')}<p class="lat" id="cl">${words(turn.c)}</p></div>${S.aux ? `<p class="tr">${esc(turn.es)}</p>` : ''}</div>` : ''}</div>
    ${turn ? `<p class="kick">Responde</p><div class="opts">${turn.o.map((o, k) => `<button class="opt" data-o="${k}">${la(o)}</button>`).join('')}</div>` : ''}
    <div id="recbox"></div>`;
  if (turn) { footCheck(); setTimeout(() => A.play([[turn.c, turn.w || w0, $('#cl')]], $('[data-say="c"]')), 350); }
  else footNext();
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
    mediaRec.onstop = () => { stream.getTracks().forEach(t => t.stop()); if (myUrl) URL.revokeObjectURL(myUrl); myUrl = URL.createObjectURL(new Blob(chunks)); btn.innerHTML = 'Grabar otra vez'; $('#mine').hidden = false; msg.textContent = S.mode === 'e' ? 'Compara: ¿dijiste la c ante e, i como «ch» y ae como «e»?' : 'Compara: ¿alargaste las vocales con macrón? ¿Dijiste la c como k y la v como u?'; };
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
  else if (t === 'build') { const norm = a => plain(a.join(' ')).replace(/[^a-z ]/g, ''); ok = [cur.ans, ...(cur.alt || [])].some(a => norm(a) === norm(built)); right = cur.ans.join(' '); }
  else if (t === 'pics') { ok = cur.sh[picked] === cur.items[cur.j][0]; mark('.opt', cur.sh.indexOf(cur.items[cur.j][0])); right = VOCAB[cur.items[cur.j][0]].la.split(',')[0]; }
  else if (t === 'talk') { const turn = cur.turns[talk.k]; ok = picked === turn.a; right = turn.o[turn.a]; mark('.opt', turn.a); }
  answered = true; tone(ok);
  if (cur.srs) srsUpdate(cur.srs, ok);
  if (cur.lexl && ok && !S.srs[cur.lexl]) srsUpdate(cur.lexl, true);
  if (cur.cert) { S.cert.n++; if (ok) S.cert.ok++; }
  if (!cur.retry && !cur.cert) { S.pscore.n++; if (ok) S.pscore.ok++; else if (cur.kick) S.pmiss.push(cur.kick); } // aciertos al primer intento (nota de la probātiō y seguimiento docente)
  const textForLearn = t === 'cloze' ? cur.text.replace('___', cur.o[cur.a]) : t === 'pics' ? VOCAB[cur.items[cur.j][0]].la.split(',')[0] : t === 'talk' ? cur.turns[talk.k].o[cur.turns[talk.k].a] : t === 'build' ? cur.ans.join(' ') : cur.o[cur.a] + ' ' + (cur.q || '');
  learn(textForLearn, ok ? 1 : 0);
  if (ok) { S.oleum += cur.cert ? 5 : 10; sparks(); const o = $('#oil'); if (o) { o.innerHTML = ICON.oil + S.oleum; o.classList.add('bump'); } }
  else if (t !== 'talk' && t !== 'pics' && !cur.retry && !cur.cert && !LESSONS[S.lesson]?.prob) { S.queue.push(Object.assign({}, cur, {retry: 1})); }
  const exp = t === 'talk' ? cur.turns[talk.k].ex : t === 'pics' ? `${M(VOCAB[cur.items[cur.j][0]].la)}: ${VOCAB[cur.items[cur.j][0]].es}.` : cur.ex;
  const praise = ['Optimē!', 'Bene!', 'Euge!', 'Rēctē!', 'Macte!'][Math.floor(Math.random() * 5)];
  $('#foot').className = 'foot ' + (ok ? 'ok' : 'bad');
  $('#foot').innerHTML = `<div class="fb"><span class="nc ${ok ? 'happy' : ''}">${noctua()}</span><div><h3>${ok ? `<span class="la">${praise}</span>` : 'Nōn rēctē · respuesta: ' + la(right)}</h3><p>${esc(M(exp || ''))}</p></div></div><div class="row">${LESSONS[S.lesson]?.prob ? `<button class="btn ghost" id="ptxt">Ver el texto</button>` : ''}<button class="btn grow ${ok ? '' : 'gold'}" id="next">${ok ? 'Perge · seguir' : 'Intellēxī · entendí'}</button></div>`;
  if (t === 'talk') { const turn = cur.turns[talk.k]; talk.log.push([turn.w || cur.turns[0].w || 'C', turn.c, turn.es], ['Y', turn.o[turn.a], '']); recBox(turn.o[turn.a]); talk.k++; }
  save();
};
const mark = (sel, a) => document.querySelectorAll(sel).forEach((b, k) => { b.disabled = true; if (k === a) b.classList.add('ok'); else if (k === picked) b.classList.add('bad'); });
const sparks = () => {
  const fx = $('#fx'), r = $('.phone').getBoundingClientRect();
  fx.innerHTML = Array.from({length: 14}, (_, k) => `<i class="spark" style="left:${r.width/2}px;top:${r.height - 140}px;--x:${Math.cos(k) * 120}px;--y:${-60 - Math.abs(Math.sin(k*1.7)) * 160}px;animation-delay:${k*.02}s"></i>`).join('');
  setTimeout(() => fx.innerHTML = '', 1100);
};
const toast = msg => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('.phone').appendChild(t); setTimeout(() => t.remove(), 2600); };

const finish = () => {
  if (certTimer) { clearInterval(certTimer); certTimer = null; }
  const key = S.lesson, L = LESSONS[key];
  const td = today(); if (S.last !== td) { S.days = S.last === td - 1 ? S.days + 1 : (S.last ? 1 : S.days); S.last = td; }
  S.view = 'end'; A.stop();
  const r0 = rank();
  let msg, prize = 50;
  if (key === 'cert') {
    const sc = S.cert?.ok || 0, n = S.cert?.n || 0, best = sc > (S.best || 0); S.best = Math.max(S.best || 0, sc); prize = 0;
    msg = [best ? 'Victōria · ¡nuevo récord!' : 'Fīnis certāminis', `Analizaste ${n} formas en 90 segundos y acertaste ${sc}. Tu mejor marca es ${S.best}. Repasa en la Grammatica la tabla que más te costó.`];
  } else if (key === 'srs') {
    prize = 20; msg = ['Repete · repaso hecho', `Dominas ${srsKnown().length} palabras: entiendes el ${coverage().toFixed(1)} % de las palabras de los autores clásicos del corpus. Vuelve mañana: el repaso espaciado funciona por días, no por horas.`];
  } else if (L.prob) {
    const sc = S.pscore.n ? Math.round(100 * S.pscore.ok / S.pscore.n) : 0; S.prob[key] = Math.max(S.prob[key] || 0, sc); prize = sc >= 60 ? 80 : 20;
    msg = sc >= 60 ? ['Probātus · ¡aprobado!', `Acertaste ${S.pscore.ok} de ${S.pscore.n} (${sc} %). ${sc >= 90 ? 'Summā cum laude.' : sc >= 75 ? 'Magnā cum laude.' : 'Cum laude.'} Puedes repetirla cuando quieras: se guarda tu mejor nota.`]
      : ['Iterum temptā · inténtalo de nuevo', `Acertaste ${S.pscore.ok} de ${S.pscore.n} (${sc} %). Repasa los capítulos ${L.prob.chapters || ''} y vuelve: se guarda tu mejor nota.`];
  } else {
    S.done[key] = true; S.maxStep[key] = 7;
    const g = L.ch.grade, W = MOSAIC_G(g), learned = W.filter(k => (S.mastery[k] || 0) >= 1).length;
    msg = [L.ch.end[0], `${L.ch.end[1]} Llevas ${learned} de ${W.length} teselas en el mosaico del ${GRADUS[g][0].split('·')[0].trim()}.`];
  }
  S.oleum += prize;
  const r = rank(), up = r[0] !== r0[0];
  $('#screen').innerHTML = `<div style="text-align:center"><div style="width:180px;margin:10px auto">${lampSvg(1)}</div><h2 style="font-size:30px">${key === 'cert' || key === 'srs' ? 'Bene fēcistī!' : 'Perfectum est!'}</h2>
    <p>${prize ? `Ganaste <b>${prize} gotas</b> de oleum. ` : ''}Tu cargo: <b>${esc(r[0])}</b> (${r[1]}). Días de estudio seguidos: <b>${S.days}</b>.</p>
    ${up ? `<div class="focus cult" style="text-align:left"><b>Novus honōs: ${esc(r[0])}</b><p>${esc(r[3])}</p></div>` : ''}
    <div class="fb" style="text-align:left"><span class="nc happy">${noctua()}</span><div><h3>${esc(msg[0])}</h3><p>${esc(msg[1])}</p></div></div></div>`;
  footNext('Domum · volver al inicio'); $('#foot').className = 'foot';
  $('#next').id = 'home';
  bar(); side(); save();
  if (window.LUCERNA_DOC) window.LUCERNA_DOC.finished(key);
};

/* ---------- Ajustes ---------- */
const settings = () => {
  const box = document.createElement('div'); box.className = 'sheet'; box.id = 'sheet';
  const seg = (id, opts, val) => `<div class="seg" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(val) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  box.innerHTML = `<div role="dialog" aria-label="Ajustes"><div class="row"><h3 class="grow">Ajustes</h3><button class="ib" id="sx" aria-label="Cerrar">${ICON.close}</button></div>
    <b>Pronunciación</b>${seg('smode', [['r','Restituida (clásica)'],['e','Eclesiástica (italiana)']], S.mode)}
    <p><b>Restituida:</b> como hablaban Cicerón y César según W. S. Allen (<i>Vox Latina</i>): c = k, v = u, ae = ai, vocales largas y breves. <b>Eclesiástica:</b> la del latín litúrgico y el canto (c ante e, i = ch; ae = e; ti + vocal = tsi).</p>
    <b>Macrones (ā ē ī ō ū)</b>${seg('smac', [['1','Mostrar'],['0','Ocultar']], S.mac ? 1 : 0)}
    <p>Los macrones marcan las vocales largas; no se escribían en la Antigüedad, pero ayudan a leer y a pronunciar.</p>
    <b>Velocidad de la voz</b>${seg('srate', [['0.8','Lenta'],['1','Normal']], S.rate)}
    <b>Sonidos de acierto</b>${seg('ssfx', [['1','Sí'],['0','No']], S.sfx ? 1 : 0)}
    <b>Modo docente: abrir todos los capítulos</b>${seg('sfree', [['1','Sí'],['0','No']], S.free ? 1 : 0)}
    <p>Útil para preparar clase o para proyectar un capítulo. Con «No», cada capítulo se abre al terminar el anterior.</p>
    ${PWA ? `<b>Audio sin conexión</b><p>El audio se guarda a medida que lo escuchas. Para tenerlo todo, descárgalo con wifi:</p><button class="btn ghost wide" id="dla">Descargar el audio de la pronunciación elegida</button><p id="dlam"></p>` : ''}
    <b>Mi curso · seguimiento docente</b><div id="docset"></div>
    <button class="btn ghost wide" id="reset" style="margin-top:6px">Reiniciar el progreso</button>
    <p style="margin-top:10px">Tu progreso se guarda en este dispositivo. Solo si te unes al curso de tu profesor se le envían tu nombre con la inicial del apellido, tu curso y tus resultados, a una hoja de Google de su cuenta (Ley 1581 de 2012). Lucerna no pide correo ni graba tu voz.</p></div>`;
  $('.phone').appendChild(box);
  if (window.LUCERNA_DOC) window.LUCERNA_DOC.settings(box.querySelector('#docset'));
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) { if (e.target === box) box.remove(); return; }
    if (b.closest('#docset')) return;
    if (b.id === 'sx') return box.remove();
    if (b.id === 'reset') { if (!confirm('¿Borrar todo tu progreso en este dispositivo?')) return; S = fresh(); save(); box.remove(); return home(); }
    if (b.id === 'dla') { const ps = AP.packs.filter(x => x.startsWith(S.mode + '-')); let n = 0; b.disabled = true;
      return Promise.all(ps.map(f => fetch('audio/' + f).then(() => { $('#dlam').textContent = `Descargados ${++n} de ${ps.length} paquetes…`; }).catch(() => {}))).then(() => { $('#dlam').textContent = n === ps.length ? 'Listo: el audio funciona sin internet.' : 'Faltaron algunos paquetes; inténtalo de nuevo con conexión.'; b.disabled = false; }); }
    const g = b.parentElement.id, v = b.dataset.v;
    if (g === 'smode') S.mode = v; if (g === 'smac') S.mac = v === '1'; if (g === 'srate') S.rate = +v; if (g === 'ssfx') S.sfx = v === '1'; if (g === 'sfree') S.free = v === '1';
    b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    if (g === 'smode') A.play([['Salvē! Ego Noctua sum.', 'N']]);
    save(); if (S.view === 'home') home(); else if (S.view === 'lesson' && !answered && cur.t !== 'talk' && cur.t !== 'ask') (VIEWS[cur.t] || VIEWS.mc)();
  });
};

/* ---------- Instalar (Android / iPhone) ---------- */
const install = async () => {
  if (deferred) { deferred.prompt(); try { await deferred.userChoice; } catch(e) {} deferred = null; return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const box = document.createElement('div'); box.className = 'sheet';
  const steps = ios
    ? ['Abre esta página en <b>Safari</b>.', 'Toca el botón <b>Compartir</b> (el cuadrado con la flecha hacia arriba).', 'Elige <b>Agregar a pantalla de inicio</b> y luego <b>Agregar</b>.']
    : ['Abre esta página en <b>Chrome</b>.', 'Toca el menú <b>⋮</b> (arriba a la derecha).', 'Elige <b>Instalar aplicación</b> o <b>Agregar a la pantalla principal</b>.'];
  box.innerHTML = `<div role="dialog" aria-label="Instalar"><div class="row"><h3 class="grow">Instalar en ${ios ? 'iPhone' : 'Android'}</h3><button class="ib" id="sx2" aria-label="Cerrar">${ICON.close}</button></div><ol class="es-list">${steps.map(x => `<li>${x}</li>`).join('')}</ol><p style="margin-top:12px">Después, Lucerna aparece con su ícono de lámpara y funciona sin conexión.</p></div>`;
  $('.phone').appendChild(box);
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('#sx2')) box.remove(); });
};

/* ---------- Glosa emergente de una palabra de los episodios ---------- */
const showPop = el => {
  const k = el.dataset.k, v = VOCAB[k], f = el.dataset.f;
  if (!v) return;
  document.querySelectorAll('.w.on').forEach(x => x.classList.remove('on')); el.classList.add('on');
  const [, pf, enc] = window.LMORPH.find(FORMS, f); const an = [...new Set(PARSE[pf] || [])].filter(a => a && a !== 'palabra invariable').slice(0, 3);
  const al = (PARSE[pf] || {}).alt, alt = al ? Object.entries(al).filter(([k2]) => VOCAB[k2]).slice(0, 2).map(([k2, as]) => `<div class="rad">También puede ser: <b style="display:inline">${esc(M(VOCAB[k2].la.split(',')[0]))}</b> (${esc(VOCAB[k2].es)}): ${esc([...new Set(as)].slice(0, 2).join(' · '))}</div>`).join('') : '';
  $('#popl').innerHTML = `<div class="pop" role="dialog" aria-label="Glosa"><span class="pic">${v.pic ? pic(v.pic) : `<span style="display:grid;place-items:center;height:100%;font-family:Alegreya;font-size:26px;font-weight:700;color:var(--red)">${esc(M(f)[0])}</span>`}</span>
    <div><b>${esc(M(f))}</b><span class="def">${esc(M(v.la))}</span>${v.def ? `<span class="def">${esc(M(v.def))}</span>` : ''}<div class="es">${esc(v.es)}</div>${enc ? `<div class="rad">-${enc}: ${({que:'«y» pegado al final', ne:'partícula de pregunta', ve:'«o» pegado al final'})[enc]}</div>` : ''}${an.length ? `<div class="rad"><b style="font-family:Nunito;font-size:12px;display:inline">${esc(M(f))}:</b> ${esc(an.join(' · '))}</div>` : ''}${v.rad ? `<div class="rad">→ ${esc(v.rad)}</div>` : ''}${alt}</div>
    <div style="display:grid;gap:6px">${playBtn(`data-word="${esc(f)}"`)}<button class="ib" id="popx" aria-label="Cerrar" style="width:40px;height:40px">${ICON.close}</button></div></div>`;
  A.play([[f, 'N']], $('#popl [data-word]'));
};

/* ---------- Eventos ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button, .w, input');
  if (!b) { if (!e.target.closest('.pop')) $('#popl').innerHTML = ''; return; }
  if (b.classList.contains('w')) { if (b.dataset.ri != null) parsePop(+b.dataset.ri, +b.dataset.vi, +b.dataset.ti); else showPop(b); return; }
  const id = b.id, ds = b.dataset;
  if (id === 'popx') { $('#popl').innerHTML = ''; return; }
  if (ds.addl) { srsUpdate(ds.addl, false); S.srs[ds.addl].d = today(); b.disabled = true; b.textContent = 'Ya está en tu Lexicon'; save(); return; }
  if (id === 'gear') return settings();
  if (id === 'inst') return install();
  if (id === 'home') return home();
  if (id === 'quit') { if (S.lesson === 'cert' || confirm('¿Salir de la lección? Tu progreso del capítulo se guarda.')) home(); return; }
  if (ds.go) return start(ds.go);
  if (id === 'srs') return start('srs');
  if (id === 'cert') {
    return page('Certāmen', `<p class="q es">Analiza formas latinas de los capítulos que ya terminaste.</p>
      <div class="tgrid"><button class="tg" id="csolo"><b>Sōlus</b><span>90 segundos, tú solo</span><small>Mejor marca: ${S.best || 0}</small></button><button class="tg" id="cteam"><b>Turmae</b><span>Dos equipos en clase, con el video beam</span><small>El docente lee y suma puntos</small></button></div>
      <p class="small">El Certāmen usa las formas de los episodios y textos de los capítulos que ya terminaste (o de todos, en modo docente).</p>`);
  }
  if (id === 'csolo') return start('cert');
  if (id === 'cteam') { const q = certPool().slice(0, 20); if (!q.length) return toast('Termina primero un capítulo (o activa el modo docente).'); S.team = {q, i: 0, sc: [0, 0], names: ['Turma A', 'Turma B'], show: false}; return teamPage(); }
  if (ds.pt != null) { S.team.sc[+ds.pt]++; return teamPage(); }
  if (id === 'tshow') { S.team.show = !S.team.show; return teamPage(); }
  if (id === 'tnext') { S.team.i++; S.team.show = false; return teamPage(); }
  if (id === 'gram' || ds.gram) return gramPage(ds.gram);
  if (id === 'rut' || ds.via) return viaPage(ds.via);
  if (id === 'tab') return tabPage();
  if (id === 'next') return next();
  if (id === 'check') return check();
  if (id === 'aux' || id === 'aux2') { S.aux = !S.aux; save(); return (VIEWS[cur.t] || VIEWS.mc)(); }
  if (id === 'scanb') { S.scan = !S.scan; return VIEWS.reading(); }
  if (id === 'ptxt') { const p = S.queue.find(x => x.t === 'ptext' && !x.alt); if (p) { const keep = $('#foot').innerHTML; const c0 = cur; cur = p; VIEWS.ptext(); cur = c0; $('#foot').innerHTML = keep; } return; }
  if (id === 'rec') return record();
  if (id === 'mine') { if (myUrl) { A.stop(); A.el.src = myUrl; A.el.playbackRate = 1; A.el.play(); } return; }
  if (id === 'all') return A.play(CH().story.map((l, k) => [l.la, l.w, $('#l' + k)]), b);
  if (id === 'rall') { const r = LECT.find(x => x.id === CH().lectio); return A.play(r.v.map((v, k) => [rText(v), 'N', $('#v' + k)]), b); }
  if (id === 'pall') return A.play(cur.paras.map((p, k) => [p, 'N', $('#pp' + k)]), b);
  if (ds.line != null) { const l = CH().story[+ds.line]; return A.play([[l.la, l.w, $('#l' + ds.line)]], b); }
  if (ds.rv != null) { const r = LECT.find(x => x.id === CH().lectio); return A.play([[rText(r.v[+ds.rv]), 'N', $('#v' + ds.rv)]], b); }
  if (ds.para != null) return A.play([[cur.paras[+ds.para], 'N', $('#pp' + ds.para)]], b);
  if (ds.ml != null) return A.play([[cur.lines[+ds.ml][0], 'N']], b);
  if (ds.word) return A.play([[ds.word, 'N']], b);
  if (ds.vw) return A.play([[ds.vw, 'N']], b);
  if (ds.say) {
    const s = ds.say;
    if (s === 'q') return A.play([[cur.q, cur.w || 'C']], b);
    if (s === 'big') return A.play([[cur.say, 'N']], b);
    if (s === 's') { const SE = (CH().sents || {})[cur.sent] || Object.values(CH().sents || {})[0]; return A.play([[SE.la, 'N']], b); }
    if (s === 'c') { const turn = cur.turns[talk.k]; return A.play([[turn.c, turn.w || cur.turns[0].w || 'C', $('#cl')]], b); }
    if (s === 'y') return A.play([[$('#recbox').dataset.text, 'Y']], b);
    if (s === 'w') return A.play([[VOCAB[cur.items[cur.j][0]].la.split(',')[0], 'N']], b);
  }
  if (ds.c != null && b.tagName === 'INPUT') { S.cando[S.lesson] = S.cando[S.lesson] || {}; S.cando[S.lesson][ds.c] = b.checked; save(); return; }
  if (answered) return;
  if (ds.o != null) {
    picked = +ds.o;
    document.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('sel', x === b));
    if (cur.t === 'cloze') $('#gap').textContent = M(cur.o[picked]);
    return enable();
  }
  if (ds.b != null) { b.classList.add('used'); built.push(ds.w); $('#ans').insertAdjacentHTML('beforeend', `<button class="tile" data-rm="${built.length - 1}" data-from="${ds.b}">${esc(M(ds.w))}</button>`); return enable(); }
  if (ds.rm != null) { const i = +ds.rm; built.splice(i, 1); document.querySelector(`[data-b="${ds.from}"]`)?.classList.remove('used'); b.remove(); document.querySelectorAll('#ans [data-rm]').forEach((x, k) => x.dataset.rm = k); if (!built.length) { const c = $('#check'); if (c) c.disabled = true; } return; }
  if (ds.l != null) { document.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('sel', x === b)); pairSel = ds.l; return; }
  if (ds.r != null && pairSel != null) {
    const okp = cur.pairs.some(p => p[0] === pairSel && p[1] === ds.r);
    const lb = document.querySelector(`[data-l="${CSS.escape(pairSel)}"]`);
    if (okp) { lb.classList.add('ok'); b.classList.add('ok'); tone(true); learn(pairSel + ' ' + ds.r); pairDone++; S.oleum += 5; pairSel = null;
      if (pairDone === cur.pairs.length) { answered = true; $('#foot').className = 'foot ok'; $('#foot').innerHTML = `<div class="fb"><span class="nc happy">${noctua()}</span><div><h3 class="la">Optimē!</h3><p>${esc(M(cur.ex || 'Todas las parejas, bien unidas.'))}</p></div></div><button class="btn wide" id="next">Perge · seguir</button>`; save(); } }
    else { b.classList.add('bad'); tone(false); setTimeout(() => b.classList.remove('bad'), 450); }
    return;
  }
});
document.addEventListener('input', e => { if (e.target.id === 'note2') { S.notes[e.target.dataset.id] = e.target.value; save(); } });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('w')) { e.preventDefault(); e.target.click(); } });
/* Avance de la sección de ejercicios «pics»: varias imágenes en un mismo ítem */
const _next = next;
const boot = () => { if (S.view === 'lesson' && S.queue && LESSONS[S.lesson] && S.lesson !== 'cert') render(); else home(); };
$('#hq').innerHTML = noctua();
if ('serviceWorker' in navigator && PWA) navigator.serviceWorker.register('sw.js').catch(() => {});
boot();
window.LUCERNA_APP = {start, home, S: () => S, LESSONS, CHAPTERS, PROB, esc, toast, rank, nDone, roman, M, save};
}
