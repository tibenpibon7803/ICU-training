"""Build assets/3d/brain.glb + assets/3d/brain-points.json from the Z-Anatomy atlas.

Run with the `bpy` Python module (pip install bpy; tested with bpy 5.3.1, Python 3.13):

    python -I tools/brain3d/build_brain.py --atlas /path/to/Startup.blend --out assets/3d

See tools/brain3d/README.md. The atlas itself is NOT part of this repository.

What it does
  1. arteries (atlas curves, bevel 0.5 mm x point radius), one mesh per tintable vessel: internal carotids and
     vertebrals (cut 7 cm below the circle of Willis), basilar (+ pontine branches), ACA (+ pericallosal,
     callosomarginal, orbitofrontal), anterior / posterior communicating, MCA M1, lenticulostriate branches, MCA
     superior / inferior division branches, PCA (+ occipital branches), SCA, AICA, PICA;
  2. brain, drawn translucent by the page: one smooth shell per cerebral hemisphere (all gyri + sulci + white matter
     joined, voxel-remeshed, smoothed, decimated) carrying per-vertex weights read from the labelled atlas gyri:
     arterial territory (ACA, MCA superior / inferior division, PCA), lobe (frontal, parietal, temporal, occipital)
     and the motor / sensory strip (precentral + paracentral, postcentral gyri); one shell per cerebellar half with
     SCA / AICA / PICA weights; midbrain, pons, medulla halves; lentiform nucleus, caudate, thalamus; ventricles;
  3. a blood cast of the basal cisterns + Sylvian fissures (metaballs along the circle of Willis), for SAH;
  4. brain-points.json (Blender Z-up metres: x = patient left, -y = anterior, +z = cranial): clot centre lines,
     aneurysm sites, haemorrhage sites, motor-strip landmarks (leg / arm / face), circle-of-Willis centre;
  5. exports a binary glTF without materials (assets/cardio/brain3d.js colours by mesh name) and packs it with
     tools/heart3d/pack_glb.py (quantized positions / normals, weights as normalized bytes).
"""
import sys, os, json, argparse
import bpy, bmesh
import numpy as np
from mathutils import Vector, kdtree
from mathutils.geometry import interpolate_bezier

