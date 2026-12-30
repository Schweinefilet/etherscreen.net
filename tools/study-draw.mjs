// node tools/study-draw.mjs <seed> <drug ids...> > /tmp/check-batch.json
// This is the batch check. The final site sample still goes through review.mjs.
import { ROOT, load, ledger, cites } from './lib.mjs';
import { rows, citations, missing } from './numbers.mjs';

const [seed, ...ids] = process.argv.slice(2);
if (!/^\d+$/.test(seed) || !Number.isSafeInteger(+seed) || !ids.length || new Set(ids).size !== ids.length)
  throw new Error('Supply an integer seed and one or more distinct drug ids');

// Keep the original sequence so the first two batches can be drawn again.
let state = +seed;
const random = () => (state = (state * 1103515245 + 12345) % 2147483648) / 2147483648;
const d = load(), draw = [];
const source = c => ({ key: c.source, address: d.SOURCES[c.source][1], quote: c.quote });

for (const drug of ids) {
  const study = ledger(ROOT, 'study', drug);
  if (!study?.length || !d.STUDY[drug]?.length) throw new Error('Missing study or ledger for ' + drug);
  const add = row => draw.push({ drug, ...row, row: draw.length + 1 });
  for (const r of ledger(ROOT, 'drug', drug).filter(r => r.part === 'dose'))
    add({ kind: 'dose', heading: r.heading, note: r.note, says: r.text, sources: cites(r).map(source) });

  const numbers = d.NUMBERS.drugs.find(x => x.id === drug);
  if (numbers) for (const { key, v } of rows(numbers)) {
    if (missing(v)) continue;
    const says = `${key}: ${v.value} ${v.unit} ${v.context ?? ''} ${v.route ?? ''}. Studied in: ${v.studied}${v.direction ? ' (' + v.direction + ')' : ''}`;
    add({ kind: 'number', says, sources: citations(v).map(source) });
  }

  const all = [], rest = [];
  for (const r of study) (/\d/.test(r.text) || r.observation ? all : rest).push(r);
  for (let i = 0; i < 20 && rest.length; i++) all.push(rest.splice(Math.floor(random() * rest.length), 1)[0]);
  for (const r of all) {
    const label = r.direction && d.STUDY[drug].find(c => c.id === r.part).label;
    const says = [r.direction && `${label}: ${r.direction} (${r.context})`, r.text, r.observation].filter(Boolean).join(' ');
    add({ kind: 'claim', id: r.part, says, sources: cites(r).map(source) });
  }
}
console.error(`${draw.length} rows, seed ${seed}, ${ids.join(', ')}`);
process.stdout.write(JSON.stringify(draw, null, 1));
