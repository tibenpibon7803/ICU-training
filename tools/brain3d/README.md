# tools/brain3d — build the 3D brain + cerebral arteries (assets/3d/brain.glb)

The reusable module `assets/cardio/brain3d.js` (on the shared viewer core `assets/cardio/view3d.js`) loads
`assets/3d/brain.glb` and `assets/3d/brain-points.json`, for the neurology lessons (ischaemic stroke territories,
aneurysm / SAH, intracerebral haemorrhage). Both files are built from the open **Z-Anatomy** atlas with Blender's Python
module, like the 3D heart (`tools/heart3d/`), aorta (`tools/aorta3d/`) and lungs (`tools/lungs3d/`). The atlas (~300 MB)
is **not** in this repository and must never be committed.

Not used by any lesson yet. A private stand-alone preview lives in `preview/` (see below).

License: Z-Anatomy (Gauthier Kervyn), CC BY-SA 4.0, derived from BodyParts3D, © The Database Center for Life
Science, CC BY-SA 2.1 Japan. Our modified model and its renders are CC BY-SA 4.0 too. See `assets/3d/CREDITS.txt`
and `legal.html#credits-3d`. If you change the model, keep those credits accurate.

## Build

Get the atlas and `bpy` as in `tools/heart3d/README.md` (steps 1–2), then:

```bash
~/bpyenv/bin/python -I tools/brain3d/build_brain.py --atlas /path/to/Startup.blend --out assets/3d
python3 tools/brain3d/make_preview.py          # refresh the preview folder from the new model + module
```

About 30 seconds. Output:

| file | what |
| --- | --- |
| `assets/3d/brain.glb` | binary glTF, ~1.18 MB (quantized by `tools/heart3d/pack_glb.py`), no materials, one mesh per part id |
| `assets/3d/brain-points.json` | clot centre lines, aneurysm / haemorrhage sites, motor-strip landmarks (Blender Z-up metres) |

Options: `--hemi N` (target vertices per hemisphere shell, default 6400; the main size knob), `--blend out.blend`
(save the prepared scene for inspection).

## Parts (mesh names = ids the page tints)

| ids (`_l` / `_r` = side) | what |
| --- | --- |
| `ica_* va_*` | internal carotid, vertebral arteries (cut 7 cm below the circle of Willis) |
| `basilar` | basilar artery + medial / lateral pontine branches |
| `acomm pcomm_*` | anterior / posterior communicating arteries |
| `aca_*` | ACA (A1, A2) + pericallosal, callosomarginal, orbitofrontal branches |
| `mca_* lsa_*` | MCA M1; lenticulostriate (proximal + distal lateral striate) branches |
| `mcas_* mcai_*` | MCA superior division (M2 insular + prefrontal, precentral, central, postcentral, parietal, posterior parietal) / inferior division (M3 + anterior / posterior temporal, temporo-occipital, angular) |
| `pca_* sca_* aica_* pica_*` | PCA (+ occipital, parieto-occipital branches), superior / anterior inferior / posterior inferior cerebellar |
| `hemi_*` | cerebral hemisphere shell: all labelled gyri + sulci + white matter, voxel-remeshed (1.6 mm), smoothed, decimated. Per-vertex weights (see below) |
| `cbl_*` | cerebellar half (lobules + that half of the vermis), voxel-remeshed, decimated; weights SCA / AICA / PICA |
| `mid_* pons_* med_*` | midbrain (+ cerebral peduncle), pons, medulla (+ olive, pyramid) halves, decimated |
| `deep_lentiform_* deep_caudate_* deep_thalamus_*` | deep nuclei (haemorrhage / lacunar context) |
| `vent` | lateral, third, fourth ventricles + aqueduct, one remeshed shell |
| `sah` | blood cast of the basal cisterns, Sylvian and interhemispheric fissures (metaballs along the circle of Willis), hidden until an SAH is shown |

Vessel curves keep their per-point radius (bevel 0.5 mm × radius); the big ones (ICA, vertebral, basilar, M1, A1, Pcomm)
are meshed finer.

