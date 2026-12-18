"""Build assets/3d/aorta.glb + assets/3d/aorta-points.json from the Z-Anatomy atlas.

Run with the `bpy` Python module (pip install bpy; tested with bpy 5.3.1, Python 3.13):

    python -I tools/aorta3d/build_aorta.py --atlas /path/to/Startup.blend --out assets/3d

See tools/aorta3d/README.md. The atlas itself is NOT part of this repository.

What it does
  1. keeps the aorta (ascending, arch, thoracic, abdominal), the arch branches (brachiocephalic trunk, left common
     carotid, left subclavian; the distal parts trimmed), the visceral branches (coeliac trunk, SMA main trunk,
     renal arteries, IMA), the common iliac arteries (+ the start of the external iliacs) and, for orientation only,
     a decimated heart (4 chambers), the diaphragm and both kidneys;
  2. converts the vessel curves to meshes (curves keep their own per-point radius; bevel 0.5 mm x radius) and gives
     every vessel vertex two values, packed into one normalized-byte VEC4 attribute `_SA` by pack_glb.py:
       _seg   segment index / 255   (SEGS below: the lesson's segment ids root asc arch desc supra infra iliac, then
              the branch ids bct lcca lsa coeliac sma renal ima: the page names a branch but never lights it)
       _bump  0..1 fusiform aneurysm profile inside its segment (aorta only; 0 on branches and segment ends)
     The aortic segments follow branch landmarks, not the atlas curve names: ascending ends at the brachiocephalic
     origin, the arch ends 12 mm past the left subclavian origin (the A/B landmark), the renal-level segment ends a
     12 mm neck below the lowest renal ostium (where the renal artery leaves the aortic wall).
  3. writes aorta-points.json (Blender Z-up metres: x = patient left, -y = anterior, +z = cranial): the aortic
     centre line (points with radius, segment and an "outer wall" direction for the false lumen), segment centres,
     entry-tear points and bleed anchors;
  4. exports a binary glTF without materials (heart3d.js / aorta3d.js colour by mesh name) and packs it.
"""
import sys, os, math, json, argparse
import bpy
from mathutils import Vector
from mathutils.geometry import interpolate_bezier
from mathutils.kdtree import KDTree

