"""Build assets/3d/lungs.glb + assets/3d/lungs-points.json from the Z-Anatomy atlas.

Run with the `bpy` Python module (pip install bpy; tested with bpy 5.3.1, Python 3.13):

    python -I tools/lungs3d/build_lungs.py --atlas /path/to/Startup.blend --out assets/3d

See tools/lungs3d/README.md. The atlas itself is NOT part of this repository.

What it does
  1. keeps the five lung lobes (right upper / middle / lower, left upper incl. the lingula / lower), the trachea, main,
     lobar and segmental bronchi, the pulmonary trunk, right / left pulmonary arteries and the lobar + segmental
     arteries, and, for orientation only (drawn translucent by the page): the 4 heart chambers, aorta, superior vena
     cava, main pulmonary veins, ribs 1-10, costal cartilages 1-7, sternum, clavicles and the diaphragm (decimated);
  2. builds one pleural shell per side (the lobes of that side joined, voxel-remeshed, pushed out 2.5 mm, decimated):
     the page shows it as the air-filled pleural space when that lung collapses;
  3. one mesh per tintable part, named by id (lobe_rul ... lobe_lll, air_*, pa_*, heart_*, gv_*, cage_*, pleura_r|l,
     diaphragm); vessel / airway curves keep their per-point radius (bevel 0.5 mm x radius) and are meshed coarsely;
  4. writes lungs-points.json (Blender Z-up metres: x = patient left, -y = anterior, +z = cranial): hilum per side,
     lobe centres, trachea top / carina, heart box, clot centre lines (trunk, right / left PA, one per lobe) with
     radius, and the chest-wall landmarks: 2nd intercostal space in the midclavicular line, 4th and 5th intercostal
     spaces just anterior to the midaxillary line (needle decompression / chest tube sites), MCL and MAL lines;
  5. exports a binary glTF without materials (assets/cardio/lungs3d.js colours by mesh name) and packs it with
     tools/heart3d/pack_glb.py (quantized positions / normals).
"""
import sys, os, json, argparse
import bpy, bmesh
import numpy as np
from mathutils import Vector
from mathutils.geometry import interpolate_bezier

