#!/usr/bin/env python3
"""Escribe sw.js con la lista de archivos de Lucerna (para funcionar sin conexión).
El audio no se precarga: se guarda al escucharlo, o todo de una vez con el botón de Ajustes."""
import os, sys, json, hashlib
APP = sys.argv[1]
files = ['./', 'index.html', 'config.js', 'morph.js', 'data.js', 'app.js', 'docente.js', 'audio.js', 'manifest.webmanifest']
files += [f for f in ['lectiones.js', 'lexicon.js', 'verba.js', 'grammatica.js', 'rutae.js', 'probationes.js', 'additae.js', 'alterae.js'] if os.path.exists(f'{APP}/{f}')]
files += ['capitula/' + f for f in sorted(os.listdir(f'{APP}/capitula'))]
files += ['icons/' + f for f in sorted(os.listdir(f'{APP}/icons'))]
h = hashlib.md5(b''.join(open(f'{APP}/{f}', 'rb').read() for f in files[1:] if not f.startswith('icons/'))).hexdigest()[:8]
tpl = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sw.template.js')).read()
open(f'{APP}/sw.js', 'w').write(tpl.replace('__VERSION__', h).replace('__FILES__', ',\n  '.join(json.dumps(f) for f in files)))
print('sw.js', h, len(files), 'archivos')
