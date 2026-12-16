#!/usr/bin/env python3
"""Shrink share-card PNGs to < 300 KB: 256-colour palette (median cut + Floyd-Steinberg), optimized PNG.
Usage: python3 tools/og/optimize.py assets/og/acs.png [...]   (render.js calls this automatically). Needs Pillow."""
import os, sys
from PIL import Image
for p in sys.argv[1:]:
    im = Image.open(p).convert('RGB')
    q = im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG)
    q.save(p, optimize=True)
    print('%s %d KB (%dx%d)' % (p, os.path.getsize(p) // 1024, *q.size))
