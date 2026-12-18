#!/usr/bin/env python3
"""Genera lucerna/alterae.js a partir de herramientas/alterae/cNN.txt.
Cada archivo: primera línea = título; después, párrafos separados por una línea en blanco.
Cada «lēctiō altera» es un texto original de repaso que usa solo vocabulario ya enseñado
y hace que cada palabra nueva del capítulo aparezca al menos 7 veces (Ørberg).
Uso: python3 herramientas/alterae/hacer.py .   Comprobar: node herramientas/alterae/repete.js ."""
import sys, os, glob, json, re
root = sys.argv[1] if len(sys.argv) > 1 else '.'
here = os.path.join(root, 'herramientas', 'alterae')
out = {}
for f in sorted(glob.glob(os.path.join(here, 'c[0-9][0-9].txt'))):
    n = int(re.search(r'c(\d+)\.txt$', f).group(1))
    blocks = [b.strip() for b in re.split(r'\n\s*\n', open(f, encoding='utf-8').read().strip()) if b.strip()]
    first = blocks[0].split('\n', 1)
    title = first[0].strip()
    paras = ([first[1]] if len(first) > 1 else []) + blocks[1:]
    out[n] = {'title': title, 'paras': [re.sub(r'\s+', ' ', p).strip() for p in paras]}
js = ('/* Lucerna · lēctiōnēs alterae: textos de repaso originales (uno por capítulo narrativo).\n'
      '   Generado por herramientas/alterae/hacer.py — no editar a mano. */\n'
      'LUCERNA.ALTERAE = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n'
      '(function () {\n'
      '  const INTRO = "Lēctiō altera: texto nuevo de repaso. Solo usa palabras que ya conoces y repite muchas veces las palabras nuevas de este capítulo. Léelo en voz alta.";\n'
      '  for (const [n, a] of Object.entries(LUCERNA.ALTERAE)) {\n'
      '    const ch = LUCERNA.CHAPTERS.find(c => c.n === +n); if (!ch || ch.lesson.some(x => x.alt)) continue;\n'
      '    let i = ch.lesson.findIndex(x => x.step === 5); if (i < 0) i = ch.lesson.findIndex(x => x.step === 6); if (i < 0) i = ch.lesson.length;\n'
      '    ch.lesson.splice(i, 0, {t: "ptext", step: 5, alt: 1, kick: "Repete · lēctiō altera", title: a.title, intro: INTRO, paras: a.paras});\n'
      '  }\n'
      '})();\n')
open(os.path.join(root, 'alterae.js'), 'w', encoding='utf-8').write(js)
print('alterae.js:', len(out), 'lecturas,', sum(len(' '.join(v['paras']).split()) for v in out.values()), 'palabras')
