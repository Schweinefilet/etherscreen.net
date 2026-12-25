"""Makes img/drape.webp, the cloth behind the site name.

It is a small lighting sum, not a drawing: build a height map of a sheet hanging from clips,
find which way each point faces, and shade it. The picture repeats sideways without a seam.

    python3 -m pip install numpy pillow
    python3 tools/make-drape.py
"""
import numpy as np
from PIL import Image

W, H, S = 1440, 214, 2          # size on the page, and pixels per unit
CLIPS = 8                       # clips across one repeat; site.css spaces them the same way
BASE = np.array([38, 122, 130]) / 255   # the green everyone wears
SEED = 11

rng = np.random.default_rng(SEED)
w, h = W * S, H * S
X, Y = np.meshgrid(np.arange(w) / S, np.arange(h) / S)
v = Y / H
gap = W / CLIPS


def wave(x, cycles, phase):     # repeats every W
    return np.sin(2 * np.pi * (cycles * x / W) + phase)


def near(d):                    # sideways distance, wrapped at the seam
    return (d + W / 2) % W - W / 2


# The folds wander a little on the way down.
drift = sum(a * wave(X, c, rng.uniform(0, 6.28)) * np.sin(np.pi * v * k + rng.uniform(0, 3)) for a, c, k in [(5, 3, .8), (3, 7, 1.3), (1.6, 13, 2.1)])
U = X + drift * v

z = np.zeros_like(X)
# Long folds: uneven in width, height and lean, fuller toward the bottom.
x = 0.0
while x < W - 14:
    step = rng.uniform(30, 66)
    c, s, lean = x + step / 2, step * rng.uniform(.20, .30), rng.uniform(-9, 9)
    d = near(U - c - lean * v)
    side = 1 + .35 * np.tanh(d / s) * rng.choice([-1, 1])      # one side steeper than the other
    grow = .42 + .58 * np.clip(v * 1.5, 0, 1) ** .8
    z += rng.uniform(7, 13) * grow * np.exp(-(d / (s * side)) ** 2 / 1.6)
    x += step
# Pull from each clip: creases fan out and die away.
for i in range(CLIPS):
    c = (i + .5) * gap
    for angle in np.radians([-62, -44, -24, -8, 9, 27, 46, 63]):
        reach = rng.uniform(34, 62)
        along = near(X - c) * np.sin(angle) + (Y - 8) * np.cos(angle)
        across = near(X - c) * np.cos(angle) - (Y - 8) * np.sin(angle)
        spread = 2.2 + np.clip(along, 0, None) * .10
        z += 4.2 * np.exp(-(across / spread) ** 2) * np.exp(-np.clip(along, 0, None) / reach) * (along > -2)
# Between clips the top edge sags forward.
sag = np.sin(np.pi * ((X - gap / 2) % gap) / gap) ** 2
z += 7 * sag * np.exp(-((Y - 20) / 16) ** 2)

# Bottom edge follows the folds, with a sewn hem above it.
low = np.array([z[int(h * .8), :]])
edge = H - 11 + (low - low.mean()) * .42
hem = edge - 13
z -= 1.1 * np.exp(-((Y - hem) / 1.1) ** 2)
z += .8 * np.exp(-((Y - hem - 6) / 6) ** 2)

gy, gx = np.gradient(z, 1 / S)
gx = (np.roll(z, -1, 1) - np.roll(z, 1, 1)) * S / 2
n = np.dstack([-gx, -gy * .9, np.ones_like(z) * 1.05])
n /= np.linalg.norm(n, axis=2, keepdims=True)
light = np.array([-.52, -.50, .69]); light /= np.linalg.norm(light)
lit = np.clip((n * light).sum(2), 0, 1)


def blur(a, r):                 # wraps sideways, clamps top and bottom
    k = np.exp(-(np.arange(-3 * r, 3 * r + 1) / r) ** 2 / 2); k /= k.sum()
    f = np.fft.rfft(a, axis=1); m = np.zeros(a.shape[1]); m[:len(k)] = k; m = np.roll(m, -(len(k) // 2))
    a = np.fft.irfft(f * np.fft.rfft(m), a.shape[1], axis=1)
    p = np.pad(a, ((3 * r, 3 * r), (0, 0)), mode='edge')
    return np.apply_along_axis(lambda c: np.convolve(c, k, 'valid'), 0, p) if r < 6 else sum(p[i:i + a.shape[0]] * k[i] for i in range(len(k)))


hollow = np.clip((blur(z, 22) - z) / 9, -.5, 1)                # valleys see less light
shade = .30 + .80 * lit
shade *= 1 - .52 * np.clip(hollow, 0, 1) + .12 * np.clip(-hollow, 0, 1)
shade *= 1 - .30 * np.exp(-Y / 9)                              # the bar's shadow
shade *= 1.03 - .13 * v
thread = rng.normal(0, 1, (h, w))
weave = .5 * (thread + np.roll(thread, 1, 1)) * .012 + .007 * np.sin(X * np.pi * S / 1.5) * np.sin(Y * np.pi * S / 1.5)
stitch = np.exp(-((Y - hem) / .55) ** 2) * (np.sin(X * 2 * np.pi / 3.75) > -.2)
shade = shade * (1 + weave) + stitch * .10

rgb = BASE[None, None] * shade[..., None]
rgb += np.clip(lit - .80, 0, 1)[..., None] * np.array([.16, .22, .22])  # a little sheen
rgb = np.clip(rgb, 0, 1) ** .97
alpha = np.clip((edge - Y) * S, 0, 1)
drop = .42 * np.clip(1 - np.abs(Y - edge) / 11, 0, 1) ** 1.6 * (Y > edge)  # shadow on the page
a = np.maximum(alpha, drop)
rgb = rgb * alpha[..., None]
rgb = np.where(a[..., None] > 0, rgb / np.maximum(a, 1e-6)[..., None], 0)
out = np.dstack([np.clip(rgb, 0, 1), a]) * 255
Image.fromarray(out.round().astype('uint8'), 'RGBA').save('img/drape.webp', quality=82, method=6, alpha_quality=90)
