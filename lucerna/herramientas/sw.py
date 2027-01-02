#!/usr/bin/env python3
"""Escribe sw.js con la lista de archivos de Lucerna (para funcionar sin conexión)."""
import os, sys, json, hashlib
APP = sys.argv[1]
files = ['./', 'index.html', 'estilo.css', 'app.js', 'data.js', 'audio.js', 'manifest.webmanifest']
files += [f + '.js' for f in ('plus', 'verba', 'aenigmata', 'scribe', 'bibliotheca', 'paisajes', 'notae', 'salir')]
files += ['fontes/' + f for f in sorted(os.listdir(f'{APP}/fontes')) if f.endswith('.woff2')]
# Capítulos y rutas: sin ellos la app no abre sin conexión.
files += ['capitula/' + f for f in sorted(os.listdir(f'{APP}/capitula')) if f.endswith('.js')]
if os.path.exists(f'{APP}/rutae.js'): files.append('rutae.js')
files += ['icons/' + f for f in sorted(os.listdir(f'{APP}/icons'))]
# El cine (cerca de 2 MB) se guarda después, sin hacer esperar a la app.
cine = ['cine/' + f for f in ('cine.js', 'escenas.js', 'gente.js', 'kit.js', 'three.module.min.js')] + ['cine/carteles/' + f for f in sorted(os.listdir(f'{APP}/cine/carteles'))]
# El audio (unos 27 MB por pronunciación) no se precarga: se guarda al escucharlo, o todo de una vez con el botón de Ajustes.
h = hashlib.md5(b''.join(open(f'{APP}/{f}', 'rb').read() for f in files[1:] + cine if not f.startswith(('icons/', 'audio/')))).hexdigest()[:8]
tpl = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sw.template.js')).read()
ha = hashlib.md5(open(f'{APP}/audio.js', 'rb').read()).hexdigest()[:8]
open(f'{APP}/sw.js', 'w').write(tpl.replace('__AUDIO__', ha).replace('__VERSION__', h).replace('__CINE__', ', '.join(json.dumps(f) for f in cine)).replace('__FILES__', ',\n  '.join(json.dumps(f) for f in files)))
print('sw.js', h, len(files) + len(cine), 'archivos')
