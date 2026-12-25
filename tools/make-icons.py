"""The pictures that stand for the site elsewhere: the ground of the preview cards, the tab icon and the phone icon.

    python3 -m pip install numpy pillow fonttools brotli
    python3 tools/make-icons.py work-folder

work-folder is the one tools/make-drape.sh worked in: it holds cloth.png and rail.png, the path traced cloth and bar at full size.
It writes tools/card-cloth.png, favicon.svg and apple-touch-icon.png. tools/card.mjs sets the title of each page on the first.
The letter is the e of the site's own font.
"""
import os, sys
from fontTools.pens.basePen import BasePen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFilter

work, root = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
cloth, rail = (Image.open(os.path.join(work, f)).convert('RGBA') for f in ('cloth.png', 'rail.png'))
GROUND = (15, 29, 27)


def scene(width, tall, left, zoom):
    """The bar at the top, the cloth under it, its shadow behind it."""
    w, h = round(width / zoom), round(tall / zoom)
    hung = Image.new('RGBA', (w, h)); hung.paste(cloth.crop((left, 0, left + w, min(h, cloth.height))), (0, 0))
    dark = Image.new('RGBA', (w, h), (0, 0, 0, 255)); dark.putalpha(hung.getchannel('A').filter(ImageFilter.GaussianBlur(14)).point(lambda a: a * .6))
    out = Image.new('RGBA', (w, h), GROUND + (255,)); out.alpha_composite(dark, (0, 12)); out.alpha_composite(hung); out.alpha_composite(rail.crop((left, 0, left + w, rail.height)))
    return out.convert('RGB').resize((width, tall), Image.LANCZOS)


scene(1200, 630, 640, .79).save(os.path.join(root, 'tools/card-cloth.png'), optimize=True)

font = TTFont(os.path.join(root, 'fonts/archivo-800.woff2')); glyphs = font.getGlyphSet(); e = glyphs[font.getBestCmap()[ord('e')]]
box = BoundsPen(glyphs); e.draw(box); x0, y0, x1, y1 = box.bounds


def letter(cx, cy, h):
    s = h / (y1 - y0); pen = SVGPathPen(glyphs, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
    e.draw(TransformPen(pen, (s, 0, 0, -s, cx - s * (x0 + x1) / 2, cy + s * (y0 + y1) / 2))); return pen.getCommands()


# The tab icon has to read at 16 pixels, so its folds are three soft bands in the colors of the cloth.
bands = ((0, '195f64'), (.17, '2f9397'), (.33, '1c7076'), (.5, '2f9397'), (.67, '1c7076'), (.84, '2f9397'), (1, '195f64'))
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="c">' + ''.join(f'<stop offset="{o}" stop-color="#{c}"/>' for o, c in bands)
       + '</linearGradient><linearGradient id="s" x2="0" y2="1"><stop stop-color="#9aa7aa"/><stop offset=".32" stop-color="#fff"/><stop offset=".62" stop-color="#c3cdcf"/><stop offset="1" stop-color="#5d6b70"/></linearGradient>'
       + '<linearGradient id="d" x2="0" y2="1"><stop stop-color="#03282c" stop-opacity=".7"/><stop offset="1" stop-color="#03282c" stop-opacity="0"/></linearGradient><clipPath id="k"><rect width="32" height="32" rx="6"/></clipPath></defs>'
       + '<g clip-path="url(#k)"><path fill="url(#c)" d="M0 0h32v32H0z"/><path fill="url(#d)" d="M0 5h32v5H0z"/><path fill="url(#s)" d="M0 0h32v5H0z"/></g>'
       + f'<path fill="#fff" d="{letter(16, 18.9, 16.5)}"/></svg>\n')
open(os.path.join(root, 'favicon.svg'), 'w').write(svg)

# The phone icon is large enough for the real cloth.



class Flat(BasePen):  # the outline of the letter as short straight lines
    def __init__(self, g): super().__init__(g); self.rings = []
    def _moveTo(self, p): self.rings.append([p])
    def _lineTo(self, p): self.rings[-1].append(p)
    def _curveToOne(self, a, b, c):
        p = self.rings[-1][-1]
        for i in range(1, 25): t = i / 24; self.rings[-1].append(tuple((1 - t) ** 3 * p[k] + 3 * (1 - t) ** 2 * t * a[k] + 3 * (1 - t) * t * t * b[k] + t ** 3 * c[k] for k in (0, 1)))


size, over = 180, 4; n = size * over
icon = scene(n, n, 1980, 1.9 * n / 720).convert('RGB'); pen = Flat(glyphs); h = n * .5; s = h / (y1 - y0)
e.draw(TransformPen(pen, (s, 0, 0, -s, n / 2 - s * (x0 + x1) / 2, n * .57 + s * (y0 + y1) / 2)))
mask = Image.new('L', (n, n)); area = lambda r: sum(r[i - 1][0] * r[i][1] - r[i][0] * r[i - 1][1] for i in range(len(r)))
rings = sorted(pen.rings, key=lambda r: -abs(area(r))); draw = ImageDraw.Draw(mask)
for i, r in enumerate(rings): draw.polygon(r, fill=0 if i else 255)
soft = Image.new('L', (n, n)); soft.paste(mask, (0, 6)); icon.paste((3, 40, 44), (0, 0), soft.filter(ImageFilter.GaussianBlur(14)).point(lambda a: a * .7)); icon.paste((255, 255, 255), (0, 0), mask)
icon.resize((size, size), Image.LANCZOS).save(os.path.join(root, 'apple-touch-icon.png'), optimize=True)
for f in ('tools/card-cloth.png', 'favicon.svg', 'apple-touch-icon.png'): print(f, os.path.getsize(os.path.join(root, f)) // 1024, 'KB')
