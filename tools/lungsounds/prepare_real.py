#!/usr/bin/env python3
"""
Real lung-sound recordings for the lung assessment skill page (modules/pulmonary/lung-assessment.html).

Usage (from the repo root):   python3 tools/lungsounds/prepare_real.py [--cache DIR] [--png DIR]
Needs: python3 + numpy, ffmpeg (libmp3lame). Optional: Pillow (only for --png debug pictures).

What it does, for every clip in CLIPS below:
  1. downloads the original file from its source URL (into --cache, default ~/.cache/icu-lungsounds; nothing from the
     sources is kept in the repo except the processed clips) and checks its SHA-256,
  2. decodes to mono, notch-filters steady mains hum where the original has it ('notch': narrow band-reject filters at the
     measured hum frequencies, each applied twice), high-pass filters (rumble / handling noise), trims to the listed segment (seconds in the ORIGINAL),
     fades in / out (0.25 s), loudness-normalizes every clip to the same level (active RMS = loudest 30 % of 50 ms frames;
     the only deliberate offset is the 'diminished' demo: the same normal recording played 12 dB quieter), softly
     peak-limits the rare samples above 0.85 (named in the clip's 'changes' text when any were limited),
  3. encodes assets/audio/lung-sounds/<id>.mp3 (mono, 22.05 kHz, 64 kbps CBR) and
  4. writes assets/audio/lung-sounds/clips.json: per clip duration, amplitude envelope, pitch map, credit, and ONLY where
     reliable: breathing phases (from the recording's envelope, reviewed against its spectrogram) and expert-annotated
     events (SPRSound event-level annotations, shifted to the trimmed clip). Clips without reliable phases get none.

Sources (see assets/audio/CREDITS.txt and legal.html#credits-lung):
  A) theSimTech Clinical Audio Database, https://www.thesimtech.org/av-stimuli/audio/ (Healthcare Simulation Institute /
     Healthcare Simulation Middle East, non-profits). Permission on that page: "No attribution is required for non-commercial
     use by individuals and higher education institutions. Attribution on a public page and declaration of non-commercial
     intent is required for non-commercial use by commercial entities. For commercial use, drop us a note." The page does
     not say how each 2024/05 lung clip was made; the cystic fibrosis clip is a patient recording contributed by Alda
     Marques. ICU Training is free and non-commercial and credits
     them on every clip anyway.
  B) SPRSound: Open-Source SJTU Paediatric Respiratory Sound Database, https://github.com/SJTU-YONGFU-RESEARCH-GRP/SPRSound
     (CC BY 4.0). Zhang Q, et al. IEEE Trans Biomed Circuits Syst. 2022;16(5):867-881. Recordings of children
     (1 month-18 years), Shanghai Children's Medical Center. Pinned to commit SPR_COMMIT.
"""
import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import urllib.request

import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'audio', 'lung-sounds')
SR = 22050
KBPS = 64
FADE = 0.25
TARGET_DB = -22.0          # active RMS (dBFS) after normalization
PEAK_MAX = 0.94            # peaks above this are softly limited (reported)
ENV_RATE = 80              # envelope bins per second
SPEC_HOP = 0.08
SPEC_BANDS = 12
B62 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

ST = 'https://www.thesimtech.org/wp-content/uploads/'
ST_PAGE = 'https://www.thesimtech.org/av-stimuli/audio/'
SPR_COMMIT = 'bca1e51422a42a042441010081519610ef3845d0'
SPR_RAW = 'https://raw.githubusercontent.com/SJTU-YONGFU-RESEARCH-GRP/SPRSound/' + SPR_COMMIT + '/'
SPR_PAGE = 'https://github.com/SJTU-YONGFU-RESEARCH-GRP/SPRSound'

