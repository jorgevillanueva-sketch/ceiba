#!/usr/bin/env python3
"""Genera los MP3 que faltan en audio/ y borra los que ya nadie usa.

Cada frase tiene un archivo cuyo nombre es la huella de voz + velocidad + texto (data.js, función key).
Voces: espeak-ng con MBROLA us1/us2/us3 y el tono de cada personaje (CAST en data.js).

Uso: python3 herramientas/audio.py .     (necesita node, espeak-ng, mbrola, mbrola-us1/us2/us3 y ffmpeg)
"""
import json, os, subprocess, sys, tempfile

APP = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
LIST = r"""
const vm = require('vm'), fs = require('fs'), path = require('path'), root = process.argv[1];
const ctx = {window: {}}; vm.createContext(ctx);
vm.runInContext('var root = this;' + fs.readFileSync(path.join(root, 'data.js'), 'utf8'), ctx);
ctx.window.CEIBA = ctx.CEIBA;
for (const f of ['a1', 'a2', 'b1', 'b2', 'c1', 'pruebas']) vm.runInContext(fs.readFileSync(path.join(root, 'contenido', f + '.js'), 'utf8'), ctx);
console.log(JSON.stringify({clips: ctx.CEIBA.clips(), cast: ctx.CEIBA.CAST}));
"""
data = json.loads(subprocess.check_output(['node', '-e', LIST, APP]))
cast, clips = data['cast'], data['clips']
want = {c['file'] for c in clips}
made = 0
for c in clips:
    dst = os.path.join(APP, c['file'])
    if os.path.exists(dst):
        continue
    who = cast.get(c['who'], cast['N'])
    with tempfile.NamedTemporaryFile(suffix='.wav') as wav:
        subprocess.run(['espeak-ng', '-v', 'mb-' + who['voice'], '-p', str(who['pitch']), '-s', str(round(155 * c['rate'])),
                        '-w', wav.name, c['text']], check=True, capture_output=True)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav.name, '-af', 'apad=pad_dur=0.6', '-ac', '1', '-ar', '22050',
                        '-b:a', '40k', dst], check=True)
    made += 1
    print('nuevo', c['file'], c['who'], c['text'])
gone = 0
for f in os.listdir(os.path.join(APP, 'audio')):
    if 'audio/' + f not in want:
        os.remove(os.path.join(APP, 'audio', f)); gone += 1
print(f'{made} audios nuevos, {gone} borrados, {len(want)} en total')
