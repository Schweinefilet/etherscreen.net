// Draws the site's font once, letter by letter, into tools/glyphs.json, so that the build can write preview images without a browser.
// Only needed when the font changes. Uses the same test tools as tools/browser.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import { launch } from './browser.mjs';
const font = readFileSync(new URL('../fonts/archivo-800.woff2', import.meta.url)).toString('base64'),
  b = await launch(),
  t = await b.newPage();
await t.setContent(
  `<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${font})}</style><p style="font:20px A">x</p>`
);
await t.evaluate(() => document.fonts.ready);
const chars = [
  ...new Set([
    ...Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)),
    ...Array.from({ length: 95 }, (_, i) => String.fromCharCode(161 + i)),
    ...'’‘“”ōūŌāīŠšžŽćčńłŁşğıőű'
  ])
].join('');
const out = {};
for (const [size, set] of [
  [124, 'etherscreen.net?'],
  [92, chars],
  [62, chars],
  [32, chars]
])
  out[size] = await t.evaluate(
    (chars, size) => {
      const c = document.createElement('canvas'),
        H = Math.round(size * 1.3),
        base = size;
      c.height = H;
      c.width = size * 2;
      const x = c.getContext('2d', { willReadFrequently: true }),
        r = {};
      for (const ch of chars) {
        x.clearRect(0, 0, c.width, H);
        x.font = `${size}px A`;
        x.fillStyle = '#000';
        const adv = x.measureText(ch).width,
          w = Math.ceil(adv);
        x.fillText(ch, 0, base);
        const d = x.getImageData(0, 0, Math.max(w, 1), H).data;
        let s = '';
        for (let i = 3; i < d.length; i += 4) s += (d[i] >> 4).toString(16);
        r[ch] = [
          w,
          s.replace(/(.)\1{3,}/g, (m, a) => {
            let o = '';
            for (let n = m.length; n > 0; n -= 35) o += a.toUpperCase() + '~' + Math.min(n, 35).toString(36);
            return o;
          }),
          +adv.toFixed(2)
        ];
      }
      return { H, r };
    },
    set,
    size
  );
// How much closer or wider each pair of letters stands, in thousandths of the size
out.kern = await t.evaluate(() => {
  const x = document.createElement('canvas').getContext('2d'),
    l = [...Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)), '’'],
    k = {};
  x.font = '1000px A';
  const w = s => x.measureText(s).width;
  for (const a of l)
    for (const b of l) {
      const d = Math.round(w(a + b) - w(a) - w(b));
      if (Math.abs(d) > 3) k[a + b] = d;
    }
  return k;
});
writeFileSync(new URL('./glyphs.json', import.meta.url), JSON.stringify(out));
await b.close();
