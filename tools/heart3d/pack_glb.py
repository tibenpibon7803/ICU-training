"""Shrink the exported heart.glb without changing how it looks. Pure Python + numpy (both ship with bpy).

    python tools/heart3d/pack_glb.py assets/3d/heart.glb      (build_heart.py calls pack() itself)

  - POSITION          float32 VEC3  ->  normalized SHORT VEC3 (padded to 8 bytes), per mesh; the mesh moves into a
                      child node whose translation / scale undo the quantization (KHR_mesh_quantization)
  - NORMAL            float32 VEC3  ->  normalized BYTE VEC3 (padded to 4 bytes; KHR_mesh_quantization)
  - weights _lad ...  float32 SCALAR -> three normalized UNSIGNED_BYTE VEC4 attributes _WA _WB _WC
                      (order in WEIGHTS_HEART below, or the table passed to pack(); heart3d.js reads them through the same table)
  - TEXCOORD_*        dropped (the page uses no textures)
  - indices           uint32 -> uint16 when every index fits
GLTFLoader de-normalizes the byte attributes (BufferAttribute.getX), so
heart3d.js needs no decoder.
"""
import sys, json, struct
import numpy as np

WEIGHTS_HEART = ['_lad', '_lcx', '_rca', '_inf', '_rv', '_ant', '_sept', '_lat', '_post']   # packed 4 per attribute
PACKED_HEART = ['_WA', '_WB', '_WC']   # GLTFLoader lower-cases custom attribute names
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


def read(path):
    b = open(path, 'rb').read()
    magic, ver, total = struct.unpack_from('<III', b, 0)
    assert magic == 0x46546C67, 'not a GLB'
    off, js, binc = 12, None, b''
    while off < total:
        ln, typ = struct.unpack_from('<II', b, off); d = b[off + 8: off + 8 + ln]
        if typ == 0x4E4F534A: js = json.loads(d.decode('utf8'))
        elif typ == 0x004E4942: binc = d
        off += 8 + ln
    return js, binc


def acc_array(js, binc, i):
    a = js['accessors'][i]; bv = js['bufferViews'][a['bufferView']]
    dt = np.dtype(CT[a['componentType']]); n = NC[a['type']]
    start = bv.get('byteOffset', 0) + a.get('byteOffset', 0); stride = bv.get('byteStride', dt.itemsize * n)
    raw = np.frombuffer(binc, dtype=np.uint8, count=stride * (a['count'] - 1) + dt.itemsize * n, offset=start)
    out = np.empty((a['count'], n), dtype=dt)
    for k in range(a['count']):
        out[k] = np.frombuffer(raw[k * stride: k * stride + dt.itemsize * n].tobytes(), dtype=dt)
    return out if n > 1 else out[:, 0]


