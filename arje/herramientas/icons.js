// Genera los íconos PNG de Arjé a partir de icon.svg: node herramientas/icons.js icon.svg icons
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const svg = fs.readFileSync(process.argv[2], 'utf8');
  for (const [n, s, pad] of [['icon-192.png',192,0],['icon-512.png',512,0],['maskable-512.png',512,60],['apple-touch-icon.png',180,0],['favicon-32.png',32,0]]) {
    const p = await b.newPage({viewport:{width:s,height:s}});
    await p.setContent(`<body style="margin:0;background:#143f6e"><div style="width:${s}px;height:${s}px;padding:${pad*s/512}px;box-sizing:border-box">${svg.replace('<svg','<svg width="100%" height="100%"')}</div></body>`);
    await p.screenshot({path: process.argv[3] + '/' + n}); await p.close(); }
  await b.close(); })();
