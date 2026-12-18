# tools/heart3d — build the 3D heart (assets/3d/heart.glb)

The ACS lesson's 3D heart (`assets/cardio/heart3d.js`) loads `assets/3d/heart.glb` and
`assets/3d/heart-points.json`. Both are built from the open **Z-Anatomy** atlas with Blender's Python
module. The atlas itself (~300 MB) is **not** in this repository and must never be committed.

License: Z-Anatomy (Gauthier Kervyn), CC BY-SA 4.0, derived from BodyParts3D, © The Database Center for Life
Science, licensed under CC BY-SA 2.1 Japan. Our modified model and its renders are CC BY-SA 4.0 too. See `assets/3d/CREDITS.txt` and
`legal.html#credits-3d`. If you change the model, keep those credits accurate.

## 1. Get the atlas

1. Download `Z-Anatomy.zip` from <https://github.com/Z-Anatomy/Models-of-human-anatomy>
   (the repository ships it as a single file; `git lfs` is not needed).
2. Unzip it somewhere outside this repository. It contains `Startup.blend` (the atlas).

## 2. Install Blender's Python module

```bash
python3.13 -m venv ~/bpyenv          # bpy 5.x needs Python 3.13
~/bpyenv/bin/pip install bpy          # tested with bpy 5.3.1
```

(Or run the script inside Blender 5.x: `blender -b -P tools/heart3d/build_heart.py -- --atlas ... --out ...`.)

## 3. Build

```bash
~/bpyenv/bin/python -I tools/heart3d/build_heart.py --atlas /path/to/Startup.blend --out assets/3d
```

Takes about 3–4 minutes (most of it is deleting the other ~7000 atlas objects before export). Output:

| file | what |
| --- | --- |
| `assets/3d/heart.glb` | binary glTF, ~0.67 MB (quantized, see step 6), no materials (colors are set by mesh name in `heart3d.js`) |
| `assets/3d/heart-points.json` | clot / pin anchor points, region view directions, groove angles (Blender Z-up metres) |

Optional `--blend out.blend` also saves the prepared scene for inspection.

## What the script does

1. **Selects** the heart structures: both ventricles and atria, aorta and arch branches, venae cavae,
   pulmonary trunk / arteries / veins, coronary arteries (left main, LAD + septal branches, circumflex,
   RCA + inferolateral branch) and cardiac veins. Curves keep their per-point radius
   (bevel 0.5 mm × radius, coronaries / veins × 1.35) and are meshed coarsely to keep the file small.
2. **Artery territories** `_lad _lcx _rca` (per vertex of `Left ventricle` / `Right ventricle`): soft
   nearest-artery weights (TAU 3.5 mm), faded out 20–32 mm from any artery.
3. **ECG wall regions** `_inf _rv _ant _sept _lat _post`, matching the lesson's `regions` ids:
   - LV frame: long axis = LV centroid → apex; angle around it, 0° = anterior.
   - The two interventricular grooves come from the anatomy: anterior = mean angle of the LAD, inferior =
     the atlas landmark *Inferior interventricular sulcus*. The LV free wall between them is split into
     four soft sectors as in the AHA 17-segment model: inferior, inferolateral (= "posterior"),
     anterolateral (= "lateral"), anterior. Smoothstep edges, overlapping.
   - `_ant`: anterior sector + the apical cap (LAD wraps the apex).
   - `_lat`: anterolateral sector, base → mid (less at the apex).
   - `_post`: inferolateral sector, base + mid only (posterobasal wall).
   - `_inf`: inferior sector + the inferior septum (band along the inferior groove, LV and RV sides).
   - `_sept`: what can be seen of the septum from outside: an epicardial band about 8 mm either side of the
     LAD, base → about two-thirds of the way to the apex, on both ventricles (outward-facing vertices only;
     the septal surface touching the RV and the RV outflow tract stay unpainted).
   - `_rv`: right ventricle free wall (softer at the grooves).
4. **Anchor points** for the page: clots (`lm ladp lad lcx lcxd rca rcam rcad`), complication pins
   (`antwall avnode lvmid papillarypm septum freewall pericard pericardl apex ladmid` …), extra visible
   artery points (`ladmid` mid LAD, `rcai` RCA at the acute margin, `lcxm` mid LCx past the LA appendage)
   and one mean view direction per region.
5. **Exports** the GLB with custom vertex attributes (`export_attributes=True`, no texture coordinates).
6. **Packs** it with `pack_glb.py` (pure Python + numpy, no extra tools; also runnable on its own:
   `python tools/heart3d/pack_glb.py assets/3d/heart.glb`): positions → normalized int16 and normals →
   normalized int8 (`KHR_mesh_quantization`, which three.js's GLTFLoader reads without a decoder), and the
   nine weights → three normalized-byte VEC4 attributes `_wa _wb _wc` (`heart3d.js` maps region ids to
   them in `WMAP`).
   `pack(path, weights=[...], packed=[...])` takes another table; `tools/aorta3d/` uses it for the 3D aorta and
   `tools/lungs3d/` for the 3D lungs (no weights there).
   The viewer core (lazy start, WebGL context, zoom / touch, loop) is `assets/cardio/view3d.js`, shared by
   `heart3d.js`, `aorta3d.js` and `lungs3d.js`.

## Check the regions

Serve the repository root (`python3 -m http.server`) and open `tools/heart3d/check.html` (dev page, not
linked from the site). It renders each region from its view; pass your own list with `?v=` (see the comment
at the top of the file).

Teaching model: territories are approximate and assume a right-dominant system; real anatomy varies.
