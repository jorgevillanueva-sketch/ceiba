#!/usr/bin/env python3
"""Paso 2 de la voz de Arjé: une las grabaciones de grabar.py en paquetes MP3 y escribe audio.js.
Un paquete por capítulo o lectura y por pronunciación; los lemas van de a 100. audio.js dice dónde empieza y cuánto dura cada clip.
Los nombres empiezan por ne- (erasmiana) y nk- (koiné del siglo I). Si se vuelve a grabar todo, cambiar PRE y la caja de audio de sw.js,
para que los celulares no sigan sonando con la voz vieja.
Uso: python3 empacar.py APP CARPETA_WAV      (necesita node, ffmpeg y soundfile)"""
import sys,os,json,subprocess,glob,math
import numpy as np, soundfile as sf
from concurrent.futures import ThreadPoolExecutor
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from grabar import huella,RATE
from fonemas import text as fonemas
PRE={'e':'ne-','k':'nk-'}; GAP=int(RATE*.3)
def main():
    app,wav=sys.argv[1:3]; items=json.loads(subprocess.check_output(['node',f'{HERE}/texts.js',app],stderr=subprocess.DEVNULL))
    G={}
    for g,w,t in items: G.setdefault(g,[]).append((w,t))
    L=[]
    for g,v in G.items():
        if g=='lex': L+=[(f'lex{i//100+1}',v[i:i+100]) for i in range(0,len(v),100)]
        else: L.append((g,v))
    falta=[(m,w,t) for m in 'ek' for g,v in L for w,t in v if fonemas(t,m) and not os.path.exists(f'{wav}/{huella(m,w,t)}.wav')]
    if falta and '--parcial' not in sys.argv: print('Faltan',len(falta),'grabaciones, por ejemplo',falta[:3]); sys.exit(1)
    os.makedirs(app+'/audio',exist_ok=True); trabajos=[(m,g,v) for m in 'ek' for g,v in L]
    def paquete(j):
        m,g,v=j; buf=[np.zeros(GAP,'float32')]; n=GAP; pos={}; vistos={}
        for w,t in v:
            f=f'{wav}/{huella(m,w,t)}.wav'
            if not os.path.exists(f): continue
            i=os.stat(f).st_ino
            if i not in vistos:
                a,r=sf.read(f,dtype='float32'); assert r==RATE and a.ndim==1; vistos[i]=[round(n/RATE,3),round(len(a)/RATE,3)]; buf+=[a,np.zeros(GAP,'float32')]; n+=len(a)+GAP
            pos[f'{m}|{w}|{t}']=vistos[i]
        name=f'{PRE[m]}{g}.mp3'; subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(RATE),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','32k','-map_metadata','-1',f'{app}/audio/{name}'],input=np.concatenate(buf).astype('<f4').tobytes(),check=True)
        return name,pos,n/RATE
    with ThreadPoolExecutor(os.cpu_count() or 2) as ex: R=list(ex.map(paquete,trabajos))
    M={k:[i,*p] for i,(_,pos,_) in enumerate(R) for k,p in pos.items()}
    mb={m:math.ceil(sum(os.path.getsize(f'{app}/audio/{r[0]}') for r in R if r[0].startswith(p))/1e6) for m,p in PRE.items()}
    open(app+'/audio.js','w').write('window.ARJE_AUDIO='+json.dumps({'packs':[r[0] for r in R],'m':M,'pre':PRE,'mb':mb},ensure_ascii=False,separators=(',',':'))+';\n')
    sobra=[f for f in os.listdir(app+'/audio') if f not in {r[0] for r in R}]
    print(len(M),'clips;',len(R),'paquetes;',mb,'MB;',round(sum(r[2] for r in R)/3600,2),'horas; faltan',len(falta),'; archivos viejos en audio/:',len(sobra))
if __name__=='__main__': main()
