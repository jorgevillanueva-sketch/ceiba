#!/usr/bin/env python3
"""Escribe sw.js con la lista de archivos de Arjé (para funcionar sin conexión)."""
import os, sys, json, hashlib
APP = sys.argv[1]
# El audio (unos 57 MB) no se precarga: se guarda al escucharlo, o todo de una vez con el botón de Ajustes.
files = ['./', 'index.html', 'config.js', 'docente.js', 'data.js', 'lexico.js', 'lecturas.js', 'gramatica.js', 'audio.js', 'manifest.webmanifest']
files += ['capitulos/' + f for f in sorted(os.listdir(f'{APP}/capitulos'))]
files += ['icons/' + f for f in sorted(os.listdir(f'{APP}/icons'))]
h = hashlib.md5(b''.join(open(f'{APP}/{f}', 'rb').read() for f in files[1:] if not f.startswith('icons/'))).hexdigest()[:8]
tpl = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sw.template.js')).read()
open(f'{APP}/sw.js', 'w').write(tpl.replace('__VERSION__', h).replace('__FILES__', ',\n  '.join(json.dumps(f) for f in files)))
print('sw.js', h, len(files), 'archivos')
