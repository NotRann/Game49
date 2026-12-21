#!/usr/bin/env python3
"""Q6 audio generator: synthesises every Q6 sound with numpy and encodes .ogg + .mp3 (mp3 is the iOS fallback).
No external samples, no voice acting. Run:  python3 tools/gen_audio.py  -> public/audio/*.ogg|mp3"""
import numpy as np, wave, subprocess, os, tempfile
SR = 22050
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'audio'); os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(49)
t = lambda d: np.arange(int(SR * d)) / SR
def env(n, a=.005, r=.1):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def lp(x, k):  # one-pole low-pass
    y = np.zeros_like(x); a = 0
    for i, v in enumerate(x): a += k * (v - a); y[i] = a
    return y
def save(name, x, gain=.8):
    x = x / (np.max(np.abs(x)) + 1e-9) * gain
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as f: w = f.name
    with wave.open(w, 'wb') as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((x * 32767).astype('<i2').tobytes())
    for ext, args in (('ogg', ['-c:a', 'libvorbis', '-q:a', '3']), ('mp3', ['-c:a', 'libmp3lame', '-q:a', '5'])):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, *args, os.path.join(OUT, f'{name}.{ext}')], check=True)
    os.remove(w)
def ring():  # two long, one short, vintage bell
    parts = []
    for d in (.9, .9, .45):
        tt = t(d); b = (np.sin(2 * np.pi * 1380 * tt) + np.sin(2 * np.pi * 1180 * tt)) * (1 + .6 * np.sign(np.sin(2 * np.pi * 20 * tt)))
        parts += [b * env(len(tt), .01, .05) * .5, np.zeros(int(SR * .25))]
    return np.concatenate(parts)
save('ring', ring())
tt = t(.35); n = rng.standard_normal(len(tt)); save('shot', (lp(n, .5) * np.exp(-tt * 18) + np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 25) * 1.5))
tt = t(.2); save('hit', lp(rng.standard_normal(len(tt)), .15) * np.exp(-tt * 28) + np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 30))
tt = t(.12); save('swing', lp(rng.standard_normal(len(tt)), .35) * np.sin(np.pi * tt / .12) * .6)
tt = t(.25); save('pickup', (np.sin(2 * np.pi * 660 * tt) + np.sin(2 * np.pi * 990 * (tt > .1) * tt)) * env(len(tt), .005, .12))
tt = t(.5); save('alert', np.sin(2 * np.pi * (480 + 300 * (tt > .25)) * tt) * env(len(tt), .01, .05) * np.sign(np.sin(2 * np.pi * 8 * tt)))
tt = t(.25); save('hurt', lp(rng.standard_normal(len(tt)), .1) * np.exp(-tt * 14) + np.sin(2 * np.pi * 120 * tt) * np.exp(-tt * 10))
tt = t(.22); save('door', lp(rng.standard_normal(len(tt)), .08) * np.exp(-tt * 12) + np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 12))
tt = t(.08); save('click', rng.standard_normal(len(tt)) * np.exp(-tt * 60))
tt = t(.3); save('empty', np.sin(2 * np.pi * 200 * tt) * np.exp(-tt * 30) * np.sign(np.sin(2 * np.pi * 40 * tt)) * .6)
tt = t(.4); save('ko', lp(rng.standard_normal(len(tt)), .12) * np.exp(-tt * 9) + np.sin(2 * np.pi * 60 * tt) * np.exp(-tt * 8))
tt = t(2.0); save('alarm', np.sin(2 * np.pi * (700 + 250 * np.sign(np.sin(2 * np.pi * 2 * tt))) * tt) * .5)
tt = t(4.0); hum = np.sin(2 * np.pi * 50 * tt) * .5 + np.sin(2 * np.pi * 100 * tt) * .2 + lp(rng.standard_normal(len(tt)), .02) * .6; save('amb_room', hum, .45)
tt = t(4.0); rain = lp(rng.standard_normal(len(tt)), .5) * (.6 + .4 * np.sin(2 * np.pi * .5 * tt)); save('amb_rain', rain, .5)
tt = t(6.0); wob = 1 + .004 * np.sin(2 * np.pi * 1.7 * tt); hs = lp(rng.standard_normal(len(tt)), .6) * .45 + np.sin(2 * np.pi * 180 * wob * tt) * .06 * (np.sin(2 * np.pi * .4 * tt) > 0); save('tape_play', hs, .5)
tt = t(1.2); save('dial', np.sin(2 * np.pi * 350 * tt) * .5 + np.sin(2 * np.pi * 440 * tt) * .5, .4)
# --- menu beds (one per menu state; long, quiet, loopable)
tt = t(8.0)
m1 = np.sin(2*np.pi*55*tt)*.35 + np.sin(2*np.pi*110.4*tt)*.18 + np.sin(2*np.pi*(440+6*np.sin(2*np.pi*.2*tt))*tt)*.04*(np.sin(2*np.pi*.125*tt)>.2) + lp(rng.standard_normal(len(tt)),.03)*.25
save('menu_q6', m1, .5)
m2 = lp(rng.standard_normal(len(tt)),.05)*(.5+.5*np.sin(2*np.pi*.12*tt)**2) + np.sin(2*np.pi*73.4*tt)*.12 + np.sin(2*np.pi*(293.7*.995)*tt)*.05*(np.sin(2*np.pi*.0625*tt)>0)
save('menu_morning', m2, .4)
m3 = np.sin(2*np.pi*41*tt)*.25 + lp(rng.standard_normal(len(tt)),.008)*.35
for c in (1.3, 4.9, 6.2): m3[int(c*SR):int(c*SR)+60] += rng.standard_normal(60)*.5
save('menu_final', m3, .3)
print('audio ok', sorted(f for f in os.listdir(OUT) if f.endswith('.ogg')))
