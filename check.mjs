// Run: node check.mjs
// Checks the data files before you commit: links resolve, sources exist, house rules hold.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const files = ['sources', 'drugs', 'people', 'kit', 'cases', 'events', 'terms', 'news', 'figures', 'world', 'workforce'];
const code = files.map(f => readFileSync(new URL(`data/${f}.js`, import.meta.url), 'utf8')).join('\n');
const d = vm.runInNewContext(code + '\n;({ SOURCES, CLASSES, STATUS, DRUGS, PEOPLE, KIT, CASES, EVENTS, TERMS, NEWS, WANTED, FIGURES, WORLD, WORKFORCE })');
const site = readFileSync(new URL('js/site.js', import.meta.url), 'utf8');
const shell = readFileSync(new URL('index.html', import.meta.url), 'utf8');

const problems = [];
const bad = (where, what) => problems.push(`${where}: ${what}`);
const pages = ['home', 'drugs', 'graveyard', 'labels', 'people', 'kit', 'cases', 'timeline', 'slang', 'access', 'mortality', 'sources'];
const ids = new Set(pages);
for (const [kind, list] of [['drug', d.DRUGS], ['person', d.PEOPLE], ['kit', d.KIT], ['case', d.CASES]])
  for (const x of list) { const id = `${kind}-${x.id}`; if (ids.has(id)) bad(id, 'used twice'); ids.add(id); }

const used = new Set();
const text = (where, t) => {
  if (typeof t !== 'string' || !t.trim()) return bad(where, 'empty text');
  for (const m of t.matchAll(/\[\[([^|\]]*)\|?([^\]]*)\]\]/g)) if (!ids.has(m[1]) || !m[2]) bad(where, `broken link ${m[0]}`);
  const seen = t.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');
  if (/[\u2013\u2014]|--| - /.test(seen)) bad(where, 'dash used as punctuation');
  if (/\d\s*(mg|mcg|µg|ug|ml|mL)\b|\/kg\b/.test(seen)) bad(where, 'looks like a dose');
  if (/citation needed/i.test(seen)) bad(where, 'citation needed');
  if (/ {2}/.test(seen)) bad(where, 'double space');
};
const cite = (where, keys) => {
  if (!Array.isArray(keys) && !keys?.length) return bad(where, 'no sources');
  for (const k of keys) { used.add(k); if (!Object.hasOwn(d.SOURCES, k)) bad(where, `unknown source ${k}`); }
  if (new Set(keys).size !== keys.length) bad(where, 'source listed twice');
};

for (const x of d.DRUGS) {
  const w = 'drug-' + x.id;
  for (const k of ['name', 'who', 'one', 'yearIs', 'body']) text(`${w}.${k}`, x[k]);
  if (x.disagree !== undefined) text(w + '.disagree', x.disagree);
  if (!Number.isInteger(x.year)) bad(w, 'year is not a number');
  if (!d.CLASSES[x.cls]) bad(w, 'unknown class');
  if (!d.STATUS[x.status]) bad(w, 'unknown status');
  cite(w, x.sources);
}
for (const x of d.PEOPLE) { const w = 'person-' + x.id; for (const k of ['name', 'life', 'country', 'one', 'body']) text(`${w}.${k}`, x[k]); if (x.disagree !== undefined) text(w, x.disagree); cite(w, x.sources); }
for (const x of d.KIT) { const w = 'kit-' + x.id; for (const k of ['name', 'who', 'one', 'yearIs', 'body']) text(`${w}.${k}`, x[k]); if (x.disagree !== undefined) text(w, x.disagree); cite(w, x.sources); }
for (const x of d.CASES) { const w = 'case-' + x.id; for (const k of ['name', 'where', 'one', 'happened', 'why', 'changed']) text(`${w}.${k}`, x[k]); if (!Number.isInteger(x.year)) bad(w, 'year is not a number'); if (x.disagree !== undefined) text(w, x.disagree); cite(w, x.sources); }
for (const e of d.EVENTS) { const w = 'event ' + e.on; text(w, e.text); cite(w, e.sources); if (!/^\d{4}(-\d\d(-\d\d)?)?$/.test(e.on)) bad(w, 'bad date'); }
for (const t of d.TERMS) { text('term ' + t.name, t.text); cite('term ' + t.name, t.sources); }
for (const n of d.NEWS) { text('news ' + n.title, n.text); text('news title', n.title); if (!/^https:\/\//.test(n.url)) bad('news ' + n.title, 'bad address'); if (Number.isNaN(Date.parse(n.date))) bad('news ' + n.title, 'bad date'); }
for (let i = 1; i < d.NEWS.length; i++) if (Date.parse(d.NEWS[i].date) > Date.parse(d.NEWS[i - 1].date)) bad('news', `${d.NEWS[i].title} is out of order`);
cite('access', d.FIGURES.accessSources); cite('deaths', d.FIGURES.deaths.sources); cite('labels', d.FIGURES.labelSources);
for (const [c, w] of Object.entries(d.WORKFORCE)) {
  if (!d.WORLD.places[c]) bad('workforce ' + c, 'not on the map');
  for (const [k, v] of Object.entries(w)) if (!['doctors', 'rate', 'others', 'rate2016', 'survey', 'from'].includes(k) || (typeof v !== 'number' && k !== 'from')) bad('workforce ' + c, `bad ${k}`);
}
for (const c of [...d.FIGURES.compare, ...d.FIGURES.compareHome]) if (d.WORKFORCE[c]?.rate === undefined) bad('figures', `no rate for ${c}`);
for (const [k, s] of Object.entries(d.SOURCES)) { if (!used.has(k)) bad('source ' + k, 'nothing cites it'); if (!/^https?:\/\//.test(s[1])) bad('source ' + k, 'bad address'); if (/[\u2013\u2014]/.test(s[0])) bad('source ' + k, 'dash in the label'); }
for (const m of (site + shell).matchAll(/href="#([a-z][a-z0-9-]*)"/g)) if (!ids.has(m[1])) bad('page code', `broken link #${m[1]}`);
for (const p of pages) if (!new RegExp(`^  ${p}: \\[`, 'm').test(site)) bad('page code', `no page called ${p}`);
if (/[\u2013\u2014]/.test(site + shell)) bad('page code', 'dash used as punctuation');

if (problems.length) { console.log(problems.join('\n')); console.log(`\n${problems.length} to fix`); process.exit(1); }
console.log(`All good. ${d.DRUGS.length} drugs, ${d.PEOPLE.length} people, ${d.KIT.length} pieces of kit, ${d.CASES.length} case files, ${d.EVENTS.length} events, ${d.TERMS.length} terms, ${Object.keys(d.SOURCES).length} sources.`);
