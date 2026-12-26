// The preview image of a page, 1200 by 630: the title set on the cloth of the header. The cloth is tools/card-cloth.png, made by tools/make-icons.py.
// Plain Node, nothing to install. It writes a JPEG, because a photograph as a PNG is ten times the size.
import { inflateSync } from 'node:zlib';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const W = 1200,
  H = 630,
  here = f => new URL(f, import.meta.url);

/* The ground */
function png(buf) {
  // 8 bits a channel, no interlace, which is what make-icons.py writes
  let p = 8,
    w,
    h,
    kind;
  const data = [];
  let pal;
  while (p < buf.length) {
    const n = buf.readUInt32BE(p),
      t = buf.toString('latin1', p + 4, p + 8),
      b = buf.subarray(p + 8, p + 8 + n);
    if (t === 'IHDR') {
      w = b.readUInt32BE(0);
      h = b.readUInt32BE(4);
      kind = b[9];
    } else if (t === 'PLTE') pal = b;
    else if (t === 'IDAT') data.push(b);
    p += 12 + n;
  }
  const ch = { 0: 1, 2: 3, 3: 1, 6: 4 }[kind],
    raw = inflateSync(Buffer.concat(data)),
    line = w * ch,
    px = new Uint8Array(line * h),
    out = new Uint8Array(w * h * 3);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (line + 1)],
      at = y * (line + 1) + 1;
    for (let i = 0; i < line; i++) {
      const a = i >= ch ? px[y * line + i - ch] : 0,
        b = y ? px[(y - 1) * line + i] : 0,
        c = i >= ch && y ? px[(y - 1) * line + i - ch] : 0,
        q = a + b - c,
        pa = Math.abs(q - a),
        pb = Math.abs(q - b),
        pc = Math.abs(q - c);
      px[y * line + i] = raw[at + i] + [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f];
    }
  }
  for (let i = 0; i < w * h; i++)
    for (let k = 0; k < 3; k++) out[i * 3 + k] = kind === 3 ? pal[px[i] * 3 + k] : px[i * ch + (ch > 2 ? k : 0)];
  return out;
}

/* JPEG, baseline, full color detail */
const ZIG = [
  0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28,
  35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51, 58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47,
  55, 62, 63
];
const Q = 84,
  scale = q => q.map(v => Math.min(255, Math.max(1, Math.floor((v * (200 - 2 * Q) + 50) / 100))));
const QY = scale([
  16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51,
  87, 80, 62, 18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101,
  72, 92, 95, 98, 112, 100, 103, 99
]);
// prettier-ignore
const QC = scale([
  17, 18, 24, 47, 99, 99, 99, 99, 18, 21, 26, 66, 99, 99, 99, 99, 24, 26, 56, 99, 99, 99, 99, 99, 47, 66, 99, 99, 99,
  99, 99, 99, ...Array(32).fill(99)
]);
const hex = s => [...Buffer.from(s, 'hex')];
const DC = [
  [0, 1, 5, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
];
const AC = [
  [0, 2, 1, 3, 3, 2, 4, 3, 5, 5, 4, 4, 0, 0, 1, 125],
  hex(
    '01020300041105122131410613516107227114328191a1082342b1c11552d1f02433627282090a161718191a25262728292a3435363738393a434445464748494a535455565758595a636465666768696a737475767778797a838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9fa'
  )
];
const codes = ([n, v]) => {
  const o = [];
  let c = 0,
    k = 0;
  for (let l = 1; l <= 16; l++) {
    for (let i = 0; i < n[l - 1]; i++) o[v[k++]] = [c++, l];
    c <<= 1;
  }
  return o;
};
const HD = codes(DC),
  HA = codes(AC);
const COS = Array.from({ length: 64 }, (_, i) => {
  const u = i >> 3,
    x = i & 7;
  return Math.cos(((2 * x + 1) * u * Math.PI) / 16) * (u ? 0.5 : Math.SQRT1_2 / 2);
});
const tmp = new Float64Array(64),
  one = new Float64Array(64);
function block(px, bx, by, c) {
  // One 8 by 8 square of one channel, as rounded numbers in zigzag order
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++) {
      const i = (Math.min(H - 1, by * 8 + y) * W + Math.min(W - 1, bx * 8 + x)) * 3,
        r = px[i],
        g = px[i + 1],
        b = px[i + 2];
      one[y * 8 + x] =
        c === 0
          ? 0.299 * r + 0.587 * g + 0.114 * b - 128
          : c === 1
            ? -0.168736 * r - 0.331264 * g + 0.5 * b
            : 0.5 * r - 0.418688 * g - 0.081312 * b;
    }
  for (let y = 0; y < 8; y++)
    for (let u = 0; u < 8; u++) {
      let s = 0;
      for (let x = 0; x < 8; x++) s += one[y * 8 + x] * COS[u * 8 + x];
      tmp[y * 8 + u] = s;
    }
  const q = c ? QC : QY,
    out = new Int16Array(64);
  for (let k = 0; k < 64; k++) {
    const v = ZIG[k] >> 3,
      u = ZIG[k] & 7;
    let s = 0;
    for (let y = 0; y < 8; y++) s += tmp[y * 8 + u] * COS[v * 8 + y];
    out[k] = Math.round(s / q[ZIG[k]]);
  }
  return out;
}
const BW = Math.ceil(W / 8),
  BH = Math.ceil(H / 8);