SOURCES = {
    'simtech': {
        'name': 'theSimTech Clinical Audio Database', 'short': 'theSimTech', 'url': ST_PAGE,
        'owner': 'Healthcare Simulation Institute / Healthcare Simulation Middle East (non-profit organizations)',
        'perm': 'No attribution is required for non-commercial use by individuals and higher education institutions. '
                'Attribution on a public page and declaration of non-commercial intent is required for non-commercial use '
                'by commercial entities. For commercial use, drop us a note. (Permissions, ' + ST_PAGE + ')',
        'origin': 'The source does not state how each lung clip was made; the cystic fibrosis clip is a patient recording '
                  'contributed by Alda Marques.',
        'use': 'Used for free, non-commercial education; credited on every clip.'},
    'sprsound': {
        'name': 'SPRSound: Open-Source SJTU Paediatric Respiratory Sound Database', 'short': 'SPRSound', 'url': SPR_PAGE,
        'owner': 'Shanghai Jiao Tong University (SJTU) and Shanghai Children\u2019s Medical Center',
        'lic': 'CC BY 4.0', 'licUrl': 'https://creativecommons.org/licenses/by/4.0/',
        'cite': 'Zhang Q, et al. SPRSound: Open-Source SJTU Paediatric Respiratory Sound Database. '
                'IEEE Trans Biomed Circuits Syst. 2022;16(5):867-881.',
        'use': 'Patient recordings of children (1 month to 18 years).'},
}

# seg: [start, end] seconds in the ORIGINAL file. phases: [start, end, 'i'|'e'] in ORIGINAL seconds (only where reliable).
CLIPS = [
    {'id': 'vesicular', 'src': 'simtech', 'url': ST + '2024/05/Lung-NormalVesicular.mp3',
     'sha': '5be7eeab20e7e9d6331eb44552eb635c8441b2ddaaea526ced7e942db312439a', 'title': 'Normal Vesicular',
     'seg': [0.5, 12.0], 'hp': 60, 'notch': [[59.8, 4], [119.5, 6], [180.1, 4], [296.5, 4]],
     # louder, longer in-breath then a softer out-breath; 3 breaths (envelope humps at 0.8-1.6, 4.9-5.6, 8.5-9.2 s)
     'phases': [[0.75, 1.7, 'i'], [1.7, 3.3, 'e'], [4.85, 5.75, 'i'], [5.75, 7.3, 'e'], [8.4, 9.3, 'i'], [9.3, 10.9, 'e']]},
    {'id': 'diminished', 'src': 'simtech', 'url': ST + '2024/05/Lung-NormalVesicular.mp3',
     'sha': '5be7eeab20e7e9d6331eb44552eb635c8441b2ddaaea526ced7e942db312439a', 'title': 'Normal Vesicular',
     'seg': [0.5, 12.0], 'hp': 60, 'notch': [[59.8, 4], [119.5, 6], [180.1, 4], [296.5, 4]],
     'gain_db': -12, 'demo': 'Same normal recording played 12 dB quieter to show diminished',
     'phases': [[0.75, 1.7, 'i'], [1.7, 3.3, 'e'], [4.85, 5.75, 'i'], [5.75, 7.3, 'e'], [8.4, 9.3, 'i'], [9.3, 10.9, 'e']]},
    {'id': 'wheeze', 'src': 'simtech', 'url': ST + '2024/05/Lung-Wheezing.mp3',
     'sha': 'bb7e7e5b342eaeb481fad056859936e580a8a2a5ba670b5b775afc7d6b581c1d', 'title': 'Wheezing',
     'seg': [0.7, 10.15], 'hp': 60},                   # phases not marked: in / out cannot be told apart reliably
    {'id': 'wheeze-asthma', 'src': 'simtech', 'url': ST + '2024/05/AsthmaWheezing.mp3',
     'sha': '526041f1bc6bc8ddb83d4254c469252c8675db5c6960e7e614572f1d1cfe0d90', 'title': 'Asthma Wheezing',
     'seg': [0.85, 8.4], 'hp': 80},                    # skips a loud handling bump at 0.3-0.6 s
    {'id': 'stridor', 'src': 'simtech', 'url': ST + '2024/05/Lung-InspiratoryStridor.mp3',
     'sha': '51a3e8997ba471c2ab7e1c0586f98804a673c8f55897ad93386c4f3872928320', 'title': 'Inspiratory Stridor',
     'seg': [0.5, 10.9], 'hp': 60, 'notch': [[60.5, 4], [121.0, 6], [182.9, 4]],
     # labelled inspiratory stridor: the loud harsh humps are inspiration, the small humps after them expiration
     'phases': [[0.85, 1.95, 'i'], [2.05, 2.9, 'e'], [3.4, 4.55, 'i'], [4.65, 5.4, 'e'], [6.0, 7.15, 'i'], [7.3, 8.0, 'e'],
                [8.7, 9.75, 'i'], [9.95, 10.7, 'e']]},
    {'id': 'coarse-crackles', 'src': 'simtech', 'url': ST + '2024/05/Lung-CoarseCrackles.mp3',
     'sha': 'c65ffdcc7e7b284a455b005e2e56e0906c7a1c1fdef86bae466d559a0a6ff0ca', 'title': 'Coarse Crackles',
     'seg': [0.6, 12.1], 'hp': 60, 'notch': [[59.4, 4], [119.5, 6]]},
    {'id': 'friction-rub', 'src': 'simtech', 'url': ST + '2024/05/Lung-PleuralFriction.mp3',
     'sha': 'f0c81598166f770bb97c0ed1160444961d0bf7edd100db9e09f1341643f70788', 'title': 'Pleural Friction',
     'seg': [0.2, 12.0], 'hp': 60, 'notch': [[60.3, 4], [120.6, 6], [213.3, 4], [237.0, 6]]},
    {'id': 'crackles-wheeze', 'src': 'simtech',
     'url': ST + '2024/08/Compressed_Audacity_Crackles-and-Wheezes_Bronchiectasis-in-Cystic-Fibrosis_the-SimTech.mp3',
     'sha': '7a8431d5109b13d6d79f03565a5b3f3362acc02fca0f40f114eb3399fef4aa0b',
     'title': 'Crackles and Wheezes: Bronchiectasis in Cystic Fibrosis', 'who': 'Alda Marques',
     'desc': 'adult, 21 years, cystic fibrosis, right lateral chest',
     'seg': [3.8, 15.8], 'hp': 120},                   # strong rumble under 80 Hz in the original: higher high-pass
    {'id': 'fine-crackles', 'src': 'sprsound', 'url': SPR_RAW + 'Detection/valid_detection_wav/41187871_3.8_1_p1_3259.wav',
     'sha': '69b07695c334682a7fd700b1906b53bb9cc5c7e7c26bd514d757c85b3d4fa6ed', 'title': 'Recording 41187871_3.8_1_p1_3259',
     'ann': SPR_RAW + 'Detection/valid_detection_json/41187871_3.8_1_p1_3259.json',
     'ann_sha': '70fd5ea5b95a66ffa7110b931eb4f866c97d9d933ed99600d72d4579008d4986',
     'desc': 'child, 3.8 years, left posterior chest', 'seg': [4.3, 12.45], 'hp': 60},
    {'id': 'rhonchi', 'src': 'sprsound', 'url': SPR_RAW + 'Detection/valid_detection_wav/64726697_4.1_0_p3_831.wav',
     'sha': '2c8491531074fd04422d4a2d5469da66a3ec76a7ac4cf14f2d74b62ca30ba0d2', 'title': 'Recording 64726697_4.1_0_p3_831',
     'ann': SPR_RAW + 'Detection/valid_detection_json/64726697_4.1_0_p3_831.json',
     'ann_sha': 'bd5b1b3b06fa19a64ee0d73eac2fd41ea39edb9e3dd53b8bb3c0381952d12558',
     'desc': 'child, 4.1 years, right posterior chest', 'seg': [0.5, 9.2], 'hp': 60},
]


