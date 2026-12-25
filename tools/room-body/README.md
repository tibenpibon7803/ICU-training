# Body pictures of the room
Makes `assets/room/img/*.webp` from the BodyParts3D meshes (CC BY-SA 2.1 Japan, see `assets/room/CREDITS.txt`).
Not needed for normal work on the site. The scripts expect a local clone of
github.com/Kevin-Mattheus-Moerman/BodyParts3D (set its folder in the BP3D environment variable) and Python with numpy, numba, scipy and Pillow.

    load.py              pick the organs, read the STL files      -> body.pkl
    weld.py              join the triangles                       -> weld.pkl
    body2.py 2.6 82      pose, draw, save (scale, WebP quality)   -> lay_*.webp and lay.json

`lay.json` holds the position of each picture in mm: it is the `L` constant in `assets/room/room.js`.