ap = argparse.ArgumentParser()
ap.add_argument('--atlas', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--blend', help='optional: also save the prepared scene as a .blend (for checking)')
ap.add_argument('--hemi', type=int, default=6400, help='target vertices per cerebral hemisphere shell')
args = ap.parse_args([a for a in sys.argv[1:] if a != '--'])

bpy.ops.wm.open_mainfile(filepath=args.atlas)
O = bpy.data.objects
SIDES = 'lr'
M3 = {'l': 'Middle cerebral artery (M3 segment).l', 'r': 'Middle cerebral artery (M3-segment).r'}
M2 = {'l': 'Insular branches of middle cerebral artery (M2-segment).l', 'r': 'Insular branches of middle cerebral artery (M2).r'}


def desc(n):
    out = []
    for c in O[n].children:
        if not c.name.endswith(('.j', '.t', '.s', '.i')): out.append(c.name); out += desc(c.name)
    return out


# ---------------------------------------------------------------- vessels: id -> atlas curves (+ the Acomm mesh)
VES = {'basilar': ['Basilar artery'] + ['%s pontine branches of basilar artery.%s' % (k, s) for k in ('Medial', 'Lateral') for s in SIDES],
       'acomm': ['Anterior communicating artery']}
for s in SIDES:
    VES['ica_' + s] = ['Internal carotid artery.' + s]
    VES['va_' + s] = ['Vertebral artery.' + s]
    VES['aca_' + s] = ['Anterior cerebral artery.' + s] + desc('Anterior cerebral artery.' + s)
    VES['pcomm_' + s] = ['Posterior communicating artery.' + s]
    VES['mca_' + s] = ['Middle cerebral artery (M1-segment).' + s]
    VES['lsa_' + s] = ['Proximal lateral striate branches.' + s, 'Distal lateral striate branches.' + s]
    VES['mcas_' + s] = [M2[s], 'Prefrontal artery.' + s, 'Lateral frontobasal artery.' + s, 'Artery of precentral sulcus.' + s,
                        'Artery of central sulcus.' + s, 'Postcentral arterial branch.' + s, 'Parietal branches of middle cerebral artery.' + s,
                        'Posterior parietal artery.' + s]
    VES['mcai_' + s] = [M3[s], 'Anterior temporal branch.' + s, 'Posterior temporal branch.' + s, 'Temporal branches of middle cerebral artery.' + s,
                        'Temporo-occipital branch.' + s, 'Branch to angular gyrus.' + s]
    VES['pca_' + s] = ['Posterior cerebral artery.' + s] + desc('Posterior cerebral artery.' + s)
    VES['sca_' + s] = ['Superior cerebellar artery.' + s]
    VES['aica_' + s] = ['Anterior inferior cerebellar artery.' + s]
    VES['pica_' + s] = ['Posterior inferior cerebellar artery.' + s]
BIG = {'Internal carotid artery.l', 'Internal carotid artery.r', 'Vertebral artery.l', 'Vertebral artery.r', 'Basilar artery',
       'Middle cerebral artery (M1-segment).l', 'Middle cerebral artery (M1-segment).r', 'Anterior cerebral artery.l', 'Anterior cerebral artery.r',
       'Posterior communicating artery.l', 'Posterior communicating artery.r'}

# ---------------------------------------------------------------- brain: labelled sources
TEL = [n for n in desc('Telencephalon.g') if O[n].type == 'MESH']
DEEP = {'deep_lentiform': 'Lentiform nucleus', 'deep_caudate': 'Caudate nucleus', 'deep_thalamus': 'Thalamus'}
NOT_CORTEX = ('White matter', 'Lateral ventricle', 'Caudate', 'Putamen', 'Globus pallidus', 'Lentiform', 'Amygdaloid', 'Septal nuclei',
              'Anterior commissure', 'Corpus callosum', 'Hippocampal commissure', 'Fornix', 'Stria terminalis', 'Septum pellucidum')
CORTEX = {s: [n for n in TEL if n.endswith('.' + s) and not n.startswith(NOT_CORTEX)] for s in SIDES}
LOBE_OF = {}
for lobe, grp in (('frontal', 'Frontal lobe.g'), ('parietal', 'Parietal lobe.g'), ('temporal', 'Temporal lobe.g'), ('occipital', 'Occipital lobe.g')):
    for n in desc(grp): LOBE_OF[n.rsplit('.', 1)[0]] = lobe
for k, lobe in (('Lat_Fis-post', 'temporal'), ('Collateral sulcus', 'temporal'), ('Sulcus interm_prim-Jensen', 'parietal'), ('Subparietal sulcus', 'parietal'),
                ('Anterior occipital sulcus*', 'occipital'), (' Posterior transverse collateral sulcus', 'occipital'), ('Parieto-occipital sulcus', 'occipital'),
                ('Hippocampus', 'temporal')):
    LOBE_OF[k] = lobe
LOBES = ['frontal', 'parietal', 'temporal', 'occipital']


def territory(name, p, top):
    """arterial territory of one cortical vertex (p: world xyz, x mirrored to the left side; top: hemisphere top z)"""
    b = name.rsplit('.', 1)[0]; x, y, z = p
    if b.startswith(('Superior frontal', 'Paracentral', 'Cingulate gyrus and sulcus (Middle', 'Cingulate gyrus and sulcus (Posterior dorsal',
                     'Cingulate sulcus (Marginal', 'Precuneus', 'Subparietal', 'Straight gyrus', 'Olfactory sulcus', 'Transverse frontopolar')):
        return 'aca'
    if b.startswith(('Orbital gyri', 'Orbital sulci')): return 'aca' if x < 0.018 else 'mcas'
    if b.startswith(('Precentral', 'Postcentral', 'Central sulcus', 'Superior parietal', 'Intraparietal', 'Middle frontal')):
        return 'aca' if (x < 0.022 and z > top - 0.03) else 'mcas'
    if b.startswith(('Inferior frontal', 'Opercular', 'Triangular', 'Orbital part', 'Lat_Fis-ant', 'Insula', 'Circular sulcus')): return 'mcas'
    if b.startswith(('Superior temporal', 'Temporal plane', 'Transverse temporal', 'Middle temporal', 'Temporal pole', 'Supramarginal', 'Angular',
                     'Lat_Fis-post', 'Sulcus interm', 'Anterior occipital sulcus')):
        return 'mcai'
    if b.startswith(('Inferior temporal sulcus', 'Inferior temporal gyrus')): return 'mcai' if x > 0.056 else 'pca'
    return 'pca'                                      # occipital lobe, fusiform / parahippocampal, collateral sulci, hippocampus, isthmus


TER = ['aca', 'mcas', 'mcai', 'pca']
CB = {'sca': ('Anterior quadrangular', 'Wing of central', 'Central lobule', 'Culmen', 'Superior semilunar', 'Declive', 'Folium', 'Posterior quadrangular',
              'Lingula', 'Superior cerebellar peduncle'),
      'aica': ('Flocculus', 'Peduncle of flocculus'),
      'pica': ('Tonsil', 'Biventral', 'Gracile', 'Inferior semilunar', 'Tuber', 'Pyramis', 'Uvula', 'Nodule')}
CBL = [n for n in desc('Cerebellum.g') if O[n].type == 'MESH']
STEM = {'mid_%s': ['Midbrain.%s', 'Base of peduncle.%s'], 'pons_%s': ['Pons.%s'], 'med_%s': ['Medulla oblongata.%s', 'Olive.%s', 'Pyramid of medulla oblongata.%s']}
VENT = ['Lateral ventricle.l', 'Lateral ventricle.r', 'Third ventricle', 'Fourth ventricle', 'Aqueduct of midbrain']

names = [n for v in VES.values() for n in v] + TEL + CBL + list(DEEP.values()) + VENT
missing = [n for n in names if n not in O and not any(n + '.' + s in O for s in SIDES)]
if missing: raise SystemExit('missing in atlas: %s' % missing)

sc = bpy.data.scenes.new('Brain'); bpy.context.window.scene = sc
for n in set(n for v in VES.values() for n in v):
    o = O[n]; sc.collection.objects.link(o)
    if o.type == 'CURVE':
        d = o.data; d.bevel_depth = 0.0005; d.use_fill_caps = True; d.bevel_mode = 'ROUND'
        d.bevel_resolution = 2 if n in BIG else 0; d.resolution_u = 6 if n in BIG else 2
        o.data.materials.clear()
bpy.context.view_layer.update()


def dg(): return bpy.context.evaluated_depsgraph_get()


objs = {}


def new_obj(pid, me, smooth=True):
    ob = bpy.data.objects.new(pid, me); sc.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = smooth
    objs[pid] = ob; return ob


def mesh_of(o, keep_mods=False):
    if o.type == 'MESH' and not keep_mods:
        me = o.data.copy()
    else:
        if o.name not in sc.objects: sc.collection.objects.link(o); bpy.context.view_layer.update()
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg()))
    me.transform(o.matrix_world); return me


