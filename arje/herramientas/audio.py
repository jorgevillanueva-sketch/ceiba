#!/usr/bin/env python3
"""Genera los MP3 de Arjé en dos pronunciaciones.

e = erasmiana académica: el texto politónico se lee con la voz «grc» de espeak-ng
    (η = e larga, ει = e cerrada larga, υ = ü, θ = z castellana, χ = j, espíritu áspero = h).
k = koiné del siglo I reconstruida, según el sistema de R. Buth (Living Koine Greek): el texto se convierte
    a fonemas y se lee con la voz «el» de espeak-ng.
    ε, αι = e abierta · η = e cerrada · ι, ει = i · υ, οι = ü · ο, ω = o · ου = u · αυ, ευ = av/af, ev/ef
    β = v · γ = g fricativa · δ = dh · θ = th · φ = f · χ = j · sin h · acento de intensidad · sin cantidad vocálica.

Los clips se agrupan en paquetes (un MP3 por capítulo, lectura o lista de lemas y por pronunciación) para no
publicar miles de archivos sueltos. audio.js guarda dónde empieza y cuánto dura cada clip dentro de su paquete;
la app recorta el clip con la Web Audio API.

Uso: python3 herramientas/audio.py .   (necesita espeak-ng, ffmpeg y node)
"""
import json, subprocess, hashlib, os, re, sys, unicodedata, wave, array
from concurrent.futures import ThreadPoolExecutor

APP = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(sys.argv[0]))

# Una voz por personaje: N narrador, A Aristón, X Cloe, D Dión, H Helena, P Filólogo, Y tú,
# L Pablo, M el pescadero, K Áquila, Q Priscila, G Galión; desde el Grado Β´: T Timoteo, U Apolo, O Onésimo, B Lidia,
# E Eutico, I Dionisio, S Cleóbulo, C Felipe, J Santiago, R Lisias, F Festo, W Amonio, V Julio.
PITCH = {'N': 45, 'A': 30, 'X': 70, 'D': 72, 'H': 82, 'P': 40, 'Y': 58, 'L': 34, 'M': 52, 'K': 38, 'Q': 66, 'G': 26,
         'T': 50, 'U': 36, 'O': 44, 'B': 62, 'E': 78, 'I': 28, 'S': 54, 'C': 42, 'J': 32, 'R': 24, 'F': 30, 'W': 22, 'V': 27}
VAR = {'N': 'm3', 'A': 'm1', 'X': 'f2', 'D': 'm4', 'H': 'f4', 'P': 'm2', 'Y': 'm5', 'L': 'm6', 'M': 'm7', 'K': 'm5', 'Q': 'f3', 'G': 'm4',
       'T': 'm2', 'U': 'm7', 'O': 'm3', 'B': 'f1', 'E': 'm4', 'I': 'm1', 'S': 'm6', 'C': 'm5', 'J': 'm1', 'R': 'm7', 'F': 'm2', 'W': 'm6', 'V': 'm3'}
RATE = 22050
GAP = int(RATE * 0.3)
CACHE = '/tmp/arje-wav'
SPEED = 128

VOW = set('αεηιουω')
FRONT = ('e', 'E', 'i', 'y')
VOICELESS = set('θκξπστφχψ')
ACUTE, GRAVE, CIRC = '́', '̀', '͂'
ONSETS = {'pr', 'tr', 'kr', 'pl', 'kl', 'ps', 'ks', 'st', 'sp', 'sk', 'Tr', 'fr', 'xr', 'vr', 'Qr', 'Dr', 'gr', 'br', 'dr',
          'fl', 'xl', 'vl', 'Ql', 'sT', 'sx', 'sf', 'xT', 'fT', 'Tn', 'kn', 'gn', 'mn', 'pn', 'kt', 'pt', 'sm', 'Dj'}


def letters(word):
    """[(letra base minúscula, acentuada, áspera)] a partir de la forma politónica."""
    out = []
    for ch in unicodedata.normalize('NFD', word.lower()):
        if unicodedata.category(ch) == 'Mn':
            if out and ch in (ACUTE, GRAVE, CIRC):
                out[-1][1] = True
            continue
        out.append([('σ' if ch == 'ς' else ch), False])
    return out


