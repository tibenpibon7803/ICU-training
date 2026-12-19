#!/usr/bin/env python3
"""
Real heart-sound recordings for the heart assessment skill page (modules/cardiovascular/heart-assessment.html).

Usage (from the repo root):   python3 tools/heartsounds/prepare_real.py [--cache DIR] [--png DIR]
Needs: python3 + numpy, ffmpeg (libmp3lame). Optional: Pillow (only for --png debug pictures).
Same pipeline as tools/lungsounds/prepare_real.py (shares its helpers), adapted to heart sounds:

  1. downloads each original (into --cache, default ~/.cache/icu-heartsounds; nothing from the sources is kept in the repo
     except the processed clips) and checks its SHA-256. CirCor: the official PhysioNet package
     circor-heart-sound-1.0.3.zip (from its Hugging Face mirror, byte-identical to the PhysioNet release: checked against the
     zip's SHA-256 and every member against the package's own SHA256SUMS.txt),
  2. decodes to mono, high-pass filters (DC / handling rumble only: heart sounds are low-pitched), trims to WHOLE cardiac
     cycles (start a little before S1, or before S4 in the S4 clip; end the same distance before a later S1, so Loop plays
     on without a jump), 30 ms fades, loudness-normalizes every clip to the same level (active RMS = loudest 30 % of
     50 ms frames), softly peak-limits rare samples above 0.85 (named in 'changes' when any were limited),
  3. encodes assets/audio/heart-sounds/<id>.mp3 (mono, 22.05 kHz, 64 kbps CBR) and
  4. writes assets/audio/heart-sounds/clips.json: per clip duration, amplitude envelope, pitch map (25-800 Hz), credit,
     and the cardiac-cycle marks drawn on the waveform: 'phases' [start, end, 's'|'d'] (systole S1->S2, diastole S2->S1)
     and 'ticks' [t, label] (S1, S2, and S3 / S4 / click / snap where the clip has one). Marks are only written where they
     are reliable: theSimTech clips repeat one cycle exactly (period and offsets measured here from the waveform and
     checked on spectrograms); CirCor clips use the dataset's own S1 / S2 segmentation (automatic, checked and corrected
     by a physiologist).

Sources (see assets/audio/CREDITS.txt and legal.html#credits-heart):
  A) theSimTech Clinical Audio Database, https://www.thesimtech.org/av-stimuli/audio/ (Healthcare Simulation Institute /
     Healthcare Simulation Middle East, non-profits). Permission on that page: "No attribution is required for non-commercial
     use by individuals and higher education institutions. Attribution on a public page and declaration of non-commercial
     intent is required for non-commercial use by commercial entities. For commercial use, drop us a note." The page does
     not say how the 2024/05 heart clips were made. ICU Training is free and non-commercial and credits them anyway.
  B) The CirCor DigiScope Phonocardiogram Dataset v1.0.3 (PhysioNet), ODC-By 1.0. Oliveira J, et al. The CirCor DigiScope
     dataset: from murmur detection to murmur classification. IEEE J Biomed Health Inform. 2022;26(6):2524-2535. Patient
     recordings of children and young people (0-21 years), Northeast Brazil screening campaigns 2014-2015, electronic
     stethoscope, 4 kHz. Diagnoses are not part of the dataset: the clips are labelled by the dataset's murmur annotation only.
"""
import argparse
import hashlib
import io
import json
import os
import shutil
import subprocess
import sys
import wave
import zipfile

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'lungsounds'))
import prepare_real as L      # noqa: E402  (shared helpers: fetch, encode, active_db, soft_limit, enc62, B62)

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'audio', 'heart-sounds')
SR = L.SR
FADE = 0.03
TARGET_DB = -17.0          # active RMS (dBFS); louder than the lung clips (heart sounds are brief)
ENV_RATE = 80
SPEC_HOP = 0.04
SPEC_BANDS = 12
SPEC_LO, SPEC_HI = 25, 800
LEAD = 0.1                 # seconds kept before the first S1 (theSimTech; before S4 in the S4 clip)