function jpeg(blocks) {
  const seg = (m, d) =>
      Buffer.concat([Buffer.from([255, m, (d.length + 2) >> 8, (d.length + 2) & 255]), Buffer.from(d)]),
    body = [];
  let acc = 0,
    n = 0;
  const put = (v, l) => {
    for (let i = l - 1; i >= 0; i--) {
      acc = (acc << 1) | ((v >> i) & 1);
      if (++n === 8) {
        body.push(acc);
        if (acc === 255) body.push(0);
        acc = 0;
        n = 0;
      }
    }
  };
  const num = v => {
      const a = Math.abs(v),
        l = a ? 32 - Math.clz32(a) : 0;
      return [l, v < 0 ? v + (1 << l) - 1 : v];
    },
    last = [0, 0, 0];
  for (let i = 0; i < BW * BH; i++)
    for (let c = 0; c < 3; c++) {
      const b = blocks[i * 3 + c],
        [l, v] = num(b[0] - last[c]);
      last[c] = b[0];
      put(...HD[l]);
      put(v, l);
      let zero = 0,
        end = 63;
      while (end && !b[end]) end--;
      for (let k = 1; k <= end; k++) {
        if (!b[k]) {
          zero++;
          continue;
        }
        while (zero > 15) {
          put(...HA[240]);
          zero -= 16;
        }
        const [l, v] = num(b[k]);
        put(...HA[(zero << 4) | l]);
        put(v, l);
        zero = 0;
      }
      if (end < 63) put(...HA[0]);
    }
  while (n) put(1, 1);
  return Buffer.concat([
    Buffer.from([255, 216]),
    seg(224, [74, 70, 73, 70, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0]),
    seg(219, [0, ...ZIG.map(i => QY[i])]),
    seg(219, [1, ...ZIG.map(i => QC[i])]),
    seg(192, [8, H >> 8, H & 255, W >> 8, W & 255, 3, 1, 17, 0, 2, 17, 1, 3, 17, 1]),
    seg(196, [0, ...DC[0], ...DC[1]]),
    seg(196, [16, ...AC[0], ...AC[1]]),
    seg(218, [3, 1, 0, 2, 0, 3, 0, 0, 63, 0]),
    Buffer.from(body),
    Buffer.from([255, 217])
  ]);
}

/* Type */
let G, ground, base;
const un = {};
const start = () => {
  if (G) return;
  G = JSON.parse(readFileSync(here('./glyphs.json'), 'utf8'));
  ground = png(readFileSync(here('./card-cloth.png')));
  base = [];
  for (let y = 0; y < BH; y++)
    for (let x = 0; x < BW; x++) for (let c = 0; c < 3; c++) base.push(block(ground, x, y, c));
};
const glyph = (size, ch) =>
  (un[size + ch] ??= (() => {
    const [w, s, adv] = G[size].r[ch] ?? G[size].r[ch.normalize('NFD')[0]] ?? G[size].r['?'];
    return [
      w,
      Uint8Array.from(
        s.replace(/(.)~(.)/g, (_, a, n) => a.toLowerCase().repeat(parseInt(n, 36))),
        c => parseInt(c, 16) * 17
      ),
      adv
    ];
  })());
const step = (size, a, b) =>
  glyph(size, a)[2] + (b ? ((G.kern[a + b] ?? 0) * size) / 1000 : 0) - (size > 40 ? size * 0.018 : 0);
