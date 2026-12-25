// Draws the site's font once, letter by letter, into tools/glyphs.json, so that the build can write preview images without a browser.
// Only needed when the font changes. Uses the same test tools as tools/browser.mjs.
import { createRequire } from 'node:module'; import { homedir } from 'node:os'; import { readFileSync, writeFileSync } from 'node:fs';
const need = createRequire(homedir() + '/.etherscreen-tools/'), puppeteer = need('puppeteer-core');
const font = readFileSync(new URL('../fonts/archivo-800.woff2', import.meta.url)).toString('base64');
const b = await puppeteer.launch({ executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true }), t = await b.newPage();
await t.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${font})}</style><p style="font:20px A">x</p>`); await t.evaluate(() => document.fonts.ready);
const chars = [...new Set([...Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)), ...Array.from({ length: 95 }, (_, i) => String.fromCharCode(161 + i)), ...'’‘“”ōūŌāīŠšžŽćčńłŁşğıőű'])].join('');
const out = {};
for (const size of [84, 40]) out[size] = await t.evaluate((chars, size) => {
  const c = document.createElement('canvas'), H = Math.round(size * 1.3), base = size; c.height = H; c.width = size * 2; const x = c.getContext('2d', { willReadFrequently: true }), r = {};
  for (const ch of chars) {
    x.clearRect(0, 0, c.width, H); x.font = `${size}px A`; x.fillStyle = '#000'; const w = Math.ceil(x.measureText(ch).width); x.fillText(ch, 0, base);
    const d = x.getImageData(0, 0, Math.max(w, 1), H).data; let s = '';
    for (let i = 3; i < d.length; i += 4) s += (d[i] >> 4).toString(16);
    r[ch] = [w, s.replace(/(.)\1{3,}/g, (m, a) => { let o = ''; for (let n = m.length; n > 0; n -= 35) o += a.toUpperCase() + '~' + Math.min(n, 35).toString(36); return o; })];
  }
  return { H, r };
}, chars, size);
writeFileSync(new URL('./glyphs.json', import.meta.url), JSON.stringify(out)); await b.close();