def koine_word(word):
    L = letters(word)
    ph, stress_at = [], None   # ph: lista de fonemas (cadenas); stress_at: índice del fonema vocálico tónico
    i = 0
    while i < len(L):
        c, acc = L[i]
        n = L[i + 1][0] if i + 1 < len(L) else ''
        nacc = L[i + 1][1] if i + 1 < len(L) else False
        nn = L[i + 2][0] if i + 2 < len(L) else ''
        if c in VOW:
            pair = c + n
            dip = {'αι': 'E', 'ει': 'i', 'οι': 'y', 'ου': 'u', 'υι': 'yi'}.get(pair)
            if dip:
                ph.append(dip)
                if (acc or nacc) and stress_at is None: stress_at = len(ph) - 1
                i += 2; continue
            if pair in ('αυ', 'ευ', 'ηυ'):
                ph.append({'α': 'a', 'ε': 'E', 'η': 'e'}[c])
                if (acc or nacc) and stress_at is None: stress_at = len(ph) - 1
                ph.append('f' if (not nn or nn in VOICELESS) else 'v')
                i += 2; continue
            ph.append({'α': 'a', 'ε': 'E', 'η': 'e', 'ι': 'i', 'ο': 'o', 'ω': 'o', 'υ': 'y'}[c])
            if acc and stress_at is None: stress_at = len(ph) - 1
            i += 1; continue
        if c == 'γ' and n and n in 'γκχξ':
            ph.append('N'); i += 1; continue
        if c == 'σ' and n and n in 'βγδμ':
            ph.append('z'); i += 1; continue
        if c == n and c in 'λμνπτκσρ':   # geminadas simples
            i += 1; continue
        m = {'β': 'v', 'γ': 'Q', 'δ': 'D', 'ζ': 'z', 'θ': 'T', 'κ': 'k', 'λ': 'l', 'μ': 'm', 'ν': 'n', 'ξ': 'ks',
             'π': 'p', 'ρ': 'r', 'σ': 's', 'τ': 't', 'φ': 'f', 'χ': 'x', 'ψ': 'ps'}.get(c)
        if m:
            if ph and ph[-1] == 'N' and m in ('Q', 'x'): m = {'Q': 'g', 'x': 'x'}[m]
            elif m == 'x' and n and n in 'εηιυ': m = 'C'
            elif m == 'Q' and n and n in 'εηιυ': m = 'j'
            ph.append(m)
        i += 1
    if stress_at is None or sum(1 for p in ph if p[0] in 'aEeiouy') < 2:
        return ''.join(ph)
    # el apóstrofo de acento va antes del ataque silábico de la vocal tónica
    j = stress_at
    cons = []
    while j > 0 and ph[j - 1][0] not in 'aEeiouy':
        cons.insert(0, ph[j - 1]); j -= 1
    onset = 1 if cons else 0
    if len(cons) >= 2 and ''.join(cons[-2:]) in ONSETS: onset = 2
    k = stress_at - onset
    return ''.join(ph[:k]) + "'" + ''.join(ph[k:])


def koine(text):
    parts = re.findall(r'[\ẁ-ͯ]+|[.;·,]', unicodedata.normalize('NFD', text))
    out = []
    for p in parts:
        if p in '.;·,':
            out.append('_:' if p in '.;' else '_')
        else:
            w = koine_word(unicodedata.normalize('NFC', p))
            if w: out.append(w)
    return '[[' + ' '.join(out) + ']]'


def erasmiana(text):
    t = unicodedata.normalize('NFD', text).replace('\u0345', '')
    return unicodedata.normalize('NFC', t).replace('·', ',').replace(';', '?')


def clip(mode, who, text):
    """WAV de un texto (en caché), sin el silencio inicial. Devuelve las muestras (int16)."""
    h = hashlib.md5(f'{mode}|{who}|{text}'.encode()).hexdigest()[:12]
    dst = f'{CACHE}/{mode}-{h}.wav'
    if not os.path.exists(dst):
        src = erasmiana(text) if mode == 'e' else koine(text)
        voice = ('grc+' if mode == 'e' else 'el+') + VAR[who]
        subprocess.run(['espeak-ng', '-v', voice, '-p', str(PITCH[who]), '-s', str(SPEED), '-g', '3', '-w', dst + '.tmp', src], check=True, capture_output=True)
        os.replace(dst + '.tmp', dst)
    with wave.open(dst) as w:
        assert w.getframerate() == RATE and w.getnchannels() == 1
        a = array.array('h', w.readframes(w.getnframes()))
    i = 0
    while i < len(a) and abs(a[i]) < 300: i += 1
    j = len(a)
    while j > i and abs(a[j - 1]) < 300: j -= 1
    return a[max(0, i - 200):min(len(a), j + 400)]


if __name__ == '__main__':
    items = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'texts.js'), APP]))
    if len(sys.argv) > 2 and sys.argv[2] == '--ver':   # muestra la conversión koiné sin generar audio
        for g, who, text in items[:40]: print(text, '→', koine(text))
        sys.exit()
    os.makedirs(CACHE, exist_ok=True)
    os.makedirs(f'{APP}/audio', exist_ok=True)
    for f in os.listdir(f'{APP}/audio'):
        os.remove(f'{APP}/audio/{f}')
    groups = list(dict.fromkeys(g for g, _, _ in items))
    packs, amap = [], {}
    with ThreadPoolExecutor(os.cpu_count() or 2) as ex:
        for mode in 'ek':
            for g in groups:
                its = [(who, text) for gg, who, text in items if gg == g]
                clips = list(ex.map(lambda x: clip(mode, *x), its))
                buf, pi = array.array('h', [0] * GAP), len(packs)
                for (who, text), c in zip(its, clips):
                    start = len(buf)
                    buf.extend(c)
                    amap[f'{mode}|{who}|{text}'] = [pi, round(start / RATE, 3), round(len(c) / RATE, 3)]
                    buf.extend([0] * GAP)
                with wave.open('/tmp/arje-pack.wav', 'wb') as w:
                    w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(buf.tobytes())
                name = f'{mode}-{g}.mp3'
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/arje-pack.wav', '-ac', '1', '-ar', '16000', '-b:a', '24k', f'{APP}/audio/{name}'], check=True)
                packs.append(name)
                print(name, len(its), 'clips', flush=True)
    open(f'{APP}/audio.js', 'w').write('window.ARJE_AUDIO=' + json.dumps({'packs': packs, 'm': amap}, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(len(items), 'textos;', len(packs), 'paquetes')
