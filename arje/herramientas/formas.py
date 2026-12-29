#!/usr/bin/env python3
"""Genera capitulos/zz-formas.js: glosa automática para las palabras de los capítulos que no tienen entrada propia.
Busca cada forma en el NT (MorphGNT SBLGNT): lema, análisis más frecuente de esa forma y glosa española de lexico.js.
Lo que no aparece en el NT se lista para glosarlo a mano en el capítulo.
Uso: python3 herramientas/formas.py .   (variable MORPHGNT = carpeta de MorphGNT; por defecto /tmp/mg)"""
import json, re, glob, os, sys, subprocess, unicodedata, collections
APP = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__))
MG = os.environ.get('MORPHGNT', '/tmp/mg')
NF = lambda s: unicodedata.normalize('NFC', s)
def plain(w): return ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn').replace('ς', 'σ')
def one_accent(w):
    d = unicodedata.normalize('NFD', w); i = [k for k, c in enumerate(d) if c in '\u0301\u0300\u0342']
    return NF(d[:i[-1]] + d[i[-1] + 1:]) if len(i) > 1 else w
def ek(w): return NF(unicodedata.normalize('NFD', w.lower()).replace('\u0300', '\u0301'))
lex = json.loads(re.search(r'ARJE.LEX=(\{.*?\});', open(f'{APP}/lexico.js', encoding='utf-8').read()).group(1))
POS = {'N-':'sustantivo','V-':'verbo','A-':'adjetivo','RA':'artículo','RP':'pronombre personal','RD':'demostrativo','RR':'relativo','RI':'interrogativo / indefinido','C-':'conjunción','D-':'adverbio','P-':'preposición','I-':'interjección','X-':'partícula'}
TENSE = dict(P='presente', I='imperfecto', F='futuro', A='aoristo', X='perfecto', Y='pluscuamperfecto')
VOICE = dict(A='activa', M='media', P='pasiva'); MOOD = dict(I='indicativo', D='imperativo', S='subjuntivo', O='optativo', N='infinitivo', P='participio')
CASE = dict(N='nominativo', G='genitivo', D='dativo', A='acusativo', V='vocativo'); NUM = dict(S='singular', P='plural'); GEN = dict(M='masculino', F='femenino', N='neutro')
def parse(code):
    if code == 'LEMMA': return 'forma de diccionario (lema)'
    if code == 'FORM': return 'una forma de este lema'
    pos, p = code[:2], code[2:]; o = []
    if pos == 'V-':
        o += [TENSE.get(p[1]), VOICE.get(p[2]), MOOD.get(p[3])]
        if p[0] != '-': o.append(p[0] + '.ª ' + NUM[p[5]])
        if p[4] != '-': o += [CASE[p[4]], NUM[p[5]], GEN[p[6]]]
    else:
        o += [CASE.get(p[4]), NUM.get(p[5]), GEN.get(p[6])]
    return POS.get(pos, '') + (': ' + ', '.join(x for x in o if x) if any(o) else '')
idx = collections.defaultdict(collections.Counter); pidx = collections.defaultdict(collections.Counter)
for f in glob.glob(MG + '/*-morphgnt.txt'):
    for l in open(f, encoding='utf-8'):
        p = l.split(); f = re.sub(r'[^\w’]', '', p[3].replace('ʼ', '’')); idx[ek(f)][(p[6], p[1] + p[2])] += 1; pidx[plain(f)][(p[6], p[1] + p[2])] += 1
LEMK = {ek(l): l for l in lex}; PLEM = {plain(l): l for l in lex}
J = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'palabras.js'), APP])); words = J['words']
vocab, exact, miss = {}, {}, []
for w, ch in words:
    c = idx.get(ek(w)) or idx.get(ek(one_accent(w)))
    if not c and ek(w) in LEMK:   # forma de diccionario (lema)
        c = collections.Counter({(LEMK[ek(w)], 'LEMMA'): 1})
    if not c: c = pidx.get(plain(w))
    if not c:   # último recurso: otra forma de un lema conocido (segunda y primera declinación)
        pw = plain(w)
        for end in ('ου', 'ω', 'ον', 'ε', 'οι', 'ων', 'οισ', 'ουσ', 'α', 'ασ', 'η', 'ησ', 'αι', 'αισ', 'οσ'):
            if pw.endswith(end):
                for rep in ('οσ', 'η', 'α', 'ον'):
                    l = PLEM.get(pw[:-len(end)] + rep)
                    if l: c = collections.Counter({(l, 'FORM'): 1}); break
            if c: break
    if not c:   # verbos: quitar terminación (y aumento) y probar el lema en -ω, -ομαι, -εω, -αω
        pw = plain(w)
        for end in sorted(('ε', 'ετε', 'ει', 'εισ', 'ειν', 'εται', 'ονται', 'ετω', 'ετωσαν', 'ομεν', 'ουσιν', 'ουσι', 'ησ', 'η', 'ου', 'ων', 'ουν', 'ουμεν', 'ειται', 'ηται', 'σον', 'σατε', 'σασ', 'σεισ', 'σει', 'σω', 'ον', 'εσ'), key=len, reverse=True):
            if not pw.endswith(end): continue
            st = pw[:-len(end)]
            for stem in (st, st[1:] if st[:1] == 'ε' else None):
                if not stem: continue
                for rep in ('ω', 'ομαι', 'εω', 'αω', 'οω', 'ζω', 'σσω'):
                    l = PLEM.get(stem + rep) or PLEM.get(stem[:-1] + rep)
                    if l: c = collections.Counter({(l, 'FORM'): 1}); break
                if c: break
            if c: break
    if not c: miss.append(f'{w} ({ch})'); continue
    (lem, code), _ = c.most_common(1)[0]
    if lem not in lex or not lex[lem][0]: miss.append(f'{w} ({ch}, lema {lem} sin glosa)'); continue
    k = 'nt' + str(len(vocab))
    vocab[k] = {'gr': lem, 'def': parse(code), 'es': lex[lem][0], 'nt': lex[lem][1], 'lem': lem}
    exact[ek(w)] = k
for f, lem, par, ch in J['lx']:   # pistas escritas en el capítulo: forma → [lema, análisis]
    if lem not in lex or not lex[lem][0]: miss.append(f'{f} ({ch}, pista: lema {lem} sin glosa)'); continue
    k = 'nt' + str(len(vocab)); vocab[k] = {'gr': lem, 'def': par, 'es': lex[lem][0], 'nt': lex[lem][1], 'lem': lem}; exact[ek(f)] = k
open(f'{APP}/capitulos/zz-formas.js', 'w', encoding='utf-8').write(
    '/* Arjé · glosas automáticas (generado por herramientas/formas.py): forma del NT → lema, análisis más frecuente\n'
    '   de esa forma en MorphGNT SBLGNT (CC BY-SA 3.0) y glosa española de lexico.js. No editar a mano. */\n'
    'ARJE.addWords(' + json.dumps({'vocab': vocab, 'exact': exact}, ensure_ascii=False, separators=(',', ':')) + ');\n')
print(len(vocab), 'formas glosadas;', len(miss), 'sin glosa:'); print(' · '.join(miss))
