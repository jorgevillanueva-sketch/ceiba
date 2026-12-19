#!/usr/bin/env python3
"""Genera el audio de Lucerna en dos pronunciaciones.

r = restituta (clásica): espeak-ng con la voz MBROLA latina «la1» (Allen, Vox Latina: c = k, v = u, ae = ai,
    vocales largas marcadas con macrón).
e = eclesiástica (a la italiana): espeak-ng con la voz italiana (ae/oe = e, ti + vocal = tsi, h muda, ph = f).

Los clips se agrupan en paquetes (un MP3 por capítulo o prueba, otro para las tarjetas de ruta y otro para los
lemas de las fichas, en cada pronunciación) para no publicar miles de archivos sueltos. audio.js guarda dónde empieza
y cuánto dura cada clip dentro de su paquete; la app lo recorta con la Web Audio API.

Uso: python3 herramientas/audio.py .   (necesita espeak-ng, mbrola, mbrola-la1, ffmpeg y node)
"""
import json, subprocess, hashlib, os, re, sys, unicodedata, wave, array
from concurrent.futures import ThreadPoolExecutor

APP = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(sys.argv[0]))
# Una voz por personaje (tono). N narrador, L Lucio, F Flavia, T Tito, U Tulia, C Nicias, Y tú, A Pomponia,
# Q Quinto, M Marco, O Orbilio, S Syra, H Adriano, D custodio, G Gayo, E Cecilia, P Publio, V Agustín,
# K Mónica, X Tomás, R Reginaldo.
PITCH = {'N': 48, 'L': 38, 'F': 72, 'T': 70, 'U': 82, 'C': 44, 'Y': 58, 'A': 66, 'Q': 68, 'M': 34, 'O': 32,
         'S': 76, 'H': 40, 'D': 42, 'G': 52, 'E': 78, 'P': 46, 'V': 42, 'K': 68, 'X': 38, 'R': 50}
FEM = set('FUASEK')
SPEED = {'N': 132, 'C': 130}
RATE = 22050
GAP = int(RATE * 0.25)
CACHE = '/tmp/lucerna-wav'


def prep(t):
    """Arreglos comunes: sin aclaraciones entre paréntesis («in (+ abl.)»), inscripciones en mayúsculas
    (LVCIVS → lucius) y sin guion inicial («-ne»: espeak lo tomaría por una opción)."""
    t = re.sub(r'\s*\([^)]*\)', '', t)
    t = re.sub(r'\s*\+\s*(acc|abl|gen|dat)\.?', '', t)
    t = re.sub(r'\b[A-ZĀĒĪŌŪ]{2,}\b', lambda m: m.group(0).lower().replace('v', 'u'), t)
    return t.strip().lstrip('-')


def restituta(t):
    t = prep(t)
    t = re.sub(r'b(?=[sStT])', 'p', t)          # urbs > [urps] (Allen, Vox Latina)
    t = re.sub(r'(?<=[aeiouāēīōū])h(?=[aeiouāēīōū])', ' ', t)  # h intervocálica débil (nihil)
    # Ajustes para que la voz MBROLA no deje huecos (le faltan algunas transiciones de sonidos):
    t = re.sub(r'(?i)(o)e(?=[a-zāēīōū])', lambda m: m.group(1) + 'i', t)   # oe = [oi]: coepit, Poenī, moenia
    t = re.sub(r'(?<=[aeoāēō])i(?=[aeiouāēīōū])', 'j', t)                  # i consonante entre vocales: eius, maior, Gāius
    t = re.sub(r'(?<=[^qQ]u)i(?=[aeiouāēīōū])', 'j', t)                      # cuius, huius
    t = re.sub(r'(?<=\w)ii(?=\w)', 'i-i', t)                               # rediit, petiit
    t = re.sub(r'[āēīōū](?=([bcdfglmnprst])\1)', lambda m: unicodedata.normalize('NFD', m.group(0))[0], t)  # vīlla, mīlle
    t = t.replace('sā', 'sa').replace('Sā', 'Sa').replace('yrrh', 'irr')                      # rosās, Tyrrhēnum
    t = re.sub(r'd(?=\s*[pcqkfsPCQKFS])', 't', t)                          # quid faciunt, ad forum, adsum (asimilación)
    t = re.sub(r'([sx])(\s+)ā', r'\1\2a', t)                                    # Lūcius ātrium
    t = re.sub(r'([āē])(\s*)(?=[īūē])', lambda m: unicodedata.normalize('NFD', m.group(1))[0] + m.group(2), t)  # Gāī, Dā… fūr
    t = re.sub(r'b(?=\s+[pP])', 'p', t)                                     # ob pietātem
    return t