ap = argparse.ArgumentParser()
ap.add_argument('--atlas', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--blend', help='optional: also save the prepared scene as a .blend (for checking)')
args = ap.parse_args([a for a in sys.argv[1:] if a != '--'])

bpy.ops.wm.open_mainfile(filepath=args.atlas)

SEGS = ['root', 'asc', 'arch', 'desc', 'supra', 'infra', 'iliac',              # lesson segments (lit by the page)
        'bct', 'lcca', 'lsa', 'coeliac', 'sma', 'renal', 'ima']               # branches (named, never lit)
CHAIN = ['Ascending aorta', 'Aortic arch', 'Thoracic aorta', 'Abdominal aorta']        # root -> bifurcation
# branch -> (segment, keep fraction of its length (bevel end mapping), export name)
BRANCH = {
    'Brachiocephalic trunk': ('bct', 1.0, 'Brachiocephalic trunk'),
    'Left common carotid artery': ('lcca', 0.45, 'Left common carotid artery'),
    'Left subclavian artery': ('lsa', 0.55, 'Left subclavian artery'),
    'Coeliac trunk': ('coeliac', 1.0, 'Coeliac trunk'),
    'Superior mesenteric artery': ('sma', 0.35, 'Superior mesenteric artery'),    # main trunk only (spline 0)
    'Left renal artery': ('renal', 1.0, 'Left renal artery'),
    'Right renal artery': ('renal', 1.0, 'Right renal artery'),
    'Inferior mesenteric artery': ('ima', 0.5, 'Inferior mesenteric artery'),
    'Common iliac artery.l': ('iliac', 1.0, 'Left common iliac artery'),
    'Common iliac artery.r': ('iliac', 1.0, 'Right common iliac artery'),
    'External iliac artery.l': ('iliac', 0.45, 'Left external iliac artery'),
    'External iliac artery.r': ('iliac', 0.45, 'Right external iliac artery'),
}
CONTEXT = {   # orientation only: decimated (ratio), drawn translucent by the page
    'Left ventricle': 0.3, 'Right ventricle': 0.3, 'Left atrium': 0.3, 'Right atrium': 0.3,
    'Diaphragm': 0.10, 'Kidney.l': 0.25, 'Kidney.r': 0.25,
}
RENAME = {'Kidney.l': 'Left kidney', 'Kidney.r': 'Right kidney'}
ROOT_FRAC = 0.32                  # first 32 % of the ascending aorta = aortic root (sinuses)
ARCH_PAST_LSA = 0.012             # the arch ends 12 mm past the left subclavian origin (isthmus = proximal descending)
TEAR_PAST_LSA = 0.016             # type B entry tear: 16 mm distal to the left subclavian origin
NECK_BELOW_RENAL = 0.012          # infrarenal neck: the renal-level segment ends 12 mm below the lowest renal ostium

missing = [n for n in CHAIN + list(BRANCH) + list(CONTEXT) if n not in bpy.data.objects]
if missing: raise SystemExit('missing in atlas: %s' % missing)

sc = bpy.data.scenes.new('Aorta'); bpy.context.window.scene = sc
src = {}
for n in CHAIN + list(BRANCH) + list(CONTEXT):
    o = bpy.data.objects[n]; sc.collection.objects.link(o); src[n] = o
    o.hide_render = False; o.hide_viewport = False
    if o.type == 'CURVE':
        d = o.data
        d.bevel_depth = 0.0005; d.use_fill_caps = True
        if n in CHAIN: d.bevel_resolution = 6; d.resolution_u = 16       # smooth silhouette (it bulges)
        else: d.bevel_resolution = 2; d.resolution_u = 8
        if n == 'Superior mesenteric artery':
            for s in list(d.splines)[1:]: d.splines.remove(s)
        if n in BRANCH and BRANCH[n][1] < 1: d.bevel_factor_mapping_end = 'SPLINE'; d.bevel_factor_end = BRANCH[n][1]
    if o.type == 'MESH':
        for m in list(o.modifiers): o.modifiers.remove(m)
        for p in o.data.polygons: p.use_smooth = True
        dm = o.modifiers.new('dec', 'DECIMATE'); dm.ratio = CONTEXT[n]
    o.data.materials.clear()
    o.data.name = '_src ' + o.data.name           # free the name for the exported mesh
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()

# ---------------------------------------------------------------- 1) centre line of the aorta (root -> bifurcation)
def centre(o, steps=24):
    """sampled centre line of a 1-spline bezier curve: [(point, radius_m)]"""
    s = o.data.splines[0]; mw = o.matrix_world; bp = s.bezier_points; out = []
    for i in range(len(bp) - 1):
        a, b = bp[i], bp[i + 1]
        seg = interpolate_bezier(a.co, a.handle_right, b.handle_left, b.co, steps + 1)
        for k, p in enumerate(seg):
            if i and k == 0: continue
            f = k / steps; r = (a.radius + (b.radius - a.radius) * f) * o.data.bevel_depth
            out.append((mw @ p, r))
    return out
line = []          # [point, radius, curve name, arclength]
s_acc = 0.0
for n in CHAIN:
    c = centre(src[n])
    for i, (p, r) in enumerate(c):
        if line and i == 0: continue
        if line: s_acc += (p - line[-1][0]).length
        line.append([p, r, n, s_acc])
LEN = {n: (min(q[3] for q in line if q[2] == n), max(q[3] for q in line if q[2] == n)) for n in CHAIN}
def near_line(p):
    i = min(range(len(line)), key=lambda j: (line[j][0] - p).length); return i
def origin(n):
    """arclength along the aortic centre line where branch n arises (its end nearest the aorta)"""
    c = centre(src[n]); a, b = c[0][0], c[-1][0]
    ia, ib = near_line(a), near_line(b)
    return line[ia][3] if (line[ia][0] - a).length <= (line[ib][0] - b).length else line[ib][3]
def ostium_z(n):
    """z where the renal artery's centre line leaves the aortic wall (first point outside the aortic radius)"""
    c = centre(src[n], 48)
    if (c[-1][0] - line[near_line(c[-1][0])][0]).length < (c[0][0] - line[near_line(c[0][0])][0]).length: c = c[::-1]
    for p, r in c:
        q = line[near_line(p)]
        if (p - q[0]).length > q[1]: return p.z - r          # lower edge of the renal artery at the wall
    return c[-1][0].z
s_bct = origin('Brachiocephalic trunk'); s_lsa = origin('Left subclavian artery')
z_ren = min(ostium_z(n) for n in ('Left renal artery', 'Right renal artery')) - NECK_BELOW_RENAL
s_asc = LEN['Ascending aorta']
s_root_end = s_asc[0] + ROOT_FRAC * (s_asc[1] - s_asc[0])
s_arch_end = s_lsa + ARCH_PAST_LSA
s_supra_end = min(q[3] for q in line if q[2] == 'Abdominal aorta' and q[0].z < z_ren)
print('landmarks (mm): root end %.0f, BCT %.0f, LCCA %.0f, LSA %.0f, arch end %.0f, supra end %.0f, bifurcation %.0f' % tuple(
    1000 * x for x in (s_root_end, s_bct, origin('Left common carotid artery'), s_lsa, s_arch_end, s_supra_end, line[-1][3])))

def seg_of(s, curve):
    if s < s_root_end: return 'root'
    if s < s_bct: return 'asc'
    if s < s_arch_end: return 'arch'
    if curve != 'Abdominal aorta': return 'desc'
    return 'supra' if s < s_supra_end else 'infra'
SPAN = {}
for q in line:
    k = seg_of(q[3], q[2]); lo, hi = SPAN.get(k, (1e9, -1e9)); SPAN[k] = (min(lo, q[3]), max(hi, q[3]))
def bump(s, k):
    lo, hi = SPAN[k]; t = (s - lo) / max(hi - lo, 1e-9)
    return max(0.0, math.sin(math.pi * max(0.0, min(1.0, t)))) ** 2

# outer-wall direction (where the page draws the false lumen): away from the centre of the arch for the thoracic
# aorta (right-anterior on the ascending, cranial on the arch, posterior-left on the descending), turning to the
# patient's left on the abdominal aorta; always perpendicular to the centre line, smoothed.
arch_pts = [q[0] for q in line if q[2] == 'Aortic arch']
arch_c = (arch_pts[0] + arch_pts[-1]) / 2 + Vector((0, 0, -0.02))
dirs = []
for i, q in enumerate(line):
    p = q[0]; tg = (line[min(i + 1, len(line) - 1)][0] - line[max(i - 1, 0)][0]).normalized()
    out = (p - arch_c).normalized()
    w = max(0.0, min(1.0, (arch_c.z - 0.05 - p.z) / 0.06))  # 0 high in the chest -> 1 from mid-descending down
    ref = out.lerp(Vector((1, 0.35, 0)).normalized(), w)
    d = ref - ref.dot(tg) * tg
    dirs.append(d.normalized() if d.length > 1e-6 else Vector((1, 0, 0)))
for _ in range(6):    # smooth
    dirs = [((dirs[max(i - 1, 0)] + dirs[i] * 2 + dirs[min(i + 1, len(dirs) - 1)])).normalized() for i in range(len(dirs))]

# ---------------------------------------------------------------- 2) curves -> meshes with per-vertex segment + bump
objs = {}
def to_mesh_obj(o, name):
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.name = name
    ob = bpy.data.objects.new(name, me); ob.matrix_world = o.matrix_world.copy(); sc.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = True
    return ob
chain_kd = {}
for n in CHAIN:    # each curve's vertices look up the centre line of that curve only (+ its neighbours' ends)
    pts_n = [(i, q) for i, q in enumerate(line) if q[2] == n]
    kd = KDTree(len(pts_n))
    for j, (i, q) in enumerate(pts_n): kd.insert(q[0], i)
    kd.balance(); chain_kd[n] = kd
for n in CHAIN + list(BRANCH):
    nm = BRANCH[n][2] if n in BRANCH else n
    ob = to_mesh_obj(src[n], nm); objs[nm] = ob
    me = ob.data; mw = ob.matrix_world
    a_seg = me.attributes.new('_seg', 'FLOAT', 'POINT'); a_b = me.attributes.new('_bump', 'FLOAT', 'POINT')
    for v in me.vertices:
        if n in CHAIN:
            _, i, _ = chain_kd[n].find(mw @ v.co); q = line[i]; k = seg_of(q[3], n); b = bump(q[3], k)
        else:
            k = BRANCH[n][0]; b = 0.0
        a_seg.data[v.index].value = SEGS.index(k) / 255.0
        a_b.data[v.index].value = b
for n in CONTEXT:
    nm = RENAME.get(n, n); ob = to_mesh_obj(src[n], nm); objs[nm] = ob

# ---------------------------------------------------------------- 3) anchor points
def at_s(s): return min(range(len(line)), key=lambda j: abs(line[j][3] - s))
def at(k, f):
    lo, hi = SPAN[k]; return at_s(lo + f * (hi - lo))
def P(i, push=0.0): return line[i][0] + dirs[i] * line[i][1] * push
heart = [objs[n].matrix_world @ Vector(c) for n in ('Left ventricle', 'Right ventricle', 'Left atrium', 'Right atrium') for c in objs[n].bound_box]
hmn = Vector((min(p.x for p in heart), min(p.y for p in heart), min(p.z for p in heart)))
hmx = Vector((max(p.x for p in heart), max(p.y for p in heart), max(p.z for p in heart)))
vessels = [objs[(BRANCH[n][2] if n in BRANCH else n)] for n in CHAIN + list(BRANCH)]
vb = [o.matrix_world @ Vector(c) for o in vessels for c in o.bound_box] + [hmn, hmx]
mn = Vector((min(p.x for p in vb), min(p.y for p in vb), min(p.z for p in vb)))
mx = Vector((max(p.x for p in vb), max(p.y for p in vb), max(p.z for p in vb)))
C = (mn + mx) / 2
i_inf = at('infra', 0.5); i_desc = at('desc', 0.62)
seg_c = {k: list(line[at(k, 0.5)][0]) for k in SPAN}
il = [objs['Left common iliac artery'].matrix_world @ v.co for v in objs['Left common iliac artery'].data.vertices]
seg_c['iliac'] = list(sum(il, Vector()) / len(il) * 0.5 + line[-1][0] * 0.5)
out = {
    'frame': 'Blender Z-up metres: x patient-left, -y anterior, +z cranial; glTF = (x, z, -y)',
    'segs': SEGS, 'center': list(C), 'size': list(mx - mn),
    # centre line: [x, y, z, radius, segment index, outer-wall direction x, y, z]
    'line': [[round(c, 5) for c in q[0]] + [round(q[1], 5), SEGS.index(seg_of(q[3], q[2]))] + [round(c, 4) for c in dirs[i]] for i, q in enumerate(line)],
    'seg': {k: [round(c, 5) for c in v] for k, v in seg_c.items()},
    # entry tears (on the outer wall, where the false lumen starts)
    'tear_asc': list(P(at('asc', 0.45), 1.0)), 'tear_desc': list(P(at_s(s_lsa + TEAR_PAST_LSA), 1.0)),
    'tear_arch': list(P(at('arch', 0.5), 1.0)), 'tear_infra': list(P(at('infra', 0.3), 1.0)),
    # bleeds: left retroperitoneum next to the infrarenal aorta, pericardial sac (ellipsoid around the heart),
    # left pleural space (posterior-lateral to the descending aorta, low in the chest)
    'bleed_abd': list(line[i_inf][0] + Vector((0.034, 0.012, -0.004))),
    'bleed_chest': list(line[i_desc][0] + Vector((0.055, 0.012, -0.01))),
    'heart_c': list((hmn + hmx) / 2), 'heart_size': list(hmx - hmn),
}
out = {k: ([round(c, 5) for c in v] if isinstance(v, list) and len(v) == 3 and all(isinstance(c, float) for c in v) else v) for k, v in out.items()}
os.makedirs(args.out, exist_ok=True)
json.dump(out, open(os.path.join(args.out, 'aorta-points.json'), 'w'), separators=(',', ':'))
print('SPAN', {k: (round(a, 3), round(b, 3)) for k, (a, b) in SPAN.items()}, 'z_ren', round(z_ren, 3))

# ---------------------------------------------------------------- 4) export
keep = set(objs.values())
for o in list(bpy.data.objects):
    if o not in keep: bpy.data.objects.remove(o)
for nm, o in objs.items(): o.name = nm; o.data.name = nm
for o in sc.collection.objects:
    mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
if args.blend: bpy.ops.wm.save_as_mainfile(filepath=args.blend)
glb = os.path.join(args.out, 'aorta.glb')
bpy.ops.export_scene.gltf(filepath=glb, use_selection=False, use_active_scene=True, export_apply=True, export_attributes=True,
                          export_materials='NONE', export_extras=False, export_yup=True, export_texcoords=False)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'heart3d'))
import pack_glb
pack_glb.pack(glb, weights=['_seg', '_bump'], packed=['_SA'])
print('WROTE', glb, os.path.getsize(glb), 'bytes')
