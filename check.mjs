// Run: node check.mjs
// Checks the data files: links resolve, sources exist, every field an entry needs is there, house rules hold.
import { problems as numberProblems, textProblems, rows, citations } from './tools/numbers.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { sections } from './tools/pages/drug.mjs';
import { safetyProblems } from './tools/study-safety.mjs';
import { count } from './tools/structure.mjs';
import {
  KINDS,
  ROWS,
  ROOT,
  load,
  ledger,
  entries,
  slug,
  style,
  plainRoute,
  linksIn,
  partsOf,
  counts,
  documentAt
} from './tools/lib.mjs';
import { faults as openDataFaults } from './tools/open-data.mjs';

const d = load(),
  problems = [],
  used = new Set(),
  bad = (where, what) => problems.push(`${where}: ${what}`);
const PAGES = [
  'home',
  'drugs',
  'numbers',
  'graveyard',
  'labels',
  'people',
  'kit',
  'cases',
  'timeline',
  'slang',
  'terms',
  'access',
  'mortality',
  'sources',
  'news',
  'countries',
  'trees',
  'reports',
  'compare',
  'waveforms',
  'about',
  'method',
  'corrections',
  'changes',
  'disclaimer',
  'data',
  'fields',
  'techniques',
  'ideas',
  'job',
  'places',
  'documents',
  'myths',
  'culture',
  'hard-history'
];
const ids = new Set(PAGES),
  all = entries(d);
for (const { ref, x } of all) {
  if (ids.has(ref)) bad(ref, 'used twice');
  ids.add(ref);
  if (x.id !== slug(x.id)) bad(ref, 'the id needs plain small letters and hyphens');
}
for (const k of Object.keys(ROWS)) {
  const seen = new Set();
  for (const x of d[ROWS[k].list]) {
    if (!x.id) bad(`${k} ${x.name ?? x.on ?? x.title}`, 'no id');
    if (seen.has(x.id)) bad(`${k}-${x.id}`, 'used twice');
    seen.add(x.id);
  }
}
for (const t of d.TERMS) ids.add('term-' + t.id);

const text = (where, t, entry = true, part = '') => {
  if (typeof t !== 'string' || !t.trim()) return bad(where, 'empty text');
  for (const m of t.matchAll(/\[\[([^|\]]*)\|?([^\]]*)\]\]/g))
    if (!ids.has(m[1]) || !m[2]) bad(where, `broken link ${m[0]}`);
  for (const s of style(t, { entry, part })) bad(where, s);
};
const cite = (where, keys) => {
  if (!Array.isArray(keys) || !keys.length) return bad(where, 'no sources');
  for (const k of keys) {
    used.add(k);
    if (!Object.hasOwn(d.SOURCES, k)) bad(where, `unknown source ${k}`);
  }
  if (new Set(keys).size !== keys.length) bad(where, 'source listed twice');
};

const NEEDS = {
  drug: ['cls', 'who', 'status', 'yearIs'],
  person: ['life', 'country'],
  kit: ['yearIs', 'who'],
  case: ['where'],
  tech: ['who'],
  idea: ['who'],
  place: ['where'],
  doc: ['who'],
  culture: ['type']
};
const YEARS = { drug: 'year', kit: 'year', case: 'year', person: 'born', doc: 'year' };
for (const { kind, x, ref } of all) {
  text(ref + '.name', x.name);
  for (const [part, t] of partsOf(kind, x)) text(`${ref}.${part}`, t, true, part);
  for (const p of ['one', ...KINDS[kind].parts]) if (!x[p]) bad(ref, `no ${p}`);
  for (const k of NEEDS[kind] ?? []) if (!x[k]) bad(ref, `no ${k}`);
  // A person whose dates were searched for and not found has an "order" instead of a birth year. It only sets their place in lists and is never shown.
  if (
    YEARS[kind] &&
    !Number.isInteger(x[YEARS[kind]]) &&
    !(kind === 'person' && x.life === 'Dates not found' && Number.isInteger(x.order))
  )
    bad(ref, `${YEARS[kind]} is not a number`);
  if (kind !== 'page' || x.sources) cite(ref, x.sources);
}
for (const x of d.DRUGS) {
  if (!d.CLASSES[x.cls]) bad('drug-' + x.id, 'unknown class');
  if (!d.STATUS[x.status]) bad('drug-' + x.id, 'unknown status');
  if (x.from && !d.DRUGS.some(o => o.id === x.from)) bad('drug-' + x.id, `came from ${x.from}, which has no entry`);
}
// Every drug shows its formula and structure. The atoms in the drawing are counted against the formula, and the formula in the entry has to be that one.
for (const x of d.DRUGS) {
  const s = d.STRUCTURES[x.id],
    w = 'drug-' + x.id;
  if (!s) {
    bad(w, 'no structure. Run node tools/structure.mjs get');
    continue;
  }
  if (s.none) {
    if (!x.spec?.form) bad(w, 'has no structure and does not say why');
    continue;
  }
  for (const p of s.parts) {
    if (count(p) !== p.formula) bad(w, `the drawing has ${count(p)}, the formula is ${p.formula}`);
    if (!x.spec?.formula?.split(' ').includes(p.formula)) bad(w, `the entry does not give the formula ${p.formula}`);
    if (!d.SOURCES['pc' + p.cid]) bad(w, `no source for PubChem ${p.cid}`);
  }
}
for (const k of Object.keys(d.STRUCTURES)) if (!d.DRUGS.some(x => x.id === k)) bad('structure ' + k, 'no such drug');
for (const x of d.PEOPLE)
  for (const t of [...(x.teachers ?? []), ...(x.students ?? [])])
    if (!d.PEOPLE.some(o => o.id === t)) bad('person-' + x.id, `no person called ${t}`);
