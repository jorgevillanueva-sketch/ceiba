#!/usr/bin/env python3
"""Graba el audio de Saray con voces neuronales naturales (Kokoro-82M, licencia Apache 2.0) y borra los MP3 que ya nadie usa.

Cada frase tiene un archivo cuyo nombre es la huella de versión de voz + personaje + velocidad + texto (data.js, función key).
La narradora usa la voz femenina «af_heart» (la más natural de Kokoro); cada personaje tiene su voz (CAST[x].kokoro en data.js):
las que empiezan por «a» son de inglés de Estados Unidos y las que empiezan por «b», de inglés británico.
Velocidad 0.9 (un poco más lenta, para quien aprende); los dictados lentos (rate 0.7), 0.72.

Requisitos: node, ffmpeg y, en Python, kokoro-onnx (pip install kokoro-onnx soundfile), con los archivos
kokoro-v1.0.onnx y voices-v1.0.bin de github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0).
Uso: python3 herramientas/audio.py . CARPETA_DEL_MODELO        (añade --todo para volver a grabar los que ya existen)
"""
import json, os, subprocess, sys, tempfile, wave
from concurrent.futures import ThreadPoolExecutor
import numpy as np

APP = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
MODEL = sys.argv[2] if len(sys.argv) > 2 and not sys.argv[2].startswith('--') else '/tmp/kok'
TODO = '--todo' in sys.argv
RATE = 24000
LIST = r"""
const vm = require('vm'), fs = require('fs'), path = require('path'), root = process.argv[1];
const ctx = {window: {}}; vm.createContext(ctx);
vm.runInContext('var root = this;' + fs.readFileSync(path.join(root, 'data.js'), 'utf8'), ctx);
ctx.window.CEIBA = ctx.CEIBA;
for (const f of ['a1', 'a2', 'b1', 'b2', 'c1', 'pruebas', 'taller-a', 'taller-b', 'taller-c', 'aves', 'errores', 'saber', 'vocab-a1', 'vocab-a2', 'vocab-b1', 'vocab-b2', 'vocab-c1', 'vocab-mas', 'gramatica-1', 'gramatica-2', 'lecturas-1', 'lecturas-2', 'enigmas', 'visitas']) vm.runInContext(fs.readFileSync(path.join(root, 'contenido', f + '.js'), 'utf8'), ctx);
console.log(JSON.stringify({clips: ctx.CEIBA.clips(), cast: ctx.CEIBA.CAST}));
"""
data = json.loads(subprocess.check_output(['node', '-e', LIST, APP]))
cast, clips = data['cast'], data['clips']
want = {c['file'] for c in clips}

_K = None


def kokoro():
    global _K
    if _K is None:
        from kokoro_onnx import Kokoro
        _K = Kokoro(os.path.join(MODEL, 'kokoro-v1.0.onnx'), os.path.join(MODEL, 'voices-v1.0.bin'))
    return _K


def speak(text, voice, rate, speed=None):
    """Muestras int16 de la frase, al mismo volumen que las demás y sin silencios largos al principio ni al final."""
    lang = 'en-gb' if voice.startswith('b') else 'en-us'
    corta = len(text.split()) <= 2          # palabra suelta: no se recorta el comienzo suave de f, h, s, t, ch
    if corta and speed is None:             # con mayúscula y punto, Kokoro no añade un soplo antes de la palabra
        text = text[0].upper() + text[1:] + ('' if text[-1] in '.?!' else '.')
    # espeak escribe «oi» como ɔɪ y Kokoro lo leía «ai» (boy sonaba como bye): su propio símbolo es Y
    fon = kokoro().tokenizer.phonemize(text.replace('’', "'"), lang).replace('ɔɪ', 'Y')
    a, sr = kokoro().create(fon, voice=voice, speed=speed or (0.72 if rate < 1 else 0.9), lang=lang, is_phonemes=True)
    assert sr == RATE
    a = np.asarray(a, dtype=np.float32)
    peak = float(np.abs(a).max()) or 1.0
    rms = float(np.sqrt(np.mean(a ** 2))) or 1.0
    a = (a * min(0.125 / rms, 0.95 / peak) * 32767).astype(np.int16)   # volumen parejo entre voces, sin recorte
    nz = np.nonzero(np.abs(a) > (90 if corta else 400))[0]
    if len(nz):
        a = a[max(0, nz[0] - (960 if corta else 240)):min(len(a), nz[-1] + 1200)]
    return np.concatenate([np.zeros(int(RATE * (0.06 if corta else 0)), np.int16), a, np.zeros(int(RATE * 0.35), np.int16)])


def make(c):
    dst = os.path.join(APP, c['file'])
    if os.path.exists(dst) and not TODO:
        return 0
    who = cast.get(c['who'], cast['N'])
    a = speak(c['text'], who['kokoro'], c['rate'])
    with tempfile.NamedTemporaryFile(suffix='.wav') as w:
        with wave.open(w.name, 'wb') as f:
            f.setnchannels(1); f.setsampwidth(2); f.setframerate(RATE); f.writeframes(a.tobytes())
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w.name, '-ac', '1', '-ar', str(RATE), '-b:a', '40k',
                        dst + '.tmp.mp3'], check=True)
    os.replace(dst + '.tmp.mp3', dst)
    return 1


if __name__ == '__main__':
    os.makedirs(os.path.join(APP, 'audio'), exist_ok=True)
    kokoro()
    made = 0
    with ThreadPoolExecutor(2) as ex:
        for i, n in enumerate(ex.map(make, clips), 1):
            made += n
            if i % 50 == 0:
                print(f'{i}/{len(clips)}', flush=True)
    gone = 0
    for f in os.listdir(os.path.join(APP, 'audio')):
        if 'audio/' + f not in want:
            os.remove(os.path.join(APP, 'audio', f)); gone += 1
    print(f'{made} audios nuevos, {gone} borrados, {len(want)} en total')
