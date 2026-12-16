#!/usr/bin/env python3
"""Genera los MP3 de Lucerna: restituta (MBROLA la1) y eclesiástica (MBROLA it3)."""
import json, subprocess, hashlib, os, re, sys, unicodedata
APP = sys.argv[1]
items = json.loads(subprocess.check_output(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'texts.js'), f'{APP}/data.js']))
PITCH = {'N': 48, 'L': 38, 'F': 72, 'T': 70, 'U': 82, 'C': 44, 'Y': 58}
SPEED = {'N': 135, 'C': 130}
def restituta(t):
    t = re.sub(r'b(?=[sStT])', 'p', t)          # urbs > [urps] (Allen, Vox Latina)
    t = re.sub(r'(?<=[aeiouāēīōū])h(?=[aeiouāēīōū])', ' ', t)  # h intervocálica débil (nihil)
    return t
def ecclesiastica(t):
    t = unicodedata.normalize('NFD', t)
    t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    t = re.sub(r'(?i)ae|oe', lambda m: 'E' if m.group(0)[0].isupper() else 'e', t)
    t = re.sub(r'(?<![stx])ti(?=[aeiou])', 'zi', t)
    t = t.replace('mihi', 'michi').replace('nihil', 'nichil').replace('ph', 'f').replace('th', 't').replace('y', 'i')
    t = re.sub(r'(?i)\bh', '', t)
    return t
amap, warn = {}, []
os.makedirs(f'{APP}/audio', exist_ok=True)
for mode in 're':
    for who, text in items:
        src = restituta(text) if mode == 'r' else ecclesiastica(text)
        voice = 'mb-la1' if mode == 'r' else ('it+f3' if who in 'FU' else 'it+m3')
        h = hashlib.md5(f'{mode}|{who}|{text}'.encode()).hexdigest()[:10]
        f = f'{mode}-{h}.mp3'
        dst = f'{APP}/audio/{f}'
        if not os.path.exists(dst):
            r = subprocess.run(['espeak-ng', '-v', voice, '-p', str(PITCH[who]), '-s', str(SPEED.get(who, 140)), '-g', '4', '-w', '/tmp/x.wav', src], capture_output=True, text=True)
            if 'unknown' in r.stderr: warn.append((mode, text, r.stderr.strip().splitlines()[:2]))
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/x.wav', '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,apad=pad_dur=0.15', '-ac', '1', '-ar', '22050', '-b:a', '48k', dst], check=True)
        amap[f'{mode}|{who}|{text}'] = f
open(f'{APP}/audio.js', 'w').write('window.LUCERNA_AUDIO=' + json.dumps(amap, ensure_ascii=False) + ';\n')
print(len(items), 'textos;', len(amap), 'archivos')
for w in warn: print('AVISO', w)
