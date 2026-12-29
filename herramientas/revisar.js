const fs=require('fs'),path=require('path'),vm=require('vm');
/* Saray · revisión del contenido sin navegador: respuestas, audios, palabras clave, misiones y fichas.
   Uso: node herramientas/revisar.js . */
const R=process.argv[2]||'.';
const ctx={window:{},console};ctx.self=ctx.window;vm.createContext(ctx);
const run=f=>vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),ctx,{filename:f});
// data.js uses (this) -> root
vm.runInContext('var root=this;',ctx);
run('data.js'); const C=ctx.CEIBA||ctx.window.CEIBA; ctx.window.CEIBA=C;
for(const f of ['a1','a2','b1','b2','c1','pruebas','taller-a','taller-b','taller-c','aves','errores','saber', 'vocab-a1', 'vocab-a2', 'vocab-b1', 'vocab-b2', 'vocab-c1', 'vocab-mas', 'gramatica-1', 'gramatica-2', 'lecturas-1', 'lecturas-2', 'enigmas', 'visitas']) { vm.runInContext(fs.readFileSync(path.join(R,'contenido',f+'.js'),'utf8').replace(/\(window\.CEIBA\)|\(this\.CEIBA\)/,'(CEIBA)'),ctx,{filename:f}); }
const html=fs.readFileSync(path.join(R,'app.js'),'utf8');
const normSrc=html.match(/const norm = (s => .*?);\n/)[1]; const norm=eval(normSrc);
const P=[];const w=(id,msg)=>P.push(id+': '+msg);
console.log('levels',C.LEVELS.map(l=>l.id+':'+l.units.length+'u/'+l.test.length+'t').join(' '),'placement',C.PLACEMENT.length, C.PLACEMENT.map(p=>p.lv).join(''));
const chkItem=(id,x)=>{ const tope=/C1/.test(id)||/^c1/.test(id)?6:5;
  if(x.t==='mc'||x.t==='cloze'){ if(!(x.a>=0&&x.a<x.o.length)) w(id,'a fuera de rango');
    if(new Set(x.o.map(o=>o.trim().toLowerCase())).size!==x.o.length) w(id,'opciones repetidas '+JSON.stringify(x.o));
    const st=x.q||x.text||''; 
    if(!x.ex && !id.startsWith('ubic')) w(id,'sin explicación');}
  if(['type','dict','kwt','wf'].includes(x.t)){ if(!x.acc||!x.acc.length) w(id,'sin acc');
    else { const nacc=x.acc.map(norm);
      const st=x.text||''; if(st.includes('___')){}
      else if(x.t==='dict'){ if(!nacc.includes(norm(x.say))) w(id,'dictado: say no aceptado: '+x.say);} 
      else if(x.m && !nacc.includes(norm(x.m))) w(id,`modelo no aceptado: "${x.m}" acc=${JSON.stringify(x.acc)}`);
      if(x.t==='kwt'){ if(!x.acc.every(a=>norm(a).split(' ').includes(norm(x.key)))) w(id,'kwt: acc sin palabra clave '+x.key+' '+JSON.stringify(x.acc)); x.acc.forEach(a=>{const n=a.trim().split(/\s+/).length; if(n<2||n>tope) w(id,`kwt: "${a}" tiene ${n} palabras (2-${tope})`)});}
    }}
  if(x.t==='order'){ const sh=C.scramble(x.words); if(sh.map(p=>p[0]).join(' ')===x.words.join(' ')) w(id,'las fichas salen ya ordenadas'); if(x.m && norm(x.words.join(' '))!==norm(x.m)) w(id,'order m≠words'); }
  if(x.listen && !x.say) w(id,'listen sin say');
};
const cast=C.CAST; let nItems=0;
C.LEVELS.forEach(L=>{ L.units.forEach(u=>{ const id=u.id;
  if(!u.story||u.story.length<6||u.story.length>9) w(id,'story líneas='+(u.story||[]).length);
  u.story.forEach((l,k)=>{ if(!cast[l[0]]) w(id,'hablante desconocido '+l[0]); if(!l[2]) w(id,'línea sin traducción '+k);});
  if(!u.grammar||!u.grammar.cards||!u.grammar.cards.length) w(id,'sin gramática');
  if(!u.grammar.cards.some(c=>c.tip)) w(id,'sin tarjeta de pista para hispanohablantes');
  if(u.practice.length<8) w(id,'práctica='+u.practice.length);
  const items=Object.keys(u.items||{});
  u.practice.forEach((x,k)=>{ nItems++; chkItem(id+'#'+k,x); if(x.item&&!items.includes(x.item)) w(id+'#'+k,'item desconocido '+x.item); });
  const usedItems=new Set(u.practice.map(x=>x.item).concat([u.mission&&u.mission.item])); items.forEach(i=>{ if(!usedItems.has(i)) w(id,'item sin práctica: '+i)});
  const m=u.mission; if(!m) w(id,'sin misión'); else { if(m.turns.length!==3) w(id,'misión turnos='+m.turns.length); if(!cast[m.who]) w(id,'misión who');
    try{ new RegExp(m.re,'i'); }catch(e){ w(id,'regex inválida') }
    m.turns.forEach((t,k)=>{ if(!t.o.some(o=>o[1]===2)) w(id,'turno '+k+' sin opción 2'); t.o.forEach(o=>{ if(o[1]===2 && m.re && !new RegExp(m.re,'i').test(norm(o[0]))) w(id,`misión t${k}: opción modelo no casa con re: "${o[0]}"`);}); });
  }
  if(!u.cando||u.cando.length<3) w(id,'cando');
  if(!u.done) w(id,'sin done');
  const types=new Set(u.practice.map(x=>x.t)); if(!u.practice.some(x=>x.listen)&&!types.has('dict')) w(id,'sin escucha en práctica');
 });
 L.test.forEach((x,k)=>{ nItems++; chkItem('reto'+L.id+'#'+k,x)});
});
C.PLACEMENT.forEach((x,k)=>chkItem('ubic#'+k,x));
C.SABER.forEach((x,k)=>chkItem('saber#'+k,x));
// taller: palabras, descubrimiento, pronunciación y escritura
Object.values(C.UNITS).forEach(u=>{ const X=u.x; if(!X) return w(u.id,'sin taller'); if(X.words.length!==10) w(u.id,'palabras='+X.words.length);
  if(new Set(X.words.map(p=>p[1])).size!==10) w(u.id,'significados repetidos');
  X.words.forEach(p=>{ if(!/\[.+?\]/.test(p[2])) w(u.id,'ejemplo sin marca: '+p[0]); });
  const t=C.expand(X.write.model.replace(/<[^>]+>|\*/g,'')); X.write.checks.forEach(c=>{ if(!new RegExp(c[1],'i').test(t)) w(u.id,'el texto modelo no cumple: '+c[0]); });
  if(C.errores(X.write.model).length) w(u.id,'falso error en el modelo');
  if(!C.AVES.some(a=>a.at===u.id)) w(u.id,'sin ave'); });
