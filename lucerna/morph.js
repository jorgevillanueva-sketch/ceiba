/* Lucerna · Morphologia: genera todas las formas de una palabra latina a partir de su enunciado de diccionario.
   Así cada palabra del texto se puede tocar y analizar sin escribir a mano miles de formas.
   Enunciados admitidos (con macrones):
     sustantivos  puella, -ae f. · fluvius, -iī m. · puer, -ī m. · ager, agrī m. · dōnum, -ī n. · urbs, urbis f. · nōmen, -inis n.
                  manus, -ūs f. · cornū, -ūs n. · rēs, reī f. · līberī, -ōrum m. pl. · arma, -ōrum n. pl.
     adjetivos    bonus, -a, -um · pulcher, -chra, -chrum · līber, -era, -erum · fortis, -e · ācer, ācris, ācre · fēlīx, -īcis · ingēns, -entis
     verbos       amō, -āre, -āvī, -ātum · videō, -ēre, vīdī, vīsum · legō, -ere, lēgī, lēctum · capiō, -ere, cēpī, captum · audiō, -īre, -īvī, -ītum
                  loquor, loquī, locūtus sum (deponente) · y los irregulares sum, possum, eō, ferō, volō, nōlō, mālō, fīō
     invariables  cualquier otra cosa (et, in (+ abl.), ubi?) se toma tal cual.
   Cada forma lleva su análisis en español: «acusativo singular», «3.ª persona del plural, presente de indicativo activo»… */