def fetch(url, sha, cache):
    os.makedirs(cache, exist_ok=True)
    path = os.path.join(cache, hashlib.sha1(url.encode()).hexdigest()[:12] + '_' + url.rsplit('/', 1)[-1])
    if not os.path.exists(path):
        tmp = path + '.part'
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'icu-training-lungsounds/1.0'})
            with urllib.request.urlopen(req, timeout=60) as r, open(tmp, 'wb') as fh:
                shutil.copyfileobj(r, fh)
        except Exception as e:                                         # e.g. a proxy CA the Python bundle lacks
            if not shutil.which('curl'):
                raise
            print('  urllib failed (%s), trying curl' % e)
            subprocess.run(['curl', '-sS', '-fL', '-o', tmp, url], check=True)
        os.replace(tmp, path)
    h = hashlib.sha256(open(path, 'rb').read()).hexdigest()
    if sha and h != sha:
        sys.exit('checksum mismatch for %s: %s (expected %s). The source file changed: review it before updating.' % (url, h, sha))
    return path


def decode(path, hp, notch=()):
    af = ''.join('bandreject=f=%g:width_type=h:w=%g,' % (f, w) * 2 for f, w in notch)   # each notch twice (deeper)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-map', '0:a:0', '-af', af + 'highpass=f=%d:poles=2,highpass=f=%d:poles=2' % (hp, hp),
                          '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, '<i2').astype(np.float64) / 32768


