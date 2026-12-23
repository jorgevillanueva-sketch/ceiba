#!/usr/bin/env python3
"""Genera el audio de Lucerna con una voz neuronal femenina (Kokoro, voz «if_sara»), en dos pronunciaciones.

El latín se convierte primero en fonemas (AFI) con espeak-ng («la»), que respeta los macrones y pone el acento
latino en su sílaba; luego Kokoro lee esos fonemas con una voz natural.

r = restituta (clásica): v = u, ae = ai, g dura, vocales largas y breves; por indicación del profesor Jorge
    Villanueva, la c ante e, i, ae, oe suena «ch» también aquí (Cicerō = «Chíchero», caelum = «chélum»);
    ante a, o, u y consonantes es «k»; gn = «ñ».
e = eclesiástica (romana), según la tabla de pronunciación que entregó el profesor: e y o abiertas [ɛ] [ɔ],
    c ante e, i, ae, oe = «ch» (cc = «tch»), g ante e, i = «dy» suave, sc ante e, i = «sh», exc ante e, i = «ksh»,
    gn = «ñ» (doble entre vocales), ti + vocal (no tras s, t, x) = «tsi», ae/oe = e, h muda, mihi/nihil con «k»,
    ex- ante vocal, h o s + vocal = «egz», r simple entre vocales, s final tras consonante sonora = z, y = i,
    z = «dz», ph = f, th = t, ch = k, eu en medio de palabra en dos sílabas (Deum), sin cantidad vocálica
    (el acento sí sigue la cantidad latina).
En las dos, «ecce» se dice «étche» (Ecce homo).

Los clips se agrupan en paquetes (un MP3 por capítulo o prueba, otro para las tarjetas de ruta y otro para los
lemas, en cada pronunciación). audio.js guarda dónde empieza y cuánto dura cada clip; la app lo recorta.

Requisitos: espeak-ng, ffmpeg, node y, en Python, kokoro-onnx (pip install kokoro-onnx soundfile)
con los archivos kokoro-v1.0.onnx y voices-v1.0.bin (versiones de github.com/thewh1teagle/kokoro-onnx).
Uso: python3 herramientas/audio.py . CARPETA_DEL_MODELO
"""
import json, subprocess, hashlib, os, re, sys, functools, wave
from concurrent.futures import ThreadPoolExecutor
import numpy as np

APP = sys.argv[1]
MODEL = sys.argv[2] if len(sys.argv) > 2 else '/tmp/kok'
HERE = os.path.dirname(os.path.abspath(sys.argv[0]))
VOICE = 'if_sara'          # voz femenina, cálida y clara
SPEED = 0.9                # un poco más lenta que lo normal, para quien aprende
RATE = 24000
GAP = int(RATE * 0.25)
CACHE = '/tmp/lucerna-kokoro'

PUNCT = r'([.,;:!?…«»"“”—–]+)'
FRONT = 'eɛiɪ'


def prep(t):
    """Sin aclaraciones gramaticales («in (+ abl.)»), inscripciones en mayúsculas (LVCIVS → lucius), sin guiones."""
    t = re.sub(r'\s*\([^)]*\)', '', t)
    t = re.sub(r'\s*\+\s*(acc|abl|gen|dat)\.?', '', t)
    t = re.sub(r'\b[A-ZĀĒĪŌŪ]{2,}\b', lambda m: m.group(0).lower().replace('v', 'u'), t)
    t = t.replace('-', ' ').replace('’', "'")
    return re.sub(r'\s+', ' ', t).strip()


@functools.lru_cache(maxsize=None)
def ipa_chunk(chunk):
    chunk = chunk.strip()
    if not re.search(r'[A-Za-zÀ-ɏ]', chunk):
        return ''
    out = subprocess.run(['espeak-ng', '-v', 'la', '-q', '--ipa', chunk], capture_output=True, text=True).stdout
    return ' '.join(out.split())


