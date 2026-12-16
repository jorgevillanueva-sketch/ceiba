#!/usr/bin/env python3
"""Genera lucerna/lectiones.js y lucerna/lexicon.js.

Fuentes
- Latin Dependency Treebank 2.1 (Perseus Digital Library, CC BY-SA 3.0): forma, lema y análisis morfológico de
  cada palabra. Se descarga de https://github.com/PerseusDL/treebank_data (v2.1/Latin/texts) a /tmp/src si falta.
- Para los textos que no están en el treebank (Catulo, Horacio, Séneca, Agustín, Vulgata de Juan, Justiniano),
  el análisis está escrito a mano en fontes.py con el mismo sistema de etiquetas (9 posiciones del LDT).
- Traducciones al español, introducciones, «lupas» (focus) y preguntas: originales de Lucerna (fontes.py).
- Glosas españolas de los lemas: glossae.tsv (originales). Frecuencias: recuento de lemas en todo el treebank.

Uso: python3 herramientas/lectiones/hacer.py   (desde lucerna/)
     python3 herramientas/lectiones/hacer.py --faltan   (lista los lemas de las lecturas sin glosa)
"""
import os, re, sys, json, collections, subprocess, urllib.request
import xml.etree.ElementTree as ET
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
from fontes import LECTIONES

SRC = '/tmp/src'
URL = 'https://raw.githubusercontent.com/PerseusDL/treebank_data/master/v2.1/Latin/texts/{}.perseus-lat1.tb.xml'
FILES = ['phi0975.phi001', 'phi0448.phi001', 'phi0474.phi013', 'phi0620.phi001', 'phi0631.phi001', 'phi0690.phi003',
         'phi0959.phi006', 'phi1221.phi007', 'phi1348.abo012', 'phi1351.phi005', 'tlg0031.tlg027']
ENCL = {'que', '-que', 'ne', '-ne', 've', '-ve'}

def norm(l):
    l = (l or '').replace('j', 'i').replace('J', 'I')
    if l not in KEEP: l = re.sub(r'\d+$', '', l)
    return {'Longus': 'longe'}.get(l, l)
KEEP = {'latro2', 'qui2'}  # homógrafos cuyo sentido difiere del vocabulario de los capítulos

def load(f):
    p = os.path.join(SRC, f + '.xml')
    if not os.path.exists(p) or os.path.getsize(p) < 1000:
        os.makedirs(SRC, exist_ok=True)
        urllib.request.urlretrieve(URL.format(f), p)
    return ET.parse(p).getroot()

def toks_ldt(sent):
    """Tokens del treebank. Enclíticos: «-que» (con guion) va detrás de su palabra; «que» sin guion va delante de la
    suya en esta versión del treebank (Ovidio, Salustio, Vulgata: «que ne» = neque, «c ne» = nec); «ne» sin guion es
    enclítico solo en preguntas (nihilne), y si no, la conjunción nē."""
    ws = [w for w in sent.iter('word') if not w.get('artificial') and w.get('form') not in ("'", '"') and not re.fullmatch(r'\[\d+\]', w.get('form') or '')]
    quest = any(w.get('form') == '?' for w in ws)
    out = []; pend = ''; k = 0
    while k < len(ws):
        w = ws[k]; f, l, c = w.get('form'), norm(w.get('lemma')), w.get('postag') or 'u--------'
        if not l: l = f
        nxt = ws[k + 1].get('form') if k + 1 < len(ws) else ''
        if f in ('que', 'c') and nxt == 'ne':
            out.append([('ne' + f).replace('nec', 'nec').replace('neque', 'neque') if f == 'que' else 'nec', 'neque', 'c--------']); k += 2; continue
        if l in ('-que', '-ne', '-ve') or f.startswith('-'):
            if out: out[-1][0] += f.lstrip('-')
            k += 1; continue
        if f in ('que', 've') and c[0] == 'c':
            pend = f; k += 1; continue
        if f == 'ne' and c[0] == 'c' and quest and out and out[-1][2][0] != 'u':
            out[-1][0] += 'ne'; k += 1; continue
        if pend and c[0] != 'u': f = f + pend; pend = ''
        out.append([f, l, c]); k += 1
    return out

def toks_hand(line):
    """«Vīvāmus|vivo|v1ppsa--- , mea|meus|a-s---fv- …»: forma|lema|etiqueta; la puntuación va sola."""
    out = []
    for t in line.split():
        if '|' in t: f, l, c = t.split('|'); out.append([f, l, c])
        else: out.append([t, t, 'u--------'])
    return out

