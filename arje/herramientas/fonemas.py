"""Griego politónico -> fonemas IPA de Kokoro. e = erasmiana, k = koiné reconstruida (Buth)."""
import unicodedata,re
VOW='αεηιουω'; ACC='\u0301\u0300\u0342'; ROUGH='\u0314'; DIA='\u0308'; IOTA='\u0345'
def letters(w):
    out=[]
    for ch in unicodedata.normalize('NFD',w.lower()):
        if unicodedata.category(ch)=='Mn':
            if out:
                if ch in ACC: out[-1][1]=True
                elif ch==ROUGH: out[-1][2]=True
                elif ch==DIA: out[-1][3]=True
            continue
        if ch.isalpha(): out.append(['σ' if ch=='ς' else ch,False,False,False])
    return out
VL=set('θκξπστφχψ')
def word(w,mode):
    GRAVE='\u0300' in unicodedata.normalize('NFD',w); L=letters(w); ph=[]; st=None; i=0  # ph: (sonido, esvocal)
    rough=any(x[2] for x in L[:2]) and L and L[0][0]!='ρ'
    if rough and mode=='e': ph.append(('h',0))
    n=len(L)
    while i<n:
        c,a,_,d=L[i]; nx=L[i+1] if i+1<n else ['',False,False,False]; nn=L[i+2][0] if i+2<n else ''
        if c in VOW:
            pair=c+nx[0]; dif=None
            if nx[0] in 'ιυ' and nx[0] and not nx[3] and not a:
                if mode=='e': dif={'αι':'aɪ','ει':'eɪ','οι':'oɪ','υι':'yi','αυ':'aʊ','ευ':'eʊ','ηυ':'eʊ','ου':'u'}.get(pair)
                else: dif={'αι':'ɛ','ει':'i','οι':'y','υι':'y','ου':'u'}.get(pair)
            if dif:
                if (a or nx[1]) and st is None: st=len(ph)
                ph.append((dif,1)); i+=2; continue
            if mode=='k' and pair in('αυ','ευ','ηυ') and not nx[3] and not a:
                if nx[1] and st is None: st=len(ph)
                ph.append(({'α':'a','ε':'ɛ','η':'e'}[c],1)); ph.append(('f' if (not nn or nn in VL) else 'β',0)); i+=2; continue
            v={'e':{'α':'a','ε':'e','η':'ɛː','ι':'i','ο':'o','υ':'y','ω':'ɔː'},'k':{'α':'a','ε':'ɛ','η':'e','ι':'i','ο':'o','υ':'y','ω':'o'}}[mode][c]
            if a and st is None: st=len(ph)
            ph.append((v,1)); i+=1; continue
        if c=='γ' and nx[0] and nx[0] in 'γκχξ':
            ph.append(('ŋ',0)); 
            if nx[0]=='γ': ph.append(('ɡ',0)); i+=2; continue
            i+=1; continue
        if c==nx[0] and c in 'λμνπτκσρβδ': i+=1; continue
        if mode=='k' and c=='σ' and nx[0] and nx[0] in 'βγδμ': ph.append(('z',0)); i+=1; continue
        m={'e':{'β':'b','γ':'ɡ','δ':'d','ζ':'dz','θ':'θ','κ':'k','λ':'l','μ':'m','ν':'n','ξ':'ks','π':'p','ρ':'r' if not ph else 'ɾ','σ':'s','τ':'t','φ':'f','χ':'x','ψ':'ps'},
           'k':{'β':'β','γ':'ɣ','δ':'ð','ζ':'z','θ':'θ','κ':'k','λ':'l','μ':'m','ν':'n','ξ':'ks','π':'p','ρ':'r' if not ph else 'ɾ','σ':'s','τ':'t','φ':'f','χ':'x','ψ':'ps'}}[mode].get(c)
        if m: 
            if mode=='k' and c=='γ' and nx[0] and nx[0] in 'ιεηυ': m='ʝ'
            ph.append((m,0))
        i+=1
    if st is None or sum(v for _,v in ph)<2 and GRAVE:
        return ''.join(p for p,_ in ph)
    j=st; cons=0
    while j>0 and not ph[j-1][1]: j-=1; cons+=1
    ons=1 if cons else 0
    if cons>=2:
        a,b=ph[st-2][0],ph[st-1][0]
        if (b in 'ɾl' and a in 'pbtdkɡfθxβðɣ') or (a=='s' and b in 'ptkθxf') or j==0: ons=2
        if cons>=3 and j==0: ons=cons
    k=st-ons
    return ''.join(p for p,_ in ph[:k])+'ˈ'+''.join(p for p,_ in ph[k:])
CLIT=None
def text(t,mode):
    t=unicodedata.normalize('NFC',t); out=''
    if t.rstrip('’ʼ')=='δ': t='δέ'           # elidida y sola no tiene vocal: se dice la palabra entera
    for m in re.finditer(r"[\w\u0300-\u036f’ʼ]+|[.,;·:!?—»«]|\s+",t):
        s=m.group()
        if s.isspace(): out+=' '
        elif re.match(r"[\w]",s): 
            f=word(s,mode)
            out+=f
        else: out+={'·':',',';':'?',':':',','—':',','«':'','»':''}.get(s,s)
    return re.sub(r'\s+',' ',out).strip()
if __name__=='__main__':
    for t in ['Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.','Χαῖρε, μαθητά.','Εὖ γε, υἱέ· ἄγγελος.','Πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς','Ῥώμη, Ἰησοῦς, εὐαγγέλιον, Μωϋσῆς, ψυχή, ζωή']:
        print(text(t,'e'),'|',text(t,'k'))