(function (root) {
  const MAC = {'ā':'a','ē':'e','ī':'i','ō':'o','ū':'u','ȳ':'y','Ā':'A','Ē':'E','Ī':'I','Ō':'O','Ū':'U'};
  const plain = s => s.normalize('NFC').replace(/[āēīōūȳĀĒĪŌŪ]/g, c => MAC[c]).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/j/g, 'i');
  const CASES = ['nom','gen','dat','acc','abl','voc'];
  const CN = {nom:'nominativo', gen:'genitivo', dat:'dativo', acc:'acusativo', abl:'ablativo', voc:'vocativo', loc:'locativo'};
  const GN = {m:'masculino', f:'femenino', n:'neutro'};
  const NN = {s:'singular', p:'plural'};
  const shortV = s => s; // marcador

  /* ---------- Sustantivos ---------- */
  const D1 = {s:['a','ae','ae','am','ā','a'], p:['ae','ārum','īs','ās','īs','ae']};
  const D2m = {s:['us','ī','ō','um','ō','e'], p:['ī','ōrum','īs','ōs','īs','ī']};
  const D2n = {s:['um','ī','ō','um','ō','um'], p:['a','ōrum','īs','a','īs','a']};
  const D3 = {s:['', 'is','ī','em','e',''], p:['ēs','um','ibus','ēs','ibus','ēs']};
  const D3n = {s:['', 'is','ī','','e',''], p:['a','um','ibus','a','ibus','a']};
  const D4 = {s:['us','ūs','uī','um','ū','us'], p:['ūs','uum','ibus','ūs','ibus','ūs']};
  const D4n = {s:['ū','ūs','ū','ū','ū','ū'], p:['ua','uum','ibus','ua','ibus','ua']};
  const D5 = {s:['ēs','ēī','ēī','em','ē','ēs'], p:['ēs','ērum','ēbus','ēs','ēbus','ēs']};

  const nounForms = (nom, gen, g, opts={}) => {
    const out = []; // [forma, análisis]
    const add = (num, tab, stem, nomS) => CASES.forEach((c, i) => {
      let f;
      if (num === 's' && (c === 'nom' || c === 'voc') && nomS != null) f = nomS;
      else if (num === 's' && c === 'acc' && nomS != null && tab === D3n) f = nomS;
      else f = stem + tab[num][i];
      out.push([f, `${CN[c]} ${NN[num]}`]);
    });
    const pl = opts.pl, sg = opts.sg;
    let decl = 0, stem, tab, nomS = null, tabP;
    if (gen.endsWith('ae') && !gen.endsWith('ēī')) { decl = 1; stem = gen.slice(0, -2); tab = D1; if (!nom.endsWith('a') && !pl) nomS = nom; }
    else if (gen.endsWith('ārum')) { decl = 1; stem = gen.slice(0, -4); tab = D1; }
    else if (gen.endsWith('ōrum')) { decl = 2; stem = gen.slice(0, -4); tab = g === 'n' ? D2n : D2m; }
    else if (gen.endsWith('ūs')) { decl = 4; stem = gen.slice(0, -2); tab = nom.endsWith('ū') ? D4n : D4; }
    else if ((gen.endsWith('ēī') || gen.endsWith('eī')) && nom.endsWith('ēs')) { decl = 5; stem = gen.slice(0, gen.endsWith('ēī') ? -2 : -2); tab = D5; if (gen.endsWith('eī')) { tab = {s:['ēs','eī','eī','em','ē','ēs'], p:D5.p}; } }
    else if (gen.endsWith('ī')) { decl = 2; stem = gen.slice(0, -1); tab = g === 'n' ? D2n : D2m;
      if (g !== 'n' && !nom.endsWith('us')) nomS = nom; // puer, ager, vir
      if (nom.endsWith('ius') && g !== 'n') { tab = {s:['us','ī','ō','um','ō',''], p:D2m.p}; } // fluvius → voc. fluvī (hecho abajo)
    }
    else if (gen.endsWith('is')) { decl = 3; stem = gen.slice(0, -2);
      const neut = g === 'n'; tab = neut ? D3n : D3; nomS = nom;
      let istem = opts.i;
      if (istem == null) {
        const syl = w => (plain(w).match(/[aeiouy]+/g) || []).length;
        if (!neut && /(is|ēs)$/.test(nom) && syl(nom) === syl(gen)) istem = true;          // cīvis, cīvis
        else if (!neut && syl(nom) === 1 && /[^aeiouyāēīōū]{2}$/.test(stem)) istem = true;  // urbs, urbis; nox, noctis (stem noct)
        else if (neut && /(e|al|ar)$/.test(nom)) istem = true;                              // mare, animal
        else istem = false;
      }
      if (istem) {
        tab = neut ? {s:['', 'is','ī','','ī',''], p:['ia','ium','ibus','ia','ibus','ia']} : {s:D3.s, p:['ēs','ium','ibus','ēs','ibus','ēs']};
      }
    } else return [[nom, 'invariable']];
    if (!pl) add('s', tab, stem, nomS);
    if (!sg) add('p', tab, stem, null);
    if (decl === 2 && nom.endsWith('ius') && g !== 'n' && !pl) { const i = out.findIndex(x => x[1] === 'vocativo singular'); if (i >= 0) out[i][0] = stem.replace(/i$/, 'ī'); }
    if (opts.loc) out.push([opts.loc, 'locativo']);
    return out.map(([f, a]) => [f, `${a}`]);
  };

  /* ---------- Adjetivos ---------- */
  const adj12 = (m, f, n) => { // bonus bona bonum · pulcher pulchra pulchrum
    const stem = f.slice(0, -1), out = [];
    nounForms(m, stem + 'ī', 'm', {}).forEach(([x, a]) => out.push([x, a + ' masculino']));
    nounForms(f, stem + 'ae', 'f', {}).forEach(([x, a]) => out.push([x, a + ' femenino']));
    nounForms(n, stem + 'ī', 'n', {}).forEach(([x, a]) => out.push([x, a + ' neutro']));
    if (m.endsWith('us')) { const i = out.findIndex(x => x[1] === 'vocativo singular masculino'); if (i >= 0 && m.endsWith('ius') ) out[i][0] = stem + 'e'; }
    return {out, stem, er: !m.endsWith('us')};
  };
  const adj3 = (m, f, n, gen) => { // fortis forte · ācer ācris ācre · fēlīx fēlīcis
    const out = [], stem = gen.slice(0, -2);
    const T = {s:['', 'is','ī','em','ī',''], p:['ēs','ium','ibus','ēs','ibus','ēs']};
    const TN = {s:['', 'is','ī','','ī',''], p:['ia','ium','ibus','ia','ibus','ia']};
    [['m', m], ['f', f], ['n', n]].forEach(([g, nom]) => {
      const t = g === 'n' ? TN : T;
      ['s','p'].forEach(num => CASES.forEach((c, i) => {
        let x = (num === 's' && (c === 'nom' || c === 'voc' || (g === 'n' && c === 'acc'))) ? nom : stem + t[num][i];
        out.push([x, `${CN[c]} ${NN[num]} ${GN[g]}`]);
        if (num === 's' && c === 'abl' && g !== 'n') out.push([stem + 'e', `${CN[c]} ${NN[num]} ${GN[g]}`]);
      }));
    });
    return {out, stem};
  };
  const compar = (stem, out, kind, sup, cmp) => { // comparativo -ior, -ius; superlativo (cmp: comparativo irregular, p. ej. melior)
    const c = cmp || stem + 'ior', co = c.replace(/or$/, 'ōr'), cn = c.replace(/or$/, 'us');
    nounForms(c, co + 'is', 'm', {i:false}).forEach(([x, a]) => { out.push([x, a + ' masculino, comparativo']); out.push([x, a + ' femenino, comparativo']); });
    nounForms(cn, co + 'is', 'n', {i:false}).forEach(([x, a]) => out.push([x, a + ' neutro, comparativo']));
    const s = sup || (stem + 'issim');
    adj12(s + 'us', s + 'a', s + 'um').out.forEach(([x, a]) => out.push([x, a + ', superlativo']));
    out.push([cn, 'adverbio comparativo'], [s + 'ē', 'adverbio superlativo']);
  };

  /* ---------- Verbos ---------- */
  const PERS = ['1.ª persona del singular','2.ª persona del singular','3.ª persona del singular','1.ª persona del plural','2.ª persona del plural','3.ª persona del plural'];
  const endA = ['ō','s','t','mus','tis','nt'], endAm = ['m','s','t','mus','tis','nt'];
  const endP = ['or','ris','tur','mur','minī','ntur'], endPr = ['r','ris','tur','mur','minī','ntur'];
  const row = (out, forms, what) => forms.forEach((f, i) => f && out.push([f, `${PERS[i]}, ${what}`]));
  const partic = (out, stem3, what, kind) => { // stem3 = amāt / amātūr / amand
    adj12(stem3 + 'us', stem3 + 'a', stem3 + 'um').out.forEach(([x, a]) => out.push([x, `participio ${what}, ${a}`]));
  };
  const presPart = (out, ns, stemGen) => { // amāns, amantis
    adj3(ns, ns, ns, stemGen + 'is').out.forEach(([x, a]) => out.push([x, `participio de presente, ${a}`]));
  };
  const SUMF = {
    pres:['sum','es','est','sumus','estis','sunt'], impf:['eram','erās','erat','erāmus','erātis','erant'], fut:['erō','eris','erit','erimus','eritis','erunt'],
    sp:['sim','sīs','sit','sīmus','sītis','sint'], si:['essem','essēs','esset','essēmus','essētis','essent']
  };
  const perfSys = (out, pst, dep) => { // pst = amāv / vīd
    if (!pst) return;
    row(out, ['ī','istī','it','imus','istis','ērunt'].map(e => pst + e), 'pretérito perfecto de indicativo' + (dep ? '' : ' activo'));
    out.push([pst + 'ēre', '3.ª persona del plural, pretérito perfecto de indicativo activo']);
    row(out, ['eram','erās','erat','erāmus','erātis','erant'].map(e => pst + e), 'pretérito pluscuamperfecto de indicativo activo');
    row(out, ['erō','eris','erit','erimus','eritis','erint'].map(e => pst + e), 'futuro perfecto de indicativo activo');
    row(out, ['erim','erīs','erit','erīmus','erītis','erint'].map(e => pst + e), 'pretérito perfecto de subjuntivo activo');
    row(out, ['issem','issēs','isset','issēmus','issētis','issent'].map(e => pst + e), 'pretérito pluscuamperfecto de subjuntivo activo');
    out.push([pst + 'isse', 'infinitivo de perfecto activo']);
    if (/v$/.test(pst)) { // formas contractas: amāstī, amārunt, amāsse, audiit
      const b = pst.slice(0, -1);
      out.push([b + 'stī', '2.ª persona del singular, pretérito perfecto de indicativo activo (forma contracta)'], [b + 'runt', '3.ª persona del plural, pretérito perfecto de indicativo activo (forma contracta)'], [b + 'sse', 'infinitivo de perfecto activo (forma contracta)'], [b + 'ssem', '1.ª persona del singular, pretérito pluscuamperfecto de subjuntivo activo (forma contracta)'], [b + 'sset', '3.ª persona del singular, pretérito pluscuamperfecto de subjuntivo activo (forma contracta)'], [b + 'ssent', '3.ª persona del plural, pretérito pluscuamperfecto de subjuntivo activo (forma contracta)']);
      if (b.endsWith('ī')) out.push([b + 'it', '3.ª persona del singular, pretérito perfecto de indicativo activo (forma contracta)'], [b + 'ērunt', '3.ª persona del plural, pretérito perfecto de indicativo activo (forma contracta)']);
    }
  };
  const supSys = (out, sup, dep) => { // sup = amāt
    if (!sup) return;
    partic(out, sup, dep ? 'de perfecto' : 'de perfecto pasivo');
    partic(out, sup.replace(/t$|s$/, m => m) + 'ūr', 'de futuro activo');
    out.push([sup + 'um', 'supino'], [sup + 'ū', 'supino en -ū'], [sup + 'ūrum esse', 'infinitivo de futuro']);
  };
  const verbForms = (p1, p2, p3, p4, dep) => {
    const out = [];
    let conj, st;
    if (dep) { // loquor, loquī; hortor, hortārī; vereor, verērī; partior, partīrī; patior, patī
      if (p2.endsWith('ārī')) { conj = 1; st = p2.slice(0, -3); }
      else if (p2.endsWith('ērī')) { conj = 2; st = p2.slice(0, -3); }
      else if (p2.endsWith('īrī')) { conj = 4; st = p2.slice(0, -3); }
      else { conj = p1.endsWith('ior') ? 5 : 3; st = p2.slice(0, -1); if (conj === 5) st = p1.slice(0, -3); }
    } else {
      if (p2.endsWith('āre')) { conj = 1; st = p2.slice(0, -3); }
      else if (p2.endsWith('ēre')) { conj = 2; st = p2.slice(0, -3); }
      else if (p2.endsWith('īre')) { conj = 4; st = p2.slice(0, -3); }
      else { conj = p1.endsWith('iō') ? 5 : 3; st = p2.slice(0, -3); }
    }
    const V = {1:'ā', 2:'ē', 4:'ī'}[conj];
    const act = !dep, pas = true;
    const A = act ? ' activo' : '', P = act ? ' pasivo' : '';
    // presente de indicativo
    const pres = conj === 1 ? ['ō','ās','at','āmus','ātis','ant'].map(e => st + e)
      : conj === 2 ? ['eō','ēs','et','ēmus','ētis','ent'].map(e => st + e)
      : conj === 3 ? ['ō','is','it','imus','itis','unt'].map(e => st + e)
      : conj === 4 ? ['iō','īs','it','īmus','ītis','iunt'].map(e => st + e)
      : ['iō','is','it','imus','itis','iunt'].map(e => st + e);
    const presP = conj === 1 ? ['or','āris','ātur','āmur','āminī','antur'].map(e => st + e)
      : conj === 2 ? ['eor','ēris','ētur','ēmur','ēminī','entur'].map(e => st + e)
      : conj === 3 ? ['or','eris','itur','imur','iminī','untur'].map(e => st + e)
      : conj === 4 ? ['ior','īris','ītur','īmur','īminī','iuntur'].map(e => st + e)
      : ['ior','eris','itur','imur','iminī','iuntur'].map(e => st + e);
    const ib = conj === 1 ? st + 'ā' : conj === 2 ? st + 'ē' : conj === 3 ? st + 'ē' : st + 'iē'; // imperfecto: amā-ba, vidē-ba, legē-ba, audiē-ba
    const fut = (conj === 1 || conj === 2) ? ['bō','bis','bit','bimus','bitis','bunt'].map(e => (conj === 1 ? st + 'ā' : st + 'ē') + e)
      : ['am','ēs','et','ēmus','ētis','ent'].map(e => (conj === 3 ? st : st + 'i') + e);
    const futP = (conj === 1 || conj === 2) ? ['bor','beris','bitur','bimur','biminī','buntur'].map(e => (conj === 1 ? st + 'ā' : st + 'ē') + e)
      : ['ar','ēris','ētur','ēmur','ēminī','entur'].map(e => (conj === 3 ? st : st + 'i') + e);
    const sb = conj === 1 ? st + 'e' : conj === 2 ? st + 'ea' : conj === 3 ? st + 'a' : st + 'ia'; // subjuntivo presente
    const sbA = conj === 1 ? ['em','ēs','et','ēmus','ētis','ent'].map(e => st + e) : ['m','s','t','mus','tis','nt'].map((e, i) => sb + (i === 0 || i === 2 || i === 5 ? e : e).replace(/^/, '')).map((f, i) => i === 1 || i === 3 || i === 4 ? f.replace(/a(s|mus|tis)$/, 'ā$1') : f);
    const sbP = conj === 1 ? ['er','ēris','ētur','ēmur','ēminī','entur'].map(e => st + e) : ['r','ris','tur','mur','minī','ntur'].map((e, i) => (i === 0 || i === 5 ? sb : sb.replace(/a$/, 'ā')) + e);
    const inf = conj === 1 ? st + 'āre' : conj === 2 ? st + 'ēre' : conj === 4 ? st + 'īre' : st + 'ere';
    const infP = conj === 1 ? st + 'ārī' : conj === 2 ? st + 'ērī' : conj === 4 ? st + 'īrī' : st + 'ī';
    const si = inf.replace(/e$/, 'e'); // subjuntivo imperfecto: infinitivo + m
    const siA = ['m','s','t','mus','tis','nt'].map((e, i) => (i === 0 || i === 2 || i === 5 ? inf : inf.replace(/e$/, 'ē')) + e);
    const siP = ['r','ris','tur','mur','minī','ntur'].map((e, i) => (i === 0 || i === 5 ? inf : inf.replace(/e$/, 'ē')) + e);
    if (act) {
      row(out, pres, 'presente de indicativo activo');
      row(out, ['m','s','t','mus','tis','nt'].map((e, i) => ib + 'ba' + e).map((f, i) => i === 1 || i === 3 || i === 4 ? f.replace(/ba(s|mus|tis)$/, 'bā$1') : f), 'pretérito imperfecto de indicativo activo');
      row(out, fut, 'futuro de indicativo activo');
      row(out, sbA, 'presente de subjuntivo activo');
      row(out, siA, 'pretérito imperfecto de subjuntivo activo');
      out.push([inf, 'infinitivo de presente activo']);
      const imp = conj === 1 ? st + 'ā' : conj === 2 ? st + 'ē' : conj === 4 ? st + 'ī' : st + 'e';
      out.push([imp, 'imperativo, 2.ª persona del singular'], [imp.replace(/e$/, 'i') + 'te', 'imperativo, 2.ª persona del plural']);
      if (conj === 3 || conj === 5) { out.pop(); out.push([st + 'ite', 'imperativo, 2.ª persona del plural']); }
      out.push([(conj === 3 ? st + 'i' : conj === 5 ? st + 'i' : imp) + 'tō', 'imperativo futuro, 2.ª o 3.ª persona del singular']);
      const ps = conj === 1 ? st + 'ā' : conj === 2 ? st + 'ē' : conj === 3 ? st + 'ē' : st + 'iē';
      presPart(out, ps + 'ns', ps.replace(/[āē]$/, m => m === 'ā' ? 'a' : 'e') + 'nt');
      const gd = conj === 1 ? st + 'and' : conj === 2 ? st + 'end' : conj === 3 ? st + 'end' : st + 'iend';
      [['um','acusativo'],['ī','genitivo'],['ō','dativo o ablativo']].forEach(([e, c]) => out.push([gd + e, `gerundio, ${c}`]));
      partic(out, gd, 'gerundivo');
    }
    // pasiva (o deponente)
    const PV = dep ? '' : ' pasivo';
    row(out, presP, 'presente de indicativo' + PV);
    out.push([presP[1].replace(/ris$/, 're'), '2.ª persona del singular, presente de indicativo' + PV + ' (forma en -re)']);
    row(out, ['r','ris','tur','mur','minī','ntur'].map(e => ib + 'ba' + e).map((f, i) => i > 0 && i < 5 ? f.replace(/ba(ris|tur|mur|minī)$/, 'bā$1') : f), 'pretérito imperfecto de indicativo' + PV);
    row(out, futP, 'futuro de indicativo' + PV);
    row(out, sbP, 'presente de subjuntivo' + PV);
    row(out, siP, 'pretérito imperfecto de subjuntivo' + PV);
    out.push([infP, 'infinitivo de presente' + PV]);
    if (dep) {
      const imp = conj === 1 ? st + 'āre' : conj === 2 ? st + 'ēre' : conj === 4 ? st + 'īre' : st + 'ere';
      out.push([imp, 'imperativo, 2.ª persona del singular'], [presP[4], 'imperativo, 2.ª persona del plural']);
      const ps = conj === 1 ? st + 'ā' : conj === 2 ? st + 'ē' : conj === 3 ? st + 'ē' : st + 'iē';
      presPart(out, ps + 'ns', ps.replace(/[āē]$/, m => m === 'ā' ? 'a' : 'e') + 'nt');
      const gd = conj === 1 ? st + 'and' : conj === 2 ? st + 'end' : conj === 3 ? st + 'end' : st + 'iend';
      [['um','acusativo'],['ī','genitivo'],['ō','dativo o ablativo']].forEach(([e, c]) => out.push([gd + e, `gerundio, ${c}`]));
      partic(out, gd, 'gerundivo');
    }
    if (dep) supSys(out, p3, true); else { perfSys(out, p3); supSys(out, p4, false); }
    return {out, conj};
  };

  /* Irregulares, escritos a mano */
  const IRR = {
    sum: (pre='') => { const o = []; const P = a => a.map(x => pre + x); row(o, P(SUMF.pres), 'presente de indicativo'); row(o, P(SUMF.impf), 'pretérito imperfecto de indicativo'); row(o, P(SUMF.fut), 'futuro de indicativo'); row(o, P(SUMF.sp), 'presente de subjuntivo'); row(o, P(SUMF.si), 'pretérito imperfecto de subjuntivo');
      row(o, P(['forem','forēs','foret','forēmus','forētis','forent']), 'pretérito imperfecto de subjuntivo (forma alternativa)');
      o.push([pre + 'esse','infinitivo de presente'], [pre + 'es','imperativo, 2.ª persona del singular'], [pre + 'este','imperativo, 2.ª persona del plural'], [pre + 'estō','imperativo futuro'], [pre + 'fore','infinitivo de futuro'], [pre + 'futūrum esse','infinitivo de futuro']); perfSys(o, pre + 'fu'); partic(o, pre + 'futūr', 'de futuro'); return o; },
    possum: () => { const o = []; row(o, ['possum','potes','potest','possumus','potestis','possunt'], 'presente de indicativo'); row(o, SUMF.impf.map(x => 'pot' + x), 'pretérito imperfecto de indicativo'); row(o, SUMF.fut.map(x => 'pot' + x), 'futuro de indicativo'); row(o, SUMF.sp.map(x => 'pos' + x), 'presente de subjuntivo'); row(o, ['possem','possēs','posset','possēmus','possētis','possent'], 'pretérito imperfecto de subjuntivo'); o.push(['posse','infinitivo de presente']); perfSys(o, 'potu'); o.push(['potēns','participio de presente (adjetivo: poderoso)']); return o; },
    eō: (pre='') => { const o = []; row(o, ['eō','īs','it','īmus','ītis','eunt'].map(x => pre + x), 'presente de indicativo'); row(o, ['ībam','ībās','ībat','ībāmus','ībātis','ībant'].map(x => pre + x), 'pretérito imperfecto de indicativo'); row(o, ['ībō','ībis','ībit','ībimus','ībitis','ībunt'].map(x => pre + x), 'futuro de indicativo'); row(o, ['eam','eās','eat','eāmus','eātis','eant'].map(x => pre + x), 'presente de subjuntivo'); row(o, ['īrem','īrēs','īret','īrēmus','īrētis','īrent'].map(x => pre + x), 'pretérito imperfecto de subjuntivo');
      o.push([pre + 'īre','infinitivo de presente'], [pre + 'ī','imperativo, 2.ª persona del singular'], [pre + 'īte','imperativo, 2.ª persona del plural'], [pre + 'itur','3.ª persona del singular, presente pasivo impersonal']); perfSys(o, pre + 'i'); perfSys(o, pre + 'īv');
      row(o, ['iī','īstī','iit','iimus','īstis','iērunt'].map(x => pre + x), 'pretérito perfecto de indicativo'); o.push([pre + 'īsse','infinitivo de perfecto'], [pre + 'iēns', 'participio de presente'], [pre + 'euntis', 'participio de presente, genitivo singular']); presPart(o, pre + 'iēns', pre + 'eunt'); partic(o, pre + 'itūr', 'de futuro');
      [['um','acusativo'],['ī','genitivo'],['ō','dativo o ablativo']].forEach(([e, c]) => o.push([pre + 'eund' + e, `gerundio, ${c}`])); return o; },
    ferō: (pre='') => { const o = []; row(o, ['ferō','fers','fert','ferimus','fertis','ferunt'].map(x => pre + x), 'presente de indicativo activo'); row(o, ['ferēbam','ferēbās','ferēbat','ferēbāmus','ferēbātis','ferēbant'].map(x => pre + x), 'pretérito imperfecto de indicativo activo'); row(o, ['feram','ferēs','feret','ferēmus','ferētis','ferent'].map(x => pre + x), 'futuro de indicativo activo'); row(o, ['feram','ferās','ferat','ferāmus','ferātis','ferant'].map(x => pre + x), 'presente de subjuntivo activo'); row(o, ['ferrem','ferrēs','ferret','ferrēmus','ferrētis','ferrent'].map(x => pre + x), 'pretérito imperfecto de subjuntivo activo');
      row(o, ['feror','ferris','fertur','ferimur','feriminī','feruntur'].map(x => pre + x), 'presente de indicativo pasivo'); row(o, ['ferar','ferēris','ferētur','ferēmur','ferēminī','ferentur'].map(x => pre + x), 'futuro de indicativo pasivo');
      o.push([pre + 'ferre','infinitivo de presente activo'], [pre + 'ferrī','infinitivo de presente pasivo'], [pre + 'fer','imperativo, 2.ª persona del singular'], [pre + 'ferte','imperativo, 2.ª persona del plural']); presPart(o, pre + 'ferēns', pre + 'ferent'); return o; },
    volō: () => { const o = []; row(o, ['volō','vīs','vult','volumus','vultis','volunt'], 'presente de indicativo'); row(o, ['volēbam','volēbās','volēbat','volēbāmus','volēbātis','volēbant'], 'pretérito imperfecto de indicativo'); row(o, ['volam','volēs','volet','volēmus','volētis','volent'], 'futuro de indicativo'); row(o, ['velim','velīs','velit','velīmus','velītis','velint'], 'presente de subjuntivo'); row(o, ['vellem','vellēs','vellet','vellēmus','vellētis','vellent'], 'pretérito imperfecto de subjuntivo'); o.push(['velle','infinitivo de presente']); perfSys(o, 'volu'); presPart(o, 'volēns', 'volent'); return o; },
    nōlō: () => { const o = []; row(o, ['nōlō','nōn vīs','nōn vult','nōlumus','nōn vultis','nōlunt'], 'presente de indicativo'); row(o, ['nōlēbam','nōlēbās','nōlēbat','nōlēbāmus','nōlēbātis','nōlēbant'], 'pretérito imperfecto de indicativo'); row(o, ['nōlim','nōlīs','nōlit','nōlīmus','nōlītis','nōlint'], 'presente de subjuntivo'); row(o, ['nōllem','nōllēs','nōllet','nōllēmus','nōllētis','nōllent'], 'pretérito imperfecto de subjuntivo'); o.push(['nōlle','infinitivo de presente'], ['nōlī','imperativo, 2.ª persona del singular (nōlī + infinitivo = ¡no…!)'], ['nōlīte','imperativo, 2.ª persona del plural (nōlīte + infinitivo = ¡no…!)']); perfSys(o, 'nōlu'); return o; },
    mālō: () => { const o = []; row(o, ['mālō','māvīs','māvult','mālumus','māvultis','mālunt'], 'presente de indicativo'); row(o, ['mālim','mālīs','mālit','mālīmus','mālītis','mālint'], 'presente de subjuntivo'); row(o, ['māllem','māllēs','māllet','māllēmus','māllētis','māllent'], 'pretérito imperfecto de subjuntivo'); o.push(['mālle','infinitivo de presente']); perfSys(o, 'mālu'); return o; },
    fīō: () => { const o = []; row(o, ['fīō','fīs','fit','fīmus','fītis','fīunt'], 'presente de indicativo'); row(o, ['fīēbam','fīēbās','fīēbat','fīēbāmus','fīēbātis','fīēbant'], 'pretérito imperfecto de indicativo'); row(o, ['fīam','fīēs','fīet','fīēmus','fīētis','fīent'], 'futuro de indicativo'); row(o, ['fīam','fīās','fīat','fīāmus','fīātis','fīant'], 'presente de subjuntivo'); row(o, ['fierem','fierēs','fieret','fierēmus','fierētis','fierent'], 'pretérito imperfecto de subjuntivo'); o.push(['fierī','infinitivo de presente']); return o; }
  };

  /* ---------- Analizar un enunciado ---------- */
  const expand = (base, part) => { // amō + -āre → amāre ; videō + -ēre → vidēre ; amō + -āvī → amāvī
    if (!part.startsWith('-')) return part;
    const suf = part.slice(1);
    const b = /^ā/.test(suf) ? base.replace(/(ō|or)$/, '') : base.replace(/(eō|iō|ō|or|eor|ior)$/, '');
    if (/^(āre|āvī|ātum|ātus)/.test(suf) || /^(ēre|uī|itum|ēvī)/.test(suf) || /^(īre|īvī|ītum|iī)/.test(suf) || /^(ere)/.test(suf)) return b + suf;
    return b + suf;
  };
  const lastVowelCut = w => { const m = w.match(/^(.*?)[aeiouyāēīōūȳ][^aeiouyāēīōūȳ]*$/); return m ? m[1] : w.slice(0, -1); };
  const NOUNGEN = /\b(m|f|n|m\.\/f\.|c)\.?(\s*pl\.)?$/;
  const parse = (la, extra={}) => {
    const head = la.replace(/\(.*?\)/g, '').replace(/[?!¿¡]/g, '').trim();
    const parts = head.split(/\s*,\s*/).map(x => x.trim()).filter(Boolean);
    const p0 = parts[0] ? parts[0].split(/\s+/)[0] : '';
    const out = [];
    const push = (arr, info) => arr.forEach(([f, a]) => out.push([f, a, info]));
    const irrPerf = (key) => { if (key !== 'ferō' || parts.length < 4) return; const o = []; perfSys(o, parts[2].replace(/ī$/, '')); supSys(o, parts[3].replace(/um$/, ''), false); push(o, 'verbo irregular'); };
    if (extra.irr && IRR[extra.irr]) { push(IRR[extra.irr](extra.pre || ''), 'verbo irregular'); irrPerf(extra.irr); return out; }
    if (IRR[plain(p0) === 'sum' ? 'sum' : '__'] && parts.length <= 2 && plain(p0) === 'sum') { push(IRR.sum(), 'verbo'); return out; }
    if (plain(p0) === 'do' && parts.length >= 2 && parts[1] === 'dare') { // dō, dare: 1.ª conj. con a breve (damus, dabam), salvo dās, dā
      const fix = f => /^(circum)?dā(s|re|ns|ntis)?$/.test(f) && !/dāre$/.test(f) ? f : f.replace(/^((?:circum)?d)ā/, '$1a');
      return parse(['dō', 'dāre'].concat(parts.slice(2)).join(', '), extra).map(([f, a, i]) => [fix(f), a, i]);
    }
    const irrKey = {sum:'sum', possum:'possum', eo:'eō', fero:'ferō', volo:'volō', nolo:'nōlō', malo:'mālō', fio:'fīō'}[plain(p0)];
    if (irrKey && parts.length >= 2 && /(e|re|ri|lle)$/.test(plain(parts[1].replace(/^-/, '')))) { push(IRR[irrKey](), 'verbo irregular'); irrPerf(irrKey); return out; }
    // verbos: 4 o 3 partes con infinitivo, o deponente
    if (parts.length >= 2) {
      const p1 = expand(p0, parts[1]);
      const isInf = /(āre|ēre|ere|īre)$/.test(p1);
      const isDep = /(ārī|ērī|īrī|ī)$/.test(p1) && /or$/.test(p0);
      if (isInf || isDep) {
        let p3 = parts[2] ? expand(p0, parts[2].split(/\s+/)[0]) : null, p4 = parts[3] ? expand(p0, parts[3]) : null;
        if (isDep) { // locūtus sum → locūt
          const pp = (parts[2] || '').split(/\s+/)[0]; const ppx = pp.startsWith('-') ? expand(p0, pp) : pp;
          const st = ppx ? ppx.replace(/us$/, '') : null;
          push(verbForms(p0, p1, st, null, true).out, 'verbo deponente'); return out;
        }
        const st3 = p3 ? p3.replace(/ī$/, '') : null, st4 = p4 ? p4.replace(/(um|us)$/, '') : null;
        push(verbForms(p0, p1, st3, st4, false).out, 'verbo'); return out;
      }
    }
    // sustantivos con género
    const last = parts[parts.length - 1] || '';
    const gm = last.match(/\s(m|f|n|c)\.(\s*\/\s*f\.)?(\s*pl\.)?\s*$/) || last.match(/^-?\S+\s+(m|f|n|c)\.(\s*\/\s*f\.)?(\s*pl\.)?$/);
    if (parts.length >= 2 && gm) {
      const g = gm[1] === 'c' ? 'm' : gm[1], pl = !!gm[3];
      let gen = parts[1].split(/\s+/)[0];
      if (gen.startsWith('-')) { // -ae, -ī, -iī, -is, -ūs, -inis, -ōrum
        const suf = gen.slice(1);
        if (suf === 'ae' || suf === 'ārum') gen = (/(a|ae)$/.test(p0) ? p0.replace(/(a|ae)$/, '') : lastVowelCut(p0)) + suf;
        else if (suf === 'ī' || suf === 'ōrum' || suf === 'iī') gen = (suf === 'iī' ? p0.replace(/ius$|ium$/, '') : p0.replace(/(us|um|ī|a)$/, '')) + suf;
        else if (suf === 'ūs') gen = p0.replace(/(us|ū)$/, '') + 'ūs';
        else if (suf === 'is') gen = p0.replace(/(is|ēs|e|s)$/, '') + 'is';
        else if (suf === 'eī' || suf === 'ēī') gen = p0.replace(/ēs$/, '') + suf;
        else gen = lastVowelCut(p0) + suf; // -inis, -ōnis, -icis, -oris, -ālis
      }
      if (gen.endsWith('ōrum') || gen.endsWith('ārum')) { push(nounForms(p0, gen, g, {pl:true, i:extra.i}), 'sustantivo'); }
      else push(nounForms(p0, gen, g, {pl, sg:extra.sg, i:extra.i, loc:extra.loc}), 'sustantivo');
      return out;
    }
    // adjetivos
    if (parts.length === 3 && parts[1].startsWith('-') && parts[2].startsWith('-') && /um$/.test(parts[2])) {
      const m = p0; let f = parts[1].slice(1), n = parts[2].slice(1);
      let base;
      if (m.endsWith('us')) base = m.slice(0, -2);
      else { // pulcher, -chra ; līber, -era
        const k = m.lastIndexOf(f[0]); base = k > 0 ? m.slice(0, k) : m;
      }
      f = base + f; n = base + n;
      const r = adj12(m, f, n); push(r.out, 'adjetivo');
      if (extra.comp !== false) { const out2 = []; const st = f.slice(0, -1); compar(st, out2, 'adj', extra.sup || (r.er ? m + 'rim' : null), extra.cmp); push(out2, 'adjetivo'); }
      if (extra.adv !== false) out.push([f.slice(0, -1) + 'ē', 'adverbio', 'adjetivo']);
      return out;
    }
    if (parts.length === 3 && !parts[1].startsWith('-') && /a$/.test(parts[1]) && /um$/.test(parts[2])) { // ruber, rubra, rubrum (escrito entero)
      const r = adj12(p0, parts[1], parts[2]); push(r.out, 'adjetivo');
      if (extra.comp !== false) { const o2 = []; compar(parts[1].slice(0, -1), o2, 'adj', r.er ? p0 + 'rim' : null); push(o2, 'adjetivo'); }
      if (extra.adv !== false) out.push([parts[1].slice(0, -1) + 'ē', 'adverbio', 'adjetivo']);
      return out;
    }
    if (parts.length === 3 && !parts[1].startsWith('-')) { // ācer, ācris, ācre (3 terminaciones, 3.ª)
      const r = adj3(p0, parts[1], parts[2], parts[1]); push(r.out, 'adjetivo');
      if (extra.comp !== false) { const o2 = []; compar(r.stem, o2, 'adj', p0 + 'rim'); push(o2, 'adjetivo'); }
      return out;
    }
    if (parts.length === 2 && parts[1] === '-e') { // fortis, -e
      const st = p0.replace(/is$/, ''); const r = adj3(p0, p0, st + 'e', p0); push(r.out, 'adjetivo');
      if (extra.comp !== false) { const o2 = []; compar(st, o2, 'adj', /(fac|diffic|simi|dissimi|graci|humi)il$/.test(plain(st)) ? st + 'lim' : null); push(o2, 'adjetivo'); }
      out.push([st + 'iter', 'adverbio', 'adjetivo']);
      return out;
    }
    if (parts.length === 2 && parts[1].startsWith('-') && /is$/.test(parts[1])) { // fēlīx, -īcis ; ingēns, -entis
      const suf = parts[1].slice(1); const gen = lastVowelCut(p0) + suf;
      const r = adj3(p0, p0, p0, gen); push(r.out, 'adjetivo');
      if (extra.comp !== false) { const o2 = []; compar(r.stem, o2, 'adj'); push(o2, 'adjetivo'); }
      out.push([r.stem + (r.stem.endsWith('nt') ? 'er' : 'iter'), 'adverbio', 'adjetivo']);
      return out;
    }
    // invariable
    head.split(/\s*,\s*|\s*\/\s*/).forEach(w => { w = w.replace(/^-/, '').split(/\s+/)[0]; if (w) out.push([w, extra.pos || 'palabra invariable', '']); });
    return out;
  };

  /* Construye FORMS (forma sin macrones → clave) y PARSE (forma → [análisis]) a partir del VOCAB */
  const build = (VOCAB, FORMS, PARSE, EXTRA) => {
    for (const [k, v] of Object.entries(VOCAB)) {
      let list;
      if (v.nogen) list = v.f ? [] : [[v.la.split(/[ ,?!]/)[0].replace(/^-/, ''), 'palabra invariable']];
      else
      try { list = parse(v.la, v.m || {}); } catch (e) { list = [[v.la.split(/[ ,]/)[0], '']]; }
      list = list || [];
      for (const [f, a, info] of list) {
        const p = plain(f);
        if (!p) continue;
        if (!FORMS[p]) FORMS[p] = k;
        if (FORMS[p] === k) { PARSE[p] = PARSE[p] || []; if (!PARSE[p].includes(a)) PARSE[p].push(a); PARSE[p].mac = PARSE[p].mac || f; }
        else if (a && a !== 'palabra invariable' && PARSE[p]) { const al = PARSE[p].alt = PARSE[p].alt || {}; (al[k] = al[k] || []).push(a); }
      }
      (v.f || []).forEach(x => { const [f, a] = Array.isArray(x) ? x : [x, '']; const p = plain(f); if (v.force && FORMS[p] && FORMS[p] !== k && PARSE[p]) { const old = PARSE[p], ok = FORMS[p]; PARSE[p] = []; PARSE[p].alt = Object.assign({}, old.alt || {}, {[ok]: [...old]}); } if (!FORMS[p] || v.force) FORMS[p] = k; if (FORMS[p] === k && a) { PARSE[p] = PARSE[p] || []; if (!PARSE[p].includes(a)) PARSE[p].push(a); } else if (FORMS[p] !== k && a && PARSE[p]) { const al = PARSE[p].alt = PARSE[p].alt || {}; (al[k] = al[k] || []).push(a); } });
    }
    Object.assign(FORMS, EXTRA || {});
    return FORMS;
  };
  /* Busca una forma; si no está, prueba quitando los enclíticos -que, -ne, -ve (virumque, estne) */
  const find = (FORMS, w) => { const p = plain(w); if (FORMS[p]) return [FORMS[p], p];
    for (const e of ['que','ne','ve']) if (p.length > e.length + 1 && p.endsWith(e) && FORMS[p.slice(0, -e.length)]) return [FORMS[p.slice(0, -e.length)], p.slice(0, -e.length), e];
    return [null, p]; };
  root.LMORPH = {plain, parse, build, find, nounForms, verbForms, IRR};
  if (typeof module !== 'undefined') module.exports = root.LMORPH;
})(typeof window !== 'undefined' ? window : globalThis);
