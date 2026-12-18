"""Build assets/3d/heart.glb + assets/3d/heart-points.json from the Z-Anatomy atlas.

Run with the `bpy` Python module (pip install bpy; tested with bpy 5.3.1, Python 3.13):

    python tools/heart3d/build_heart.py --atlas /path/to/Startup.blend --out assets/3d

See tools/heart3d/README.md. The atlas itself is NOT part of this repository.

What it does
  1. opens the atlas and keeps only the heart structures listed below (chambers, great vessels,
     coronary arteries, cardiac veins); curves keep their own per-point radius (bevel 0.5 mm x radius,
     coronaries / veins x 1.35) and are meshed coarsely (bevel_resolution 1, resolution_u 4);
  2. adds per-vertex weights (0..1) on 'Left ventricle' and 'Right ventricle' that the lesson paints:
       _lad _lcx _rca           soft artery territories (nearest artery, TAU 3.5 mm, reach fade 20-32 mm)
       _inf _rv _ant _sept _lat _post   ECG wall regions (see regions() below)
  3. exports a binary glTF (no materials: the page sets them by mesh name) and a JSON file with
     anchor points (Blender Z-up metres: x = patient left, -y = anterior, +z = cranial).
"""
import sys, math, json, argparse
import bpy
from mathutils import Vector
from mathutils.kdtree import KDTree

