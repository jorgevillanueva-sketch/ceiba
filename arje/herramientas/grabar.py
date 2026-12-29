#!/usr/bin/env python3
"""Paso 1 de la voz de Arjé: graba cada texto con Kokoro-82M (Apache 2.0) en una carpeta de trabajo, comprueba lo
grabado con un reconocedor (NeMo FastConformer en español) y, si no se entiende, repite con otra toma y se queda con la mejor.
Uso: python3 grabar.py APP MODELOS CARPETA_WAV [parte] [de] [repasar UMBRAL]     (MODELOS: kokoro-v1.0.onnx, voices-v1.0.bin y sherpa-onnx-nemo-fast-conformer-ctc-es-1424/)
"""
import sys,os,json,subprocess,hashlib,unicodedata
os.environ.setdefault('OMP_NUM_THREADS','1')
import numpy as np, soundfile as sf
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from fonemas import text
from voces import VOZ
RATE=24000
def huella(m,w,t): return hashlib.md5(f'v2|{m}|{w}|{t}'.encode()).hexdigest()[:14]
def letras(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(c for c in s if c.isalpha())
    for a,b in [('ch','j'),('ph','f'),('qu','k'),('ce','ze'),('ci','zi'),('c','k'),('s','z'),('v','b'),('h',''),('y','i'),('ll','i'),('rr','r'),('ge','je'),('gi','ji'),('w','u')]: s=s.replace(a,b)
    return s
def espera(ph):
    s=ph.replace('ˈ','').replace('ː','')
    for a,b in [('ks','x'),('dz','ds'),('aɪ','ai'),('eɪ','ei'),('oɪ','oi'),('aʊ','au'),('eʊ','eu'),('ɛ','e'),('ɔ','o'),('θ','z'),('x','j'),('ɾ','r'),('ɡ','g'),('ɣ','g'),('ð','d'),('β','b'),('ŋ','n'),('ʝ','i'),('y','i'),('h','')]: s=s.replace(a,b)
    return letras(s)
def dist(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1): q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]/max(1,len(a))
def main():
    app,mod,out=sys.argv[1:4]; k,n=(int(sys.argv[4]),int(sys.argv[5])) if len(sys.argv)>5 else (0,1)
    os.makedirs(out,exist_ok=True)
    items=json.loads(subprocess.check_output(['node',os.path.join(HERE,'texts.js'),app],stderr=subprocess.DEVNULL))
    from kokoro_onnx import Kokoro; import onnxruntime as ort, sherpa_onnx as so
    o=ort.SessionOptions(); o.intra_op_num_threads=1
    # el mismo modelo, con las duraciones de cada fonema como segunda salida: permite cortar justo donde empieza la palabra
    dm=mod+'/kokoro-dur.onnx'
    if not os.path.exists(dm):
        import onnx; g=onnx.load(mod+'/kokoro-v1.0.onnx'); g.graph.output.append(onnx.helper.make_tensor_value_info('/encoder/Clip_output_0',onnx.TensorProto.FLOAT,None)); onnx.save(g,dm)
    S=ort.InferenceSession(dm,o,providers=['CPUExecutionProvider']); K=Kokoro.from_session(S,mod+'/voices-v1.0.bin'); V=K.tokenizer.vocab
    d=mod+'/sherpa-onnx-nemo-fast-conformer-ctc-es-1424/'
    R=so.OfflineRecognizer.from_nemo_ctc(model=d+'model.onnx',tokens=d+'tokens.txt',num_threads=1)
    mez={w:sum(K.get_voice_style(v)*p for v,p in mz.items()) for w,(mz,_,_) in VOZ.items()}
    GUIA=['ˈlejo ˈtɾes, ','ˈaoɾa esˈkutʃa. ','ˈaoɾa ˈdiɡo, ']   # frase guía: una palabra suelta sale con un soplo delante; dicha tras la guía, sale limpia
    def toma(ph,w,vel,guia=''):
        ph=ph if ph[-1] in '.?!' else ph+'.'; tk=[V[c] for c in guia+ph if c in V]; n=len([c for c in guia if c in V])
        a,du=S.run(None,{'tokens':np.array([[0,*tk,0]],dtype=np.int64),'style':mez[w][len(tk)].astype('float32'),'speed':np.array([vel],dtype=np.float32)})
        a=np.asarray(a,'float32').squeeze(); du=np.asarray(du).squeeze()
        if guia: a=a[int(du[:n+1].sum()*600):]
        tono=VOZ[w][2]
        if tono!=1: a=np.interp(np.arange(0,len(a),tono),np.arange(len(a)),a).astype('float32')
        nz=np.nonzero(np.abs(a)>.012)[0]
        if len(nz)==0: return a[:100]
        a=a[0 if guia else max(0,nz[0]-900):nz[-1]+1800].copy(); rms=float(np.sqrt(np.mean(a**2))) or 1; a*=min(.11/rms,.95/float(np.abs(a).max()))
        i=min(120 if guia else 400,len(a)//4); f=min(700,len(a)//4); a[:i]*=np.linspace(0,1,i); a[-f:]*=np.linspace(1,0,f); return a
    def oye(a):
        s=R.create_stream(); s.accept_waveform(RATE,np.concatenate([np.zeros(6000,'float32'),a,np.zeros(12000,'float32')])); R.decode_stream(s); return s.result.text
    hechos={}                                     # mismos fonemas y misma voz = misma grabación (Τίς / τίς, μὴ / μή)
    import glob
    for r in glob.glob(out+'/registro-*.jsonl'):
        for l in open(r):
            _,m,w,t,ph,*_=json.loads(l); hechos.setdefault((w,ph),huella(m,w,t))
    log=open(f'{out}/registro-{k}.jsonl','a')
    if len(sys.argv)>7 and sys.argv[6]=='repasar':   # vuelve sobre las peores, con más tomas, y cambia el clip (y sus copias) solo si mejora
        ult={}
        for r in glob.glob(out+'/registro-*.jsonl'):
            for l in open(r): e,m,w,t,ph,*_=json.loads(l); ult[(w,ph)]=min((e,m,t),ult.get((w,ph),(9,)))
        MAS=['ˈaoɾa ˈotɾa, ','laˈpalaβɾa ˈes, ','ˈuno, ˈdos, ˈtɾes. ']; L=sorted(k2 for k2,x in ult.items() if x[0]>float(sys.argv[7]))[k::n]; ya=0
        for w,ph in L:
            e0,m,t=ult[(w,ph)]; f=f'{out}/{huella(m,w,t)}.wav'; ref=espera(ph); v0=VOZ[w][1]; mejor=(e0,None)
            for vel in (.84,.9,.97):
                for gu in GUIA+MAS:
                    a=toma(ph,w,v0*vel,gu); x=oye(a) if len(a)>RATE*.15 else ''; e=dist(ref,letras(x))+(len(a)/RATE<.035*len(ref))
                    if e<mejor[0]: mejor=(e,a,x)
                    if e<=.2: break
                if mejor[0]<=.2: break
            if mejor[1] is None or not os.path.exists(f): continue
            sf.write(f+'.tmp.wav',mejor[1],RATE); b=open(f+'.tmp.wav','rb').read(); os.remove(f+'.tmp.wav'); ya+=1
            with open(f,'wb') as g: g.write(b)     # misma entrada en disco: cambian también las copias enlazadas
            log.write(json.dumps([round(mejor[0],2),m,w,t,ph,mejor[2],round(len(mejor[1])/RATE,2)],ensure_ascii=False)+'\n'); log.flush()
        print(len(L),'repasadas,',ya,'mejoradas'); return
    todo=[(m,w,t) for m in 'ek' for g,w,t in items]
    for m,w,t in todo:
        ph=text(t,m)
        if not ph or int(hashlib.md5((w+ph).encode()).hexdigest(),16)%n!=k: continue
        f=f'{out}/{huella(m,w,t)}.wav'
        if os.path.exists(f): continue
        h=hechos.get((w,ph))
        if h and os.path.exists(f'{out}/{h}.wav'):
            try: os.link(f'{out}/{h}.wav',f)
            except FileExistsError: pass
            continue
        hechos[(w,ph)]=huella(m,w,t); v0=VOZ[w][1]; suelta=len(espera(ph))<=14; mejor=None; ref=espera(ph)
        for vel,gu in ([(v0*.93,GUIA[0]),(v0*.88,GUIA[1]),(v0*.9,GUIA[2])] if suelta else [(v0,''),(v0*.96,GUIA[0])]):
            a=toma(ph,w,vel,gu); x=oye(a) if len(a)>RATE*.15 else ''; e=dist(ref,letras(x))
            if len(a)/RATE < .035*len(ref): e+=1      # cortado
            if mejor is None or e<mejor[0]: mejor=(e,a,x,vel)
            if e<=(.34 if suelta else .26): break
        sf.write(f+'.tmp.wav',mejor[1],RATE); os.replace(f+'.tmp.wav',f)
        log.write(json.dumps([round(mejor[0],2),m,w,t,ph,mejor[2],round(len(mejor[1])/RATE,2)],ensure_ascii=False)+'\n'); log.flush()
if __name__=='__main__': main()
