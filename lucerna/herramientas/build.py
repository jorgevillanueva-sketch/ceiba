#!/usr/bin/env python3
"""Arma lucerna/index.html a partir de index.template.html con todos los scripts en orden.
Uso: python3 herramientas/build.py ."""
import sys, os, glob
root = sys.argv[1] if len(sys.argv) > 1 else '.'
tpl = open(os.path.join(root, 'index.template.html'), encoding='utf-8').read()
chs = sorted(glob.glob(os.path.join(root, 'capitula', '*.js')))
order = ['config.js', 'morph.js', 'data.js'] + [os.path.relpath(c, root) for c in chs] + \
        [f for f in ['lectiones.js', 'lexicon.js', 'verba.js', 'grammatica.js', 'rutae.js', 'probationes.js', 'additae.js', 'alterae.js', 'audio.js'] if os.path.exists(os.path.join(root, f))] + ['app.js', 'docente.js']
tags = '\n'.join(f'<script src="{f}"></script>' for f in order)
open(os.path.join(root, 'index.html'), 'w', encoding='utf-8').write(tpl.replace('@@SCRIPTS@@', tags))
print('index.html con', len(order), 'scripts')