const width = (t, size) => {
  const c = [...t];
  return c.reduce((n, a, i) => n + step(size, a, c[i + 1]), 0);
};
const wrap = (t, size, max) => {
  const lines = [''];
  for (const w of t.split(' ')) {
    const s = (lines.at(-1) + ' ' + w).trim();
    if (width(s, size) <= max || !lines.at(-1)) lines[lines.length - 1] = s;
    else lines.push(w);
  }
  return lines;
};
const blur = (a, r) => {
  const b = new Float32Array(a.length),
    n = 2 * r + 1;
  for (let y = 0; y < H; y++) {
    let s = 0;
    for (let x = -r; x < W; x++) {
      if (x + r < W) s += a[y * W + x + r];
      if (x - r - 1 >= 0) s -= a[y * W + x - r - 1];
      if (x >= 0) b[y * W + x] = s / n;
    }
  }
  for (let x = 0; x < W; x++) {
    let s = 0;
    for (let y = -r; y < H; y++) {
      if (y + r < H) s += b[(y + r) * W + x];
      if (y - r - 1 >= 0) s -= b[(y - r - 1) * W + x];
      if (y >= 0) a[y * W + x] = s / n;
    }
  }
  return a;
};

export function card(title, section) {
  // A card costs a tenth of a second, so those that have not changed are kept between builds, outside the site
  const store = join(tmpdir(), 'etherscreen-cards'),
    key = join(
      store,
      createHash('sha1')
        .update(
          [
            title,
            section,
            ...['./card.mjs', './glyphs.json', './card-cloth.png'].map(
              f =>
                (stamp[f] ??= createHash('sha1')
                  .update(readFileSync(here(f)))
                  .digest('hex'))
            )
          ].join('|')
        )
        .digest('hex') + '.jpg'
    );
  if (existsSync(key)) return readFileSync(key);
  start();
  const ink = new Float32Array(W * H),
    pale = new Float32Array(W * H),
    home = title === 'etherscreen.net',
    LEFT = 64;
  const put = (t, size, x, y, on) => {
    const c = [...t];
    c.forEach((ch, i) => {
      const [w, s] = glyph(size, ch),
        h = G[size].H,
        x0 = Math.round(x);
      for (let r = 0; r < h; r++)
        for (let j = 0; j < w; j++) {
          const a = s[r * w + j];
          if (a && y + r < H && x0 + j < W) {
            const p = (y + r) * W + x0 + j;
            on[p] = Math.max(on[p], a / 255);
          }
        }
      x += step(size, ch, c[i + 1]);
    });
  };
  const foot = 500; // the last line of the title stands this far down, above the seam
  if (home) {
    put(title, 124, LEFT, 268, ink);
    put('The ultimate anesthesiology site.', 32, LEFT + 5, 428, ink);
  } else {
    const size = wrap(title, 92, W - 2 * LEFT).length <= 3 ? 92 : 62,
      lines = wrap(title, size, W - 2 * LEFT).slice(0, 5),
      gap = Math.round(size * 1.08);
    lines.forEach((l, i) => put(l, size, LEFT, foot - size - gap * (lines.length - 1 - i), ink));
    put('etherscreen.net', 32, LEFT + 2, H - 47, pale);
    if (section) put(section, 32, W - LEFT - width(section, 32), H - 47, pale);
  }
  const near = blur(blur(ink.slice(), 5), 5),
    far = blur(blur(ink.slice(), 14), 14),
    px = ground.slice(),
    dirty = new Uint8Array(BW * BH);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const p = y * W + x,
        a = ink[p],
        b = pale[p],
        up = y > 1 ? p - 2 * W : p,
        dark = Math.min(0.78, near[up] * 0.75 + far[p] * 0.6);
      if (!a && !b && dark < 0.004) continue;
      dirty[(y >> 3) * BW + (x >> 3)] = 1;
      for (let k = 0; k < 3; k++) {
        let v = px[p * 3 + k];
        v += ([3, 34, 38][k] - v) * dark;
        v += (255 - v) * a;
        v += ([196, 216, 211][k] - v) * b;
        px[p * 3 + k] = v;
      }
    }
  const blocks = base.slice();
  for (let i = 0; i < BW * BH; i++)
    if (dirty[i]) for (let c = 0; c < 3; c++) blocks[i * 3 + c] = block(px, i % BW, Math.floor(i / BW), c);
  const out = jpeg(blocks);
  mkdirSync(store, { recursive: true });
  writeFileSync(key, out);
  return out;
}
const stamp = {};