ap = argparse.ArgumentParser()
ap.add_argument('--atlas', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--blend', help='optional: also save the prepared scene as a .blend (for checking)')
args = ap.parse_args([a for a in sys.argv[1:] if a != '--'])

bpy.ops.wm.open_mainfile(filepath=args.atlas)
O = bpy.data.objects

LOBES = {'rul': 'Superior lobe of right lung', 'rml': 'Middle lobe of right lung', 'rll': 'Inferior lobe of right lung',
         'lul': 'Superior lobe of left lung', 'lll': 'Inferior lobe of left lung'}
LOBE_DEC = 0.42                     # lobes: atlas subdivision (1 level) kept, then decimated
def kids(n):
    """curve descendants of an atlas object (segmental branches; label / joint helpers skipped)"""
    out = []
    for c in O[n].children:
        if c.type == 'CURVE': out.append(c.name)
        out += kids(c.name)
    return out
# airway / artery parts: id -> (root curves, + descendants?)
AIR = {'air_rmb': ['Right main bronchus', 'Intermediate bronchus.r'], 'air_lmb': ['Left main bronchus'],
       'air_rul': ['Right superior lobar bronchus'] + kids('Right superior lobar bronchus'),
       'air_rml': ['Middle lobar bronchus.r'] + kids('Middle lobar bronchus.r'),
       'air_rll': ['Right inferior lobar bronchus'] + kids('Right inferior lobar bronchus'),
       'air_lul': ['Left superior lobar bronchus'] + kids('Left superior lobar bronchus'),
       'air_lll': ['Left inferior lobar bronchus'] + kids('Left inferior lobar bronchus')}
PA = {'pa_trunk': ['Bifurcation of pulmonary trunk'], 'pa_r': ['Right pulmonary artery'], 'pa_l': ['Left pulmonary artery'],
      'pa_rul': ['Superior lobar artery of right lung'] + kids('Superior lobar artery of right lung'),
      'pa_rml': ['Middle lobar artery of right lung'] + kids('Middle lobar artery of right lung'),
      'pa_rll': ['Inferior lobar artery of right lung'] + kids('Inferior lobar artery of right lung'),
      'pa_lul': kids('Superior lobar artery of left lung.g'), 'pa_lll': kids('Inferior lobar artery of left lung.g')}
GV = {'gv_aorta': ['Ascending aorta', 'Aortic arch', 'Thoracic aorta'], 'gv_svc': ['Superior vena cava'],
      'gv_pv': ['Right superior pulmonary vein', 'Right inferior pulmonary vein', 'Left superior pulmonary vein', 'Left inferior pulmonary vein']}
ORD = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth']
# meshes: id -> ([atlas meshes], decimate ratio of the base mesh (subdivision removed))
MESH = {'air_trachea': (['Trachea'], 0.3),
        'pa_trunkm': (['Pulmonary trunk'], 1.0),
        'heart_lv': (['Left ventricle'], 0.3), 'heart_rv': (['Right ventricle'], 0.3),
        'heart_la': (['Left atrium'], 0.3), 'heart_ra': (['Right atrium'], 0.3),
        'cage_ribs': (['%s rib.%s' % (o, s) for o in ORD for s in 'lr'], 0.045),
        'cage_cart': (['Costal cartilage of %s rib.%s' % (o.lower(), s) for o in ORD[:7] for s in 'lr'], 0.15),
        'cage_sternum': (['Manubrium of sternum', 'Body of sternum', 'Xiphoid process'], 0.15),
        'cage_clav': (['Clavicle.l', 'Clavicle.r'], 0.3),
        'diaphragm': (['Diaphragm'], 0.16)}
names = list(LOBES.values()) + [n for d in (AIR, PA, GV) for v in d.values() for n in v] + [n for v in MESH.values() for n in v[0]]
missing = [n for n in names if n not in O]
if missing: raise SystemExit('missing in atlas: %s' % missing)

sc = bpy.data.scenes.new('Lungs'); bpy.context.window.scene = sc
for n in set(names):
    o = O[n]; sc.collection.objects.link(o); o.hide_render = False; o.hide_viewport = False
    if o.type == 'CURVE':
        d = o.data; d.bevel_depth = 0.0005; d.use_fill_caps = True; d.bevel_mode = 'ROUND'
        big = n in ('Bifurcation of pulmonary trunk', 'Right pulmonary artery', 'Left pulmonary artery', 'Right main bronchus',
                    'Left main bronchus', 'Intermediate bronchus.r', 'Ascending aorta', 'Aortic arch', 'Superior vena cava')
        d.bevel_resolution = 3 if big else 1; d.resolution_u = 8 if big else 2
    o.data.materials.clear()
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()

objs = {}
def new_obj(pid, me):
    ob = bpy.data.objects.new(pid, me); sc.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = True
    objs[pid] = ob; return ob
def world_mesh(srcs, keep_mods=False, dec=1.0):
    """join atlas objects into one mesh in world space (curves -> tubes; meshes: subdivision dropped unless keep_mods)"""
    bm = bmesh.new()
    for n in srcs:
        o = O[n]
        if o.type == 'MESH' and not keep_mods:
            saved = [(m, m.show_viewport) for m in o.modifiers]
            for m, _ in saved: m.show_viewport = False
            bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
            for m, s in saved: m.show_viewport = s
        else:
            me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        me.transform(o.matrix_world); bm.from_mesh(me); bpy.data.meshes.remove(me)
    me = bpy.data.meshes.new('tmp'); bm.to_mesh(me); bm.free()
    if dec < 1.0:
        tmp = bpy.data.objects.new('tmp', me); sc.collection.objects.link(tmp)
        m = tmp.modifiers.new('dec', 'DECIMATE'); m.ratio = dec
        bpy.context.view_layer.update(); me2 = bpy.data.meshes.new_from_object(tmp.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        bpy.data.objects.remove(tmp); bpy.data.meshes.remove(me); me = me2
    return me

# ---------------------------------------------------------------- 1) parts
for pid, n in LOBES.items(): new_obj('lobe_' + pid, world_mesh([n], keep_mods=True, dec=LOBE_DEC))
for d in (AIR, PA, GV):
    for pid, srcs in d.items(): new_obj(pid, world_mesh(srcs))
for pid, (srcs, dec) in MESH.items(): new_obj(pid, world_mesh(srcs, dec=dec))
# the trunk: atlas mesh + its bifurcation curve -> one part
bm = bmesh.new(); bm.from_mesh(objs['pa_trunk'].data); bm.from_mesh(objs['pa_trunkm'].data); bm.to_mesh(objs['pa_trunk'].data); bm.free()
bpy.data.objects.remove(objs.pop('pa_trunkm'))

# ---------------------------------------------------------------- 2) pleural shells (air space when a lung collapses)
for side, ids in (('r', ['rul', 'rml', 'rll']), ('l', ['lul', 'lll'])):
    bm = bmesh.new()
    for i in ids: bm.from_mesh(objs['lobe_' + i].data)
    me = bpy.data.meshes.new('tmp'); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new('tmp', me); sc.collection.objects.link(ob)
    r = ob.modifiers.new('re', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = 0.005
    s = ob.modifiers.new('sm', 'SMOOTH'); s.iterations = 6; s.factor = 0.6
    dp = ob.modifiers.new('dp', 'DISPLACE'); dp.strength = 0.0025; dp.mid_level = 0.0; dp.direction = 'NORMAL'
    dc = ob.modifiers.new('dec', 'DECIMATE'); dc.ratio = 0.12
    bpy.context.view_layer.update()
    me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
    new_obj('pleura_' + side, me2)

def verts(pid): return np.array([v.co[:] for v in objs[pid].data.vertices])
for k, o in objs.items(): print('PART %-14s %6d verts' % (k, len(o.data.vertices)), flush=True)

# ---------------------------------------------------------------- 3) centre lines (clots) + anchor points
def centre(n, spline=0, steps=10):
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
bif0, bif1 = centre('Bifurcation of pulmonary trunk', 0), centre('Bifurcation of pulmonary trunk', 1)
rpa = bif1 + centre('Right pulmonary artery')[1:]
lpa_full = centre('Left pulmonary artery')
def biggest(names_):
    return max(names_, key=lambda n: O[n].data.splines[0].bezier_points[0].radius)
# pulmonary trunk: from the valve (centre line of the 'Pulmonary trunk' mesh, sliced along valve -> bifurcation) up to
# the start of the bifurcation curve
ptv = np.array([(O['Pulmonary trunk'].matrix_world @ x.co)[:] for x in O['Pulmonary trunk'].data.vertices])
b0 = np.array(bif0[0][:3]); dax = ptv.mean(axis=0) - b0; dax /= np.linalg.norm(dax); tt = (ptv - b0) @ dax; T = tt.max()
trunk_line = []
for a in np.linspace(T * 0.8, T * 0.15, 6):
    q = ptv[abs(tt - a) < T / 9]
    if len(q) < 4: continue
    cq = q.mean(axis=0); dq = q - cq; rq = np.linalg.norm(dq - np.outer(dq @ dax, dax), axis=1).mean()
    trunk_line.append([float(x) for x in cq] + [float(min(rq, 0.014))])
trunk_line += bif0[:len(bif0) // 2 + 1]
print('trunk line', [[round(x, 4) for x in p_] for p_ in trunk_line])
# the right upper lobe artery (truncus anterior) leaves the right PA behind the SVC: drop the part of the atlas curve
# that runs inside the main right PA, left of there
svc_x = (O['Superior vena cava'].matrix_world @ O['Superior vena cava'].data.splines[0].bezier_points[-1].co).x
rul_line = [p_ for p_ in centre('Superior lobar artery of right lung') if p_[0] <= svc_x + 0.004]
lines = {
    'trunk': trunk_line,                                      # pulmonary trunk, valve -> bifurcation
    'rpa': rpa, 'lpa': cut(lpa_full, 0, 0.55),
    'rul': rul_line, 'rml': centre('Middle lobar artery of right lung'),
    'rll': centre('Inferior lobar artery of right lung'),
    'lul': cut(centre(biggest(PA['pa_lul'])), 0, 0.5), 'lll': cut(lpa_full, 0.55, 1.0),
}
bifp = bif0[len(bif0) // 2]
# saddle: the last part of the trunk, astride the bifurcation, into both arteries
lines['saddle'] = list(reversed(cut(rpa, 0, 0.42))) + [bifp] + cut(lpa_full, 0, 0.3)

def last(n): o = O[n]; return o.matrix_world @ o.data.splines[0].bezier_points[-1].co
def first(n): o = O[n]; return o.matrix_world @ o.data.splines[0].bezier_points[0].co
# hila: where the lobar bronchi / arteries enter each lung, lateral to the mediastinum (the right PA starts left of the
# midline, so its far end is used, where the middle / lower lobe arteries branch)
hilum = {'r': (first('Intermediate bronchus.r') + last('Right superior lobar bronchus') + Vector(rpa[-1][:3])) / 3,
         'l': (last('Left main bronchus') + first('Left superior lobar bronchus') + Vector(cut(lpa_full, 0, 0.55)[-1][:3])) / 3}
lobe_c = {k: list(verts('lobe_' + k).mean(axis=0)) for k in LOBES}
tv = verts('air_trachea'); top = tv[tv[:, 2] > tv[:, 2].max() - 0.004].mean(axis=0)
carina = last('Right main bronchus')                  # the tracheal bifurcation (the atlas curve runs hilum -> carina)
H = np.concatenate([verts(k) for k in ('heart_lv', 'heart_rv', 'heart_la', 'heart_ra')])
rv = verts('heart_rv')

# chest-wall landmarks from the ribs (anterior surface for the MCL, lateral surface for the MAL)
def rib(o, s): return np.array([(O['%s rib.%s' % (o, s)].matrix_world @ v.co)[:] for v in O['%s rib.%s' % (o, s)].data.vertices])
wall = {s: np.concatenate([rib(o, s) for o in ORD] + [np.array([(O[n].matrix_world @ v.co)[:] for v in O[n].data.vertices])
        for n in ['Costal cartilage of %s rib.%s' % (o.lower(), s) for o in ORD[:7]]]) for s in 'lr'}
def ics_ant(s, x, upper, lower):
    """intercostal space between ribs `upper` and `lower` at x, on the anterior chest wall"""
    a, b = rib(upper, s), rib(lower, s)
    a = a[(abs(a[:, 0] - x) < 0.005) & (a[:, 1] < -0.01)]; b = b[(abs(b[:, 0] - x) < 0.005) & (b[:, 1] < -0.01)]
    z = (a[:, 2].min() + b[:, 2].max()) / 2; y = min(a[:, 1].min(), b[:, 1].min()) - 0.004
    return [x, y, z]
def ics_lat(s, y, upper, lower):
    sg = 1 if s == 'l' else -1
    a, b = rib(upper, s), rib(lower, s)
    a = a[(abs(a[:, 1] - y) < 0.005) & (a[:, 0] * sg > 0.06)]; b = b[(abs(b[:, 1] - y) < 0.005) & (b[:, 0] * sg > 0.06)]
    z = (a[:, 2].min() + b[:, 2].max()) / 2; x = sg * (max((a[:, 0] * sg).max(), (b[:, 0] * sg).max()) + 0.004)
    return [x, y, z]
lm = {}
for s in 'lr':
    sg = 1 if s == 'l' else -1
    cv = np.array([(O['Clavicle.' + s].matrix_world @ v.co)[:] for v in O['Clavicle.' + s].data.vertices])
    mcl = (cv[:, 0].min() + cv[:, 0].max()) / 2
    w = wall[s]
    lat = np.concatenate([rib(o, s) for o in ('Fourth', 'Fifth', 'Sixth')])
    i = np.argmax(lat[:, 0] * sg); mal_y = float(lat[i, 1])
    y_site = mal_y - 0.012                                   # "just anterior to the midaxillary line"
    lm['ics2_' + s] = ics_ant(s, mcl, 'Second', 'Third')
    lm['ics4_' + s] = ics_lat(s, y_site, 'Fourth', 'Fifth')
    lm['ics5_' + s] = ics_lat(s, y_site, 'Fifth', 'Sixth')
    # MCL / MAL guide lines hugging the chest wall, clavicle -> 6th rib level
    zs = np.arange(cv[:, 2].mean(), lm['ics5_' + s][2] - 0.045, -0.008)
    L1, L2 = [], []
    for z in zs:
        q = w[(abs(w[:, 0] - mcl) < 0.006) & (abs(w[:, 2] - z) < 0.008) & (w[:, 1] < -0.01)]
        if len(q): L1.append([mcl, float(q[:, 1].min()) - 0.003, float(z)])
        q = w[(abs(w[:, 1] - mal_y) < 0.006) & (abs(w[:, 2] - z) < 0.008) & (w[:, 0] * sg > 0.05)]
        if len(q): L2.append([sg * (float((q[:, 0] * sg).max()) + 0.003), mal_y, float(z)])
    lm['mcl_' + s] = L1; lm['mal_' + s] = L2
    print(s, 'MCL x %.3f  MAL y %.3f' % (mcl, mal_y), 'ics2', np.round(lm['ics2_' + s], 3), 'ics4', np.round(lm['ics4_' + s], 3), 'ics5', np.round(lm['ics5_' + s], 3))

allv = np.concatenate([verts(k) for k in objs if not k.startswith(('cage', 'diaphragm'))])
mn, mx = allv.min(axis=0), allv.max(axis=0); C = (mn + mx) / 2
R = lambda a: [round(float(x), 5) for x in a]
out = {
    'frame': 'Blender Z-up metres: x patient-left, -y anterior, +z cranial; glTF = (x, z, -y)',
    'center': R(C), 'size': R(mx - mn),
    'hilum': {k: R(v) for k, v in hilum.items()}, 'lobe': {k: R(v) for k, v in lobe_c.items()},
    'trachea_top': R(top), 'carina': R(carina),
    'heart_c': R((H.min(axis=0) + H.max(axis=0)) / 2), 'heart_size': R(H.max(axis=0) - H.min(axis=0)), 'rv_c': R(rv.mean(axis=0)),
    'lines': {k: [R(p) for p in v] for k, v in lines.items()},     # [x, y, z, radius]
    'lm': {k: ([R(p) for p in v] if isinstance(v[0], list) else R(v)) for k, v in lm.items()},
}
os.makedirs(args.out, exist_ok=True)
json.dump(out, open(os.path.join(args.out, 'lungs-points.json'), 'w'), separators=(',', ':'))

# ---------------------------------------------------------------- 4) export
keep = set(objs.values())
for o in list(bpy.data.objects):
    if o not in keep: bpy.data.objects.remove(o)
for nm, o in objs.items(): o.name = nm; o.data.name = nm
if args.blend: bpy.ops.wm.save_as_mainfile(filepath=args.blend)
glb = os.path.join(args.out, 'lungs.glb')
bpy.ops.export_scene.gltf(filepath=glb, use_selection=False, use_active_scene=True, export_apply=True, export_attributes=False,
                          export_materials='NONE', export_extras=False, export_yup=True, export_texcoords=False)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'heart3d'))
import pack_glb
pack_glb.pack(glb, weights=['_none'], packed=['_NONE'])
print('HILUM', out['hilum'], 'CARINA', out['carina'])
print('WROTE', glb, os.path.getsize(glb), 'bytes')
