const A=require(__dirname + '/load.js')(process.argv[2]);
const plain=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/ς/g,'σ');
const GR=/[Ͱ-Ͽἀ-῿]/;
const exactKey = w => w.normalize('NFD').toLowerCase().replace(/̀/g,'́').normalize('NFC');
let bad=0;
for(const [f,k] of Object.entries(A.FORMS)) if(!A.VOCAB[k]){console.log('FORM→missing vocab',f,k);bad++}
for(const [f,k] of Object.entries(A.EXACT)) if(!A.VOCAB[k]){console.log('EXACT→missing',f,k);bad++}
const miss=new Map();
const scan=(s,where)=>s.split(/\s+/).forEach(t=>{const m=t.match(/[\p{L}\p{M}]+/u); if(!m||!GR.test(m[0]))return; if(!(A.EXACT[exactKey(m[0])]||A.FORMS[plain(m[0])])) miss.set(m[0],where)});
for(const ch of A.CHAPTERS){
  ch.story.forEach(l=>scan(l.gr,ch.key+' story'));
  Object.values(ch.sents).forEach(s=>scan(s.gr,ch.key+' sent'));
  ch.lesson.forEach(it=>{ if(it.q&&GR.test(it.q)) scan(it.q,ch.key+' q'); (it.o||[]).forEach(o=>GR.test(o)&&scan(o,ch.key+' o'));
    if(it.t==='talk') it.turns.forEach(t=>{scan(t.c,ch.key+' talk');t.o.forEach(o=>scan(o,ch.key+' talk o'))});
    if(it.t==='cloze') scan(it.text.replace('___',it.o[it.a]),ch.key+' cloze');
    if(it.t==='pics') it.items.forEach(([w,o])=>{[w,...o].forEach(x=>{if(!A.VOCAB[x]){console.log('pics missing vocab',ch.key,x);bad++} else if(!A.VOCAB[x].pic){console.log('pics vocab no pic',ch.key,x);bad++} else if(!A.PICS[A.VOCAB[x].pic] && !['polis','hellas','thalassa','aner','grammateus','biblion','gyne','huios','thygater','familia','kyon','hodos','didaskalos','lxx','genesis','arche','ichthys'].includes(A.VOCAB[x].pic)) {console.log('pic svg missing',x);bad++}})})});
  (ch.mosaic||[]).forEach(k=>{if(!A.VOCAB[k]){console.log('mosaic missing',ch.key,k);bad++}});
  for(const l of ch.story) if(!A.PEOPLE[l.w]){console.log('people',l.w);bad++}
}
console.log('palabras sin glosa:',miss.size); console.log([...miss].map(([w,where])=>w+' ('+where+')').join(', '));
console.log('errores',bad,'vocab',Object.keys(A.VOCAB).length,'caps',A.CHAPTERS.length);