ap = argparse.ArgumentParser()
ap.add_argument('--atlas', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--blend', help='optional: also save the prepared scene as a .blend (for checking)')
args = ap.parse_args([a for a in sys.argv[1:] if a != '--'])

bpy.ops.wm.open_mainfile(filepath=args.atlas)

MUSCLE = ['Left ventricle', 'Right ventricle', 'Left atrium', 'Right atrium']
GREAT_A = ['Ascending aorta', 'Aortic arch', 'Thoracic aorta', 'Brachiocephalic trunk', 'Left common carotid artery', 'Left subclavian artery']
GREAT_V = ['Superior vena cava', 'Inferior vena cava (thoracic part)', 'Left superior pulmonary vein', 'Left inferior pulmonary vein',
           'Right superior pulmonary vein', 'Right inferior pulmonary vein']
PULM = ['Pulmonary trunk', 'Bifurcation of pulmonary trunk', 'Left pulmonary artery', 'Right pulmonary artery']
COR = ['Left coronary artery', 'Anterior interventricular artery', 'Circumflex artery of heart', 'Right coronary artery',
       'Right inferolateral branch of right coronary artery', 'Septal branches of anterior interventricular artery']
CV = ['Great cardiac vein', 'Middle cardiac vein', 'Coronary sinus']
KEEP = [n for n in MUSCLE + GREAT_A + GREAT_V + PULM + COR + CV if n in bpy.data.objects]
missing = set(MUSCLE + GREAT_A + GREAT_V + PULM + COR + CV) - set(KEEP)
if missing: print('WARNING missing in atlas:', sorted(missing))

sc = bpy.data.scenes.new('Heart'); bpy.context.window.scene = sc
objs = {}
for n in KEEP:
    o = bpy.data.objects[n]; sc.collection.objects.link(o); objs[n] = o
    o.hide_render = False; o.hide_viewport = False
    if o.type == 'CURVE':
        o.data.bevel_depth = 0.0005 * (1.35 if (n in COR or n in CV) else 1.0)
        o.data.bevel_resolution = 1; o.data.resolution_u = 4; o.data.use_fill_caps = True
    if o.type == 'MESH':
        for p in o.data.polygons: p.use_smooth = True
        for m in [m for m in o.modifiers if m.type == 'SUBSURF']: o.modifiers.remove(m)
    o.data.materials.clear()

dg = bpy.context.evaluated_depsgraph_get()
def pts(name):
    o = (objs.get(name) or bpy.data.objects[name]).evaluated_get(dg); me = o.to_mesh(); r = [o.matrix_world @ v.co for v in me.vertices]; o.to_mesh_clear(); return r
def base_pts(name):
    o = objs.get(name) or bpy.data.objects[name]; mw = o.matrix_world; return [mw @ v.co for v in o.data.vertices]
def kd_of(P):
    kd = KDTree(len(P))
    for i, p in enumerate(P): kd.insert(p, i)
    kd.balance(); return kd
def cen(P): return sum(P, Vector()) / len(P)
def sstep(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t)

# ---------------------------------------------------------------- 1) artery territories (unchanged from the preview)
TER = {'lad': ['Anterior interventricular artery', 'Septal branches of anterior interventricular artery'],
       'lcx': ['Circumflex artery of heart'],
       'rca': ['Right coronary artery', 'Right inferolateral branch of right coronary artery']}
trees = {t: kd_of([p for n in ns for p in pts(n)]) for t, ns in TER.items()}
TAU = 0.0035
for n in ['Left ventricle', 'Right ventricle']:
    me = objs[n].data; mw = objs[n].matrix_world
    att = {t: me.attributes.new('_' + t, 'FLOAT', 'POINT') for t in TER}
    for v in me.vertices:
        p = mw @ v.co; d = {t: trees[t].find(p)[2] for t in TER}; dm = min(d.values())
        ex = {t: math.exp(-(d[t] - dm) / TAU) for t in TER}; s = sum(ex.values())
        reach = max(0.0, min(1.0, (0.032 - dm) / 0.012))
        for t in TER: att[t].data[v.index].value = ex[t] / s * reach

# ---------------------------------------------------------------- 2) ECG wall regions
# LV frame: long axis a = LV centroid -> apex. Angle theta around a (0 = anterior, i.e. -y projected).
# The two interventricular grooves are found from the anatomy: anterior groove = mean angle of the LAD,
# inferior groove = the atlas' 'Inferior interventricular sulcus' landmark. The LV free wall between them
# (inferior -> inferolateral -> anterolateral -> anterior, as in the AHA 17-segment model) is split into
# 4 equal sectors with soft (smoothstep) edges; height along the axis shapes base / apex.
LV = base_pts('Left ventricle'); RV = base_pts('Right ventricle')
LVe = pts('Left ventricle'); RVe = pts('Right ventricle')
cl = cen(LVe); cr = cen(RVe)
APEX_DIR = Vector((0.45, -0.45, -0.77)).normalized()
apex = max(LVe, key=lambda p: p.dot(APEX_DIR))
a = (apex - cl).normalized()
def proj(v): v = Vector(v); v = v - v.dot(a) * a; return v.normalized()
e0 = proj((0, -1, 0)); e90 = a.cross(e0)
def ang(v): v = proj(v); return math.degrees(math.atan2(v.dot(e90), v.dot(e0))) % 360
def adiff(x, y): d = (x - y) % 360; return min(d, 360 - d)
HN = max((p - cl).dot(a) for p in LVe)
def hn(p): return (p - cl).dot(a) / HN            # -1 base .. +1 apex
lad = pts('Anterior interventricular artery')
lad_mid = [p for p in lad if -0.2 < hn(p) < 0.8] or lad
sx = sum(math.cos(math.radians(ang(p - cl))) for p in lad_mid); sy = sum(math.sin(math.radians(ang(p - cl))) for p in lad_mid)
G_A = math.degrees(math.atan2(sy, sx)) % 360
ii = base_pts('Inferior interventricular sulcus.j') if 'Inferior interventricular sulcus.j' in bpy.data.objects else None
if ii: G_I = ang(ii[0] - cl)
else: G_I = (G_A + 140) % 360
SEP_C = (G_A + ((G_I - G_A) % 360) / 2) % 360          # septum centre (between the grooves, through the RV side)
span = (G_A - G_I) % 360                                # free wall: G_I -> G_A
def fw(k): return (G_I + span * (2 * k + 1) / 8) % 360  # k = 0 inferior, 1 inferolateral, 2 anterolateral, 3 anterior
CEN = {'inf': fw(0), 'post': fw(1), 'lat': fw(2), 'ant': fw(3)}
HW = span / 8 * 1.55                                    # sector half-width with overlap
print('grooves: anterior %.0f, inferior %.0f, septum %.0f; sectors %s' % (G_A, G_I, SEP_C, {k: round(v) for k, v in CEN.items()}))

def sector(t, c, hw): return sstep(hw, hw * 0.45, adiff(t, c))
sept_half = ((G_I - G_A) % 360) / 2
lv_kd = kd_of(LVe); rv_kd = kd_of(RVe); lad_kd = kd_of(lad)
lad_top_z = max(p.z for p in lad)                      # cranial end of the LAD (RVOT starts above it)
HC = (cl + cr) / 2
def outward(p, nrm): return sstep(-0.05, 0.25, nrm.dot((p - HC).normalized()))   # epicardial (faces away from the heart centre)
def sept_band(p):
    h = hn(p)
    return sstep(0.009, 0.004, lad_kd.find(p)[2]) * (1 - sstep(0.35, 0.6, h))

def regions_lv(p, nrm):
    t = ang(p - cl); h = hn(p)
    apexcap = sstep(0.5, 0.85, h)
    r = {}
    r['ant'] = max(sector(t, CEN['ant'], HW) * (1 - 0.15 * apexcap), apexcap)            # LAD: anterior wall + apex
    r['lat'] = sector(t, CEN['lat'], HW) * (1 - 0.75 * apexcap) * (1 - 0.3 * sstep(-0.75, -1.0, h))
    r['post'] = sector(t, CEN['post'], HW * 1.1) * (1 - sstep(0.15, 0.7, h))               # posterobasal (inferolateral base/mid)
    inf_wall = sector(t, CEN['inf'], HW) * (1 - 0.7 * apexcap)
    in_sept = adiff(t, SEP_C) < sept_half + 8
    # septum: what can be seen of it from outside = an epicardial band about 8 mm either side of the anterior
    # interventricular groove (LAD), from the base to about two-thirds of the way to the apex. The septal surface
    # itself (touching the RV) is hidden, so it is left at 0.
    d_ant = adiff(t, G_A); d_inf = adiff(t, G_I)
    r['sept'] = sept_band(p) * outward(p, nrm) * sstep(0.0015, 0.0045, rv_kd.find(p)[2])
    # inferior septum (PDA): the part of the septal arc next to the inferior groove + a band outside it
    r['inf'] = max(inf_wall, sstep(40, 10, d_inf) * (1 - 0.7 * apexcap))
    r['rv'] = 0.0
    return r

def regions_rv(p, nrm):
    t = ang(p - cl); h = hn(p)
    d_lv = lv_kd.find(p)[2]
    d_ant = adiff(t, G_A); d_inf = adiff(t, G_I)
    gA = sstep(0.014, 0.005, lad_kd.find(p)[2]) * (1 - 0.5 * sstep(0.5, 0.85, h))   # RV edge of the anterior groove (along the LAD)
    gI = sstep(0.012, 0.004, d_lv) * sstep(45, 15, d_inf)                            # RV edge of the inferior groove
    r = {k: 0.0 for k in ('ant', 'lat', 'post')}
    r['rv'] = 1.0 - 0.55 * max(gA, gI) * sstep(-0.6, -0.2, h)   # RV free wall; softer on the septal grooves
    # septal band, RV side of the anterior groove; the RV outflow tract (base, cranial) is not painted
    r['sept'] = sept_band(p) * outward(p, nrm) * sstep(-0.8, -0.5, h) * (1 - sstep(0.004, 0.012, p.z - lad_top_z))
    r['inf'] = gI * 0.85
    return r

REG = ['inf', 'rv', 'ant', 'sept', 'lat', 'post']
for n, fn in (('Left ventricle', regions_lv), ('Right ventricle', regions_rv)):
    me = objs[n].data; mw = objs[n].matrix_world
    att = {k: me.attributes.new('_' + k, 'FLOAT', 'POINT') for k in REG}
    for v in me.vertices:
        r = fn(mw @ v.co, (mw.to_3x3() @ v.normal).normalized())
        for k in REG: att[k].data[v.index].value = max(0.0, min(1.0, r[k]))

# ---------------------------------------------------------------- 3) anchor points
heart_pts = [objs[n].matrix_world @ Vector(c) for n in MUSCLE + ['Pulmonary trunk'] for c in objs[n].bound_box]
mn = Vector((min(p.x for p in heart_pts), min(p.y for p in heart_pts), min(p.z for p in heart_pts)))
mx = Vector((max(p.x for p in heart_pts), max(p.y for p in heart_pts), max(p.z for p in heart_pts)))
C = (mn + mx) / 2
def far(name, d):
    d = Vector(d).normalized(); return max(pts(name), key=lambda p: p.dot(d))
def surf(name, p, push=0.0):
    """closest evaluated surface point of `name` to p, pushed outward (away from the heart centre) by `push` m"""
    P = pts(name); q = min(P, key=lambda v: (v - p).length)
    return q + (q - C).normalized() * push
def along(P, start, dist):
    return min(P, key=lambda v: abs((v - start).length - dist))
lca = pts('Left coronary artery'); lcae = cen(lca)
lcx = pts('Circumflex artery of heart'); rca = pts('Right coronary artery'); rib = pts('Right inferolateral branch of right coronary artery')
aorta = pts('Ascending aorta')[::7]
rca0 = min(rca, key=lambda v: min((v - q).length for q in aorta))
crux_lm = base_pts('Inferior interventricular sulcus.j')[0] if ii else far('Left ventricle', (0, 0.4, -1))
crux = min(rca + rib, key=lambda v: (v - crux_lm).length)
lv_wall = lambda k, h: min(LVe, key=lambda p: adiff(ang(p - cl), CEN[k]) * 0.002 + abs(hn(p) - h) * 0.02 - (p - cl).length * 0.5)
def lv_at(t0, h): return min(LVe, key=lambda p: adiff(ang(p - cl), t0) * 0.002 + abs(hn(p) - h) * 0.02 - (p - cl).length * 0.5)
def lad_at(f):
    hs = [hn(p) for p in lad]; lo, hi = min(hs), max(hs); return min(lad, key=lambda p: abs(hn(p) - (lo + f * (hi - lo))))
pap = cen(pts('Inferior papillary muscle of left ventricle')) if 'Inferior papillary muscle of left ventricle' in bpy.data.objects else lv_wall('inf', 0.1)
P = {
    'center': C,
    # culprit (clot) points along the arteries
    'lm': lcae, 'ladp': along(lad, lcae, 0.010), 'lad': along(lad, lcae, 0.020),
    'lcx': along(lcx, lcae, 0.022), 'lcxd': along(lcx, lcae, 0.055),
    'rca': along(rca, rca0, 0.020), 'rcam': along(rca, rca0, 0.045), 'rcad': crux,
    # pins (complications)
    'apex': apex, 'septum': min(lad, key=lambda v: abs(hn(v) - 0.25)), 'antwall': lv_wall('ant', 0.2),
    'freewall': lv_wall('lat', 0.05), 'lvmid': lv_wall('lat', 0.5), 'infwall': lv_wall('inf', 0.15),
    'papillary': min([p for p in LVe if adiff(ang(p - cl), CEN['inf']) < 50 or adiff(ang(p - cl), CEN['post']) < 30], key=lambda v: (v - pap).length),
    'crux': crux,
    # visible landmarks added after review: mid LAD (stent pin), RCA at the acute margin (inferior clot),
    # mid LCx past the LA appendage (lateral clot), posteromedial papillary muscle region (diaphragmatic LV
    # about 10 mm lateral to the inferior groove, mid-ventricle; single PDA supply)
    'ladmid': lad_at(0.4), 'rcai': max(rca, key=lambda v: v.dot(Vector((-0.45, -0.15, -0.88)).normalized())),
    'lcxm': along(lcx, lcae, 0.036), 'papillarypm': lv_at((G_I + 22) % 360, 0.1),
    'pericard': far('Right ventricle', (-0.1, -1, 0.1)) + Vector((0, -0.004, 0)),
    'pericardl': far('Left ventricle', (1, 0.1, 0.25)) + Vector((0.004, 0, 0)),
    'pericardr': far('Right atrium', (-1, -0.35, 0)) + Vector((-0.004, 0, 0)),
}
# AV node: in the interatrial septum just above the crux (Koch triangle) -> use the right atrium surface nearest the crux
ra = pts('Right atrium'); P['avnode'] = min(ra, key=lambda v: (v - (crux + Vector((0, 0, 0.012)))).length)
# view directions per region (weighted mean of outward direction of the vertices that carry the region)
views = {}
for k in REG:
    acc = Vector(); wsum = 0
    for n in ('Left ventricle', 'Right ventricle'):
        me = objs[n].data; mw = objs[n].matrix_world; at = me.attributes['_' + k]
        for v in me.vertices:
            w = at.data[v.index].value
            if w > 0.4:
                q = mw @ v.co; nrm = (mw.to_3x3() @ v.normal).normalized()
                if (q - C).dot(nrm) > 0: acc += (q - C) * w; wsum += w
    views[k] = list((acc / max(wsum, 1e-9)).normalized())
out = {'frame': 'Blender Z-up metres: x patient-left, -y anterior, +z cranial; glTF = (x, z, -y)',
       'grooves': {'anterior': G_A, 'inferior': G_I, 'septum': SEP_C, 'sectors': CEN},
       'views': views}
out.update({k: [round(c, 5) for c in v] for k, v in P.items()})
import os
os.makedirs(args.out, exist_ok=True)
json.dump(out, open(os.path.join(args.out, 'heart-points.json'), 'w'), indent=1)
print('POINTS', json.dumps(out))

# ---------------------------------------------------------------- 4) export
for o in list(bpy.data.objects):
    if o.name not in objs: bpy.data.objects.remove(o)
for o in sc.collection.objects:
    mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
if args.blend: bpy.ops.wm.save_as_mainfile(filepath=args.blend)
bpy.ops.export_scene.gltf(filepath=os.path.join(args.out, 'heart.glb'), use_selection=False, use_active_scene=True,
                          export_apply=True, export_attributes=True, export_materials='NONE', export_extras=False, export_yup=True,
                          export_texcoords=False)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pack_glb
pack_glb.pack(os.path.join(args.out, 'heart.glb'))
print('WROTE', os.path.join(args.out, 'heart.glb'), os.path.getsize(os.path.join(args.out, 'heart.glb')), 'bytes')