def join(srcs, keep_mods=False):
    bm = bmesh.new()
    for n in srcs:
        me = mesh_of(O[n], keep_mods); bm.from_mesh(me); bpy.data.meshes.remove(me)
    me = bpy.data.meshes.new('tmp'); bm.to_mesh(me); bm.free(); return me


def modify(me, mods):
    """apply modifiers [(type, {props})] to a mesh, return the new mesh"""
    tmp = bpy.data.objects.new('tmp', me); sc.collection.objects.link(tmp)
    for i, (t, props) in enumerate(mods):
        m = tmp.modifiers.new('m%d' % i, t)
        for k, val in props.items(): setattr(m, k, val)
    bpy.context.view_layer.update()
    me2 = bpy.data.meshes.new_from_object(tmp.evaluated_get(dg()))
    bpy.data.objects.remove(tmp); bpy.data.meshes.remove(me); return me2


def cut_below(me, z):
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1), clear_inner=True)
    bm.to_mesh(me); bm.free(); return me


def nverts(me): return len(me.vertices)


def shell(me, voxel, target, smooth_it=5):
    me = modify(me, [('REMESH', {'mode': 'VOXEL', 'voxel_size': voxel}), ('SMOOTH', {'iterations': smooth_it, 'factor': 0.6})])
    if nverts(me) > target: me = modify(me, [('DECIMATE', {'ratio': target / nverts(me)})])
    return me


def wverts(names_):
    P = []
    for n in names_:
        o = O[n]; mw = o.matrix_world; P += [(mw @ v.co)[:] for v in o.data.vertices]
    return np.array(P)


