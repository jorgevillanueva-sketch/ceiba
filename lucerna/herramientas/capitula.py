#!/usr/bin/env python3
"""Actualiza en index.html la lista de <script> de capitula/ (entre las marcas <!-- capitula --> y <!-- /capitula -->)."""
import os, re, sys
APP = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def order(f):
    m = re.match(r'([cp])(\d+)\.js$', f)
    return (0, int(m.group(2)) * 10 + (9 if m.group(1) == 'p' else 0)) if m else (1, f)
caps = sorted((f for f in os.listdir(f'{APP}/capitula') if f.endswith('.js')), key=order)
tags = '\n'.join(f'<script src="capitula/{f}"></script>' for f in caps)
p = f'{APP}/index.html'
s = open(p).read()
s = re.sub(r'<!-- capitula -->.*?<!-- /capitula -->', '<!-- capitula -->\n' + tags + '\n<!-- /capitula -->', s, flags=re.S)
open(p, 'w').write(s)
print(len(caps), 'archivos de capitula')
