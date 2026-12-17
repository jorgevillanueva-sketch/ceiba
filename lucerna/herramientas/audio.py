#!/usr/bin/env python3
"""Genera los MP3 de Lucerna en dos pronunciaciones, agrupados en paquetes.

r = restituida (la de Cicerón, según W. S. Allen, Vox Latina): voz MBROLA la1 con espeak-ng.
e = eclesiástica (italiana): voz «it» de espeak-ng, con ae/oe = e, ti + vocal = tsi, h muda.

Los clips se agrupan en paquetes (un MP3 por capítulo, probātiō o lectura y por pronunciación) para no publicar
miles de archivos sueltos. audio.js guarda dónde empieza y cuánto dura cada clip; la app lo recorta con Web Audio.

Uso: python3 herramientas/audio.py .   (necesita espeak-ng, mbrola, mbrola-la1, ffmpeg y node)
"""
import json, subprocess, hashlib, os, re, sys, unicodedata, wave, array
from concurrent.futures import ThreadPoolExecutor

APP = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(sys.argv[0]))
RATE = 16000
GAP = int(RATE * 0.3)
CACHE = '/tmp/lucerna-wav'
FEM = set('FUPSEIY')   # voces femeninas (más agudas): Flavia, Tulia, Pomponia, Siria, la clienta, Julia; «tú» intermedia
PITCH = {'N': 45, 'L': 36, 'F': 70, 'T': 66, 'U': 80, 'C': 42, 'P': 62, 'Y': 56, 'D': 32, 'S': 74, 'E': 68, 'M': 50,
         'A': 30, 'G': 28, 'K': 64, 'I': 78, 'O': 40, 'Q': 46, 'H': 34, 'B': 40, 'R': 46, 'W': 54, 'V': 38,
         'X': 33, 'J': 47, 'Z': 35, 'A2': 31, 'M2': 43}


def restituta(t):
    t = unicodedata.normalize('NFC', t)
    t = re.sub(r'b(?=[sStT])', 'p', t)                                   # urbs > [urps] (Allen, Vox Latina)
    t = re.sub(r'(?<=[aeiouāēīōū])h(?=[aeiouāēīōū])', '', t)              # nihil > [nil] en el habla corriente
    return t.replace('«', '').replace('»', '').replace('…', ', ')


def ecclesiastica(t):
    t = unicodedata.normalize('NFD', t)
    t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    t = re.sub(r'(?i)ae|oe', lambda m: 'E' if m.group(0)[0].isupper() else 'e', t)
    t = re.sub(r'(?<![stx])ti(?=[aeiou])', 'zi', t)
    t = t.replace('mihi', 'michi').replace('nihil', 'nichil').replace('ph', 'f').replace('th', 't').replace('y', 'i')
    t = re.sub(r'(?i)\bh', '', t)
    return t.replace('«', '').replace('»', '').replace('…', ', ')


def clip(mode, who, text):
    h = hashlib.md5(f'{mode}|{who}|{text}'.encode()).hexdigest()[:12]
    dst = f'{CACHE}/{mode}-{h}.wav'
    if not os.path.exists(dst):
        src = restituta(text) if mode == 'r' else ecclesiastica(text)
        voice = 'mb-la1' if mode == 'r' else ('it+f3' if who in FEM else 'it+m3')
        speed = '128' if who in 'NC' else '136'
        raw = dst + '.raw.wav'
        src = re.sub(r'(^|\s)-(?=\w)', r'\1', src)          # «-ne», «-que»: se leen sin guion
        for v in (voice, 'la' if mode == 'r' else voice):
            subprocess.run(['espeak-ng', '-v', v, '-p', str(PITCH.get(who, 48)), '-s', speed, '-g', '4', '-w', raw, src], capture_output=True)
            if subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-ac', '1', '-ar', str(RATE), dst], capture_output=True).returncode == 0: break
        else:
            raise RuntimeError(f'sin audio: {mode} {who} {text}')
        os.remove(raw)
    with wave.open(dst) as w:
        a = array.array('h', w.readframes(w.getnframes()))
    i = 0
    while i < len(a) and abs(a[i]) < 300: i += 1
    j = len(a)
    while j > i and abs(a[j - 1]) < 300: j -= 1
    return a[max(0, i - 160):min(len(a), j + 320)]


if __name__ == '__main__':
    items = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'texts.js'), APP]))
    os.makedirs(CACHE, exist_ok=True)
    os.makedirs(f'{APP}/audio', exist_ok=True)
    for f in os.listdir(f'{APP}/audio'):
        if f.endswith('.mp3'): os.remove(f'{APP}/audio/{f}')
    groups = list(dict.fromkeys(g for g, _, _ in items))
    packs, amap = [], {}
    with ThreadPoolExecutor(os.cpu_count() or 2) as ex:
        for mode in 're':
            for g in groups:
                its = [(who, text) for gg, who, text in items if gg == g]
                clips = list(ex.map(lambda x: clip(mode, *x), its))
                buf, pi = array.array('h', [0] * GAP), len(packs)
                for (who, text), c in zip(its, clips):
                    start = len(buf)
                    buf.extend(c)
                    amap[f'{mode}|{who}|{text}'] = [pi, round(start / RATE, 3), round(len(c) / RATE, 3)]
                    buf.extend([0] * GAP)
                tmp = f'/tmp/lucerna-pack-{mode}-{g}.wav'
                with wave.open(tmp, 'wb') as w:
                    w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(buf.tobytes())
                name = f'{mode}-{g}.mp3'
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-ac', '1', '-ar', str(RATE), '-b:a', '24k', f'{APP}/audio/{name}'], check=True)
                os.remove(tmp)
                packs.append(name)
                print(name, len(its), 'clips', flush=True)
    open(f'{APP}/audio.js', 'w').write('window.LUCERNA_AUDIO=' + json.dumps({'packs': packs, 'm': amap}, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(len(items), 'textos;', len(packs), 'paquetes')