def ecclesiastica(t):
    t = unicodedata.normalize('NFD', prep(t))
    t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    t = re.sub(r'(?i)ae|oe', lambda m: 'E' if m.group(0)[0].isupper() else 'e', t)
    t = re.sub(r'(?<![stx])ti(?=[aeiou])', 'zi', t)
    t = t.replace('mihi', 'michi').replace('nihil', 'nichil').replace('ph', 'f').replace('th', 't').replace('y', 'i')
    t = re.sub(r'(?i)\bh', '', t)
    return t


def clip(mode, who, text):
    """WAV de un texto (en caché), sin silencios al principio ni al final. Devuelve (muestras int16, avisos)."""
    h = hashlib.md5(f'{mode}|{who}|{text}'.encode()).hexdigest()[:12]
    dst = f'{CACHE}/{mode}-{h}.wav'
    warn = ''
    if not os.path.exists(dst):
        src = (restituta(text) if mode == 'r' else ecclesiastica(text))
        voice = 'mb-la1' if mode == 'r' else ('it+f3' if who in FEM else 'it+m3')
        raw = dst + '.raw.wav'
        r = subprocess.run(['espeak-ng', '-v', voice, '-p', str(PITCH.get(who, 48)), '-s', str(SPEED.get(who, 138)), '-g', '4', '-a', '70' if mode == 'r' else '100', '-w', raw, src],
                           capture_output=True, text=True)
        warn = r.stderr.strip()
        # a 22 050 Hz mono, como piden los paquetes
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-ac', '1', '-ar', str(RATE), '-sample_fmt', 's16', dst + '.tmp.wav'], check=True)
        os.replace(dst + '.tmp.wav', dst); os.remove(raw)
    with wave.open(dst) as w:
        assert w.getframerate() == RATE and w.getnchannels() == 1
        a = array.array('h', w.readframes(w.getnframes()))
    i = 0
    while i < len(a) and abs(a[i]) < 300: i += 1
    j = len(a)
    while j > i and abs(a[j - 1]) < 300: j -= 1
    return a[max(0, i - 200):min(len(a), j + 600)], warn


if __name__ == '__main__':
    items = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'texts.js'), APP]))
    os.makedirs(CACHE, exist_ok=True)
    os.makedirs(f'{APP}/audio', exist_ok=True)
    for f in os.listdir(f'{APP}/audio'):
        os.remove(f'{APP}/audio/{f}')
    groups = list(dict.fromkeys(g for g, _, _ in items))
    packs, amap, report = [], {}, []
    with ThreadPoolExecutor(os.cpu_count() or 2) as ex:
        for mode in 're':
            for g in groups:
                its = [(who, text) for gg, who, text in items if gg == g]
                clips = list(ex.map(lambda x: clip(mode, *x), its))
                buf, pi = array.array('h', [0] * GAP), len(packs)
                for (who, text), (c, warn) in zip(its, clips):
                    start = len(buf)
                    buf.extend(c)
                    amap[f'{mode}|{who}|{text}'] = [pi, round(start / RATE, 3), round(len(c) / RATE, 3)]
                    buf.extend([0] * GAP)
                    peak = max((abs(x) for x in c), default=0)
                    report.append({'mode': mode, 'g': g, 'who': who, 'text': text, 'dur': round(len(c) / RATE, 3), 'peak': peak, 'warn': warn})
                with wave.open('/tmp/lucerna-pack.wav', 'wb') as w:
                    w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(buf.tobytes())
                name = f'{mode}-{g}.mp3'
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/lucerna-pack.wav', '-ac', '1', '-ar', '22050', '-b:a', '32k', f'{APP}/audio/{name}'], check=True)
                packs.append(name)
                print(name, len(its), 'clips', flush=True)
    open(f'{APP}/audio.js', 'w').write('window.LUCERNA_AUDIO=' + json.dumps({'packs': packs, 'm': amap}, ensure_ascii=False, separators=(',', ':')) + ';\n')
    json.dump(report, open('/tmp/lucerna-audio-report.json', 'w'), ensure_ascii=False)
    print(len(items), 'textos;', len(packs), 'paquetes')
