import os
SRC=os.environ.get('SWETE','/tmp/src')
import sys,bisect
V=[(int(a),b) for a,b in (l.rstrip('\n').split('\t') for l in open(SRC+'/swv.csv',encoding='utf-8'))]
W={}
for l in open(SRC+'/swp.csv',encoding='utf-8'):
    a,b=l.rstrip('\n').split('\t',1); W[int(a)]=b
starts=[a for a,_ in V]
idx={b:i for i,(a,b) in enumerate(V)}
def verse(ref):
    i=idx[ref]; s=V[i][0]; e=V[i+1][0] if i+1<len(V) else max(W)+1
    return ' '.join(W[k] for k in range(s,e) if k in W)
if __name__=='__main__':
    for r in sys.argv[1:]:
        print(r, verse(r))