def label_weights(me, src_pts, src_lab, radius):
    """per-vertex weights: distance-weighted mean of the source labels within `radius` (nearest source if none)"""
    kd = kdtree.KDTree(len(src_pts))
    for i, p in enumerate(src_pts): kd.insert(p, i)
    kd.balance()
    W = np.zeros((nverts(me), src_lab.shape[1]))
    for i, v in enumerate(me.vertices):
        hits = kd.find_range(v.co, radius)
        if not hits: hits = [kd.find(v.co)]
        ws = np.array([max(1e-3, 1 - d / radius) for _, _, d in hits]); W[i] = (src_lab[[j for _, j, _ in hits]] * ws[:, None]).sum(0) / ws.sum()
    return W


def set_weights(me, W, names_):
    for k, n in enumerate(names_):
        a = me.attributes.new(n, 'FLOAT', 'POINT'); a.data.foreach_set('value', W[:, k].astype(np.float32))


# ---------------------------------------------------------------- 1) vessels
ica_end = O['Internal carotid artery.l'].matrix_world @ O['Internal carotid artery.l'].data.splines[0].bezier_points[-1].co
ZCUT = ica_end.z - 0.07
for pid, srcs in VES.items():
    me = join(srcs, keep_mods=True)
    if pid.startswith(('ica_', 'va_')): cut_below(me, ZCUT)
    new_obj(pid, me)

# ---------------------------------------------------------------- 2) brain
WN = ['_w%d' % i for i in range(10)]         # packed to _WA _WB _WC by pack_glb
for s in SIDES:
    srcs = CORTEX[s]
    pts = []; lab = []
    top = wverts(srcs)[:, 2].max()
    for n in srcs:
        o = O[n]; mw = o.matrix_world; b = n.rsplit('.', 1)[0]; lobe = LOBE_OF.get(b)
        strip = 0 if b.startswith(('Precentral gyrus', 'Paracentral gyrus')) else 1 if b.startswith('Postcentral gyrus') else -1
        for v in o.data.vertices:
            p = mw @ v.co; q = (abs(p.x), p.y, p.z)
            row = np.zeros(10); row[TER.index(territory(n, q, top))] = 1
            if lobe: row[4 + LOBES.index(lobe)] = 1
            if strip >= 0: row[8 + strip] = 1
            pts.append(p[:]); lab.append(row)
    pts = np.array(pts); lab = np.array(lab)
    me = shell(join(srcs + ['White matter of telencephalon.' + s]), 0.0016, args.hemi)
    W = label_weights(me, pts, lab, 0.006)
    W[:, 8:] = label_weights(me, pts, lab[:, 8:], 0.004)             # the strip: sharper edges
    set_weights(me, W, WN)
    new_obj('hemi_' + s, me)
    print('hemi', s, nverts(me), 'verts; territory share', np.round(W[:, :4].mean(0), 2), flush=True)

for s in SIDES:                                   # cerebellar halves (vermis split at the midline)
    sg = 1 if s == 'l' else -1
    srcs = [n for n in CBL if not n.endswith('.' + ('r' if s == 'l' else 'l'))]
    me = shell(join(srcs), 0.0018, 1800)
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(sg, 0, 0), clear_inner=True)   # keep this side
    bm.to_mesh(me); bm.free()
    pts = []; lab = []
    for n in srcs:
        b = n.rsplit('.', 1)[0]; k = next((i for i, (t, pre) in enumerate(CB.items()) if b.startswith(pre)), 2)
        P = wverts([n]); pts += list(P); lab += [np.eye(4)[k]] * len(P)
    W = label_weights(me, np.array(pts), np.array(lab), 0.005)
    set_weights(me, np.concatenate([W, np.zeros((len(W), 6))], 1), WN)
    new_obj('cbl_' + s, me)
for k, srcs in STEM.items():
    for s in SIDES:
        new_obj(k % s, modify(join([n % s for n in srcs]), [('DECIMATE', {'ratio': 0.16})]))
for pid, n in DEEP.items():
    for s in SIDES: new_obj(pid + '_' + s, modify(join([n + '.' + s]), [('DECIMATE', {'ratio': 0.35})]))
new_obj('vent', shell(join(VENT), 0.0015, 1200, 3))


