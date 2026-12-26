// The skeletal structure of a drug, drawn from the 2D record in PubChem. Nothing is drawn by hand.
//   node tools/structure.mjs get <drug id> <PubChem number> [number ...]   fetches the record and writes data/structures.js
//   node tools/structure.mjs ring <drug id> <PubChem number>               the same, with the atoms set out on a circle by tools/ring-layout.py
//   node tools/structure.mjs verify                                       fetches every record again and compares it with what is kept
// A drug with no single structure has { none: true } there, and its entry says why in the ledger part spec.form.
// data/structures.js keeps each record as PubChem gives it: atoms as [element, x, y, hydrogens, charge] and bonds as [from, to, order, stereo].
// The formula comes from a separate field of PubChem, and check.mjs counts the atoms in the drawing against it.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, TOOLS, load } from './lib.mjs';

const API = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/',
  AGENT = 'Mozilla/5.0 (compatible; source-checker/1.0)',
  FILE = join(ROOT, 'data', 'structures.js');
export const pubchem = cid => `https://pubchem.ncbi.nlm.nih.gov/compound/${cid}`;

// An SDF record as our list. Hydrogens are folded into the atom that carries them, except one that a wedge points at.
export function parseSdf(t) {
  const l = t.split('\n'),
    na = +l[3].slice(0, 3),
    nb = +l[3].slice(3, 6);
  const at = l
    .slice(4, 4 + na)
    .map(s => ({ el: s.slice(31, 34).trim(), x: +s.slice(0, 10), y: +s.slice(10, 20), h: 0, q: 0 }));
  const bo = l
    .slice(4 + na, 4 + na + nb)
    .map(s => [+s.slice(0, 3) - 1, +s.slice(3, 6) - 1, +s.slice(6, 9), +s.slice(9, 12)]);
  for (const s of l)
    if (s.startsWith('M  CHG')) {
      const p = s.slice(9).trim().split(/\s+/).map(Number);
      for (let i = 0; i < p.length; i += 2) at[p[i] - 1].q = p[i + 1];
    }
  const heavy = at.some(a => a.el !== 'H'),
    drop = new Set();
  if (heavy)
    for (const [a, b, , st] of bo) {
      const [h, o] = at[b].el === 'H' ? [b, a] : at[a].el === 'H' ? [a, b] : [-1];
      if (h >= 0 && !st) {
        at[o].h++;
        drop.add(h);
      }
    }
  const keep = at.map((_, i) => i).filter(i => !drop.has(i)),
    to = new Map(keep.map((i, n) => [i, n]));
  return {
    atoms: keep.map(i => {
      const a = at[i];
      return [a.el, a.x, a.y, a.h, a.q];
    }),
    bonds: bo.filter(b => !drop.has(b[0]) && !drop.has(b[1])).map(([a, b, o, s]) => [to.get(a), to.get(b), o, s])
  };
}
// Carbon, hydrogen, then the alphabet, with the charge at the end, which is how PubChem writes a formula.
export function count(m) {
  const n = {};
  let q = 0;
  for (const [el, , , h, c] of m.atoms) {
    n[el] = (n[el] ?? 0) + 1;
    if (h) n.H = (n.H ?? 0) + h;
    q += c;
  }
  const order = Object.keys(n).sort(
    (a, b) => (n.C ? (b === 'C') - (a === 'C') || (b === 'H') - (a === 'H') : 0) || (a < b ? -1 : 1)
  );
  return (
    order.map(e => e + (n[e] > 1 ? n[e] : '')).join('') +
    (q ? (q > 0 ? '+' : '-') + (Math.abs(q) > 1 ? Math.abs(q) : '') : '')
  );
}
export const pretty = f =>
  f
    .replace(/([+-])(\d*)$/, (_, s, n) => `<sup>${n}${s === '-' ? '−' : '+'}</sup>`)
    .replace(/([A-Za-z])(\d+)/g, '$1<sub>$2</sub>');