ST = 'https://www.thesimtech.org/wp-content/uploads/2024/05/'
ST_PAGE = 'https://www.thesimtech.org/av-stimuli/audio/'
CC_ZIP = 'https://huggingface.co/datasets/dronefreak/CirCor-DigiScope-PCG/resolve/main/original/circor-heart-sound-1.0.3.zip'
CC_ZIP_SHA = '8c8126c36f3b566b898a4d16f78e2370790fe2eec85a0ac30f7cb2109b23616d'
CC_DIR = 'the-circor-digiscope-phonocardiogram-dataset-1.0.3/'
CC_PAGE = 'https://physionet.org/content/circor-heart-sound/1.0.3/'

SOURCES = {
    'simtech': {
        'name': 'theSimTech Clinical Audio Database', 'short': 'theSimTech', 'url': ST_PAGE,
        'owner': 'Healthcare Simulation Institute / Healthcare Simulation Middle East (non-profit organizations)',
        'perm': 'No attribution is required for non-commercial use by individuals and higher education institutions. '
                'Attribution on a public page and declaration of non-commercial intent is required for non-commercial use '
                'by commercial entities. For commercial use, drop us a note. (Permissions, ' + ST_PAGE + ')',
        'origin': 'theSimTech does not state how its heart clips were made (each repeats one identical beat).',
        'use': 'Used for free, non-commercial education; credited on every clip.'},
    'circor': {
        'name': 'The CirCor DigiScope Phonocardiogram Dataset (v1.0.3, PhysioNet)', 'short': 'CirCor DigiScope', 'url': CC_PAGE,
        'owner': 'Oliveira J, Renna F, Costa P, et al.; published by PhysioNet',
        'lic': 'ODC-By 1.0', 'licUrl': 'https://opendatacommons.org/licenses/by/1-0/', 'pop': 'children and young people',
        'cite': 'Oliveira J, et al. The CirCor DigiScope dataset: from murmur detection to murmur classification. '
                'IEEE J Biomed Health Inform. 2022;26(6):2524-2535. Dataset: doi:10.13026/tshs-mw03. PhysioNet: Goldberger AL, '
                'et al. Circulation. 2000;101(23):e215-e220.',
        'use': 'Patient recordings of children and young people (0 to 21 years), electronic stethoscope. This page contains '
               'information from the CirCor DigiScope Phonocardiogram Dataset, made available under the ODC-By 1.0 license.'},
}

# theSimTech: s1 = onset (s, ORIGINAL file) of the first S1 used; per = cycle length (s); n = whole cycles kept;
# s2 = S2 onset after S1 (s); extra = [[offset from S1 (s, negative = before S1), label]]; lead_from = first sound kept.
def st(id_, fname, sha, title, s1, per, s2, n=4, extra=(), hp=20):
    return {'id': id_, 'src': 'simtech', 'url': ST + fname, 'sha': sha, 'title': title,
            'cyc': {'s1': s1, 'per': per, 's2': s2, 'n': n, 'extra': list(extra)}, 'hp': hp}