def active_db(y):
    fr = int(0.05 * SR)
    r = np.array([np.sqrt(np.mean(y[i:i + fr] ** 2)) for i in range(0, len(y) - fr, fr)])
    top = np.sort(r)[-max(1, int(len(r) * 0.3)):]
    return 20 * np.log10(np.sqrt(np.mean(top ** 2)) + 1e-12)


def soft_limit(y, thr=0.85, top=PEAK_MAX):
    a = np.abs(y)
    over = a > thr
    out = y.copy()
    out[over] = np.sign(y[over]) * (thr + (top - thr) * np.tanh((a[over] - thr) / (top - thr)))
    return out, int(over.sum())


def encode(y, mp3):
    pcm = (np.clip(y, -1, 1) * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-map_metadata', '-1',
                    '-fflags', '+bitexact', '-c:a', 'libmp3lame', '-b:a', '%dk' % KBPS, mp3], input=pcm, check=True)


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
    V = np.clip((A - (ref_db - 50)) / 50, 0, 1)                         # 50 dB range under the shared max
    return ''.join(enc62(col, 9) for col in V), A.max()


def save_png(path, y, c):
    from PIL import Image, ImageDraw
    W, H1, H2 = 1000, 140, 240
    img = Image.new('RGB', (W, H1 + H2 + 24), 'white')
    d = ImageDraw.Draw(img)
    n = len(y)
    for x in range(W):
        seg = y[int(x * n / W): int((x + 1) * n / W)]
        a = int(min(1, np.abs(seg).max()) * (H1 / 2 - 2))
        d.line([(x, H1 // 2 - a), (x, H1 // 2 + a)], fill=(30, 80, 160))
    win, hop = 1024, 256
    w = np.hanning(win)
    S = np.array([20 * np.log10(np.abs(np.fft.rfft(y[i:i + win] * w))[:190] + 1e-9) for i in range(0, n - win, hop)]).T
    S = np.clip((S - (S.max() - 70)) / 70, 0, 1)[::-1]
    sp = np.array(Image.fromarray((S * 255).astype(np.uint8)).resize((W, H2)))
    img.paste(Image.fromarray(np.stack([sp, (sp * 0.6).astype(np.uint8), 255 - sp], -1)), (0, H1))
    dur = n / SR
    for p in c.get('phases', []):
        d.rectangle([int(p[0] / dur * W), H1 + H2 + 2, int(p[1] / dur * W), H1 + H2 + 10], fill=(60, 140, 230) if p[2] == 'i' else (240, 150, 60))
    for e in c.get('events', []):
        d.rectangle([int(e[0] / dur * W), H1 + H2 + 13, int(e[1] / dur * W), H1 + H2 + 21], fill=(220, 60, 60))
    img.save(path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--cache', default=os.path.join(os.path.expanduser('~'), '.cache', 'icu-lungsounds'))
    ap.add_argument('--png', default=None, help='also write waveform + spectrogram PNGs here (needs Pillow)')
    a = ap.parse_args()
    if not shutil.which('ffmpeg'):
        sys.exit('ffmpeg is required')
    os.makedirs(OUT, exist_ok=True)
    final = {}
    for c in CLIPS:
        print('%-16s %s' % (c['id'], c['url'].rsplit('/', 1)[-1]))
        y = decode(fetch(c['url'], c['sha'], a.cache), c['hp'], c.get('notch', ()))
        s0, s1 = c['seg']
        s1 = min(s1, len(y) / SR)
        y = y[int(s0 * SR): int(s1 * SR)].copy()
        y -= y.mean()
        nf = int(FADE * SR)
        ramp = np.sin(np.linspace(0, np.pi / 2, nf)) ** 2
        y[:nf] *= ramp
        y[-nf:] *= ramp[::-1]
        g = TARGET_DB - active_db(y) + c.get('gain_db', 0)
        y = y * 10 ** (g / 20)
        y, nlim = soft_limit(y)
        dur = len(y) / SR
        info = {'phases': [[round(max(0, p[0] - s0), 2), round(min(dur, p[1] - s0), 2), p[2]] for p in c.get('phases', [])
                           if p[1] > s0 and p[0] < s1]}
        if c.get('ann'):
            ann = json.load(open(fetch(c['ann'], c['ann_sha'], a.cache)))
            ev = []
            for e in ann.get('event_annotation', []):
                t0, t1 = int(e['start']) / 1000 - s0, int(e['end']) / 1000 - s0
                if t1 > 0.1 and t0 < dur - 0.1:
                    ev.append([round(max(0, t0), 2), round(min(dur, t1), 2), e['type']])
            info['events'] = sorted(ev)
        final[c['id']] = (y, dur, info, g, nlim)
    # shared display references (a quieter clip LOOKS quieter); 'diminished' is left out of the reference on purpose
    ref = max(np.percentile(np.abs(final[k][0]), 99.9) for k in final if k != 'diminished') * 1.05
    mx = max(pitchmap(final[k][0], 0)[1] for k in final if k != 'diminished')
    meta = {'_comment': 'Generated by tools/lungsounds/prepare_real.py from recordings in theSimTech Clinical Audio Database '
                        '(non-commercial permission; the source does not state how each clip was made) and SPRSound (children, '
                        'CC BY 4.0): trimmed, hum notch-filtered where needed, high-pass filtered, peak-limited where needed, loudness-normalized, converted to MP3. env: amplitude envelope, %d bins/s, base-62 '
                        'chars 0..61 (shared display scale). spec: pitch map, %d log bands 60-2400 Hz (low first) per column, one '
                        'column every %.2f s, chars 0..9. phases (only where reliable): [start s, end s, i|e]. events (SPRSound '
                        'expert annotations): [start s, end s, type]. credit: source, original file, segment used, changes.'
                        % (ENV_RATE, SPEC_BANDS, SPEC_HOP),
            'envRate': ENV_RATE, 'specHop': SPEC_HOP, 'specBands': SPEC_BANDS, 'sources': SOURCES, 'clips': {}}
    total = 0
    for c in CLIPS:
        y, dur, info, g, nlim = final[c['id']]
        mp3 = os.path.join(OUT, c['id'] + '.mp3')
        encode(y, mp3)
        size = os.path.getsize(mp3)
        total += size
        changes = 'trimmed to %.2f-%.2f s of the original, ' % (c['seg'][0], min(c['seg'][1], c['seg'][0] + dur))
        if c.get('notch'):
            changes += 'notch-filtered (hum at %s Hz), ' % ', '.join('%g' % round(f) for f, w in c['notch'])
        changes += 'high-pass filtered (%d Hz), faded in/out, loudness-normalized, ' % c['hp']
        if nlim:
            changes += 'peak-limited, '
        changes += 'converted to MP3'
        if c.get('gain_db'):
            changes += '; played %d dB quieter than the other clips' % -c['gain_db']
        cr = {'src': c['src'], 'title': c['title'], 'file': c['url'], 'seg': [c['seg'][0], round(c['seg'][0] + dur, 2)], 'changes': changes}
        for k in ('who', 'desc', 'demo'):
            if c.get(k):
                cr[k] = c[k]
        if c.get('ann'):
            cr['ann'] = c['ann']
        m = {'file': c['id'] + '.mp3', 'dur': round(dur, 3), 'env': envelope(y, ref), 'spec': pitchmap(y, mx)[0], 'credit': cr}
        if info.get('phases'):
            m['phases'] = info['phases']
        if info.get('events'):
            m['events'] = info['events']
        meta['clips'][c['id']] = m
        print('  -> %-16s %5.2f s  %5.1f KB  gain %+5.1f dB  peak %.2f  limited %d samples' % (
            c['id'], dur, size / 1024, g, np.abs(y).max(), nlim))
        if a.png:
            os.makedirs(a.png, exist_ok=True)
            save_png(os.path.join(a.png, c['id'] + '.png'), y, m)
    with open(os.path.join(OUT, 'clips.json'), 'w') as fh:
        json.dump(meta, fh, separators=(',', ':'), ensure_ascii=False)
    print('total audio %.0f KB, clips.json %.0f KB' % (total / 1024, os.path.getsize(os.path.join(OUT, 'clips.json')) / 1024))


if __name__ == '__main__':
    main()
