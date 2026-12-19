/* Lucerna · núcleo de contenidos: personajes, dibujos, léxico y registro de capítulos.
   Los capítulos están en capitula/*.js y se registran con LUCERNA.addChapter().
   Historia, dibujos y ejercicios originales, inspirados en el método natural de H. H. Ørberg
   (Lingua Latina per se illustrata) sin reproducir su texto. */
(function (root) {
  const plain = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  /* ---------- Personajes ---------- */
  const PEOPLE = {
    N: {name: 'Narrātor', color: '#7a4a2a'},
    L: {name: 'Lūcius', color: '#b5502f'},
    F: {name: 'Flāvia', color: '#a8322d'},
    T: {name: 'Titus', color: '#2d7f86'},
    U: {name: 'Tullia', color: '#c2417a'},
    C: {name: 'Nīciās', color: '#4b5bb5'},
    Y: {name: 'Tū', color: '#2f8a57'},
    A: {name: 'Pompōnia', color: '#6b4fa0'},
    Q: {name: 'Quīntus', color: '#3f7f3a'},
    M: {name: 'Mārcus', color: '#8a3b12'},
    O: {name: 'Orbilius', color: '#5b5b5b'},
    S: {name: 'Syra', color: '#9a6a1c'},
    H: {name: 'Hadriānus', color: '#7a1f4f'}
  };

  /* ---------- Dibujos (120 × 90) ---------- */
  const fig = (x, s, tunic, hair, extra = '') => `<g transform="translate(${x} ${90 - 70 * s}) scale(${s})"><path d="M-14 70 L-10 30 Q0 24 10 30 L14 70Z" fill="${tunic}"/><circle cx="0" cy="16" r="11" fill="#e2b48c"/><path d="M-11 14 Q0 0 11 14 Q4 8 -11 14Z" fill="${hair}"/>${extra}</g>`;
  const dog = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M28 64 C 28 48, 44 44, 66 46 C 76 46, 80 40, 84 34 L 92 30 L 100 36 L 96 46 C 92 52, 88 56, 86 64 L 84 80 L 78 80 L 76 66 L 44 66 L 42 80 L 36 80 L 34 66 C 26 66, 20 60, 18 52 C 24 58, 28 60, 28 64Z" fill="#8a5a36"/><path d="M86 30 L 84 20 L 92 28Z" fill="#6d4426"/><circle cx="92" cy="37" r="2" fill="#1b120c"/></g>`;
  const lampG = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M14 62 C 14 48, 40 44, 60 46 C 76 48, 84 50, 92 48 C 100 46, 104 52, 100 58 C 96 64, 84 68, 72 72 C 56 78, 20 78, 14 62Z" fill="#c2693a"/><ellipse cx="44" cy="54" rx="18" ry="6" fill="#a5532c"/><path d="M95 48 C 86 38, 92 26, 95 16 C 99 26, 108 38, 95 48Z" fill="#f7a524"/></g>`;
  const cols = (n, x0, w, y, h, c = '#e9cf9f') => Array.from({length: n}, (_, k) => `<rect x="${x0 + k * w}" y="${y}" width="${w * .45}" height="${h}" fill="${c}"/>`).join('');
  const PIC = {
    urbs:`<rect width="120" height="90" fill="#f6d8a8"/><rect x="0" y="40" width="120" height="50" fill="#d9b483"/><g fill="#c9a06a"><rect x="8" y="28" width="16" height="12"/><rect x="96" y="28" width="16" height="12"/></g><path d="M34 90 V40 H86 V90 H72 V62 a12 12 0 0 0 -24 0 V90Z" fill="#e9cf9f"/><rect x="30" y="34" width="60" height="8" fill="#c9a671"/><path d="M48 90 V62 a12 12 0 0 1 24 0 V90Z" fill="#7a4a2a"/>`,
    map:`<rect width="120" height="90" fill="#bfe1e3"/><path d="M22 30 C 30 18, 60 14, 86 20 C 100 22, 104 32, 98 44 C 92 58, 84 70, 66 74 C 48 78, 30 74, 24 62 C 16 50, 16 40, 22 30Z" fill="#e7c48e" stroke="#9c6b3f" stroke-width="2"/><circle cx="44" cy="54" r="5" fill="#a8322d"/><circle cx="92" cy="34" r="4" fill="#1f6f78"/><text x="44" y="70" font-size="9" text-anchor="middle" font-family="Alegreya,serif" fill="#3a1b0c">Ēmerita</text><text x="92" y="28" font-size="8" text-anchor="middle" font-family="Alegreya,serif" fill="#3a1b0c">Tarracō</text>`,
    fluvius:`<rect width="120" height="90" fill="#cfe7dc"/><path d="M0 40 C 30 30, 60 50, 120 38 V90 H0Z" fill="#3d8f97"/><path d="M8 56 q10 -6 20 0 t20 0 M50 70 q10 -6 20 0 t20 0 M70 50 q10 -6 20 0 t20 0" stroke="#bfe6ea" stroke-width="3" fill="none"/><g stroke="#4f7a3a" stroke-width="3"><path d="M10 40 v-18 M16 40 v-24 M106 36 v-20"/></g>`,
    pons:`<rect width="120" height="90" fill="#f6d8a8"/><rect y="62" width="120" height="28" fill="#3d8f97"/><rect y="30" width="120" height="10" fill="#c9a671"/><path d="M0 40 H120 V66 H108 a12 12 0 0 0 -24 0 H72 a12 12 0 0 0 -24 0 H36 a12 12 0 0 0 -24 0 H0Z" fill="#e9cf9f"/>`,
    vir:`<rect width="120" height="90" fill="#f3e1c6"/>${fig(60, 1, '#b5502f', '#4a2c1a', '<path d="M-9 20 Q0 30 9 20 Q6 28 0 28 Q-6 28 -9 20Z" fill="#4a2c1a"/>')}`,
    femina:`<rect width="120" height="90" fill="#f3e1c6"/>${fig(60, 1, '#a8322d', '#2c1a10', '<circle cx="0" cy="4" r="6" fill="#2c1a10"/>')}`,
    puer:`<rect width="120" height="90" fill="#e3f0ee"/>${fig(60, .75, '#f4f1ea', '#6a3a1e', '<circle cx="0" cy="34" r="3.5" fill="#f2b632"/>')}`,
    puella:`<rect width="120" height="90" fill="#f6e3ea"/>${fig(60, .75, '#c2417a', '#3a1b0c', '<path d="M-11 14 q-4 14 2 22 M11 14 q4 14 -2 22" stroke="#3a1b0c" stroke-width="4" fill="none"/>')}`,
    familia:`<rect width="120" height="90" fill="#f3e1c6"/>${fig(22, .95, '#b5502f', '#4a2c1a')}${fig(48, .95, '#a8322d', '#2c1a10', '<circle cx="0" cy="4" r="6" fill="#2c1a10"/>')}${fig(74, .7, '#f4f1ea', '#6a3a1e')}${fig(98, .7, '#c2417a', '#3a1b0c')}`,
    canis:`<rect width="120" height="90" fill="#eaf0dc"/>${dog(0, 0, 1)}<path d="M70 46 q4 6 10 4" stroke="#a8322d" stroke-width="3" fill="none"/>`,
    lucerna:`<rect width="120" height="90" fill="#2a1d2e"/><circle cx="92" cy="34" r="24" fill="#f2b632" opacity=".35"/>${lampG(0, 0, 1)}`,
    via:`<rect width="120" height="90" fill="#f6d8a8"/><path d="M40 90 L54 30 H66 L80 90Z" fill="#b9a284"/><g stroke="#8d7a60" stroke-width="2" fill="none"><path d="M44 76 H76 M48 60 H72 M51 46 H69"/><path d="M60 90 V30"/></g>${dog(70, 50, .45)}`,
    paed:`<rect width="120" height="90" fill="#e4e6f4"/>${fig(60, 1, '#4b5bb5', '#d8d4cc', '<path d="M-10 20 Q0 36 10 20 Q6 30 0 32 Q-6 30 -10 20Z" fill="#d8d4cc"/><path d="M-14 40 L14 64" stroke="#e9e4da" stroke-width="7"/>')}`,
    avia:`<rect width="120" height="90" fill="#efe6f6"/>${fig(60, .95, '#6b4fa0', '#e8e4ec', '<circle cx="0" cy="4" r="6" fill="#e8e4ec"/><path d="M22 70 L26 20" stroke="#7a4a2a" stroke-width="4"/>')}`,
    domus:`<rect width="120" height="90" fill="#f6e5c8"/><path d="M10 40 L60 12 L110 40Z" fill="#b5502f"/><rect x="18" y="40" width="84" height="46" fill="#ecd3a6"/><rect x="50" y="56" width="20" height="30" fill="#7a4a2a"/><rect x="26" y="50" width="14" height="12" fill="#5a3a22"/><rect x="80" y="50" width="14" height="12" fill="#5a3a22"/><rect x="56" y="40" width="8" height="6" fill="#3d8f97"/>`,
    atrium:`<rect width="120" height="90" fill="#ecd3a6"/><rect x="20" y="10" width="80" height="14" fill="#a5532c"/><rect x="40" y="62" width="40" height="18" fill="#3d8f97"/><path d="M40 62 h40 v4 h-40z" fill="#c9a671"/>${cols(4, 14, 28, 24, 56, '#f4ead7')}`,
    forum:`<rect width="120" height="90" fill="#f6d8a8"/><path d="M18 30 L60 10 L102 30Z" fill="#c9a671"/><rect x="18" y="30" width="84" height="6" fill="#b89462"/>${cols(6, 22, 14, 36, 40, '#f4ead7')}<rect x="14" y="76" width="92" height="8" fill="#c9a671"/><rect y="84" width="120" height="6" fill="#b9a284"/>`,
    schola:`<rect width="120" height="90" fill="#efe9dc"/><rect x="10" y="12" width="40" height="28" rx="3" fill="#3a4a3a"/><path d="M16 22 h28 M16 30 h20" stroke="#e8e4d8" stroke-width="2"/>${fig(80, .95, '#5b5b5b', '#cfc9bf', '<path d="M14 36 L30 20" stroke="#7a4a2a" stroke-width="3"/>')}${fig(26, .6, '#f4f1ea', '#6a3a1e')}${fig(48, .6, '#c2417a', '#3a1b0c')}`,
    theatrum:`<rect width="120" height="90" fill="#f6d8a8"/><path d="M6 80 A54 54 0 0 1 114 80Z" fill="#d9b483"/><path d="M16 80 A44 44 0 0 1 104 80 M26 80 A34 34 0 0 1 94 80 M36 80 A24 24 0 0 1 84 80" stroke="#b89462" stroke-width="3" fill="none"/><rect x="30" y="74" width="60" height="10" fill="#a5532c"/><circle cx="60" cy="60" r="7" fill="#f4f1ea"/><path d="M56 59 h2 M62 59 h2 M56 64 q4 3 8 0" stroke="#3a1b0c" stroke-width="1.5" fill="none"/>`,
    cena:`<rect width="120" height="90" fill="#f3e1c6"/><ellipse cx="60" cy="62" rx="44" ry="14" fill="#8a5a36"/><ellipse cx="60" cy="58" rx="44" ry="14" fill="#b07a4a"/><circle cx="44" cy="56" r="7" fill="#c2417a"/><circle cx="62" cy="54" r="6" fill="#4f7a3a"/><path d="M74 50 q8 -10 14 0z" fill="#e2b04a"/><rect x="52" y="42" width="6" height="12" fill="#7a2a1c"/>`,
    thermae:`<rect width="120" height="90" fill="#e3f0ee"/><path d="M10 40 A50 30 0 0 1 110 40 V44 H10Z" fill="#c9a671"/><rect x="10" y="44" width="100" height="40" fill="#ecd3a6"/><rect x="20" y="58" width="80" height="22" fill="#7cc0c2"/><path d="M30 52 q4 -8 0 -14 M60 52 q4 -8 0 -14 M90 52 q4 -8 0 -14" stroke="#ffffff" stroke-width="2" fill="none" opacity=".8"/>`,
    miles:`<rect width="120" height="90" fill="#efe1d0"/>${fig(60, 1, '#a8322d', '#4a2c1a', '<path d="M-12 12 Q0 -6 12 12 Z" fill="#b8b8b8"/><path d="M0 -4 v-8" stroke="#a8322d" stroke-width="5"/><rect x="14" y="30" width="16" height="30" rx="4" fill="#a8322d" stroke="#f2b632" stroke-width="2"/>')}`,
    iter:`<rect width="120" height="90" fill="#f6d8a8"/><path d="M0 70 C 30 60, 70 76, 120 60 V90 H0Z" fill="#b9a284"/><circle cx="40" cy="74" r="9" fill="none" stroke="#5a3a22" stroke-width="3"/><circle cx="74" cy="74" r="9" fill="none" stroke="#5a3a22" stroke-width="3"/><rect x="30" y="52" width="54" height="16" fill="#a5532c"/><path d="M84 60 L104 54" stroke="#5a3a22" stroke-width="3"/><rect x="98" y="8" width="6" height="40" fill="#c9a671"/><text x="101" y="20" font-size="7" text-anchor="middle" fill="#3a1b0c">M</text>`,
    mercatus:`<rect width="120" height="90" fill="#f6e5c8"/><path d="M6 30 h108 l-8 12 h-92z" fill="#a8322d"/><path d="M6 30 h18 l-4 12 h-10z M42 30 h18 l-4 12 h-10z M78 30 h18 l-4 12 h-10z" fill="#f4ead7"/><rect x="14" y="42" width="92" height="40" fill="#c9a671"/><circle cx="30" cy="56" r="7" fill="#e2763a"/><circle cx="46" cy="58" r="7" fill="#c2417a"/><path d="M62 52 q8 -12 16 0z" fill="#4f7a3a"/><rect x="84" y="50" width="14" height="16" fill="#8a5a36"/>`,
    aquaeductus:`<rect width="120" height="90" fill="#cfe7f0"/><rect y="14" width="120" height="8" fill="#c9a671"/><path d="M0 22 H120 V48 H112 a10 10 0 0 0 -20 0 H84 a10 10 0 0 0 -20 0 H56 a10 10 0 0 0 -20 0 H28 a10 10 0 0 0 -20 0 H0Z" fill="#b5502f"/><path d="M0 48 H120 V90 H108 a12 16 0 0 0 -24 0 H72 a12 16 0 0 0 -24 0 H36 a12 16 0 0 0 -24 0 H0Z" fill="#c7643a"/><rect y="10" width="120" height="4" fill="#3d8f97"/>`,
    officina:`<rect width="120" height="90" fill="#efe1d0"/><path d="M20 84 V40 a20 20 0 0 1 40 0 V84Z" fill="#8a5a36"/><path d="M30 84 V56 a10 10 0 0 1 20 0 V84Z" fill="#f2b632"/><path d="M34 84 V64 a6 6 0 0 1 12 0 V84Z" fill="#e0662c"/>${lampG(56, 30, .5)}${lampG(70, 46, .45)}`,
    circus:`<rect width="120" height="90" fill="#f6d8a8"/><ellipse cx="60" cy="56" rx="56" ry="26" fill="#d9b483"/><rect x="24" y="52" width="72" height="8" rx="4" fill="#c9a671"/><path d="M30 44 l12 -4 l4 8 z" fill="#a8322d"/><path d="M80 66 l12 -4 l4 8 z" fill="#1f6f78"/><circle cx="34" cy="50" r="3" fill="#5a3a22"/><circle cx="86" cy="72" r="3" fill="#5a3a22"/>`,
    fabula:`<rect width="120" height="90" fill="#e1eccd"/><path d="M0 50 C 30 40, 60 56, 120 46 V62 H0Z" fill="#7cc0c2"/><rect y="62" width="120" height="28" fill="#9fbf6a"/><g transform="translate(12 34) scale(.5)" fill="#6a6a72"><path d="M28 64 C 28 48, 44 44, 66 46 C 76 46, 80 40, 84 34 L 90 22 L 94 34 L 100 38 L 96 46 C 92 52, 88 56, 86 64 L 84 80 L 78 80 L 76 66 L 44 66 L 42 80 L 36 80 L 34 66 C 26 66, 18 60, 10 50 C 20 56, 28 60, 28 64Z"/></g><g transform="translate(84 58)"><ellipse cx="0" cy="0" rx="14" ry="9" fill="#f4f1ea"/><circle cx="12" cy="-6" r="6" fill="#f4f1ea"/><path d="M-8 8 v8 M8 8 v8" stroke="#3a3a3a" stroke-width="2"/></g>`,
    navis:`<rect width="120" height="90" fill="#cfe7f0"/><rect y="60" width="120" height="30" fill="#3d8f97"/><path d="M20 60 h80 l-10 14 h-60z" fill="#8a5a36"/><path d="M60 14 v46" stroke="#5a3a22" stroke-width="3"/><path d="M62 18 q26 16 0 36z" fill="#f4ead7"/><path d="M8 70 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0" stroke="#bfe6ea" stroke-width="2" fill="none"/>`,
    imperator:`<rect width="120" height="90" fill="#efe1f0"/>${fig(60, 1, '#7a1f4f', '#4a2c1a', '<path d="M-12 8 q12 -10 24 0" stroke="#4f7a3a" stroke-width="4" fill="none"/><path d="M-9 20 Q0 30 9 20 Q6 28 0 28 Q-6 28 -9 20Z" fill="#4a2c1a"/><path d="M-14 36 L14 60" stroke="#f2b632" stroke-width="4"/>')}`,
    liber:`<rect width="120" height="90" fill="#f3e9d6"/><rect x="16" y="22" width="88" height="48" fill="#efdcb2"/><rect x="10" y="18" width="10" height="56" rx="5" fill="#8a5a2b"/><rect x="100" y="18" width="10" height="56" rx="5" fill="#8a5a2b"/><path d="M28 34 h64 M28 42 h56 M28 50 h62 M28 58 h40" stroke="#8a6a44" stroke-width="2"/>`,
    ius:`<rect width="120" height="90" fill="#efe6dc"/><path d="M60 14 v60" stroke="#5a3a22" stroke-width="4"/><path d="M24 30 h72" stroke="#5a3a22" stroke-width="4"/><path d="M24 30 l-12 26 h24z M96 30 l-12 26 h24z" fill="#c9a671" stroke="#5a3a22" stroke-width="2"/><rect x="44" y="74" width="32" height="8" fill="#5a3a22"/>`,
    caelum:`<rect width="120" height="90" fill="#1b2442"/><circle cx="88" cy="26" r="12" fill="#f1ead2"/><g fill="#fff"><circle cx="20" cy="18" r="1.5"/><circle cx="40" cy="30" r="1"/><circle cx="60" cy="14" r="1.5"/><circle cx="30" cy="50" r="1"/><circle cx="100" cy="60" r="1.5"/><circle cx="70" cy="44" r="1"/></g><path d="M0 74 C 30 66, 70 80, 120 70 V90 H0Z" fill="#2a365e"/>`,
    tabula:`<rect width="120" height="90" fill="#f3e9d6"/><rect x="18" y="14" width="84" height="62" rx="4" fill="#3a4a3a"/><text x="60" y="38" font-size="13" text-anchor="middle" font-family="Cinzel,serif" fill="#e8e4d8">I II III</text><text x="60" y="60" font-size="13" text-anchor="middle" font-family="Cinzel,serif" fill="#e8e4d8">X L C</text>`,
    villa:`<rect width="120" height="90" fill="#dfeccf"/><rect y="64" width="120" height="26" fill="#9fbf6a"/><path d="M14 44 L44 28 L74 44Z" fill="#b5502f"/><rect x="20" y="44" width="48" height="22" fill="#ecd3a6"/><g fill="#4f7a3a"><circle cx="90" cy="48" r="10"/><circle cx="104" cy="52" r="8"/></g><path d="M90 58 v8 M104 60 v6" stroke="#6d4426" stroke-width="3"/>`
  };

  /* ---------- Léxico ----------
     Cada ficha: {la:'enunciado', def:'glosa en latín', es:'significado', pic?, rad?:'derivados', f?:'formas extra'}.
     Del enunciado se generan las formas flexionadas para que cada palabra del texto sea tocable. */
  const VOCAB = {}, STRONG = {}, LEMMA = {}, WEAK = {}, EXACT = {};
  const E12 = ['us','a','um','i','ae','o','am','os','as','orum','arum','is','e'];
  const E3 = ['is','i','em','e','es','um','ibus','ium','ia','a'];
  const PN = ['m','s','t','mus','tis','nt'], PP = ['r','ris','tur','mur','mini','ntur'];
  const GTAG = /\b(m|f|n)\.(\s*\/\s*(m|f|n)\.)?\s*(pl\.)?\s*$/;
  const gen = (la) => {
    let s = plain(la).replace(/\(.*?\)/g, ' ').replace(/[?!¡¿=]/g, ' ');
    const g = (s.match(GTAG) || [])[0] || '';
    s = s.replace(GTAG, '').trim();
    const pt = s.split(',').map(x => x.trim()).filter(Boolean);
    const out = new Set();
    if (!pt.length) return out;
    const w0 = pt[0].split(/\s+/)[0].replace(/^-/, '');
    out.add(w0);
    const add = (st, ends) => ends.forEach(e => out.add(st + e));
    const p1 = pt[1] || '', p2 = pt[2] || '', p3 = pt[3] || '';
    /* verbos: amō, amāre, amāvī, amātum · loquor, loquī, locūtus sum */
    if (pt.length >= 2 && /(o|or)$/.test(w0) && /^[a-z]+(are|ere|ire|ari|eri|iri|i)$/.test(p1)) {
      const dep = /or$/.test(w0), inf = p1;
      let c, st;
      if (/(are|ari)$/.test(inf)) { c = 1; st = inf.replace(/(are|ari)$/, ''); }
      else if (/(ire|iri)$/.test(inf)) { c = 4; st = inf.replace(/(ire|iri)$/, ''); }
      else if (/(ere|eri)$/.test(inf) && /eo(r)?$/.test(w0)) { c = 2; st = inf.replace(/(ere|eri)$/, ''); }
      else { c = /io(r)?$/.test(w0) ? 5 : 3; st = w0.replace(/(io|o)(r)?$/, ''); }
      const th = {1:'a',2:'e',3:'e',5:'ie',4:'ie'}[c];
      const actInf = st + {1:'are',2:'ere',3:'ere',5:'ere',4:'ire'}[c];
      add(st, {1:['o','as','at','amus','atis','ant','a','ate'],2:['eo','es','et','emus','etis','ent','e','ete'],3:['o','is','it','imus','itis','unt','e','ite'],5:['io','is','it','imus','itis','iunt','e','ite'],4:['io','is','it','imus','itis','iunt','i','ite']}[c]);
      out.add(actInf);
      add(st + th + 'ba', PN); add(st + th + 'ba', PP);
      if (c <= 2) add(st + th + 'b', ['o','is','it','imus','itis','unt','or','eris','itur','imur','imini','untur']);
      else add(st + (c === 3 ? '' : 'i'), ['am','es','et','emus','etis','ent','ar','eris','etur','emur','emini','entur']);
      const sv = {1:'e',2:'ea',3:'a',5:'ia',4:'ia'}[c];
      add(st + sv, PN); add(st + sv, PP); add(actInf, PN); add(actInf, PP);
      add(st, {1:['or','aris','atur','amur','amini','antur','ari','are'],2:['eor','eris','etur','emur','emini','entur','eri','ere'],3:['or','eris','itur','imur','imini','untur','i','ere'],5:['ior','eris','itur','imur','imini','iuntur','i','ere'],4:['ior','iris','itur','imur','imini','iuntur','iri','ire']}[c]);
      out.add(st + {1:'ans',2:'ens',3:'ens',5:'iens',4:'iens'}[c]);
      add(st + {1:'ant',2:'ent',3:'ent',5:'ient',4:'ient'}[c], E3);
      add(st + {1:'and',2:'end',3:'end',5:'iend',4:'iend'}[c], E12);
      const perf = dep ? '' : p2.split(/\s+/)[0];
      if (perf && /i$/.test(perf)) add(perf.slice(0, -1), ['i','isti','it','imus','istis','erunt','ere','eram','eras','erat','eramus','eratis','erant','ero','eris','erit','erimus','eritis','erint','erim','issem','isses','isset','issemus','issetis','issent','isse']);
      const sup = dep ? p2.split(/\s+/)[0] : p3.split(/\s+/)[0];
      if (sup && /(um|us)$/.test(sup)) { const ss = sup.replace(/(um|us)$/, ''); add(ss, E12); add(ss + 'ur', E12); }
      return out;
    }
    /* adjetivos de la 1.ª y 2.ª: bonus, -a, -um · pulcher, pulchra, pulchrum */
    if (/um$/.test(p2) && (/^-[a-z]*a$/.test(p1) || /a$/.test(p1))) {
      let st;
      if (!/^-/.test(p1)) st = p1.slice(0, -1);
      else if (/us$/.test(w0)) st = w0.slice(0, -2);
      else if (p1 === '-era') st = w0;
      else st = w0.replace(/er$/, 'r');
      add(st, E12); add(st + 'ior', ['', 'es', 'em', 'is', 'i', 'e', 'um', 'ibus', 'a']); out.add(st + 'ius');
      add(/er$/.test(w0) ? w0 + 'rim' : st + 'issim', E12); out.add(st + 'iter');
      return out;
    }
    /* adjetivos de la 3.ª: fortis, -e · ingēns, ingentis · ācer, ācris, ācre */
    if (!g && p1 && (/^-?e$/.test(p1) || (/is$/.test(p1) && !/^-/.test(p1) && (!p2 || /e$/.test(p2))))) {
      const st = /^-?e$/.test(p1) ? w0.replace(/is$/, '') : p1.slice(0, -2);
      add(st, E3); add(st + 'ior', ['', 'es', 'em', 'is', 'i', 'e', 'um', 'ibus', 'a']); out.add(st + 'ius');
      add(/er$/.test(w0) ? w0 + 'rim' : /il$/.test(st) ? st + 'lim' : st + 'issim', E12); add(st, ['iter', 'er']);
      return out;
    }
    /* sustantivos */
    if (p1) {
      const q = p1.replace(/^-/, ''), abbr = /^-/.test(p1);
      if (q === 'ae' || (!abbr && /ae$/.test(q) && /a$/.test(w0))) { add(w0.replace(/a$/, ''), ['a','ae','am','arum','is','as','abus']); return out; }
      if (q === 'arum') { add(w0.replace(/ae$/, ''), ['ae','arum','is','as']); return out; }
      if (q === 'orum') { add(w0.replace(/(i|a)$/, ''), ['i','orum','is','os','a']); return out; }
      if (q === 'us') { add(w0.replace(/(us|u)$/, ''), ['us','ui','um','u','uum','ibus','ua','ubus']); return out; }
      if (q === 'ei' || (!abbr && /ei$/.test(q))) { add(w0.replace(/es$/, ''), ['es','ei','em','e','erum','ebus']); return out; }
      if (q === 'ii' || q === 'i' || q === 'ri' || (!abbr && /i$/.test(q))) {
        let st = abbr ? w0.replace(/(us|um)$/, '') : q.slice(0, -1);
        if (abbr && q === 'i' && /(er|ir)$/.test(w0)) st = w0;
        if (abbr && q === 'ri') st = w0.replace(/er$/, 'r');
        if (/n\./.test(g)) add(st, ['um','i','o','a','orum','is']); else add(st, ['us','i','o','um','e','orum','is','os']);
        if (q === 'ii') { out.add(st); add(st, ['i','o','um','a','orum','is','os','us']); }
        return out;
      }
      if (/is$/.test(q)) {
        let st;
        if (!abbr) st = q.slice(0, -2);
        else if (q === 'is') st = w0.replace(/(is|es)$/, '');
        else { const k = w0.lastIndexOf(q[0]); st = (k > 0 ? w0.slice(0, k) : w0) + q.slice(0, -2); }
        add(st, E3); out.add(st + 'im');
        return out;
      }
    }
    return out;
  };
  const addWords = (vocab, forms) => {
    Object.entries(vocab).forEach(([k, v]) => {
      if (VOCAB[k]) return;
      VOCAB[k] = v;
      const lem = plain(v.la.split(/[,\s(]/)[0]).replace(/^-/, '').replace(/[?!]/g, '');
      if (lem && !LEMMA[lem]) LEMMA[lem] = k;
      if (v.f) v.f.split(/\s+/).filter(Boolean).forEach(f => { STRONG[plain(f)] = k; });
      if (!v.nog) gen(v.la).forEach(f => { if (!WEAK[f]) WEAK[f] = k; });
    });
    /* Una forma escrita con macrones (p. ej. «lēge») se guarda tal cual: así no pisa a «lege» (imperativo). */
    if (forms) Object.entries(forms).forEach(([f, k]) => { const e = f.normalize('NFC').toLowerCase(); if (plain(e) !== e) EXACT[e] = k; else STRONG[plain(f)] = k; });
  };
  const find = w => {
    const e = String(w).normalize('NFC').toLowerCase();
    if (EXACT[e]) return EXACT[e];
    w = plain(w);
    const look = x => STRONG[x] || LEMMA[x] || WEAK[x];
    let k = look(w);
    if (k) return k;
    for (const en of ['que', 'ne', 've']) if (w.length > en.length + 1 && w.endsWith(en) && (k = look(w.slice(0, -en.length)))) return k;
    return null;
  };

  /* ---------- Capítulos y rutas ---------- */
  const CH = [], RUTAE = [];
  const addChapter = ch => { if (ch.vocab) addWords(ch.vocab, ch.forms); if (ch.people) Object.assign(PEOPLE, ch.people); CH.push(ch); CH.sort((a, b) => a.order - b.order); };
  const addRutae = list => RUTAE.push(...list);
  const GRADUS = [
    {n: 1, la: 'Fundamenta', es: 'Los cimientos: la casa y la ciudad de Emerita', rank: 'aedīlis'},
    {n: 2, la: 'Urbs', es: 'La ciudad: un tío soldado, el mercado y las fábulas', rank: 'praetor'},
    {n: 3, la: 'Prōvincia', es: 'Tito viaja a Tarraco cuando llega Adriano', rank: 'cōnsul'},
    {n: 4, la: 'Auctōrēs', es: 'Los grandes autores, en su latín original', rank: 'cēnsor'}
  ];

  root.LUCERNA = {PEOPLE, PIC, fig, VOCAB, find, addWords, addChapter, addRutae, CH, RUTAE, GRADUS, plain, gen};
})(window);
