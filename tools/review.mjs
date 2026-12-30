// Draws the claims for a review and keeps its log. GOAL.md section 11 says how a review works.
//   node tools/review.mjs draw <scope> <count> [seed]   scope is m1 to m9, or site. Writes reviews/draw-<scope>.json for a fresh reader
//     --study=80   draws that many more from the ledgers of the longer drug pages (evidence/study-*.json). Without it they are in the pool with the rest
//     --only=ketamine,etomidate   draws only from the pages of these drugs, for the check of a batch
//   node tools/review.mjs log <scope> <answers.json>    checks the answers against the draw and writes reviews/review-<date>-<scope>.json
//   node tools/review.mjs fixed <review.json> <row> <what was done>   marks a miss as fixed
// The reader opens each source and answers three questions for each row: says (does the page say this), more (does our sentence say more than the page), exact (is the quote exact).
// The draw is random with a printed seed. Entries that no review has covered yet count three times.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, load, entries, ROWS, ledger, cites, bare } from './lib.mjs';

const flags = Object.fromEntries(process.argv.filter(a => /^--\w+=/.test(a)).map(a => a.slice(2).split('='))),
  [cmd, scope, ...rest] = process.argv.slice(2).filter(a => !/^--\w+=/.test(a)),
  dir = join(ROOT, 'reviews');
mkdirSync(dir, { recursive: true });
const read = f => JSON.parse(readFileSync(f, 'utf8')),
  logs = () =>
    readdirSync(dir)
      .filter(f => /^review-.*\.json$/.test(f))
      .map(f => read(join(dir, f)));
const random = seed => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
if (cmd === 'draw') {
  const n = +rest[0],
    seed = +(rest[1] ?? Math.floor(Math.random() * 1e6)),
    d = load(),
    rnd = random(seed),
    before = new Set(logs().flatMap(l => l.rows.map(r => r.ref)));
  const refs = [
      ...entries(d).map(e => [e.kind, e.x.id]),
      ...Object.keys(d.STUDY ?? {}).map(id => ['study', id]),
      ...Object.keys(ROWS).flatMap(k => d[ROWS[k].list].map(x => [k, x.id]))
    ],
    pool = [],
    only = flags.only?.split(',');
  for (const [k, id] of refs.filter(([k, id]) => !only || (['drug', 'study'].includes(k) && only.includes(id))))
    for (const r of ledger(ROOT, k, id) ?? [])
      if (r.type === 'claim' && r.part !== 'spec.formula')
        for (let i = before.has(`${k}-${id}`) ? 1 : 3; i--;) pool.push([`${k}-${id}`, r]);
  const rows = [],
    seen = new Set();
  const total = n + +(flags.study ?? 0);
  while (rows.length < total && pool.length) {
    // The rows for --study come first, only from the longer drug pages
    const from = rows.length < +(flags.study ?? 0) ? pool.map((p, i) => [p, i]).filter(([p]) => p[0].startsWith('study-') && p[0] !== 'study-propofol') : null;
    if (from && !from.length) throw new Error('not enough study claims');
    const at = from ? from[Math.floor(rnd() * from.length)][1] : Math.floor(rnd() * pool.length),
      [ref, r] = pool.splice(at, 1)[0],
      key = ref + r.part + r.text;
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push({
      row: rows.length + 1,
      ref,
      part: r.part,
      text: r.text,
      reads: [r.direction && `${d.STUDY[ref.slice(6)]?.find(c => c.id === r.part)?.label}: ${r.direction} (${r.context})`, bare(r.text), r.observation].filter(Boolean).join('. '),
      sources: cites(r).map(c => ({ key: c.source, address: d.SOURCES[c.source][1], quote: c.quote }))
    });
  }
  writeFileSync(
    join(dir, `draw-${scope}.json`),
    JSON.stringify({ scope, seed, drawn: new Date().toISOString(), rows }, null, 1) + '\n'
  );
  console.log(`${rows.length} claims drawn with seed ${seed} into reviews/draw-${scope}.json`);
} else if (cmd === 'log') {
  const draw = read(join(dir, `draw-${scope}.json`)),
    given = Object.fromEntries(read(rest[0]).map(a => [a.row, a])),
    bad = [];
  const rows = draw.rows.map(r => {
    const a = given[r.row];
    if (!a || ['says', 'more', 'exact'].some(k => typeof a[k] !== 'boolean')) {
      bad.push(r.row);
      return r;
    }
    return {
      ref: r.ref,
      part: r.part,
      text: r.text,
      sources: r.sources,
      says: a.says,
      more: a.more,
      exact: a.exact,
      ...(a.note && { note: a.note })
    };
  });
  if (bad.length) {
    console.log(`No full answer for rows ${bad.join(', ')}`);
    process.exit(1);
  }
  const f = `review-${new Date().toISOString().slice(0, 10)}-${scope}${existsSync(join(dir, `review-${new Date().toISOString().slice(0, 10)}-${scope}.json`)) ? '-' + Date.now() : ''}.json`;
  writeFileSync(
    join(dir, f),
    JSON.stringify({ when: new Date().toISOString(), scope, seed: draw.seed, rows }, null, 1) + '\n'
  );
  const miss = rows.map((r, i) => [i, r]).filter(([, r]) => !r.says || r.more || !r.exact);
  console.log(`reviews/${f}: ${rows.length} claims, ${miss.length} wrong`);
  for (const [i, r] of miss) console.log(`  row ${i}: ${r.ref} "${bare(r.text)}" ${r.note ?? ''}`);
} else if (cmd === 'fixed') {
  const f = join(ROOT, scope),
    log = read(f),
    [i, ...what] = rest;
  log.rows[+i].fixed = what.join(' ');
  writeFileSync(f, JSON.stringify(log, null, 1) + '\n');
  console.log('Noted.');
} else console.log('draw, log or fixed. See the top of this file.');
