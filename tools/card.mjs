// The preview image for a page: the steel bar, the cloth's color and the title. 1200 by 630, drawn here pixel by pixel.
import { deflateSync, crc32 } from 'node:zlib';
import { readFileSync } from 'node:fs';
const G = JSON.parse(readFileSync(new URL('./glyphs.json', import.meta.url), 'utf8')), W = 1200, H = 630, un = {};
const glyph = (size, ch) => un[size + ch] ??= (() => { const [w, s] = G[size].r[ch] ?? G[size].r[ch.normalize('NFD')[0]] ?? G[size].r['?']; return [w, s.replace(/(.)~(.)/g, (_, a, n) => a.toLowerCase().repeat(parseInt(n, 36)))]; })();
const width = (t, size) => [...t].reduce((n, c) => n + glyph(size, c)[0], 0);
// Palette: 0 to 15 white on the cloth, 16 to 31 pale on the cloth, 32 on for the bar and the folds.
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)), CLOTH = [14, 96, 100], DARK = [12, 26, 25];
const PAL = [...Array.from({ length: 16 }, (_, i) => mix(CLOTH, [255, 255, 255], i / 15)), ...Array.from({ length: 16 }, (_, i) => mix(DARK, [207, 224, 220], i / 15)), ...Array.from({ length: 24 }, (_, i) => { const t = i / 23; return t < .24 ? mix([111, 127, 130], [247, 250, 250], t / .24) : t < .52 ? mix([247, 250, 250], [180, 192, 194], (t - .24) / .28) : mix([180, 192, 194], [54, 69, 74], (t - .52) / .48); }), [68, 84, 90], [226, 233, 234]];
const chunk = (type, data) => { const b = Buffer.concat([Buffer.from(type), data]), o = Buffer.alloc(b.length + 8); o.writeUInt32BE(data.length); b.copy(o, 4); o.writeUInt32BE(crc32(b) >>> 0, b.length + 4); return o; };
const wrap = (t, size, max) => { const lines = ['']; for (const w of t.split(' ')) { const s = (lines.at(-1) + ' ' + w).trim(); if (width(s, size) <= max || !lines.at(-1)) lines[lines.length - 1] = s; else lines.push(w); } return lines; };
export function card(title, section) {
  const px = Buffer.alloc(W * H, 0);
  for (let y = 0; y < 24; y++) px.fill(32 + y, y * W, y * W + W);
  for (let x = 120; x < W; x += 240) for (let y = 0; y < 44; y++) { const w = 22 - Math.floor(y / 9); for (let i = -w; i <= w; i++) px[y * W + x + i] = Math.abs(i) === w || y === 43 || (y > 28 && y % 6 === 0) ? 56 : 57; }
  px.fill(16, (H - 96) * W);
  const put = (t, size, x, y, base) => { for (const c of t) { const [w, s] = glyph(size, c); for (let r = 0; r < G[size].H; r++) for (let i = 0; i < w; i++) { const a = parseInt(s[r * w + i], 16); if (a) px[(y + r) * W + x + i] = base + a; } x += w; } };
  const size = wrap(title, 84, W - 140).length <= 4 ? 84 : 40, lines = wrap(title, size, W - 140).slice(0, 8), step = Math.round(size * 1.12);
  let y = Math.round((H - 96 + 44) / 2 - lines.length * step / 2); for (const l of lines) { put(l, size, 70, y, 0); y += step; }
  put('etherscreen.net', 40, 70, H - 74, 16); if (section) put(section, 40, W - 70 - width(section, 40), H - 74, 16);
  const raw = Buffer.alloc((W + 1) * H); for (let r = 0; r < H; r++) px.copy(raw, r * (W + 1) + 1, r * W, r * W + W);
  const head = Buffer.alloc(13); head.writeUInt32BE(W); head.writeUInt32BE(H, 4); head[8] = 8; head[9] = 3;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('PLTE', Buffer.from(PAL.flat())), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
