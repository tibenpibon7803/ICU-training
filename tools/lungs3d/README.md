# tools/lungs3d — build the 3D lungs (assets/3d/lungs.glb)

The reusable 3D lungs module `assets/cardio/lungs3d.js` (on the shared viewer core `assets/cardio/view3d.js`) loads
`assets/3d/lungs.glb` and `assets/3d/lungs-points.json`. Both are built from the open **Z-Anatomy** atlas with Blender's
Python module, like the 3D heart (`tools/heart3d/`) and aorta (`tools/aorta3d/`). The atlas (~300 MB) is **not** in this
repository and must never be committed.

License: Z-Anatomy (Gauthier Kervyn), CC BY-SA 4.0, derived from BodyParts3D, © The Database Center for Life
Science, CC BY-SA 2.1 Japan. Our modified model and its renders are CC BY-SA 4.0 too. See `assets/3d/CREDITS.txt`
and `legal.html#credits-3d`. If you change the model, keep those credits accurate.

## Build

Get the atlas and `bpy` as in `tools/heart3d/README.md` (steps 1–2), then:

```bash
~/bpyenv/bin/python -I tools/lungs3d/build_lungs.py --atlas /path/to/Startup.blend --out assets/3d
```

About 4 minutes. Output:

| file | what |
| --- | --- |
| `assets/3d/lungs.glb` | binary glTF, ~0.81 MB (quantized by `tools/heart3d/pack_glb.py`), no materials, one mesh per part id |
| `assets/3d/lungs-points.json` | hila, lobe centres, trachea, heart box, clot centre lines, chest-wall landmarks (Blender Z-up metres) |

Optional `--blend out.blend` also saves the prepared scene for inspection.

## Parts (mesh names = ids the page tints / moves)

| ids | what |
| --- | --- |
| `lobe_rul lobe_rml lobe_rll lobe_lul lobe_lll` | the five lobes (left upper includes the lingula); atlas subdivision kept, decimated to 42 % |
| `air_trachea air_rmb air_lmb` | trachea, right main + intermediate bronchus, left main bronchus |
| `air_rul … air_lll` | lobar + segmental bronchi of each lobe |
| `pa_trunk pa_r pa_l` | pulmonary trunk (+ its bifurcation), right / left pulmonary artery |
| `pa_rul … pa_lll` | lobar + segmental arteries of each lobe (left: the segmental arteries of each lobe group) |
| `heart_lv heart_rv heart_la heart_ra gv_aorta gv_svc gv_pv` | orientation only, drawn translucent: chambers (decimated), aorta, SVC, main pulmonary veins |
| `cage_ribs cage_cart cage_sternum cage_clav diaphragm` | orientation only: ribs 1–10, costal cartilages 1–7, sternum, clavicles, diaphragm (decimated) |
| `pleura_r pleura_l` | one pleural shell per side: that side's lobes joined, voxel-remeshed (5 mm), smoothed, pushed out 2.5 mm, decimated. The page shows it as the air-filled pleural space when the lung collapses |

Vessel and airway curves keep their per-point radius (bevel 0.5 mm × radius); big ones (trunk, main pulmonary arteries
and bronchi, aorta, SVC) are meshed finer than the segmental branches.

## lungs-points.json

Blender Z-up metres (x = patient left, −y = anterior, +z = cranial; glTF = (x, z, −y)).

- `center`, `size`: model box (without ribs and diaphragm); `hilum.r|l`: where the lung collapses to (mean of the
  lobar bronchus / artery branch points at the edge of the mediastinum; on the right the far end of the right PA, since
  the right PA starts left of the midline);
  `lobe.<id>`: lobe centres; `trachea_top`, `carina` (the tracheal bifurcation); `heart_c`, `heart_size`, `rv_c`.
- `lines.<id>`: clot centre lines `[x, y, z, radius]`: `trunk` (pulmonary valve → bifurcation, from the trunk mesh), `rpa`, `lpa` (first 55 % of the left PA), `rul rml rll`
  (lobar arteries; `rul` from where the truncus anterior leaves the right PA behind the SVC), `lul` (largest left upper segmental artery, first half), `lll` (distal left PA), `saddle` (42 % of the
  right PA → bifurcation → 30 % of the left PA).
- `lm`: chest-wall landmarks per side (`_r`, `_l`), computed from the ribs:
  - `ics2`: 2nd intercostal space in the midclavicular line (MCL = the middle of the clavicle), between the lower edge
    of rib 2 and the upper edge of rib 3 at the MCL, on the anterior surface;
  - `ics4`, `ics5`: 4th and 5th intercostal spaces 12 mm anterior to the midaxillary line (MAL = the most lateral point
    of ribs 4–6), on the lateral surface (ATLS 10th/11th ed. preferred adult needle site; chest tube in the same "safe triangle");
  - `mcl`, `mal`: guide lines hugging the chest wall from the clavicle down to the 6th rib.

Teaching model: the collapse, mediastinal shift, clots, perfusion tint and fluid are drawn by `lungs3d.js` and are
schematic; the landmarks are approximate (one adult atlas body).

## Check

Serve the repository root (`python3 -m http.server`) and open `tools/lungs3d/check.html` (dev page, not linked from the
site): it renders several `setCase()` states side by side; pass your own list with `?c=` (see the comment in the file).
