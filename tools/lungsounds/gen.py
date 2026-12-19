#!/usr/bin/env python3
"""Generate the ORIGINAL synthesized lung-sound and percussion teaching clips for
modules/pulmonary/lung-assessment.html. Nothing here is recorded or copied: every clip is built from
filtered noise, damped sinusoids and tones with numpy.

Usage (from the repo root):   python3 tools/lungsounds/gen.py [--png DIR]
Needs: python3 + numpy, and ffmpeg (libmp3lame) or `lame` on PATH, or the `lameenc` pip package.
Output:
  assets/audio/lung-sounds/<id>.mp3   mono, 22.05 kHz, 48 kbps CBR, loudness-normalized (+ teaching offsets)
  assets/audio/lung-sounds/clips.json  per clip: duration, breathing phases, a downsampled amplitude envelope
                                       and a coarse pitch map (spectrogram), so the page can draw instantly.
  --png DIR: also writes a waveform + spectrogram PNG per clip (listen-check aid; needs Pillow).

Loudness: every clip is set to the same gated loudness (approx. ITU-R BS.1770, K-weighting applied in the
frequency domain), then a deliberate teaching offset is added (OFFSET_DB): stridor and bronchial sounds are louder,
diminished / absent breath sounds are much quieter, flat percussion is soft, hyperresonance booms.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import wave

import numpy as np

SR = 22050
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'audio', 'lung-sounds')
TARGET_LUFS = -21.0
KBPS = 48
ENV_RATE = 80          # envelope bins per second
SPEC_HOP = 0.08        # seconds per pitch-map column
SPEC_BANDS = 12        # log-spaced bands, 60 Hz .. 2.4 kHz
B62 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

OFFSET_DB = {
    'vesicular': 0, 'bronchovesicular': 1, 'bronchial': 3, 'bronchial-periph': 2,
    'fine-crackles': 0, 'coarse-crackles': 0, 'wheeze': 0, 'wheeze-mono': 0,
    'rhonchi': 0, 'rhonchi-cleared': 0, 'stridor': 5, 'friction-rub': 0,
    'diminished': -14, 'absent': -30, 'copd': -11,
    'perc-resonant': 0, 'perc-hyperresonant': 3, 'perc-dull': -3, 'perc-flat': -8, 'perc-tympanic': 1,
}


MARKS = {}             # clip id -> [[t (s), kind]]: crackle / rub events, so the page can draw them as tick marks


# ------------------------------------------------------------------ helpers
def rng(seed):
    return np.random.default_rng(seed)


def t_axis(dur):
    return np.arange(int(round(dur * SR))) / SR


def lp(f, fc, n):
    return 1.0 / np.sqrt(1.0 + (f / fc) ** (2 * n))


def hp(f, fc, n):
    f = np.maximum(f, 1e-3)
    return 1.0 / np.sqrt(1.0 + (fc / f) ** (2 * n))


def peak(f, f0, bw, g):
    return 1.0 + g / (1.0 + ((f - f0) / bw) ** 2)


def shaped_noise(n, shape, seed):
    """White noise shaped in the frequency domain by shape(freqs) -> gain."""
    x = rng(seed).standard_normal(n)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1.0 / SR)
    y = np.fft.irfft(X * shape(f), n)
    return y / (np.sqrt(np.mean(y ** 2)) + 1e-12)


def filt(x, shape):
    n = len(x)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1.0 / SR)
    return np.fft.irfft(X * shape(f), n)


def smooth(x, sec):
    k = max(1, int(sec * SR))
    w = np.hanning(k + 2)[1:-1]
    w /= w.sum()
    return np.convolve(x, w, mode='same')


def sstep(a, b, x):
    y = np.clip((x - a) / (b - a), 0, 1)
    return y * y * (3 - 2 * y)


def slow_wobble(n, seed, depth=0.12, rate=3.0):
    """Gentle random amplitude fluctuation (keeps the noise from sounding machine-made)."""
    r = rng(seed).standard_normal(n)
    r = smooth(r, 1.0 / rate)
    r /= (np.abs(r).max() + 1e-9)
    return 1.0 + depth * r


# ------------------------------------------------------------------ breathing layout
class Layout:
    """Cycles of [lead][insp][gap][exp][rest]. Phases are stored for the page (insp / exp bands)."""

    def __init__(self, n, lead, I, gap, E, rest):
        self.n, self.lead, self.I, self.gap, self.E, self.rest = n, lead, I, gap, E, rest
        self.T = lead + I + gap + E + rest
        self.dur = n * self.T
        self.cycles = []
        for k in range(n):
            t0 = k * self.T + lead
            self.cycles.append((t0, t0 + I, t0 + I + gap, t0 + I + gap + E))

    def phases(self):
        out = []
        for (a, b, c, d) in self.cycles:
            out.append([round(a, 3), round(b, 3), 'i'])
            out.append([round(c, 3), round(d, 3), 'e'])
        return out

    def env(self, insp_fn, exp_fn):
        t = t_axis(self.dur)
        e = np.zeros_like(t)
        for (a, b, c, d) in self.cycles:
            m = (t >= a) & (t < b)
            e[m] = insp_fn((t[m] - a) / (b - a))
            m = (t >= c) & (t < d)
            e[m] = exp_fn((t[m] - c) / (d - c))
        return smooth(e, 0.012)


# envelopes (x = 0..1 through the phase)
def ves_insp(x):      # crescendo through inspiration, eases (not to silence) into expiration: no gap
    return sstep(0.0, 0.62, x) * (1 - 0.62 * sstep(0.84, 1.0, x)) * (0.78 + 0.22 * x)


def ves_exp(x):       # faint, only the first third of expiration
    return 0.36 * (1 - sstep(0.04, 0.36, x))


def bv_insp(x):
    return sstep(0.0, 0.4, x) * (1 - 0.55 * sstep(0.85, 1.0, x))


def bv_exp(x):        # about as long and as loud as inspiration (a brief dip, no real gap)
    return (0.45 + 0.37 * sstep(0.0, 0.1, x)) * (1 - sstep(0.5, 0.78, x))


def br_insp(x):
    return sstep(0.0, 0.18, x) * (1 - sstep(0.84, 1.0, x))


def br_exp(x):        # loud, as long or longer than inspiration
    return 1.05 * sstep(0.0, 0.07, x) * (1 - sstep(0.78, 1.0, x))


# spectra
def S_VES(f):
    return hp(f, 90, 2) * lp(f, 260, 3)


def S_VES_BRIGHT(f):
    return hp(f, 120, 2) * lp(f, 420, 3)


def S_BV(f):
    return hp(f, 110, 2) * lp(f, 520, 3) * peak(f, 380, 120, 0.6)


def S_BR(f):
    return hp(f, 160, 2) * lp(f, 1300, 4) * peak(f, 640, 160, 1.8) * peak(f, 1100, 180, 1.0)


def S_BR_PERIPH(f):       # bronchial character heard through consolidated lung + chest wall
    return hp(f, 150, 2) * lp(f, 950, 4) * peak(f, 560, 150, 1.8) * peak(f, 900, 160, 0.6)


def breath(layout, spec, bright, insp_fn, exp_fn, seed, bright_mix=0.45):
    """Breath noise whose loudness follows the flow envelope; brighter at peak flow."""
    n = int(round(layout.dur * SR))
    e = layout.env(insp_fn, exp_fn)
    a = shaped_noise(n, spec, seed)
    b = shaped_noise(n, bright, seed + 1)
    w = slow_wobble(n, seed + 2)
    return (a * e * (1 - bright_mix) + b * (e ** 1.6) * bright_mix) * w


def add_at(y, x, t0):
    i = int(round(t0 * SR))
    if i >= len(y):
        return
    j = min(len(y), i + len(x))
    y[i:j] += x[: j - i]


# ------------------------------------------------------------------ adventitious sound atoms
def crackle(kind, r):
    """One crackle: a sharp initial deflection followed by a few damped oscillations.
    fine: ~700-1000 Hz, total < 5-8 ms;  coarse: ~180-320 Hz, ~15-25 ms, with a small 'bubble' chirp."""
    if kind == 'fine':
        f0 = r.uniform(650, 1000)
        tau = r.uniform(0.0009, 0.0014)
        L = 0.008
    else:
        f0 = r.uniform(170, 300)
        tau = r.uniform(0.004, 0.0065)
        L = 0.028
    t = np.arange(int(L * SR)) / SR
    f = f0 * (1 - (0.25 if kind == 'coarse' else 0.08) * t / L)        # slight downward chirp
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-t / tau)
    if kind == 'coarse':                                               # second smaller pop: bubbling
        d = int(r.uniform(0.006, 0.011) * SR)
        x2 = np.zeros_like(x)
        x2[d:] = 0.45 * x[: len(x) - d]
        x = x + x2
    return x * (1 if r.random() < 0.5 else -1)


def tone(t, f0, harm, vib=0.008, vib_rate=5.0, glide=0.0, seed=0):
    """Musical tone with harmonics, a little vibrato and an optional glide (fraction over the tone)."""
    r = rng(seed)
    T = t[-1] - t[0] + 1e-9
    jitter = smooth(r.standard_normal(len(t)), 0.08)
    jitter /= (np.abs(jitter).max() + 1e-9)
    f = f0 * (1 + glide * (t - t[0]) / T + vib * np.sin(2 * np.pi * vib_rate * t + r.uniform(0, 6)) + 0.006 * jitter)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return sum(a * np.sin((k + 1) * ph) for k, a in enumerate(harm))


def tone_env(t, a, b, att=0.08, rel=0.12):
    return sstep(a, a + att, t) * (1 - sstep(b - rel, b, t))


# ------------------------------------------------------------------ clips
def L_VES():
    return Layout(2, 0.15, 1.5, 0.0, 2.2, 0.15)


def clip_vesicular(seed=11):
    lay = L_VES()
    return breath(lay, S_VES, S_VES_BRIGHT, ves_insp, ves_exp, seed), lay


def clip_bronchovesicular():
    lay = Layout(2, 0.15, 1.5, 0.05, 2.15, 0.15)
    return breath(lay, S_BV, S_BR, bv_insp, bv_exp, 21, 0.35), lay


def clip_bronchial(spec=S_BR, seed=31):
    lay = Layout(2, 0.15, 1.25, 0.32, 1.95, 0.33)
    y = breath(lay, spec, spec, br_insp, br_exp, seed, 0.3)
    return y, lay


def clip_fine():
    lay = L_VES()
    y = breath(lay, S_VES, S_VES_BRIGHT, ves_insp, ves_exp, 41)
    r = rng(42)
    base = np.sort(r.uniform(0.42, 0.96, 16) ** 0.85)                 # same spots every breath: mid-late insp
    marks = []
    for (a, b, c, d) in lay.cycles:
        for p in base:
            x = crackle('fine', r) * r.uniform(2.6, 4.2)
            t0 = a + (p + r.normal(0, 0.012)) * (b - a)
            add_at(y, x, t0)
            marks.append([round(t0, 3), 'f'])
    MARKS['fine-crackles'] = marks
    return y, lay


def coarse_exp(x):    # same vesicular background as fine crackles, but a slightly longer audible breath out
    return 0.42 * (1 - sstep(0.06, 0.6, x))


def clip_coarse():
    lay = L_VES()                                                      # same layout + background as clip_fine:
    y = breath(lay, S_VES, S_VES_BRIGHT, ves_insp, coarse_exp, 51)     # only the crackles differ in the A/B
    r = rng(52)
    marks = []
    for (a, b, c, d) in lay.cycles:
        for p in np.sort(r.uniform(0.04, 0.5, 7)):                     # early inspiration
            add_at(y, crackle('coarse', r) * r.uniform(3.6, 5.0), a + p * (b - a))
            marks.append([round(a + p * (b - a), 3), 'c'])
        for p in np.sort(r.uniform(0.05, 0.55, 4)):                    # and into expiration
            add_at(y, crackle('coarse', r) * r.uniform(2.8, 4.0), c + p * (d - c))
            marks.append([round(c + p * (d - c), 3), 'c'])
    MARKS['coarse-crackles'] = marks
    return y, lay


def L_WHEEZE():
    return Layout(2, 0.15, 1.15, 0.0, 3.2, 0.15)                     # prolonged expiration (I:E ~1:3)


def wheeze_bg(lay, seed):
    def ex(x):
        return 0.45 * sstep(0.0, 0.05, x) * (1 - sstep(0.6, 0.95, x))
    return breath(lay, S_VES, S_VES_BRIGHT, ves_insp, ex, seed) * 0.8


def clip_wheeze(poly=True):
    lay = L_WHEEZE()
    y = wheeze_bg(lay, 61 if poly else 66)
    t = t_axis(lay.dur)
    # (f0, amp, start / end offsets in s): polyphonic notes start and stop a little apart, as real ones do
    notes = [(430, 1.0, 0.0, 0.0), (610, 0.7, 0.09, -0.06), (850, 0.5, 0.04, -0.14)] if poly else [(560, 1.0, 0.0, 0.0)]
    harm = [1.0, 0.12, 0.03]                                           # nearly pure: a whistle, not a buzz (cf. stridor)
    for k, (a, b, c, d) in enumerate(lay.cycles):
        for j, (f0, amp, ds, de) in enumerate(notes):
            s, e = c + 0.1 * (d - c) + ds, c + 0.85 * (d - c) + de
            m = (t >= s) & (t < e)
            x = tone(t[m], f0 * (1 + 0.01 * k), harm, glide=-0.04, seed=70 + 10 * k + j)
            y[m] += 1.7 * amp * x * tone_env(t[m], s, e, 0.12, 0.2) / len(notes) ** 0.35
    return y, lay


def clip_copd():
    """Diminished breath sounds with a prolonged, audible breath out (air trapping) and no musical tone."""
    lay = L_WHEEZE()
    def ex(x):        # long, low, steady breath out that fades only near the end
        return 0.5 * sstep(0.0, 0.06, x) * (1 - sstep(0.7, 0.98, x))
    return breath(lay, S_VES, S_VES_BRIGHT, ves_insp, ex, 121), lay


def clip_rhonchi(cleared=False):
    lay = Layout(2, 0.15, 1.5, 0.05, 2.15, 0.15)
    y = breath(lay, S_VES, S_VES_BRIGHT, ves_insp, ves_exp, 81 if not cleared else 85) * (1.0 if cleared else 0.8)
    t = t_axis(lay.dur)
    r = rng(82)
    harm = [1.0, 0.75, 0.55, 0.4, 0.28, 0.18, 0.1]                     # buzzy, snore-like
    for k, (a, b, c, d) in enumerate(lay.cycles):
        segs = [(c + 0.06 * (d - c), c + 0.72 * (d - c), 1.0), (a + 0.25 * (b - a), a + 0.9 * (b - a), 0.55)]
        for (s, e, amp) in segs:
            if cleared and not (k == 1 and amp == 1.0):
                continue
            m = (t >= s) & (t < e)
            x = tone(t[m], r.uniform(125, 160), harm, vib=0.04, vib_rate=7.0, seed=90 + k + int(amp * 10))
            gur = smooth(r.standard_normal(m.sum()), 0.03)                # irregular gurgling amplitude
            gur = 0.55 + 0.45 * np.tanh(2.5 * gur / (np.abs(gur).max() + 1e-9))
            x = filt(x * gur, lambda f: lp(f, 700, 3) * hp(f, 70, 2))
            x /= (np.sqrt(np.mean(x ** 2)) + 1e-9)
            y[m] += (0.18 if cleared else 1.6) * amp * x * tone_env(t[m], s, e, 0.1, 0.15)
    return y, lay


def clip_stridor():
    lay = Layout(3, 0.1, 1.15, 0.05, 1.45, 0.05)                    # fast, distressed breathing
    def ex(x):
        return 0.5 * sstep(0.0, 0.06, x) * (1 - sstep(0.45, 0.9, x))
    y = breath(lay, S_BR, S_BR, br_insp, ex, 91, 0.3) * 0.7
    t = t_axis(lay.dur)
    harm = [1.0, 0.8, 0.55, 0.38, 0.25, 0.15]                          # harsh, crowing
    hiss_all = shaped_noise(len(t), lambda f: hp(f, 400, 2) * lp(f, 2200, 3), 93)
    for k, (a, b, c, d) in enumerate(lay.cycles):
        s, e = a + 0.06 * (b - a), b - 0.02
        m = (t >= s) & (t < e)
        x = tone(t[m], 720 + 15 * k, harm, vib=0.012, vib_rate=9, glide=0.12, seed=100 + k)
        env = tone_env(t[m], s, e, 0.08, 0.12)
        y[m] += 2.2 * x * env + 0.5 * hiss_all[m] * env
    return y, lay


def clip_rub():
    """Low-pitched creaking: one long stick-slip burst late in inspiration and one early in expiration, at the same
    moment of every breath. Everything (pulses and grit) is low-passed so the energy stays mostly below ~600 Hz."""
    lay = L_VES()
    y = breath(lay, S_VES, S_VES_BRIGHT, ves_insp, ves_exp, 111) * 0.85
    r = rng(112)
    spots = [('i', 0.5, 0.44), ('e', 0.02, 0.38)]                      # (phase, where in the phase, burst length s)
    marks = []
    for (a, b, c, d) in lay.cycles:
        for (ph, p, L) in spots:
            t0 = (a + p * (b - a)) if ph == 'i' else (c + p * (d - c))
            n = int(L * SR)
            x = np.zeros(n)
            pos = 0.0
            while pos < L - 0.012:                                      # irregular stick-slip pulses, 15-40 per second
                k = int(pos * SR)
                q = int(r.uniform(0.006, 0.014) * SR)                   # each slip ~6-14 ms: a creak, not a click
                q = min(q, n - k)
                x[k:k + q] += r.standard_normal(q) * np.hanning(q) * r.uniform(0.5, 1.0)
                pos += 1.0 / r.uniform(15, 40)
            grit = shaped_noise(n, lambda f: hp(f, 120, 2) * lp(f, 500, 3), int(r.integers(1, 10 ** 6)))
            x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) + 0.35 * grit * smooth(np.abs(x), 0.01) * 1.5
            x = filt(x, lambda f: hp(f, 90, 2) * lp(f, 600, 4) * peak(f, 260, 110, 1.0))
            x /= (np.sqrt(np.mean(x ** 2)) + 1e-9)
            env = np.hanning(n) ** 0.5
            add_at(y, 1.15 * x * env, t0)
            marks.append([round(t0, 3), 'r'])
            marks.append([round(t0 + L, 3), 'R'])                       # burst end (drawn as a bracket)
    MARKS['friction-rub'] = marks
    return y, lay


def clip_dim(seed):
    y, lay = clip_vesicular(seed)
    return y, lay


# ------------------------------------------------------------------ percussion
def perc(modes, noise, seed, click=0.25):
    dur, taps = 3.0, [0.25, 1.15, 2.05]
    t = t_axis(dur)
    y = np.zeros_like(t)
    r = rng(seed)
    for k, t0 in enumerate(taps):
        n = int(0.85 * SR)
        tt = np.arange(n) / SR
        g = r.uniform(0.92, 1.0)
        x = np.zeros(n)
        for (f0, tau, a) in modes:
            x += a * np.sin(2 * np.pi * f0 * tt * (1 + r.normal(0, 0.004))) * np.exp(-tt / tau)
        nz_f, nz_tau, nz_a = noise
        nz = shaped_noise(n, lambda f: lp(f, nz_f, 2) * hp(f, 60, 2), seed + k)
        x += nz_a * nz * np.exp(-tt / nz_tau)
        cl = shaped_noise(n, lambda f: hp(f, 900, 2) * lp(f, 4000, 2), seed + 10 + k)
        x += click * cl * np.exp(-tt / 0.0015)
        x *= sstep(0, 0.0008, tt) * (1 - sstep(0.55, 0.85, tt))
        add_at(y, g * x, t0)
    return y, [[round(a, 3), round(a + 0.3, 3), 't'] for a in taps], dur


PERC = {
    'perc-resonant': ([(115, 0.085, 1.0), (190, 0.06, 0.5), (300, 0.035, 0.25)], (600, 0.05, 0.35), 201, 0.2),
    'perc-hyperresonant': ([(78, 0.19, 1.0), (128, 0.13, 0.55), (205, 0.08, 0.25)], (450, 0.1, 0.35), 202, 0.18),
    'perc-dull': ([(280, 0.03, 1.0), (430, 0.02, 0.5)], (1400, 0.02, 0.45), 203, 0.3),
    'perc-flat': ([(420, 0.008, 0.8)], (2200, 0.006, 0.6), 204, 0.35),
    'perc-tympanic': ([(330, 0.13, 1.0), (660, 0.09, 0.32), (990, 0.05, 0.12)], (900, 0.02, 0.15), 205, 0.2),
}


# ------------------------------------------------------------------ loudness, encoding, data
def k_weight(x):
    n = len(x)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1.0 / SR)
    shelf = 10 ** ((4.0 * sstep(800, 3000, f)) / 20)                    # ~ +4 dB high shelf
    return np.fft.irfft(X * shelf * hp(f, 38, 2), n)


def loudness(x):
    y = k_weight(x)
    blk, hop = int(0.4 * SR), int(0.1 * SR)
    ms = np.array([np.mean(y[i:i + blk] ** 2) for i in range(0, max(1, len(y) - blk), hop)])
    lk = -0.691 + 10 * np.log10(ms + 1e-12)
    g = ms[lk > -70]
    if not len(g):
        return -70
    rel = -0.691 + 10 * np.log10(np.mean(g)) - 10
    g = ms[(lk > -70) & (lk > rel)]
    return -0.691 + 10 * np.log10(np.mean(g) + 1e-12)


def normalize(x, offset_db):
    x = x - np.mean(x)
    fade = int(0.02 * SR)
    x[:fade] *= np.linspace(0, 1, fade)
    x[-fade:] *= np.linspace(1, 0, fade)
    L = loudness(x)
    g = 10 ** ((TARGET_LUFS + offset_db - L) / 20)
    y = x * g
    a = np.abs(y)                                                       # soft knee above 0.7: rare crackle peaks
    over = a > 0.7
    y[over] = np.sign(y[over]) * (0.7 + 0.19 * np.tanh((a[over] - 0.7) / 0.19))
    return y


def write_wav(path, y):
    pcm = (np.clip(y, -1, 1) * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def encode(y, mp3):
    tmp = tempfile.NamedTemporaryFile(suffix='.wav', delete=False).name
    write_wav(tmp, y)
    try:
        if shutil.which('ffmpeg'):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-map_metadata', '-1', '-fflags', '+bitexact',
                            '-ac', '1', '-ar', str(SR), '-c:a', 'libmp3lame', '-b:a', '%dk' % KBPS, mp3], check=True)
        elif shutil.which('lame'):
            subprocess.run(['lame', '--quiet', '-m', 'm', '--cbr', '-b', str(KBPS), '--resample', '22.05', tmp, mp3], check=True)
        else:
            import lameenc  # pip install lameenc
            enc = lameenc.Encoder()
            enc.set_bit_rate(KBPS)
            enc.set_in_sample_rate(SR)
            enc.set_channels(1)
            enc.set_quality(2)
            pcm = (np.clip(y, -1, 1) * 32767).astype('<i2').tobytes()
            with open(mp3, 'wb') as fh:
                fh.write(enc.encode(pcm) + enc.flush())
    finally:
        os.unlink(tmp)


def enc62(vals, top):
    return ''.join(B62[int(round(np.clip(v, 0, 1) * top))] for v in vals)


def envelope(y, ref):
    n = int(np.ceil(len(y) / SR * ENV_RATE))
    step = len(y) / n
    v = [np.abs(y[int(i * step): int((i + 1) * step)]).max() / ref for i in range(n)]
    return enc62(np.clip(np.array(v), 0, 1) ** 0.7, 61)


def pitchmap(y, ref_db):
    hop = int(SPEC_HOP * SR)
    win = 1024
    w = np.hanning(win)
    f = np.fft.rfftfreq(win, 1.0 / SR)
    edges = np.geomspace(60, 2400, SPEC_BANDS + 1)
    cols = []
    for i in range(0, len(y), hop):
        seg = y[i:i + win]
        if len(seg) < win:
            seg = np.pad(seg, (0, win - len(seg)))
        P = np.abs(np.fft.rfft(seg * w)) ** 2
        cols.append([P[(f >= edges[b]) & (f < edges[b + 1])].sum() for b in range(SPEC_BANDS)])
    A = 10 * np.log10(np.array(cols) + 1e-12)
    V = np.clip((A - (ref_db - 55)) / 55, 0, 1)                         # 55 dB range under the global max
    return ''.join(enc62(col, 9) for col in V), A.max()


def build():
    clips = {}
    v, lay = clip_vesicular()
    clips['vesicular'] = (v, lay.phases(), lay.dur)
    for cid, fn in [('bronchovesicular', clip_bronchovesicular), ('bronchial', clip_bronchial),
                    ('fine-crackles', clip_fine), ('coarse-crackles', clip_coarse),
                    ('wheeze', lambda: clip_wheeze(True)), ('wheeze-mono', lambda: clip_wheeze(False)),
                    ('rhonchi', lambda: clip_rhonchi(False)), ('rhonchi-cleared', lambda: clip_rhonchi(True)),
                    ('stridor', clip_stridor), ('friction-rub', clip_rub),
                    ('diminished', lambda: clip_dim(12)), ('absent', lambda: clip_dim(13)), ('copd', clip_copd),
                    ('bronchial-periph', lambda: clip_bronchial(S_BR_PERIPH, 33))]:
        y, lay = fn()
        clips[cid] = (y, lay.phases(), lay.dur)
    if 'absent' in clips:                                               # absent: a whisper of noise, nothing else
        y, ph, d = clips['absent']
        clips['absent'] = (y + 0.02 * shaped_noise(len(y), S_VES, 14), ph, d)
    for cid, (modes, noise, seed, click) in PERC.items():
        y, ph, dur = perc(modes, noise, seed, click)
        clips[cid] = (y, ph, dur)
    return clips


def main():
    png_dir = None
    if '--png' in sys.argv:
        png_dir = sys.argv[sys.argv.index('--png') + 1]
        os.makedirs(png_dir, exist_ok=True)
    os.makedirs(OUT, exist_ok=True)
    raw = build()
    final = {cid: (normalize(y, OFFSET_DB.get(cid, 0)), ph, d) for cid, (y, ph, d) in raw.items()}
    # shared display references: breath sounds vs percussion (so a quiet clip LOOKS quiet)
    lung_ids = [c for c in final if not c.startswith('perc-')]
    perc_ids = [c for c in final if c.startswith('perc-')]
    ref_l = max(np.percentile(np.abs(final[c][0]), 99.9) for c in lung_ids) * 1.05
    ref_p = max(np.abs(final[c][0]).max() for c in perc_ids) * 1.02
    _, mx_l = pitchmap(final['stridor'][0], 0)
    mx_p = max(pitchmap(final[c][0], 0)[1] for c in perc_ids)
    meta = {'_comment': 'Generated by tools/lungsounds/gen.py: original synthesized teaching sounds (no recordings). '
                        'env: amplitude envelope, %d bins/s, base-62 chars 0..61 (display scale, shared per group). '
                        'spec: pitch map, %d log bands 60-2400 Hz (low first) per column, one column every %.2f s, chars 0..9. '
                        'phases: [start s, end s, i|e|t] (inspiration, expiration, percussion tap). '
                        'marks (some clips): [t s, f|c|r|R] fine crackle, coarse crackle, rub burst start / end.' % (ENV_RATE, SPEC_BANDS, SPEC_HOP),
            'envRate': ENV_RATE, 'specHop': SPEC_HOP, 'specBands': SPEC_BANDS, 'clips': {}}
    total = 0
    for cid, (y, ph, dur) in final.items():
        mp3 = os.path.join(OUT, cid + '.mp3')
        encode(y, mp3)
        size = os.path.getsize(mp3)
        total += size
        isp = cid.startswith('perc-')
        spec, _ = pitchmap(y, mx_p if isp else mx_l)
        meta['clips'][cid] = {'file': cid + '.mp3', 'dur': round(dur, 3), 'phases': ph,
                              'env': envelope(y, ref_p if isp else ref_l), 'spec': spec}
        if cid in MARKS:
            meta['clips'][cid]['marks'] = MARKS[cid]
        print('%-20s %5.2f s  %6.1f KB  loud %6.1f LUFS  peak %.2f' % (cid, dur, size / 1024, loudness(y), np.abs(y).max()))
        if png_dir:
            save_png(os.path.join(png_dir, cid + '.png'), y)
    with open(os.path.join(OUT, 'clips.json'), 'w') as fh:
        json.dump(meta, fh, separators=(',', ':'))
    print('total audio %.0f KB, json %.0f KB' % (total / 1024, os.path.getsize(os.path.join(OUT, 'clips.json')) / 1024))


def save_png(path, y):
    from PIL import Image
    W, H1, H2 = 1000, 160, 260
    img = np.full((H1 + H2, W, 3), 255, np.uint8)
    n = len(y)
    for x in range(W):
        seg = y[int(x * n / W): int((x + 1) * n / W)]
        a = int(min(1, np.abs(seg).max()) * (H1 / 2 - 2))
        img[H1 // 2 - a: H1 // 2 + a + 1, x] = (30, 80, 160)
    win, hop = 1024, 256
    w = np.hanning(win)
    cols = []
    for i in range(0, n - win, hop):
        cols.append(20 * np.log10(np.abs(np.fft.rfft(y[i:i + win] * w))[:240] + 1e-9))   # 0..~5.2 kHz
    S = np.array(cols).T
    S = np.clip((S - (S.max() - 70)) / 70, 0, 1)
    S = S[::-1]
    from PIL import Image as Im
    spec = Im.fromarray((S * 255).astype(np.uint8)).resize((W, H2))
    sp = np.array(spec)
    img[H1:, :, 0] = sp
    img[H1:, :, 1] = (sp * 0.6).astype(np.uint8)
    img[H1:, :, 2] = 255 - sp
    Image.fromarray(img).save(path)


if __name__ == '__main__':
    main()