### Per-vertex weights (packed by `pack_glb.py` into normalized-byte VEC4 attributes `_WA _WB _WC`)

| mesh | `_WA` | `_WB` | `_WC` |
| --- | --- | --- | --- |
| `hemi_*` | ACA, MCA superior division, MCA inferior division, PCA | frontal, parietal, temporal, occipital lobe | motor strip (precentral + paracentral), sensory strip (postcentral), –, – |
| `cbl_*` | SCA, AICA, PICA, – | – | – |

Each atlas gyrus gets a territory by name with the usual textbook borders (ACA: medial frontal / parietal surface + a
~2 cm strip of the superior convexity; MCA superior division: lateral frontal lobe, pre- / postcentral gyri below that
strip, insula, superior parietal lobule; inferior division: temporal convexity, supramarginal and angular gyri; PCA:
occipital lobe, inferior temporal surface, hippocampus). A shell vertex takes the distance-weighted mean of the gyrus
labels within 6 mm (4 mm for the strip), so borders blend like watershed zones. Deep nuclei and brainstem / cerebellum
parts are tinted as whole parts by `brain3d.js` (lentiform + caudate = lenticulostriates / MCA; thalamus = PCA; etc.).

## brain-points.json

Blender Z-up metres (x = patient left, −y = anterior, +z = cranial; glTF = (x, z, −y)).

- `center`, `size`: box of the hemispheres, cerebellum and medulla; `zcut`: where the ICA / vertebral stumps end.
- `lines.<id>`: clot centre lines `[x, y, z, radius]`: `ica_*` (terminal ICA), `mca_*` (M1), `aca_*` (A1 end + A2),
  `pca_*` (P1–P2), `basilar`, `va_*` (V4).
- `site.<id>`: `acomm`, `pcomm_*` (ICA–Pcomm junction), `mca_*` (MCA bifurcation), `ica_*` (ICA terminus),
  `basilar_tip`, `willis` (centre of the circle); haemorrhage sites `putamen_*`, `thalamus_*`, `cerebellum_*`
  (dentate region), `lobar_*` (parietal subcortical), `pons`; `strip_leg_* strip_arm_* strip_face_*` (homunculus on the
  motor strip), `broca_*`, `wernicke_*`, `visual_*` (calcarine cortex).

Teaching model: territories vary between people (and with the circle of Willis); clot, aneurysm, blood and haematoma
shapes are schematic.

## Preview (private, not linked from the site)

`preview/` is self-contained (open `preview/index.html` over http, e.g. `python3 -m http.server -d tools/brain3d/preview`):
a stroke-territory explorer, an aneurysm / SAH tab and an ICH tab. Its host refuses `.glb` files and blocks fetching
`data:` URIs, so `make_preview.py` writes `brain.json` (the glTF JSON with the buffer inlined as base64 and the points
under `extras.brainPoints`); the page decodes the base64 itself, rebuilds a GLB in memory and calls
`GLTFLoader.parse` (passed to `mount()` as `opts.load`). `brain3d.js`, `view3d.js` and the needed three.js files are
copies; `index.html` and `preview.css` are hand-written.

When the module is wired into a lesson, port the brain-only rules from `preview/preview.css` to
`assets/cardio/cardio.css`: `.b3d-lbl.*` (label colours), `.b3d-ori` (the R / L orientation markers) and the
`(pointer: coarse)` block (larger labels, 42 px zoom buttons). The module places labels itself (inline `left` / `top`,
`transform: none`): clot / aneurysm labels sit beside their anchor away from the midline and flip at the stage edge, and
overlapping labels are pushed apart. Front and base views are radiological (patient's left on screen right); top and
back views are true views; side views show "Patient's left / right side".

## Check

Serve the repository root (`python3 -m http.server`) and open `tools/brain3d/check.html` (dev page): it renders several
`setCase()` states side by side; pass your own list with `?c=` (see the comment in the file).