# ---------------------------------------------------------------- 3) centre lines, sites
def centre(n, spline=0, steps=8):
    o = O[n]; s = o.data.splines[spline]; mw = o.matrix_world; bp = s.bezier_points; out = []
    for i in range(len(bp) - 1):
        a, b = bp[i], bp[i + 1]
        seg = interpolate_bezier(a.co, a.handle_right, b.handle_left, b.co, steps + 1)
        for k, p in enumerate(seg):
            if i and k == 0: continue
            f = k / steps; out.append(list(mw @ p) + [(a.radius + (b.radius - a.radius) * f) * 0.0005])
    return out


def arclen(line):
    s = [0.0]
    for i in range(1, len(line)): s.append(s[-1] + (Vector(line[i][:3]) - Vector(line[i - 1][:3])).length)
    return s


def cut(line, a, b):
    s = arclen(line); L = s[-1]; return [p for p, x in zip(line, s) if a * L <= x <= b * L]


def end(n, i=-1, spline=0): o = O[n]; return o.matrix_world @ o.data.splines[spline].bezier_points[i].co


V3 = lambda p: Vector(p[:3])
lines, site = {}, {}
bas = centre('Basilar artery'); site['basilar_tip'] = bas[-1][:3]
lines['basilar'] = cut(bas, 0.1, 0.95)
ac = wverts(['Anterior communicating artery']); site['acomm'] = list(ac.mean(0))
for s in SIDES:
    ica = centre('Internal carotid artery.' + s)
    lines['ica_' + s] = [p for p in ica if p[2] > ica[-1][2] - 0.012][-14:]               # terminal ICA ("carotid T")
    lines['mca_' + s] = cut(centre('Middle cerebral artery (M1-segment).' + s), 0.25, 0.95)
    lines['aca_' + s] = cut(centre('Anterior cerebral artery.' + s), 0.3, 1.0)
    lines['pca_' + s] = cut(centre('Posterior cerebral artery.' + s, 0), 0.06, 0.3)
    va = centre('Vertebral artery.' + s); lines['va_' + s] = cut(va, 0.82, 0.99)
    # aneurysm sites: ICA-Pcomm junction (the Pcomm end nearest the ICA), MCA bifurcation (end of M1)
    pc0, pc1 = end('Posterior communicating artery.' + s, 0), end('Posterior communicating artery.' + s, -1)
    ice = V3(ica[-1]); site['pcomm_' + s] = list(min((pc0, pc1), key=lambda p: (p - ice).length))
    site['mca_' + s] = list(end('Middle cerebral artery (M1-segment).' + s))
    site['ica_' + s] = list(ice)
    # haemorrhage sites
    site['putamen_' + s] = list(wverts(['Putamen.' + s]).mean(0))
    site['thalamus_' + s] = list(wverts(['Thalamus.' + s]).mean(0))
    cb = wverts([n for n in CBL if n.endswith('.' + s)]); site['cerebellum_' + s] = list(cb.mean(0) * [0.75, 1, 1] + [0, -0.004, 0.003])
    lob = wverts(['Angular gyrus.' + s, 'Supramarginal gyrus.' + s, 'Superior parietal lobule.' + s]).mean(0)
    hc = wverts(['White matter of telencephalon.' + s]).mean(0); site['lobar_' + s] = list(lob + (hc - lob) * 0.38)
    # motor strip landmarks (precentral gyrus / paracentral lobule): leg (medial), arm (upper convexity), face (low, lateral)
    pre = wverts(['Precentral gyrus.' + s]); ax = np.abs(pre[:, 0])
    para = wverts(['Paracentral gyrus and sulcus*.' + s]); site['strip_leg_' + s] = list(para[np.argmax(para[:, 2])] * [1, 1, 1] + [0, 0, -0.004])
    arm = pre[(pre[:, 2] > pre[:, 2].max() - 0.03) & (ax > 0.035)]
    site['strip_arm_' + s] = list(arm[np.argmax(np.abs(arm[:, 0]))] if len(arm) else pre[np.argmax(pre[:, 2])])
    site['strip_face_' + s] = list(pre[np.argmax(ax - 0.4 * (pre[:, 2] - pre[:, 2].min()))])
    site['broca_' + s] = list(wverts(['Triangular part of inferior frontal gyrus.' + s, 'Opercular part of inferior frontal gyrus.' + s]).mean(0))
    site['wernicke_' + s] = list(wverts(['Superior temporal gyrus (Lateral part).' + s, 'Temporal plane.' + s]).mean(0) * [1, 1, 1] + [0, 0.012, 0])
    site['visual_' + s] = list(wverts(['Calcarine sulcus.' + s, 'Cuneus.' + s, 'Lingual gyrus.' + s]).mean(0))