def ipa(text):
    """Fonemas latinos, conservando la puntuación (Kokoro la usa para la entonación)."""
    out = []
    for p in re.split(PUNCT, prep(text)):
        if not p:
            continue
        if re.fullmatch(PUNCT, p):
            out.append(p.replace('«', '“').replace('»', '”').replace('–', '—'))
        else:
            out.append((' ' if p.startswith(' ') else '') + ipa_chunk(p) + (' ' if p.endswith(' ') else ''))
    return re.sub(r'\s+', ' ', ''.join(out)).strip()


def ecce(s):
    """«ecce» se pronuncia «étche», como en «Ecce homo» (indicación del profesor Jorge Villanueva)."""
    return re.sub(r'(?<![a-zɐ-ʒː])ˈ?ɛkːɛ(?![a-zɐ-ʒː])', 'ˈɛtːʃe', s)


def c_suave(s):
    """c (y cc) ante e, i, ae, oe = «ch» («tch»); ae/oe tras esa c suenan e (caelum = «chélum»)."""
    s = re.sub(r'kː(ˈ?)(?=[' + FRONT + ']|aɪ|ɔɪ)', r'tːʃ\1', s)
    s = re.sub(r'k(ˈ?)(?=[' + FRONT + ']|aɪ|ɔɪ)', r'tʃ\1', s)
    return re.sub(r'ʃ(ˈ?)(aɪ|ɔɪ)', r'ʃ\1ɛ', s)


def eu_hiato(s, sep):
    """eu en medio de palabra y ante consonante son dos sílabas (Deum, meus); heu, seu, euge siguen siendo diptongo."""
    return re.sub(r'(?<=[^\s“”—,.;:!?ˈ])(ˈ?)ɛʊ(?=[^\s“”—,.;:!?aeiouɛɔɪʊ])', lambda m: m.group(1) + 'ɛ' + sep + 'u', s)


def restituta(text):
    s = c_suave(ecce(ipa(text)))
    return eu_hiato(s, '').replace('ŋn', 'ɲɲ')       # gn = «ñ» (indicación del profesor)


def ex_egz(text):
    """ex- al comienzo de palabra ante vocal, h o s + vocal suena «egz» (exaltō, exhibeō, exsulēs)."""
    text = re.sub(r'\b([Ee])xs(?=[aeiouāēīōūy])', r'\1gs', text)
    return re.sub(r'\b([Ee])xh?(?=[aeiouāēīōūy])', r'\1gs', text)   # la «gs» pasa a [ɡz] en los fonemas


def ecclesiastica(text):
    s = eu_hiato(ecce(ipa(ex_egz(text))), 'ː').replace('ˈɛtːʃe', 'ˈ§')
    s = s.replace('ɪhɪ', 'i¤i').replace('pʰ', 'f').replace('tʰ', 't').replace('kʰ', 'k').replace('ʰ', '')  # nihil, philosophia
    s = s.replace('ŋn', 'ɲɲ').replace('ɡ', 'g').replace('gn', 'ɲɲ')
    s = s.replace('aɪ', 'ɛ').replace('ɔɪ', 'ɛ')                       # ae, oe = e (antes de mirar la c y la g)
    s = re.sub(r'(?<![sk])kː(ˈ?)(?=[' + FRONT + '])', r'tːʃ\1', s)     # accipiō, ecce
    s = re.sub(r'sk(?=ˈ?[' + FRONT + '])', 'ʃ', s)                    # discipulus, scientia
    s = re.sub(r'k(?=ˈ?[' + FRONT + '])', 'tʃ', s)                    # Cicerō, caelum
    s = re.sub(r'gː(?=ˈ?[' + FRONT + '])', 'dːʒ', s)
    s = re.sub(r'g(?=ˈ?[' + FRONT + '])', 'dʒ', s)                    # gēns, legit
    s = re.sub(r'(?<![kg])w', 'v', s)                                 # v = v (pero qu, gu)
    s = re.sub(r'(?<![stks])t(ˈ?)[ɪi](?=ˈ?[aeiouɛɔɪʊ])', r'ts\1i', s)  # grātia, patientia
    s = s.replace('h', '').replace('y', 'i').replace('jj', 'j').replace('zz', 'z').replace('z', 'dz')
    s = s.replace('gs', 'gz')                                         # ex- = «egz»
    s = s.replace('ɪ', 'i').replace('ʊ', 'u')
    s = re.sub(r'(?<=[aeiouɛɔ])ː', '', s)                             # sin cantidad vocálica
    s = s.replace('e', 'ɛ').replace('o', 'ɔ')                        # e y o abiertas, como en la tabla
    s = s.replace('rɾ', 'rr')
    s = re.sub(r'(?<=[aɛiɔu])r(?=ˈ?[aɛiɔu])', 'ɾ', s)                 # r simple entre vocales
    s = re.sub(r'(?<=[nmlrɾ])s(?=$|[\s“”—,.;:!?])', 'z', s)          # s final tras consonante sonora (fons)
    return s.replace('¤', 'k').replace('§', 'ɛtːʃe').replace('g', 'ɡ')   # Kokoro usa la ɡ del AFI