CLIPS = [
    st('split-s1', 'Heart-NormalSplitS1.mp3', '8b7324a2a5e9211ccfe9789ad8bf8ec9372625b0f7652a4b682410c1a4d71eac',
       'Normal Split S1', 0.818, 0.804, 0.330),
    st('split-s2', 'Heart-NormalSplitSecondSound.mp3', 'ae08daf724731d8c553535528e8a920c07c34bd4531afbf2d37310abecd009bd',
       'Normal Split Second Sound', 0.826, 0.810, 0.318),
    # the extra low sound 0.15 s after S2 (S1 -> S2 0.33 s, as in every other clip): S3
    st('s3', 'Heart-S3.mp3', 'b59083753e0f634747a1d621945aa93682bad11c06f0df69087e86be3dcb2dbb', 'S3',
       0.816, 0.810, 0.332, extra=[[0.480, 'S3']]),
    # the soft sound 90 ms before S1: S4
    st('s4', 'Heart-S4.mp3', '9341569ced5e06bfee41c004432b6558c0f391f502190f750df8f662008eedfd', 'S4',
       0.916, 0.808, 0.332, extra=[[-0.088, 'S4']]),
    st('ejection-click', 'Heart-EjectionClick.mp3', '7bdd7000924b172ab7ef6e872d413b97d2a1bb1ea49e873e12c9f1bded141bf9',
       'Ejection Click', 1.296, 0.804, 0.330, extra=[[0.075, 'Click']]),
    st('opening-snap', 'Heart-OpeningSnap.mp3', '0f4ce3d98118d5e0739e2a8cf6bb617f5e702bbffcea0ebd595613cb0a80e36d',
       'Opening Snap', 0.842, 0.804, 0.330, extra=[[0.405, 'OS']]),
    st('early-systolic', 'Heart-EarlySystolicMurmur.mp3', '096230f77c4c698c8d905cadfd437bcc7bbb4d08bcd21de5014d8af6a48e5bd6',
       'Early Systolic Murmur', 0.846, 0.808, 0.334),
    st('late-systolic', 'Heart-LateSystolicMurmur.mp3', '8233c9edf4295ae9a8f75d9a8d381912836b993aa0d89d7232203c5dd9b72413',
       'Late Systolic Murmur', 0.656, 0.808, 0.330),
    st('pansystolic', 'Heart-PansystolicMurmur.mp3', '15a2c83001910537caac176cf91b204715de9c9ea85222c5214d380506b4bce0',
       'Pansystolic Murmur', 0.822, 0.804, 0.330),
    st('diastolic-rumble', 'Heart-DiastolicRumble.mp3', '30f1cf59aada0b3898c4ff40b5663431da97b679d79ea4b20371bf2194b9ae2c',
       'Diastolic Rumble', 1.194, 0.804, 0.330),
    # CirCor: rec = recording name; seg = rough window (ORIGINAL s): snapped to whole cycles from the dataset's S1 marks
    # apex: the stretch where S1 is clearly louder than S2 in every beat (peak S1/S2 about 1.6 in all 3 beats; earlier
    # beats of this recording are about equal). The dataset's segmentation stops at 11.43 s: next_s1 = onset of the next
    # S1, measured here from the waveform, used only to end the clip on a whole cycle.
    {'id': 'normal-apex', 'src': 'circor', 'rec': '85033_MV', 'seg': [9.0, 11.0], 'next_s1': 11.56, 'hp': 25,
     'title': 'Recording 85033_MV', 'desc': 'adolescent, mitral area (apex); no murmur, normal outcome'},
    {'id': 'normal-base', 'src': 'circor', 'rec': '85033_AV', 'seg': [12.8, 15.3], 'hp': 25,
     'title': 'Recording 85033_AV', 'desc': 'adolescent, aortic area (base); no murmur, normal outcome'},
    {'id': 'diamond-systolic', 'src': 'circor', 'rec': '73497_AV', 'seg': [0.9, 4.3], 'hp': 25,
     'title': 'Recording 73497_AV',
     'desc': 'child, aortic area; annotated mid-systolic, diamond-shaped, grade III/VI, harsh; diagnosis not given'},
]


def decode_file(path, hp):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-map', '0:a:0', '-af',
                          'highpass=f=%d:poles=2,highpass=f=%d:poles=2' % (hp, hp), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, '<i2').astype(np.float64) / 32768


def circor_member(zpath, name, sums):
    z = zipfile.ZipFile(zpath)
    data = z.read(CC_DIR + 'training_data/' + name)
    h = hashlib.sha256(data).hexdigest()
    if sums.get('training_data/' + name) != h:
        sys.exit('CirCor checksum mismatch for %s' % name)
    return data


