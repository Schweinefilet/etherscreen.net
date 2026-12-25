"""Step 3 of the cloth in the header: pack the pictures and the pose small enough for a web page.

    python3 -m pip install numpy pillow
    python3 tools/drape-pack.py work-folder

It writes img/drape.webp (the cloth, and under it the bar with its clips) and js/drape.json (the same pose as numbers, for js/drape.js).
"""
import base64, json, os, sys
import numpy as np
from PIL import Image

work = sys.argv[1]
cloth, rail = (Image.open(os.path.join(work, f)).convert('RGBA') for f in ('cloth.png', 'rail.png'))
sheet = Image.new('RGBA', (cloth.width, cloth.height + rail.height))
sheet.paste(cloth, (0, 0)); sheet.paste(rail, (0, cloth.height))
size = float(os.environ.get('SIZE', 1.5))          # pixels for each pixel of the page
sheet = sheet.resize((round(sheet.width * size / 2), round(sheet.height * size / 2)), Image.LANCZOS)
sheet.save('img/drape.webp', quality=int(os.environ.get('Q', 74)), method=6, alpha_quality=80)

pose = json.load(open(os.path.join(work, 'pose.json')))
W, H, FU = pose['W'], pose['H'], pose['FU']
z, u, v = (np.array(pose[k], 'f8').reshape(H, W) for k in 'zuv')
seen = z > -1e8
x = np.arange(W)


def fill(a, slope):             # carry each column on past the edges of the sheet
    a = a.copy()
    for c in range(W):
        r = np.flatnonzero(seen[:, c]); a[:r[0], c] = a[r[0], c] + (np.arange(r[0]) - r[0]) * slope; a[r[-1] + 1:, c] = a[r[-1], c] + np.arange(1, H - r[-1]) * slope
    return a


def soften(a, s):
    k = np.exp(-(np.arange(-3 * s, 3 * s + 1) / s) ** 2 / 2); k /= k.sum(); p = 3 * s
    a = np.apply_along_axis(np.convolve, 1, np.concatenate([a[:, -p:], a, a[:, :p]], 1), k, 'valid')
    return np.apply_along_axis(np.convolve, 0, np.pad(a, ((p, p), (0, 0)), mode='edge'), k, 'valid')


off = u - (x + .5) * FU / W     # thread number, less the part that grows evenly
off = (off - np.median(off) + FU / 2) % FU - FU / 2
z, off, v = soften(fill(z, 0), 2), soften(fill(off, 0), 4), soften(fill(v, 1), 4) - np.arange(H)[:, None]


def pack(a, step, scale):       # whole numbers, each as its difference from what its neighbors suggest. Folds run down, so rows can be wider apart.
    a = a[::step * 2, ::step]; n = np.round(a * scale).astype(int); g = np.pad(n, ((1, 0), (1, 0)))
    d = (n - g[:-1, 1:] - g[1:, :-1] + g[:-1, :-1]).ravel(); out = bytearray()
    for i in d:
        if -127 <= i <= 127: out.append(i & 255)
        else: out += bytes([128, i & 255, i >> 8 & 255])
    return dict(w=n.shape[1], h=n.shape[0], step=step, scale=scale, d=base64.b64encode(bytes(out)).decode())


top = [int(np.flatnonzero(seen[:, c])[0]) for c in range(0, W, 6)]   # where the sheet begins, for the free edge between the clips
json.dump(dict(tile=W, top=top, grow=FU / W, z=pack(z, 6, 12), u=pack(off, 12, 6), v=pack(v, 12, 6)), open('js/drape.json', 'w'), separators=(',', ':'))
print(f"img/drape.webp {os.path.getsize('img/drape.webp') / 1024:.0f} KB, js/drape.json {os.path.getsize('js/drape.json') / 1024:.0f} KB.")