def build():
    freq = collections.Counter(); total = 0
    roots = {}
    for f in FILES:
        r = load(f); roots[f] = r
        for w in r.iter('word'):
            if w.get('artificial') or (w.get('postag') or 'u')[0] in 'u-': continue
            freq[norm(w.get('lemma'))] += 1; total += 1
    lemmas, lidx, out = [], {}, []
    def li(l):
        if l not in lidx: lidx[l] = len(lemmas); lemmas.append(l)
        return lidx[l]
    for L in LECTIONES:
        if 'hand' in L: sents = [toks_hand(x) for x in L['hand']]
        else:
            r = roots[L['file']]; ss = [s for s in r.iter('sentence') if L['subdocs'] is None or s.get('subdoc') in L['subdocs']]
            if 'ids' in L: a, b = L['ids']; ss = [s for s in ss if a <= int(s.get('id')) <= b]
            if 'idset' in L: ss = sorted([s for s in ss if int(s.get('id')) in L['idset']], key=lambda s: L['idset'].index(int(s.get('id'))))
            sents = [toks_ldt(s) for s in ss]
            for s_ in (sents if L.get('verse') else []):  # en verso, el treebank pone mayúscula al comienzo de cada verso: se normaliza
                for k, t in enumerate(s_):
                    if k and t[0][:1].isupper() and t[1][:1].islower() and t[0] not in L.get('caps', ()): t[0] = t[0][0].lower() + t[0][1:]
            for i, j in reversed(L.get('join', [])): sents[i:j + 1] = [sum(sents[i:j + 1], [])]
        es = L['es']
        assert len(es) == len(sents), (L['id'], len(es), len(sents), [' '.join(x[0] for x in s) for s in sents])
        refs = L.get('r') or [str(k + 1) for k in range(len(sents))]
        v = []
        for k, s in enumerate(sents):
            d = {'r': refs[k], 't': [[f, li(l), c] for f, l, c in s], 'es': es[k]}
            if L.get('sc') and L['sc'][k]: d['sc'] = L['sc'][k]
            v.append(d)
        o = {x: L[x] for x in ('id', 'la', 'ref', 'intro', 'focus', 'ask', 'lic') if x in L}
        if L.get('verse'): o['verse'] = 1
        o['v'] = v; out.append(o)
    gl = {}
    for line in open(os.path.join(HERE, 'glossae.tsv'), encoding='utf-8'):
        if '\t' in line and not line.startswith('#'): a, b = line.rstrip('\n').split('\t', 1); gl[a] = b
    return out, lemmas, gl, freq, total

def vocab_lemmas():
    js = ("global.window=global;const r=p=>require('%s/'+p);r('morph.js');r('data.js');for(const f of require('fs').readdirSync('%s/capitula').sort())r('capitula/'+f);"
          "const s=new Set();Object.values(LUCERNA.VOCAB).forEach(v=>s.add(v.lem||LMORPH.plain(v.la.split(/[ ,]/)[0])));console.log(JSON.stringify([...s]))") % (APP, APP)
    return set(json.loads(subprocess.check_output(['node', '-e', js])))

if __name__ == '__main__':
    out, lemmas, gl, freq, total = build()
    if '--faltan' in sys.argv:
        voc = vocab_lemmas(); plain = lambda s: re.sub('[āēīōūȳ]', lambda m: 'aeiouy'['āēīōūȳ'.index(m.group())], s.lower())
        need = []
        for L in out:
            for v in L['v']:
                for f, i, c in v['t']:
                    l = lemmas[i]
                    if c[0] in 'u' or l in gl or plain(l) in voc or l in need: continue
                    need.append(l)
        print('\n'.join(need)); sys.exit()
    hdr = '/* Lucerna · lecturas auténticas. Generado por herramientas/lectiones/hacer.py: no editar a mano.\n   Morfología: Latin Dependency Treebank 2.1 (Perseus, CC BY-SA 3.0) o análisis propio; traducciones de Lucerna. */\n'
    open(os.path.join(APP, 'lectiones.js'), 'w', encoding='utf-8').write(hdr +
        'LUCERNA.LECTIONES=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\nLUCERNA.LEMMAS=' + json.dumps(lemmas, ensure_ascii=False) + ';\n')
    voc = vocab_lemmas(); pl = lambda s: re.sub('[āēīōūȳ]', lambda m: 'aeiouy'['āēīōūȳ'.index(m.group())], s.lower())
    lex = {l: [gl.get(l, ''), n] for l, n in freq.items() if n >= 2 and l.isalpha()}
    lex.update({l: [g, freq.get(l, 0)] for l, g in gl.items()})
    top = [l for l, n in freq.most_common() if l in gl or pl(l) in voc][:1500]
    open(os.path.join(APP, 'lexicon.js'), 'w', encoding='utf-8').write(
        '/* Lucerna · léxico: glosas españolas (originales) y frecuencia de cada lema en el Latin Dependency Treebank 2.1\n   (%d palabras de César, Cicerón, Salustio, Virgilio, Ovidio, Propercio, Fedro, Augusto, Suetonio, Tácito y la Vulgata). */\n' % total +
        'LUCERNA.LEX=' + json.dumps(lex, ensure_ascii=False, separators=(',', ':')) + ';\nLUCERNA.TOP=' + json.dumps(top, ensure_ascii=False) + ';\nLUCERNA.CORPUS=%d;\n' % total)
    print(len(out), 'lecturas,', len(lemmas), 'lemas en lecturas,', len(lex), 'glosas, corpus', total)