def pitchmap(y, ref_db):
    hop = int(SPEC_HOP * SR)
    win = 2048
    w = np.hanning(win)
    f = np.fft.rfftfreq(win, 1.0 / SR)
    edges = np.geomspace(SPEC_LO, SPEC_HI, SPEC_BANDS + 1)
    cols = []
    for i in range(0, len(y), hop):
        seg = y[i:i + win]
        if len(seg) < win:
            seg = np.pad(seg, (0, win - len(seg)))
        P = np.abs(np.fft.rfft(seg * w)) ** 2
        cols.append([P[(f >= edges[b]) & (f < edges[b + 1])].sum() for b in range(SPEC_BANDS)])
    A = 10 * np.log10(np.array(cols) + 1e-12)
    V = np.clip((A - (ref_db - 50)) / 50, 0, 1)
    return ''.join(L.enc62(col, 9) for col in V), A.max()


def envelope(y, ref):
    n = int(np.ceil(len(y) / SR * ENV_RATE))
    step = len(y) / n
    v = [np.abs(y[int(i * step): int((i + 1) * step)]).max() / ref for i in range(n)]
    return L.enc62(np.clip(np.array(v), 0, 1) ** 0.7, 61)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--cache', default=os.path.join(os.path.expanduser('~'), '.cache', 'icu-heartsounds'))
    ap.add_argument('--png', default=None, help='also write waveform + spectrogram PNGs here (needs Pillow)')
    a = ap.parse_args()
    if not shutil.which('ffmpeg'):
        sys.exit('ffmpeg is required')
    os.makedirs(OUT, exist_ok=True)
    tmpd = os.path.join(a.cache, 'circor-members')
    os.makedirs(tmpd, exist_ok=True)
    zpath, sums = None, {}
    final = {}
    for c in CLIPS:
        if c['src'] == 'simtech':
            print('%-18s %s' % (c['id'], c['url'].rsplit('/', 1)[-1]))
            y = decode_file(L.fetch(c['url'], c['sha'], a.cache), c['hp'])
            cy = c['cyc']
            first = min([0] + [e[0] for e in cy['extra']])          # S4 comes before S1
            s0 = cy['s1'] + first - LEAD
            s1 = s0 + cy['n'] * cy['per']
            if s0 < 0 or s1 > len(y) / SR + 1e-3:
                sys.exit('%s: segment %.3f-%.3f outside the file' % (c['id'], s0, s1))
            ph, tk = [], []
            for k in range(cy['n'] + 1):
                t1 = cy['s1'] + k * cy['per'] - s0
                t2 = t1 + cy['s2']
                tn = t1 + cy['per']
                if 0 <= t1 < s1 - s0:
                    tk.append([round(t1, 3), 'S1'])
                    if t2 < s1 - s0:
                        tk.append([round(t2, 3), 'S2'])
                        ph.append([round(t1, 3), round(t2, 3), 's'])
                        ph.append([round(t2, 3), round(min(tn, s1 - s0), 3), 'd'])
                for off, lab in cy['extra']:
                    te = t1 + off
                    if 0 <= te < s1 - s0:
                        tk.append([round(te, 3), lab])
            # diastole before the first S1 (from the clip start)
            if ph and ph[0][0] > 0.05:
                ph.insert(0, [0.0, ph[0][0], 'd'])
            info = {'phases': ph, 'ticks': sorted(tk)}
        else:
            if zpath is None:
                zpath = L.fetch(CC_ZIP, CC_ZIP_SHA, a.cache)
                zz = zipfile.ZipFile(zpath)
                for line in zz.read(CC_DIR + 'SHA256SUMS.txt').decode().split('\n'):
                    if line.strip():
                        h, n = line.split(None, 1)
                        sums[n.strip()] = h
            print('%-18s CirCor %s' % (c['id'], c['rec']))
            wav = circor_member(zpath, c['rec'] + '.wav', sums)
            tsv = circor_member(zpath, c['rec'] + '.tsv', sums).decode()
            c['wav_sha'] = hashlib.sha256(wav).hexdigest()
            p = os.path.join(tmpd, c['rec'] + '.wav')
            open(p, 'wb').write(wav)
            y = decode_file(p, c['hp'])
            seg = [(float(r[0]), float(r[1]), int(float(r[2]))) for r in (l.split('\t') for l in tsv.strip().split('\n'))]
            s1s = [x[0] for x in seg if x[2] == 1]
            s2s = [x[0] for x in seg if x[2] == 3]
            lo, hi = c['seg']
            pre = 0.08
            st1 = [t for t in s1s if t - pre >= lo and t - pre <= hi]
            if c.get('next_s1'):
                st1.append(c['next_s1'])
            s0, s1 = st1[0] - pre, st1[-1] - pre
            dur0 = s1 - s0

            # the dataset marks where each sound STARTS; a few marks sit well ahead of the sound (e.g. 77 ms before the
            # S1 peak where most are 20-40 ms). Snap each mark to no earlier than 40 ms before its own peak.
            def snap(t, end):
                i0, i1 = int(round(t * SR)), int(round(end * SR))
                pk = (i0 + int(np.argmax(np.abs(y[i0:i1])))) / SR if i1 > i0 else t
                return max(t, pk - 0.04)
            ends = {x[0]: x[1] for x in seg}
            ph, tk = [], []
            for i, t in enumerate(st1):
                ts = snap(t, ends.get(t, t + 0.12))
                tk.append([round(ts - s0, 3), 'S1'])
                nx = st1[i + 1] if i + 1 < len(st1) else None
                cand = [u for u in s2s if t < u < (nx if nx else t + 0.6)]
                if cand and nx:
                    t2 = snap(cand[0], ends.get(cand[0], cand[0] + 0.1))
                    nxs = snap(nx, ends.get(nx, nx + 0.12))
                    tk.append([round(t2 - s0, 3), 'S2'])
                    ph.append([round(ts - s0, 3), round(t2 - s0, 3), 's'])
                    ph.append([round(t2 - s0, 3), round(min(nxs - s0, dur0), 3), 'd'])   # never past the clip end
            ph.insert(0, [0.0, round(ph[0][0] if ph else pre, 3), 'd'])   # diastole before the first S1
            info = {'phases': ph, 'ticks': [x for x in tk if x[0] < s1 - s0]}
            c['seg'] = [round(s0, 3), round(s1, 3)]
        y = y[int(round(s0 * SR)): int(round(s1 * SR))].copy()
        y -= y.mean()
        nf = int(FADE * SR)
        ramp = np.sin(np.linspace(0, np.pi / 2, nf)) ** 2
        y[:nf] *= ramp
        y[-nf:] *= ramp[::-1]
        g = TARGET_DB - L.active_db(y)
        y = y * 10 ** (g / 20)
        y, nlim = L.soft_limit(y)
        c['_seg'] = [round(s0, 3), round(s1, 3)]
        final[c['id']] = (y, len(y) / SR, info, g, nlim)
    ref = max(np.percentile(np.abs(final[k][0]), 99.9) for k in final) * 1.05
    mx = max(pitchmap(final[k][0], 0)[1] for k in final)
    meta = {'_comment': 'Generated by tools/heartsounds/prepare_real.py from theSimTech Clinical Audio Database (non-commercial '
                        'permission; the source does not state how the clips were made) and the CirCor DigiScope Phonocardiogram '
                        'Dataset (patient recordings of children and young people, ODC-By 1.0): trimmed to whole cardiac cycles, '
                        'high-pass filtered, faded, loudness-normalized, peak-limited where needed, converted to MP3. env: amplitude '
                        'envelope, %d bins/s, base-62 chars 0..61 (shared display scale). spec: pitch map, %d log bands %d-%d Hz '
                        '(low first) per column, one column every %.2f s, chars 0..9. phases: [start s, end s, s|d] (systole S1->S2, '
                        'diastole S2->S1). ticks: [t s, label] (S1, S2, S3, S4, Click, OS). credit: source, original file, segment '
                        'used, changes.' % (ENV_RATE, SPEC_BANDS, SPEC_LO, SPEC_HI, SPEC_HOP),
            'envRate': ENV_RATE, 'specHop': SPEC_HOP, 'specBands': SPEC_BANDS, 'specRange': [SPEC_LO, SPEC_HI],
            'sources': SOURCES, 'clips': {}}
    total = 0
    for c in CLIPS:
        y, dur, info, g, nlim = final[c['id']]
        mp3 = os.path.join(OUT, c['id'] + '.mp3')
        L.encode(y, mp3)
        size = os.path.getsize(mp3)
        total += size
        sg = c['_seg']
        if c['src'] == 'simtech':
            changes = 'trimmed to %d whole cycles (%.2f-%.2f s of the original), ' % (c['cyc']['n'], sg[0], sg[1])
        else:
            changes = 'trimmed to whole cycles (%.2f-%.2f s of the original), resampled from 4 kHz, ' % (sg[0], sg[1])
        changes += 'high-pass filtered (%d Hz), faded in/out, loudness-normalized, ' % c['hp']
        if nlim:
            changes += 'peak-limited, '
        changes += 'converted to MP3'
        if c['src'] == 'simtech':
            cr = {'src': 'simtech', 'title': c['title'], 'file': c['url'], 'seg': sg, 'changes': changes}
        else:
            cr = {'src': 'circor', 'title': c['title'], 'file': CC_PAGE + 'training_data/' + c['rec'] + '.wav', 'seg': sg,
                  'changes': changes, 'desc': c['desc'], 'ann': CC_PAGE + 'training_data/' + c['rec'] + '.tsv',
                  'annLabel': 'S1 / S2 segmentation'}
        m = {'file': c['id'] + '.mp3', 'dur': round(dur, 3), 'env': envelope(y, ref), 'spec': pitchmap(y, mx)[0], 'credit': cr,
             'phases': info['phases'], 'ticks': info['ticks']}
        meta['clips'][c['id']] = m
        print('  -> %-18s %5.2f s  %5.1f KB  gain %+5.1f dB  peak %.2f  limited %d  seg %s' % (
            c['id'], dur, size / 1024, g, np.abs(y).max(), nlim, sg))
        if a.png:
            os.makedirs(a.png, exist_ok=True)
            save_png(os.path.join(a.png, c['id'] + '.png'), y, m)
    with open(os.path.join(OUT, 'clips.json'), 'w') as fh:
        json.dump(meta, fh, separators=(',', ':'), ensure_ascii=False)
    print('total audio %.0f KB, clips.json %.0f KB' % (total / 1024, os.path.getsize(os.path.join(OUT, 'clips.json')) / 1024))


