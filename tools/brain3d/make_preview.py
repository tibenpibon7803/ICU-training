"""Refresh the self-contained preview folder tools/brain3d/preview/ from the site files.

    python3 tools/brain3d/make_preview.py

  - brain.json: assets/3d/brain.glb as glTF JSON with the binary buffer inlined as base64 (buffers[0].uri =
    data:...;base64), plus brain-points.json under "extras": {"brainPoints": ...}. The preview page decodes the base64
    itself and rebuilds a GLB in memory for GLTFLoader.parse (its host refuses .glb files and blocks fetching data: URIs)
  - brain3d.js, view3d.js: copies of assets/cardio/
  - three/: the vendored three.js files the viewer needs (from assets/vendor/three)
index.html and preview.css are hand-written and not touched.
"""
import base64, json, os, shutil, struct

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = os.path.join(ROOT, 'tools', 'brain3d', 'preview')


def read_glb(path):
    b = open(path, 'rb').read()
    magic, _, total = struct.unpack_from('<III', b, 0)
    assert magic == 0x46546C67, 'not a GLB'
    off, js, binc = 12, None, b''
    while off < total:
        ln, typ = struct.unpack_from('<II', b, off); d = b[off + 8: off + 8 + ln]
        if typ == 0x4E4F534A: js = json.loads(d.decode('utf8'))
        elif typ == 0x004E4942: binc = d
        off += 8 + ln
    return js, binc


js, binc = read_glb(os.path.join(ROOT, 'assets', '3d', 'brain.glb'))
js['buffers'] = [{'byteLength': len(binc), 'uri': 'data:application/octet-stream;base64,' + base64.b64encode(binc).decode('ascii')}]
js.setdefault('extras', {})['brainPoints'] = json.load(open(os.path.join(ROOT, 'assets', '3d', 'brain-points.json')))
os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, 'brain.json'), 'w') as f: json.dump(js, f, separators=(',', ':'))
for n in ('brain3d.js', 'view3d.js'): shutil.copy(os.path.join(ROOT, 'assets', 'cardio', n), os.path.join(OUT, n))
for rel in ('build/three.module.min.js', 'examples/jsm/loaders/GLTFLoader.js', 'examples/jsm/controls/OrbitControls.js',
            'examples/jsm/utils/BufferGeometryUtils.js', 'examples/jsm/utils/SkeletonUtils.js'):
    dst = os.path.join(OUT, 'three', rel); os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy(os.path.join(ROOT, 'assets', 'vendor', 'three', rel), dst)
lic = os.path.join(ROOT, 'assets', 'vendor', 'three', 'LICENSE')
if os.path.exists(lic): shutil.copy(lic, os.path.join(OUT, 'three', 'LICENSE'))
tot = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(OUT) for f in fs)
print('brain.json', os.path.getsize(os.path.join(OUT, 'brain.json')), 'bytes; preview folder', tot, 'bytes')
