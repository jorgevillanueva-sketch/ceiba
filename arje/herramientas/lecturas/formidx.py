import os
import glob,collections,unicodedata,re
def norm(w):
    w=unicodedata.normalize('NFD',w)
    w=''.join(c for c in w if unicodedata.category(c)!='Mn' or c in '̓̔')  # mantener espíritus
    return unicodedata.normalize('NFC',w).lower()
IDX=collections.defaultdict(collections.Counter)
for f in glob.glob(os.environ.get('MORPHGNT','/tmp/mg')+'/*-morphgnt.txt'):
    for l in open(f,encoding='utf-8'):
        p=l.split()
        IDX[norm(p[5])][(p[6],p[1],p[2])]+=1