def save_png(path, y, m):
    from PIL import Image, ImageDraw
    W, H1, H2 = 1200, 140, 220
    img = Image.new('RGB', (W, H1 + H2 + 40), 'white')
    d = ImageDraw.Draw(img)
    n = len(y)
    for x in range(W):
        seg = y[int(x * n / W): int((x + 1) * n / W)]
        a = int(min(1, np.abs(seg).max()) * (H1 / 2 - 2))
        d.line([(x, H1 // 2 - a), (x, H1 // 2 + a)], fill=(30, 80, 160))
    win, hop = 2048, 128
    w = np.hanning(win)
    S = np.array([20 * np.log10(np.abs(np.fft.rfft(y[i:i + win] * w))[:80] + 1e-9) for i in range(0, n - win, hop)]).T
    S = np.clip((S - (S.max() - 60)) / 60, 0, 1)[::-1]
    sp = np.array(Image.fromarray((S * 255).astype(np.uint8)).resize((W, H2)))
    img.paste(Image.fromarray(np.stack([sp, (sp * 0.6).astype(np.uint8), 255 - sp], -1)), (0, H1))
    dur = n / SR
    for p in m['phases']:
        d.rectangle([int(p[0] / dur * W), H1 + H2 + 2, int(p[1] / dur * W), H1 + H2 + 10],
                    fill=(250, 200, 60) if p[2] == 's' else (120, 200, 120))
    for t, lab in m['ticks']:
        x = int(t / dur * W)
        d.line([(x, 0), (x, H1)], fill=(220, 40, 40))
        d.text((x + 2, H1 + H2 + 14), lab, fill=(0, 0, 0))
    img.save(path)


if __name__ == '__main__':
    main()