def pack(path, weights=None, packed=None):
    """weights / packed: per-vertex float attributes to pack 4 per normalized-byte VEC4 (default: the heart's table)"""
    WEIGHTS = weights or WEIGHTS_HEART; PACKED = packed or PACKED_HEART
    js, binc = read(path)
    old_acc = js['accessors']
    cache = {}
    new_bin = bytearray(); views = []; accs = []

    def add_view(data, stride=None, target=None):
        while len(new_bin) % 4: new_bin.append(0)
        v = {'buffer': 0, 'byteOffset': len(new_bin), 'byteLength': len(data)}
        if stride: v['byteStride'] = stride
        if target: v['target'] = target
        new_bin.extend(data); views.append(v); return len(views) - 1

    def add_acc(arr, comp, typ, normalized=False, stride=None, target=None, minmax=False):
        a = {'bufferView': add_view(arr.tobytes(), stride, target), 'componentType': comp, 'count': int(arr.shape[0]), 'type': typ}
        if normalized: a['normalized'] = True
        if minmax:
            a['min'] = [float(x) for x in arr.min(axis=0)]; a['max'] = [float(x) for x in arr.max(axis=0)]
        accs.append(a); return len(accs) - 1

    def keep(i, target=None):
        if ('k', i) in cache: return cache[('k', i)]
        a = old_acc[i]; arr = acc_array(js, binc, i)
        comp = a['componentType']
        if target == 34963 and comp == 5125 and arr.max() < 65536: arr = arr.astype(np.uint16); comp = 5123
        n = NC[a['type']]; arr2 = arr.reshape(-1, n) if n > 1 else arr
        r = add_acc(np.ascontiguousarray(arr2), comp, a['type'], a.get('normalized', False), None, target, minmax=('min' in a))
        cache[('k', i)] = r; return r

    for mesh in js['meshes']:          # quantization box per mesh (all its primitives)
        P = np.concatenate([acc_array(js, binc, pr['attributes']['POSITION']) for pr in mesh['primitives']]).astype(np.float64)
        mn, mx = P.min(axis=0), P.max(axis=0); mesh['_qc'] = (mn + mx) / 2; mesh['_qh'] = np.maximum((mx - mn) / 2, 1e-9)
    for mesh in js['meshes']:
        for prim in mesh['primitives']:
            at = {k.lower() if k.startswith('_') else k: v for k, v in prim['attributes'].items()}; new = {}
            for name, i in at.items():
                if name.startswith('TEXCOORD') or name in WEIGHTS: continue
                if name == 'POSITION':
                    p = acc_array(js, binc, i).astype(np.float64); c, h = mesh['_qc'], mesh['_qh']
                    q = np.zeros((p.shape[0], 4), dtype=np.int16); q[:, :3] = np.round((p - c) / h * 32767).astype(np.int16)
                    a = {'bufferView': add_view(q.tobytes(), 8, 34962), 'componentType': 5122, 'count': int(q.shape[0]), 'type': 'VEC3', 'normalized': True,
                         'min': [int(x) for x in q[:, :3].min(axis=0)], 'max': [int(x) for x in q[:, :3].max(axis=0)]}
                    accs.append(a); new[name] = len(accs) - 1
                elif name == 'NORMAL':
                    # the child node scales by h (non-uniform), and normals go through its inverse transpose (1/h):
                    # store h * n so the rendered normal is the original one
                    nrm = acc_array(js, binc, i).astype(np.float64) * mesh['_qh']
                    nrm /= np.maximum(np.linalg.norm(nrm, axis=1, keepdims=True), 1e-9)
                    q = np.zeros((nrm.shape[0], 4), dtype=np.int8); q[:, :3] = np.round(nrm * 127).astype(np.int8)
                    a = {'bufferView': add_view(q.tobytes(), 4, 34962), 'componentType': 5120, 'count': int(q.shape[0]), 'type': 'VEC3', 'normalized': True}
                    accs.append(a); new[name] = len(accs) - 1
                else:
                    new[name] = keep(i, 34962)
            if any(w in at for w in WEIGHTS):
                cnt = old_acc[at['POSITION']]['count']
                for g, pname in enumerate(PACKED):
                    q = np.zeros((cnt, 4), dtype=np.uint8)
                    for c in range(4):
                        k = g * 4 + c
                        if k < len(WEIGHTS) and WEIGHTS[k] in at:
                            q[:, c] = np.round(np.clip(acc_array(js, binc, at[WEIGHTS[k]]), 0, 1) * 255).astype(np.uint8)
                    new[pname] = add_acc(q, 5121, 'VEC4', True, None, 34962)
            prim['attributes'] = new
            if 'indices' in prim: prim['indices'] = keep(prim['indices'], 34963)
    for ni in range(len(js['nodes'])):     # mesh -> child node carrying the de-quantization transform
        n = js['nodes'][ni]
        if 'mesh' not in n: continue
        m = js['meshes'][n['mesh']]
        child = {'name': n.get('name', ''), 'mesh': n.pop('mesh'), 'translation': [float(x) for x in m['_qc']], 'scale': [float(x) for x in m['_qh']]}
        n['name'] = n.get('name', '') + ' (q)'
        js['nodes'].append(child); n.setdefault('children', []).append(len(js['nodes']) - 1)
    for m in js['meshes']: m.pop('_qc', None); m.pop('_qh', None)
    js['accessors'] = accs; js['bufferViews'] = views
    while len(new_bin) % 4: new_bin.append(0)
    js['buffers'] = [{'byteLength': len(new_bin)}]
    for k in ('extensionsUsed', 'extensionsRequired'):
        js[k] = sorted(set(js.get(k, [])) | {'KHR_mesh_quantization'})
    jb = json.dumps(js, separators=(',', ':')).encode('utf8')
    while len(jb) % 4: jb += b' '
    total = 12 + 8 + len(jb) + 8 + len(new_bin)
    with open(path, 'wb') as f:
        f.write(struct.pack('<III', 0x46546C67, 2, total))
        f.write(struct.pack('<II', len(jb), 0x4E4F534A)); f.write(jb)
        f.write(struct.pack('<II', len(new_bin), 0x004E4942)); f.write(new_bin)
    return total


if __name__ == '__main__':
    print(pack(sys.argv[1]))
