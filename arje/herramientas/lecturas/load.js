// Carga data.js + capítulos en un contexto que imita al navegador. Uso: require('/tmp/arjework/load.js')(dir)
const fs=require('fs'),vm=require('vm'),path=require('path');
module.exports=(dir)=>{const ctx={};ctx.window=ctx;vm.createContext(ctx);
 const files=['data.js',...fs.readdirSync(path.join(dir,'capitulos')).filter(f=>f.endsWith('.js')).sort().map(f=>'capitulos/'+f)];
 for(const f of ['lexico.js','lecturas.js','gramatica.js']) if(fs.existsSync(path.join(dir,f))) files.push(f);
 for(const f of files) vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});
 return ctx.ARJE;};
