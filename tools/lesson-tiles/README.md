# Lesson tile pictures
Builds `assets/lessons/img/*.webp`, the 14 anatomy pictures on the "Live interactive lessons" tiles.
Uses the welded BodyParts3D meshes from `tools/room-body/` (`weld.pkl`, not in the repo) plus the parts that `fetch.py` adds.
Run `fetch.py`, then `tiles.py`; it writes `t_<topic>.webp`. Copy each to `assets/lessons/img/<topic>.webp`. Paths at the top of the scripts are local.