// format coverage per level
C.LEVELS.forEach(L=>{ const t={}; L.units.forEach(u=>u.practice.forEach(x=>{const k=x.t+(x.listen?'+listen':'')+(x.notice?'+notice':'')+(x.passage?'+passage':''); t[k]=(t[k]||0)+1})); const tt={}; L.test.forEach(x=>{const k=x.t+(x.listen?'+listen':'')+(x.notice?'+notice':'')+(x.passage?'+passage':''); tt[k]=(tt[k]||0)+1}); console.log(L.id,'práctica',JSON.stringify(t),'| reto',JSON.stringify(tt)); });
// audio
const clips=C.clips(); const have=new Set(fs.readdirSync(path.join(R,'audio')).map(f=>'audio/'+f));
const miss=clips.filter(c=>!have.has(c.file)); const used=new Set(clips.map(c=>c.file)); const orphan=[...have].filter(f=>!used.has(f));
console.log('clips',clips.length,'faltan',miss.length,'huérfanos',orphan.length,'ítems',nItems);
miss.slice(0,30).forEach(c=>console.log('  FALTA',c.who,c.rate,c.text));
// empty/small mp3
[...have].forEach(f=>{const s=fs.statSync(path.join(R,f)).size; if(s<1500) console.log('  MP3 pequeño',f,s)});
console.log('\nPROBLEMAS',P.length); P.forEach(p=>console.log(' -',p)); process.exitCode=P.length?1:0;