for (const x of d.CASES) {
  if (x.cause && !d.CAUSES[x.cause]) bad('case-' + x.id, 'unknown cause');
}
for (const x of d.PLACES)
  if (!(Math.abs(x.lat) <= 90 && Math.abs(x.lon) <= 180)) bad('place-' + x.id, 'no position for the map');
for (const e of d.EVENTS) {
  const w = 'event ' + e.on;
  text(w, e.text);
  cite(w, e.sources);
  if (!/^\d{4}(-\d\d(-\d\d)?)?$/.test(e.on) || (e.on.length === 10 && Number.isNaN(Date.parse(e.on))))
    bad(w, 'bad date');
  if (!e.kind) bad(w, 'no kind');
}
for (const t of d.TERMS) {
  text('term ' + t.name, t.text);
  cite('term ' + t.name, t.sources);
}
for (const n of d.NEWS) {
  text('news ' + n.title, n.text);
  text('news title', n.title);
  for (const k of n.sources ?? []) used.add(k);
  if (!/^https:\/\//.test(n.url)) bad('news ' + n.title, 'bad address');
  if (Number.isNaN(Date.parse(n.date))) bad('news ' + n.title, 'bad date');
}
for (const w of d.WAVEFORMS) {
  text('waveform ' + w.name, w.text);
  cite('waveform ' + w.name, w.sources);
}
cite('access', d.FIGURES.accessSources);
cite('deaths', d.FIGURES.deaths.sources);
cite('labels', d.FIGURES.labelSources);
// The first five columns of the published table end with the two count and density pairs.
const surveyRows = JSON.parse(readFileSync(join(ROOT, 'evidence/_workforce.json'), 'utf8'));
for (const [code, row] of Object.entries(surveyRows)) {
  const w = d.WORKFORCE[code];
  const [, current, , previous] = row.quote.split(/\s+/).slice(-4).map(Number);
  if (row.source !== 'gaws' || !row.checked || !w || current !== (w.survey ?? w.rate) || previous !== w.rate2016)
    bad('workforce ' + code, 'survey rates differ from the published table');
}
for (const [c, w] of Object.entries(d.WORKFORCE)) {
  if (w.rate !== undefined && w.rate2016 !== undefined && !surveyRows[c])
    bad('workforce ' + c, 'missing survey comparison evidence');
  if (!d.WORLD.places[c]) bad('workforce ' + c, 'not on the map');
  for (const k of ['doctors', 'rate', 'others', 'rate2016', 'survey'])
    if (w[k] !== undefined && typeof w[k] !== 'number') bad('workforce ' + c, `bad ${k}`);
  if (w.second) {
    used.add(w.second.source);
    if (!d.SOURCES[w.second.source] || !w.second.text) bad('workforce ' + c, 'second source');
  }
  if (w.fromSource) used.add(w.fromSource);
}
for (const c of [...d.FIGURES.compare, ...d.FIGURES.compareHome])
  if (d.WORKFORCE[c]?.rate === undefined) bad('figures', `no rate for ${c}`);
problems.push(...numberProblems(d), ...textProblems(d).map(t => 'number-text: ' + t));
for (const x of d.NUMBERS.drugs) for (const { v } of rows(x)) for (const a of citations(v)) used.add(a.source);
// A drug page names routes by their standard terms, in every text it has
for (const x of d.DRUGS) {
  const rows = ['drug', 'study'].flatMap(kind => ledger(ROOT, kind, x.id) ?? []);
  const texts = rows.flatMap(r => [r.text, r.heading, r.note, r.context, r.observation]);
  for (const issue of [...texts, ...Object.values(d.STUDY_NOTES?.[x.id] ?? {})].flatMap(t => plainRoute(t)))
    bad('drug-' + x.id, issue);
}
for (const t of Object.values(d.NUMBER_TEXT).flatMap(g => (typeof g === 'object' ? Object.entries(g) : [])))
  for (const issue of plainRoute(typeof t[1] === 'string' ? t[1] : JSON.stringify(t[1])))
    bad('number-text ' + t[0], issue);

for (const [id, claims] of Object.entries(d.STUDY ?? {})) {
  const ref = 'study-' + id;
  if (!d.DRUGS.some(x => x.id === id)) bad(ref, 'unknown drug');
  const evidence = ledger(ROOT, 'study', id) ?? [];
  const ids = new Set();
  const doses = ledger(ROOT, 'drug', id)?.filter(row => row.part === 'dose') ?? [];
  for (const issue of safetyProblems(evidence, doses, d.SOURCES)) bad(ref, issue);
  for (const claim of claims) {
    const { id: key, section, label, text, source, group, direction, context, observation } = claim;
    if (claim.related && !all.some(entry => entry.ref === claim.related)) bad(ref, 'invalid study link ' + key);
    if (group || direction || context || observation) {
      if (section !== 'organs' || !label || !direction || !context || !['organ', 'drug', 'pregnancy'].includes(group))
        bad(ref, 'incomplete organ parameter ' + key);
    }
    if (typeof key !== 'string' || !/^[a-z][a-z0-9-]*$/.test(key) || ids.has(key))
      bad(ref, 'invalid or repeated id ' + key);
    ids.add(key);
    if (!Object.hasOwn(sections, section) || ['sources', 'dose', 'related'].includes(section))
      bad(ref, 'unknown or reserved section ' + section);
    if (!text) bad(ref, 'empty claim ' + key);
    for (const issue of style([label, text, context, observation, direction].filter(Boolean).join(' ')))
      bad(ref, issue);
    cite(ref, [source]);
    const row = evidence.find(r => r.part === key);
    if (!['A', 'B'].includes(d.SOURCES[source]?.[2])) bad(ref, 'study claim needs an A or B source');
    if (row?.also?.some(c => c.source !== source)) bad(ref, 'give a separate source its own claim');
    for (const field of ['direction', 'context', 'observation'])
      if (row?.[field] !== claim[field]) bad(ref, 'check ' + field + ' evidence for ' + key);
    if (!row?.quote || !row.checked || row.text !== text || row.source !== source)
      bad(ref, 'check the evidence for ' + key);
  }
  if (evidence.length !== ids.size) bad(ref, 'unexpected evidence rows');
}
for (const drug of d.DRUGS)
  for (const row of ledger(ROOT, 'drug', drug.id) ?? [])
    if (
      row.section &&
      (!['body', 'works'].includes(row.part) || !['chemistry', 'adverse', 'indications'].includes(row.section))
    )
      bad(drug.id, 'invalid passage destination ' + row.section);

cite('Drug numbers bibliography', d.NUMBERS.sources);
if (d.SOURCES.gaws16) used.add('gaws16');
const byUrl = {};
for (const [k, s] of Object.entries(d.SOURCES)) {
  if (!used.has(k)) bad('source ' + k, 'nothing cites it');
  if (!/^https?:\/\//.test(s[1])) bad('source ' + k, 'bad address');
  if (/[\u2013\u2014]/.test(s[0])) bad('source ' + k, 'dash in the label');
  if (byUrl[s[1]]) bad('source ' + k, `same address as ${byUrl[s[1]]}`);
  byUrl[s[1]] = k;
}
for (const t of openDataFaults(d)) bad('open-data', t);
// The source count on every page counts a document once, so a second address has to be in data/same.js
for (const [k, first] of Object.entries(d.SAME)) {
  if (!d.SOURCES[k] || !d.SOURCES[first] || k === first) bad('same ' + k, 'needs two sources');
  if (d.SAME[first]) bad('same ' + k, `points to ${first}, which is itself a second address`);
}
const byDocument = {};
for (const [k, s] of Object.entries(d.SOURCES)) {
  const first = d.SAME[k] ?? k,
    doc = documentAt(s[1]);
  if ((byDocument[doc] ??= first) !== first)
    bad('source ' + k, `the same document as ${byDocument[doc]}. Add one of them to data/same.js`);
}
for (const p of d.SITE_PAGES) {
  if (/[\u2013\u2014]/.test(p.html)) bad('page ' + p.id, 'dash used as punctuation');
}
for (const f of [
  'build.mjs',
  'css/site.css',
  'css/drug.css',
  'css/list.css',
  'css/map.css',
  'css/feed.css',
  'js/site.js',
  'js/table.js',
  'js/map.js',
  'img/drape.webp',
  'js/drape.js',
  'js/drape.json',
  'favicon.svg',
  'apple-touch-icon.png',
  'tools/card-cloth.png',
  'tools/glyphs.json'
])
  if (!existsSync(join(ROOT, f))) bad(f, 'missing');

if (problems.length) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} to fix`);
  process.exit(1);
}
console.log(
  `All good. ${Object.values(KINDS)
    .filter(K => d[K.list].length)
    .map(K => `${d[K.list].length} ${K.title.toLowerCase()}`)
    .join(
      ', '
    )}, ${d.EVENTS.length} events, ${d.TERMS.length} terms, ${counts(d).sources} sources at ${Object.keys(d.SOURCES).length} addresses.`
);
