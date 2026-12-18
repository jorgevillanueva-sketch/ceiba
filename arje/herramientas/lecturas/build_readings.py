import json,re,glob,collections,unicodedata,sys,os
HERE=os.path.dirname(os.path.abspath(__file__))
MG=os.environ.get('MORPHGNT','/tmp/mg')
sys.path.insert(0,HERE)
exec(open(HERE+'/passages.py').read())
from swete import verse as sverse
from lxxpass import LXX,PLATO
from meta import M
G={}
for f in ['gl1','gl2','gl3','gl4','gl5','gl6','gl7','gl8','gl9']:
    try: d={}; exec(open(f'{HERE}/{f}.py').read(),d); G.update(d['G'])
    except FileNotFoundError: pass
TR={}
for f in ['tr1','tr2','tr3']:
    d={}; exec(open(f'{HERE}/{f}.py').read(),d); TR.update(d['TR'])
fr=collections.Counter()
for f in glob.glob(MG+'/*-morphgnt.txt'):
    for l in open(f,encoding='utf-8'): fr[l.split()[6]]+=1
NF=lambda s: unicodedata.normalize('NFC',s)
CLEAN=lambda s: re.sub('[⸀⸁⸂⸃⸄⸅⸆]','',s).replace('ʼ','’')
lemmas=[]; LI={}
def li(l):
    if l not in LI: LI[l]=len(lemmas); lemmas.append(l)
    return LI[l]
R={}
for key,b,c,v1,v2 in P:
    vs=collections.OrderedDict()
    for l in open(f'{MG}/{b}-morphgnt.txt',encoding='utf-8'):
        p=l.split(); ch=int(p[0][2:4]); v=int(p[0][4:6])
        if ch==c and v1<=v<=v2:
            vs.setdefault(f'{ch}:{v}',[]).append([CLEAN(p[3]), li(p[6]), (p[1]+p[2])])
    R.setdefault(key,[]).extend({'r':r,'t':t} for r,t in vs.items())
ANN={}
for l in open(HERE+'/ann.txt',encoding='utf-8'):
    r,a=l.rstrip('\n').split('\t'); ANN[r]=[x.split(':',1) for x in a.split()]
def toks(s): return [w for w in s.split() if re.search(r'\w',w)]
for key,ref,vrefs in LXX:
    out=[]
    for vr in vrefs:
        s=sverse(vr).replace('ΕΝ ΑΡΧΗ','Ἐν ἀρχῇ').replace('ʼ','’').replace('᾽','’')
        t=toks(s); a=ANN[vr]; assert len(t)==len(a),(vr,len(t),len(a))
        out.append({'r':vr.split('.')[1] if key!='psa22' else vr.split('.')[1], 't':[[w,li(l),c] for w,(l,c) in zip(t,a)], 'k':vr})
    R[key]=out
for key,ref,items in PLATO:
    out=[]
    for vr,s in items:
        t=toks(s); a=ANN[vr]; assert len(t)==len(a),(vr,len(t),len(a))
        out.append({'r':vr,'t':[[w,li(l),c] for w,(l,c) in zip(t,a)],'k':vr})
    R[key]=out
READ=[]
for m in M:
    vs=R[m['id']]
    for v in vs:
        k=v.pop('k',v['r'])
        v['es']=TR[m['id']][k]
    READ.append(dict(id=m['id'],g=m['g'],ch=m['ch'],gr=m['gr'],es=m['es'],ref=m['ref'],lic=m['lic'],intro=m['intro'],focus=m['focus'],ask=m['ask'],v=vs))
missing=[l for l in lemmas if l not in G]
print('lemmas',len(lemmas),'missing glosses',len(missing)); print(' '.join(missing))
top=[k for k,v in fr.most_common() if v>=10]
LEX={l:[G.get(l,''),fr.get(l,0)] for l in set(lemmas)|set(top)|set(G)}
APP=sys.argv[1]
open(f'{APP}/lecturas.js','w',encoding='utf-8').write('/* Arjé · Ἀναγνώσματα: lecturas auténticas graduadas. Generado por herramientas/lecturas.py.\n   NT: SBLGNT (CC BY 4.0) + MorphGNT (CC BY-SA 3.0). LXX: Swete (dominio público). Platón: Burnet, Perseus (CC BY-SA 4.0).\n   Traducciones y notas: Arjé. t = [forma, índice de lema, código morfológico MorphGNT]. */\nARJE.LEMMAS='+json.dumps(lemmas,ensure_ascii=False)+';\nARJE.READINGS='+json.dumps(READ,ensure_ascii=False,separators=(',',':'))+';\n')
open(f'{APP}/lexico.js','w',encoding='utf-8').write('/* Arjé · Λεξιλόγιον: glosas españolas escritas para Arjé; frecuencias del NT contadas sobre MorphGNT SBLGNT.\n   TOP = los 1.125 lemas que aparecen 10 veces o más, por frecuencia (cubren el 91,9 % de las palabras del NT; los 309 primeros, el 79,8 %). */\nARJE.LEX='+json.dumps(LEX,ensure_ascii=False,separators=(',',':'))+';\nARJE.TOP='+json.dumps(top,ensure_ascii=False)+';\n')
