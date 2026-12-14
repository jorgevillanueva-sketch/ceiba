import os
import sys,glob
B={f.split('/')[-1].split('-')[1]:f for f in glob.glob(os.environ.get('MORPHGNT','/tmp/mg')+'/*-morphgnt.txt')}
def verse(book,c,v):
    out=[]
    for l in open(B[book],encoding='utf-8'):
        p=l.split()
        if int(p[0][2:4])==c and int(p[0][4:6])==v: out.append(p[3])
    return ' '.join(out)
if __name__=='__main__':
    for r in sys.argv[1:]:
        b,cv=r.split(':',1); c,v=cv.split('.')
        print(r, verse(b,int(c),int(v)))