_K = None


def kokoro():
    global _K
    if _K is None:
        from kokoro_onnx import Kokoro
        _K = Kokoro(os.path.join(MODEL, 'kokoro-v1.0.onnx'), os.path.join(MODEL, 'voices-v1.0.bin'))
    return _K


def clip(mode, who, text):
    """Muestras int16 de un texto (en caché), sin silencios al principio ni al final."""
    ph = restituta(text) if mode == 'r' else ecclesiastica(text)
    h = hashlib.md5(f'{VOICE}|{SPEED}|{ph}'.encode()).hexdigest()[:16]
    dst = f'{CACHE}/p-{h}.npy'
    if not os.path.exists(dst):
        a, sr = kokoro().create(ph, voice=VOICE, speed=SPEED, is_phonemes=True)
        assert sr == RATE
        a = np.asarray(a, dtype=np.float32)
        peak = float(np.abs(a).max()) or 1.0
        a = (a * (0.89 / peak) * 32767).astype(np.int16)           # mismo volumen en todos los clips, sin recorte
        np.save(dst + '.tmp.npy', a)
        os.replace(dst + '.tmp.npy', dst)
    a = np.load(dst)
    nz = np.nonzero(np.abs(a) > 400)[0]
    if len(nz) == 0:
        return a
    return a[max(0, nz[0] - 240):min(len(a), nz[-1] + 1200)]


if __name__ == '__main__':
    items = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'texts.js'), APP]))
    if len(sys.argv) > 3 and sys.argv[3] == '--ver':        # muestra los fonemas sin generar audio
        for g, who, text in items[:60]:
            print(text, '\n  r:', restituta(text), '\n  e:', ecclesiastica(text))
        sys.exit()
    os.makedirs(CACHE, exist_ok=True)
    os.makedirs(f'{APP}/audio', exist_ok=True)
    groups = list(dict.fromkeys(g for g, _, _ in items))
    packs, amap = [], {}
    with ThreadPoolExecutor(2) as ex:
        for mode in 're':
            for g in groups:
                its = [(who, text) for gg, who, text in items if gg == g]
                clips = list(ex.map(lambda x: clip(mode, *x), its))
                buf, pi = [np.zeros(GAP, np.int16)], len(packs)
                pos = GAP
                for (who, text), c in zip(its, clips):
                    amap[f'{mode}|{who}|{text}'] = [pi, round(pos / RATE, 3), round(len(c) / RATE, 3)]
                    buf += [c, np.zeros(GAP, np.int16)]
                    pos += len(c) + GAP
                with wave.open('/tmp/lucerna-pack.wav', 'wb') as w:
                    w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(np.concatenate(buf).tobytes())
                name = f'{mode}-{g}.mp3'
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/lucerna-pack.wav', '-ac', '1', '-ar', str(RATE), '-b:a', '32k', f'{APP}/audio/{name}.tmp.mp3'], check=True)
                os.replace(f'{APP}/audio/{name}.tmp.mp3', f'{APP}/audio/{name}')
                packs.append(name)
                print(name, len(its), 'clips', flush=True)
    open(f'{APP}/audio.js', 'w').write('window.LUCERNA_AUDIO=' + json.dumps({'packs': packs, 'm': amap}, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(len(items), 'textos;', len(packs), 'paquetes')