const WORDS = {
  C: 'carbon',
  H: 'hydrogen',
  N: 'nitrogen',
  O: 'oxygen',
  F: 'fluorine',
  Cl: 'chlorine',
  Br: 'bromine',
  S: 'sulfur',
  P: 'phosphorus',
  Xe: 'xenon',
  I: 'iodine'
};
export function describe(m, name) {
  const n = {};
  for (const [el] of m.atoms) if (el !== 'H') n[el] = (n[el] ?? 0) + 1;
  const parts = Object.entries(n).map(([e, k]) => `${k} ${WORDS[e] ?? e}`),
    rings = m.bonds.length - m.atoms.length + 1,
    st = new Set(m.bonds.filter(b => b[3] === 1 || b[3] === 6).map(b => b[0])).size;
  const list = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts.at(-1) : parts[0];
  return `Skeletal structure of ${name}: ${list} atom${m.atoms.length > 1 ? 's' : ''}${m.atoms.length > 1 ? `, ${rings ? rings + ' ring' + (rings > 1 ? 's' : '') : 'no ring'}` : ''}${st ? `, ${st} center${st > 1 ? 's' : ''} drawn with wedges` : ''}.`;
}

/* Drawing */
const U = 24,
  r1 = v => +v.toFixed(1);
export function svg(m, name) {
  const A = m.atoms.map(([el, x, y, h, q]) => ({ el, x: x * U, y: -y * U, h, q, nb: [] }));
  m.bonds.forEach(([a, b, o], i) => {
    A[a].nb.push([b, o, i]);
    A[b].nb.push([a, o, i]);
  });
  const single = A.length === 1,
    shown = a => single || a.el !== 'C' || a.q || !a.nb.length;
  // The smallest ring through a bond, to know which side of it a second line belongs on
  const ring = (a, b) => {
    const from = new Map([[a, null]]),
      q = [a];
    while (q.length) {
      const c = q.shift();
      for (const [n] of A[c].nb) {
        if (c === a && n === b) continue;
        if (from.has(n)) continue;
        from.set(n, c);
        if (n === b) {
          const path = [];
          for (let p = b; p !== null; p = from.get(p)) path.push(p);
          return path;
        }
        q.push(n);
      }
    }
    return null;
  };
  // Two hydrogens that PubChem puts on top of each other are turned a little around their own atoms, inside the gap between the other bonds, so the wedge keeps its meaning.
  const near = (p, me) =>
    Math.min(...A.filter(o => o !== me && (o.el !== 'C' || o.q)).map(o => Math.hypot(o.x - p.x, o.y - p.y)));
  for (const a of A)
    if (a.el === 'H' && a.nb.length === 1 && near(a, a) < 13) {
      const c = A[a.nb[0][0]],
        r = Math.hypot(a.x - c.x, a.y - c.y),
        t0 = Math.atan2(a.y - c.y, a.x - c.x),
        others = c.nb
          .map(n => A[n[0]])
          .filter(o => o !== a)
          .map(o => Math.atan2(o.y - c.y, o.x - c.x));
      let best = [near(a, a), 0];
      for (let k = -50; k <= 50; k += 5) {
        const t = t0 + (k * Math.PI) / 180;
        if (others.some(o => Math.abs(Math.atan2(Math.sin(t - o), Math.cos(t - o))) < 0.45)) continue;
        const v = near({ x: c.x + r * Math.cos(t), y: c.y + r * Math.sin(t) }, a);
        if (v > best[0] + 0.5) best = [v, k];
      }
      const t = t0 + (best[1] * Math.PI) / 180;
      a.x = c.x + r * Math.cos(t);
      a.y = c.y + r * Math.sin(t);
    }
  const F = 13,
    half = a => (a.el.length > 1 ? 9.5 : 6.6),
    lines = [],
    solid = [];
  // Where a bond stops short of a letter
  const trim = (a, ux, uy, extra = 0) => {
    if (!shown(a)) return extra;
    const w = half(a) + 1.5,
      h = 7.2;
    return Math.min(Math.abs(ux) > 0.01 ? w / Math.abs(ux) : 99, Math.abs(uy) > 0.01 ? h / Math.abs(uy) : 99) + extra;
  };
  const line = (x1, y1, x2, y2) => lines.push(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`);
  for (const [i, j, o, st] of m.bonds) {
    const a = A[i],
      b = A[j],
      dx = b.x - a.x,
      dy = b.y - a.y,
      L = Math.hypot(dx, dy),
      ux = dx / L,
      uy = dy / L,
      nx = -uy,
      ny = ux,
      t1 = trim(a, ux, uy),
      t2 = trim(b, ux, uy);
    const x1 = a.x + ux * t1,
      y1 = a.y + uy * t1,
      x2 = b.x - ux * t2,
      y2 = b.y - uy * t2;
    if (st === 1) {
      const w = 3;
      solid.push(`M${r1(x1)} ${r1(y1)}L${r1(x2 + nx * w)} ${r1(y2 + ny * w)}L${r1(x2 - nx * w)} ${r1(y2 - ny * w)}Z`);
      continue;
    }
    if (st === 6) {
      const l = L - t1 - t2,
        n = Math.max(4, Math.round(l / 3));
      for (let k = 0; k <= n; k++) {
        const f = k / n,
          w = 0.4 + 2.8 * f,
          x = x1 + ux * l * f,
          y = y1 + uy * l * f;
        line(x + nx * w, y + ny * w, x - nx * w, y - ny * w);
      }
      continue;
    }
    if (o === 1) {
      line(x1, y1, x2, y2);
      continue;
    }
    if (o === 3) {
      line(x1, y1, x2, y2);
      for (const s of [3, -3]) line(x1 + nx * s, y1 + ny * s, x2 + nx * s, y2 + ny * s);
      continue;
    }
    const rg = ring(i, j),
      oneEnd = a.nb.length === 1 || b.nb.length === 1;
    if (!rg && (oneEnd || (shown(a) && shown(b)))) {
      for (const s of [1.9, -1.9]) line(x1 + nx * s, y1 + ny * s, x2 + nx * s, y2 + ny * s);
      continue;
    }
    // One line on the axis, one on the side where the ring or most neighbors are
    const mid = rg
      ? rg.reduce((p, k) => [p[0] + A[k].x / rg.length, p[1] + A[k].y / rg.length], [0, 0])
      : (() => {
          const l = [...a.nb, ...b.nb].map(n => A[n[0]]).filter(p => p !== a && p !== b);
          return [l.reduce((s, p) => s + p.x, 0) / l.length, l.reduce((s, p) => s + p.y, 0) / l.length];
        })();
    const s = Math.sign((mid[0] - a.x) * nx + (mid[1] - a.y) * ny) || 1,
      off = 4 * s,
      c1 = shown(a) ? t1 : a.nb.length > 1 ? 3.2 : 0,
      c2 = shown(b) ? t2 : b.nb.length > 1 ? 3.2 : 0;
    line(x1, y1, x2, y2);
    line(a.x + ux * c1 + nx * off, a.y + uy * c1 + ny * off, b.x - ux * c2 + nx * off, b.y - uy * c2 + ny * off);
  }
  let x0 = 1e9,
    y0 = 1e9,
    xe = -1e9,
    ye = -1e9;
  const text = [],
    seen = (x, y) => {
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      xe = Math.max(xe, x);
      ye = Math.max(ye, y);
    };
  for (const a of A) {
    seen(a.x, a.y);
    if (!shown(a)) continue;
    const w = half(a),
      t = (x, y, s, anchor = 'middle', small = false) =>
        text.push(
          `<text x="${r1(x)}" y="${r1(y)}"${anchor === 'middle' ? '' : ` text-anchor="${anchor}"`}${small ? ' font-size="9"' : ''}>${s}</text>`
        );
    t(a.x, a.y + 4.6, a.el);
    seen(a.x - w, a.y - 8);
    seen(a.x + w, a.y + 8);
    const right = a.nb.some(n => A[n[0]].x > a.x + 6),
      left = a.nb.some(n => A[n[0]].x < a.x - 6),
      up = a.nb.some(n => A[n[0]].y < a.y - 6),
      sub = a.h > 1 ? `<tspan font-size="9" dy="3">${a.h}</tspan>` : '',
      hw = 9.5 + (a.h > 1 ? 5.5 : 0);
    let q = [a.x + w + 1, a.y - 3.5];
    if (a.h && single) {
      t(a.x + w, a.y + 4.6, 'H' + sub, 'start');
      seen(a.x + w + hw, a.y + 8);
      q[0] += hw;
    } else if (a.h) {
      if (!right) {
        t(a.x + w - 0.5, a.y + 4.6, 'H' + sub, 'start');
        seen(a.x + w + hw, a.y + 9);
        q[0] += hw;
      } else if (!left) {
        t(a.x - w + 0.5, a.y + 4.6, 'H' + sub, 'end');
        seen(a.x - w - hw, a.y + 9);
      } else {
        const y = up ? a.y + 16.5 : a.y - 7.4;
        t(a.x, y, 'H' + sub);
        seen(a.x, y - 10);
        seen(a.x, y + 3);
      }
    }
    if (a.q) {
      t(q[0], q[1], (Math.abs(a.q) > 1 ? Math.abs(a.q) : '') + (a.q > 0 ? '+' : '−'), 'start', true);
      seen(q[0] + 7, q[1] - 7);
    }
  }
  const p = 4,
    W = Math.ceil(xe - x0 + 2 * p),
    H = Math.ceil(ye - y0 + 2 * p),
    alt = describe(m, name);
  return `<svg class="mol" role="img" aria-label="${alt.replace(/"/g, '&quot;')}" width="${W}" height="${H}" viewBox="${r1(x0 - p)} ${r1(y0 - p)} ${W} ${H}" font-size="${F}" text-anchor="middle"><path fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" d="${lines.join('')}"/>${solid.length ? `<path d="${solid.join('')}"/>` : ''}${text.join('')}</svg>`;
}

/* Fetching */
const get = async u => {
  for (let i = 0; ; i++) {
    const r = await fetch(u, { headers: { 'user-agent': AGENT }, signal: AbortSignal.timeout(40000) }).catch(
      () => null
    );
    if (r?.ok) return r.text();
    if (i === 3) throw new Error(`${r?.status ?? 'no answer'} from ${u}`);
    await new Promise(d => setTimeout(d, 1500 * 2 ** i));
  }
};
export async function fetchRecord(cid) {
  const p = JSON.parse(await get(`${API}${cid}/property/Title,MolecularFormula/JSON`)).PropertyTable.Properties[0],
    m = parseSdf(await get(`${API}${cid}/record/SDF?record_type=2d`));
  await new Promise(d => setTimeout(d, 400)); // at most five requests a second are allowed
  if (count(m) !== p.MolecularFormula)
    throw new Error(`${cid}: the drawing has ${count(m)}, the record says ${p.MolecularFormula}`);
  return { cid, title: p.Title, formula: p.MolecularFormula, ...m };
}
function save(all) {
  writeFileSync(
    FILE,
    `// The structure of each drug, as PubChem records it. Written by tools/structure.mjs. Do not change by hand.\nconst STRUCTURES = {\n${Object.keys(
      all
    )
      .sort()
      .map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(all[k])}`)
      .join(',\n')}\n};\n`
  );
}
if (process.argv[1]?.endsWith('structure.mjs')) {
  const [cmd, id, ...cids] = process.argv.slice(2),
    all = { ...load().STRUCTURES };
  if (cmd === 'get') {
    all[id] = cids[0] === 'none' ? { none: true } : { parts: [] };
    for (const c of cids)
      if (c !== 'none') {
        const r = await fetchRecord(+c);
        all[id].parts.push(r);
        console.log(`${id}: ${r.title}, ${r.formula}`);
      }
    save(all);
  } else if (cmd === 'ring') {
    const r = await fetchRecord(+cids[0]),
      l = JSON.parse(
        execFileSync(join(TOOLS, 'py/bin/python'), [join(ROOT, 'tools/ring-layout.py'), cids[0]], { encoding: 'utf8' })
      );
    if (count(l) !== r.formula) throw new Error(`the ring has ${count(l)}, the record says ${r.formula}`);
    all[id] = { parts: [{ ...r, ...l, ring: true }] };
    console.log(`${id}: ${r.title}, ${r.formula}, as a ring`);
    save(all);
  } else if (cmd === 'verify') {
    let bad = 0,
      n = 0;
    for (const [k, s] of Object.entries(all))
      for (const p of s.parts ?? []) {
        n++;
        const r = await fetchRecord(p.cid);
        const what = x => JSON.stringify(p.ring ? [x.formula, count(x)] : [x.formula, x.atoms, x.bonds]);
        if (what(r) !== what(p)) {
          bad++;
          console.log(`${k}: differs from PubChem ${p.cid}`);
        }
      }
    console.log(`${n} structures compared with PubChem, ${bad} differ.`);
    process.exit(bad ? 1 : 0);
  } else console.log('get or verify. See the top of this file.');
}
