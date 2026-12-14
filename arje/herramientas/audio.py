#!/usr/bin/env python3
"""Genera los MP3 de Arjé en dos pronunciaciones.

e = erasmiana académica: el texto politónico se lee con la voz «grc» de espeak-ng
    (η = e larga, ει = e cerrada larga, υ = ü, θ = z castellana, χ = j, espíritu áspero = h).
k = koiné del siglo I reconstruida, según el sistema de R. Buth (Living Koine Greek): el texto se convierte
    a fonemas y se lee con la voz «el» de espeak-ng.
    ε, αι = e abierta · η = e cerrada · ι, ει = i · υ, οι = ü · ο, ω = o · ου = u · αυ, ευ = av/af, ev/ef
    β = v · γ = g fricativa · δ = dh · θ = th · φ = f · χ = j · sin h · acento de intensidad · sin cantidad vocálica.

Uso: python3 herramientas/audio.py .   (necesita espeak-ng, ffmpeg y node)
"""
import json, subprocess, hashlib, os, re, sys, unicodedata

APP = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(sys.argv[0]))

PITCH = {'N': 45, 'A': 30, 'X': 70, 'D': 72, 'H': 82, 'P': 40, 'Y': 58}
VAR = {'N': 'm3', 'A': 'm1', 'X': 'f2', 'D': 'm4', 'H': 'f4', 'P': 'm2', 'Y': 'm5'}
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


if __name__ == '__main__':
    items = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'texts.js'), f'{APP}/data.js']))
    if len(sys.argv) > 2 and sys.argv[2] == '--ver':   # muestra la conversión koiné sin generar audio
        for who, text in items[:40]: print(text, '→', koine(text))
        sys.exit()
    amap = {}
    os.makedirs(f'{APP}/audio', exist_ok=True)
    for mode in 'ek':
        for who, text in items:
            src = erasmiana(text) if mode == 'e' else koine(text)
            voice = ('grc+' if mode == 'e' else 'el+') + VAR[who]
            h = hashlib.md5(f'{mode}|{who}|{text}'.encode()).hexdigest()[:10]
            f = f'{mode}-{h}.mp3'
            dst = f'{APP}/audio/{f}'
            if not os.path.exists(dst):
                subprocess.run(['espeak-ng', '-v', voice, '-p', str(PITCH[who]), '-s', str(SPEED), '-g', '3', '-w', '/tmp/arje.wav', src], check=True, capture_output=True)
                subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/arje.wav', '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,apad=pad_dur=0.15',
                                '-ac', '1', '-ar', '22050', '-b:a', '40k', dst], check=True)
            amap[f'{mode}|{who}|{text}'] = f
    open(f'{APP}/audio.js', 'w').write('window.ARJE_AUDIO=' + json.dumps(amap, ensure_ascii=False) + ';\n')
    print(len(items), 'textos;', len(amap), 'archivos')