site['pons'] = list(wverts(['Pons.l', 'Pons.r']).mean(0))
site['willis'] = list(np.mean([site['acomm'], site['basilar_tip'], site['pcomm_l'], site['pcomm_r']], axis=0))

# ---------------------------------------------------------------- 4) SAH blood cast: metaballs along the circle of Willis
mb = bpy.data.metaballs.new('sah'); mb.resolution = 0.0016; mb.threshold = 0.6
mbo = bpy.data.objects.new('sah_mb', mb); sc.collection.objects.link(mbo)
def balls(line, r, every=0.002):
    last = None
    for p in line:
        if last is not None and (V3(p) - last).length < every: continue
        e = mb.elements.new(); e.co = p[:3]; e.radius = r; last = V3(p)
cis = [centre('Basilar artery')[-6:]]
for s in SIDES:
    cis += [centre('Internal carotid artery.' + s)[-6:], centre('Anterior cerebral artery.' + s)[:12], centre('Middle cerebral artery (M1-segment).' + s),
            centre(M2[s], 0), centre(M2[s], 1), centre('Posterior communicating artery.' + s), centre('Posterior cerebral artery.' + s, 0)[:14],
            centre('Superior cerebellar artery.' + s, 0)[:10]]
for ln in cis: balls(ln, 0.0088)
for ln in [centre('Anterior cerebral artery.' + s)[:30] for s in SIDES]: balls(ln, 0.006)       # interhemispheric fissure
for p in (site['acomm'], site['basilar_tip'], site['willis'], site['pons']):
    e = mb.elements.new(); e.co = p; e.radius = 0.011
bpy.context.view_layer.update()
me = bpy.data.meshes.new_from_object(mbo.evaluated_get(dg())); bpy.data.objects.remove(mbo)
me = modify(me, [('SMOOTH', {'iterations': 4, 'factor': 0.5})])
if nverts(me) > 1400: me = modify(me, [('DECIMATE', {'ratio': 1400 / nverts(me)})])
new_obj('sah', me)

for k, o in objs.items(): print('PART %-16s %6d verts' % (k, nverts(o.data)), flush=True)
print('TOTAL verts', sum(nverts(o.data) for o in objs.values()))

allv = np.concatenate([np.array([v.co[:] for v in objs[k].data.vertices]) for k in objs if k.startswith(('hemi', 'cbl', 'med'))])
mn, mx = allv.min(axis=0), allv.max(axis=0); C = (mn + mx) / 2
R = lambda a: [round(float(x), 5) for x in a]
out = {
    'frame': 'Blender Z-up metres: x patient-left, -y anterior, +z cranial; glTF = (x, z, -y)',
    'center': R(C), 'size': R(mx - mn), 'zcut': round(ZCUT, 5),
    'site': {k: R(v) for k, v in site.items()},
    'lines': {k: [R(p) for p in v] for k, v in lines.items()},     # [x, y, z, radius]
}
os.makedirs(args.out, exist_ok=True)
json.dump(out, open(os.path.join(args.out, 'brain-points.json'), 'w'), separators=(',', ':'))

# ---------------------------------------------------------------- 5) export
keep = set(objs.values())
for sce in list(bpy.data.scenes):
    if sce != sc: bpy.data.scenes.remove(sce)
for o in list(sc.collection.objects):
    if o not in keep: sc.collection.objects.unlink(o)
for nm, o in objs.items(): o.name = nm; o.data.name = nm
if args.blend: bpy.ops.wm.save_as_mainfile(filepath=args.blend)
glb = os.path.join(args.out, 'brain.glb')
bpy.ops.export_scene.gltf(filepath=glb, use_selection=False, use_active_scene=True, export_apply=True, export_attributes=True,
                          export_materials='NONE', export_extras=False, export_yup=True, export_texcoords=False)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'heart3d'))
import pack_glb
pack_glb.pack(glb, weights=WN, packed=['_WA', '_WB', '_WC'])
print('WROTE', glb, os.path.getsize(glb), 'bytes')
