# tools/aorta3d — build the 3D aorta (assets/3d/aorta.glb)

The aortic lesson's 3D aorta (`assets/cardio/aorta3d.js`, on the shared viewer core `assets/cardio/view3d.js`)
loads `assets/3d/aorta.glb` and `assets/3d/aorta-points.json`. Both are built from the open **Z-Anatomy** atlas
with Blender's Python module, exactly like the 3D heart (`tools/heart3d/`). The atlas (~300 MB) is **not** in this
repository and must never be committed.

License: Z-Anatomy (Gauthier Kervyn), CC BY-SA 4.0, derived from BodyParts3D, © The Database Center for Life
Science, CC BY-SA 2.1 Japan. Our modified model and its renders are CC BY-SA 4.0 too. See `assets/3d/CREDITS.txt`
and `legal.html#credits-3d`. If you change the model, keep those credits accurate.

## Build

Get the atlas and `bpy` as in `tools/heart3d/README.md` (steps 1–2), then:

```bash
~/bpyenv/bin/python -I tools/aorta3d/build_aorta.py --atlas /path/to/Startup.blend --out assets/3d
```

About 4 minutes (mostly deleting the other atlas objects). Output:

| file | what |
| --- | --- |
| `assets/3d/aorta.glb` | binary glTF, ~0.3 MB (quantized by `tools/heart3d/pack_glb.py`), no materials |
| `assets/3d/aorta-points.json` | centre line, segment centres, entry-tear and bleed anchors (Blender Z-up metres) |

Optional `--blend out.blend` also saves the prepared scene for inspection.

## What the script does

1. **Selects** the ascending aorta, aortic arch, thoracic and abdominal aorta; the arch branches (brachiocephalic
   trunk, left common carotid, left subclavian; distal parts trimmed with the curve's bevel end mapping); coeliac
   trunk, superior mesenteric artery (main trunk), both renal arteries, inferior mesenteric artery; common iliac
   arteries and the first part of the external iliacs. For orientation only: the 4 heart chambers, the diaphragm
   and both kidneys, decimated (the page draws them translucent).
2. **Meshes the vessel curves** (per-point radius kept; bevel 0.5 mm × radius; the aorta itself finer than the
   branches) and gives every vessel vertex two values, packed into one normalized-byte VEC4 attribute `_SA`
   (`_sa` in three.js):
   - `x` = segment index / 255, in the lesson's order `root asc arch desc supra infra iliac`
     (`root` = first 32 % of the ascending aorta; `supra` = abdominal aorta down to 9 mm below the renal artery
     origins; `infra` = the rest to the bifurcation; branches take the segment they arise from);
   - `y` = aneurysm profile 0..1 (sin² along the segment, 0 at its ends; 0 on branches). The page pushes vertices
     out along their normal by profile × a per-segment amount to draw a fusiform aneurysm.
3. **aorta-points.json**: `line` = sampled centre line root → bifurcation, each point
   `[x, y, z, radius, segment index, outer-wall direction x, y, z]` (the direction points away from the arch centre in
   the chest — right-anterior on the ascending aorta, cranial on the arch, posterior-left on the descending — and to
   the patient's left on the abdominal aorta; the page draws the false lumen on that side); `seg` = segment centres;
   `tear_asc|arch|desc|infra` = entry-tear points; `bleed_abd`, `bleed_chest`, `heart_c` / `heart_size` = bleed
   anchors (retroperitoneum, left pleural space, pericardial sac); `center` / `size` = model box.
4. **Exports** the GLB (custom attributes, no texture coordinates) and **packs** it with
   `pack_glb.pack(glb, weights=['_seg', '_bump'], packed=['_SA'])`.

Teaching model: segment borders, the bulge, the false lumen and the bleed shapes are schematic.
