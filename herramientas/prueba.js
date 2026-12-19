/* Ceiba · robot de pruebas: recorre las 25 unidades, la prueba de ubicación y los 5 retos de nivel como lo haría un
   estudiante (en tamaño de celular o de computador), responde bien cada reto y avisa si la app rechaza una respuesta
   correcta, si una misión no da el puntaje completo o si aparece un error en la consola.
   Uso: node herramientas/prueba.js [movil|pc]     (necesita Playwright con Chromium) */
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json'};
const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r); });
const {chromium}=require('playwright');
(async()=>{
 await new Promise(ok=>server.listen(0,ok)); const BASE='http://localhost:'+server.address().port;
 const b=await chromium.launch(); const mode=process.argv[2]||'movil'; const vp=mode==='pc'?{width:1280,height:800}:{width:390,height:780};
 const p=await b.newPage({viewport:vp}); const errs=[];
 p.on('pageerror',e=>errs.push('pageerror '+e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push('console '+m.text()); });
 p.on('response',r=>{ if(r.status()>=400) errs.push('HTTP '+r.status()+' '+r.url()); });
 await p.route('**/index.html',async r=>{const res=await r.fetch();let body=await res.text();body=body.replace('let S;','let S; window.__T={get S(){return S},get cur(){return cur},get chat(){return chat},start:(...a)=>start(...a),startTest:(...a)=>startTest(...a),render:()=>render()};');await r.fulfill({response:res,body});});
 await p.goto(BASE+'/index.html'); await p.waitForTimeout(1500);
 const ev=(expr,arg)=>p.evaluate(`(function(arg){with(window.__T){return (${expr})}})(${JSON.stringify(arg)})`);
 const ids=await ev('window.CEIBA.LEVELS.flatMap(l=>l.units.map(u=>u.id))');
 const fails=[];
 async function runLesson(label){
  for(let guard=0;guard<200;guard++){
   const st=await ev('({view:S.view,t:cur&&cur.t})');
   if(st.view!=='lesson') return st.view;
   const t=st.t;
   if(['story','grammar','garden','cando'].includes(t)){ await p.click('#next'); await p.waitForTimeout(50); continue; }
   if(t==='mc'||t==='cloze'){ const a=await ev('cur.a'); await p.click(`.opt[data-k="${a}"]`); }
   else if(['type','dict','kwt','wf'].includes(t)){ const v=await ev("cur.t==='dict'?cur.say:(cur.text&&cur.text.includes('___')?cur.acc[0]:(cur.m||cur.acc[0]))"); await p.fill('#ans',v); }
   else if(t==='order'){ const n=await ev('cur.words.length'); for(let k=0;k<n;k++) await p.click(`.bank [data-k="${k}"]`); }
   else if(t==='chat'){ for(let k=0;k<3;k++){ const s=await ev('cur.turns[arg].o.find(o=>o[1]===2)[0]',k); await p.fill('#said',s); await p.click('#send'); await p.waitForFunction(k=>window.__T.chat&&window.__T.chat.k>k&&!window.__T.chat.busy,k); }
     const pts=await ev('chat.pts'); if(pts<6) fails.push(label+' misión pts='+pts+' escribiendo la respuesta modelo'); await p.click('#next'); continue; }
   else { fails.push(label+' tipo desconocido '+t); return; }
   const place=await ev("S.mode==='place'");
   await p.click('#chk');
   if(place) continue;
   const good=await ev("!!document.querySelector('.fb.good')");
   if(!good){ const info=await ev('JSON.stringify({t:cur.t,q:cur.q||cur.text||cur.es||cur.say,acc:cur.acc})'); fails.push(label+' rechazó respuesta correcta '+info); }
   await p.click('#next');
  }
  fails.push(label+' bucle'); }
 for(const id of ids){ await ev('start(arg)',id); await runLesson(id); const res=await ev('S.view'); if(res!=='done') fails.push(id+' terminó en '+res); }
 await ev("(S.view='home',render())");
 await ev("startTest('place')"); await runLesson('ubicación'); console.log('ubicación', await ev("S.view+' '+S.correct+'/'+S.total+' :: '+document.querySelector('#screen').innerText.replace(/\\s+/g,' ').slice(0,200)"));
 for(const lv of ['A1','A2','B1','B2','C1']){ await ev("(S.view='home',render())"); await ev("startTest('test',arg)",lv); await runLesson('reto'+lv); console.log('reto',lv,await ev("S.view+' insignia='+S.badges[arg]",lv)); }
 // overflow check
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2); if(ov) fails.push('desbordamiento horizontal en inicio');
 console.log('unidades',ids.length,'fallos',fails.length); fails.forEach(f=>console.log(' -',f));
 console.log('errores',errs.length); [...new Set(errs)].slice(0,20).forEach(e=>console.log(' *',e));
 await b.close(); server.close(); process.exit(fails.length || errs.length ? 1 : 0);
})();
