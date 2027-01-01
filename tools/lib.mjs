// Shared by the build, the checks and the entry tool. One place for what the sections are and how text is cut up.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import vm from 'node:vm';

// Test tools and the saved text of sources live here, outside the repo.
export const TOOLS = process.env.ETHERSCREEN_TOOLS ?? join(homedir(), '.etherscreen-tools');
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// kind: file, constant, address, words allowed (one-liner and body together), target from GOAL.md section 4, parts of the text
export const KINDS = {
  drug: {
    file: 'drugs',
    list: 'DRUGS',
    path: 'drugs',
    title: 'Drugs',
    words: [70, 180],
    target: 75,
    parts: ['body'],
    more: ['works', 'dose']
  },
  person: {
    file: 'people',
    list: 'PEOPLE',
    path: 'people',
    title: 'People',
    words: [70, 180],
    target: 60,
    parts: ['body']
  },
  kit: { file: 'kit', list: 'KIT', path: 'kit', title: 'Kit', words: [70, 180], target: 16, parts: ['body'] },
  case: {
    file: 'cases',
    list: 'CASES',
    path: 'cases',
    title: 'Case files',
    words: [180, 350],
    target: 30,
    parts: ['happened', 'why', 'changed']
  },
  tech: {
    file: 'techniques',
    list: 'TECHNIQUES',
    path: 'techniques',
    title: 'Techniques',
    words: [150, 400],
    target: 16,
    parts: ['body']
  },
  idea: { file: 'ideas', list: 'IDEAS', path: 'ideas', title: 'Ideas', words: [150, 400], target: 14, parts: ['body'] },
  field: {
    file: 'fields',
    list: 'FIELDS',
    path: 'fields',
    title: 'Fields',
    words: [900, 1600],
    target: 11,
    parts: ['body']
  },
  job: { file: 'job', list: 'JOB', path: 'job', title: 'The job', words: [150, 900], target: 9, parts: ['body'] },
  place: {
    file: 'places',
    list: 'PLACES',
    path: 'places',
    title: 'Places',
    words: [50, 180],
    target: 20,
    parts: ['body']
  },
  doc: {
    file: 'documents',
    list: 'DOCUMENTS',
    path: 'documents',
    title: 'Documents',
    words: [50, 180],
    target: 25,
    parts: ['body']
  },
  myth: { file: 'myths', list: 'MYTHS', path: 'myths', title: 'Myths', words: [60, 250], target: 14, parts: ['body'] },
  culture: {
    file: 'culture',
    list: 'CULTURE',
    path: 'culture',
    title: 'Culture',
    words: [50, 180],
    target: 18,
    parts: ['body']
  },
  hard: {
    file: 'hard',
    list: 'HARD',
    path: 'hard-history',
    title: 'Hard history',
    words: [250, 900],
    target: 8,
    parts: ['body']
  },
  country: {
    file: 'countries',
    list: 'COUNTRIES',
    path: 'countries',
    title: 'Countries',
    words: [120, 300],
    target: 30,
    parts: ['body']
  },
  page: { file: 'pages', list: 'PAGES_TEXT', path: '', title: 'Pages', words: [0, 900], target: 0, parts: ['body'] }
};
// Rows that live together on one page. They have a ledger but no page of their own.
export const ROWS = {
  term: { file: 'terms', list: 'TERMS', target: 80 },
  event: { file: 'events', list: 'EVENTS', target: 250 },
  news: { file: 'news', list: 'NEWS', target: 0 }
};
const EXTRA = {
  study: ['STUDY', 'STUDY_LOCATORS', 'STUDY_NOTES'],
  numbers: ['NUMBERS'],
  'number-text': ['NUMBER_TEXT'],
  sources: ['SOURCES'],
  same: ['SAME'],
  'open-data': ['OPEN_DATA'],
  drugs: ['CLASSES', 'STATUS'],
  figures: ['FIGURES'],
  world: ['WORLD'],
  workforce: ['WORKFORCE'],
  pictures: ['PICTURES'],
  causes: ['CAUSES'],
  abbreviations: ['ABBREVIATIONS'],
  waveforms: ['WAVEFORMS'],
  news: ['WANTED'],
  site: ['SITE_PAGES', 'CHANGES'],
  structures: ['STRUCTURES']
};

// News that the daily check adds. One file per item, with its source, so that two items never touch the same lines. See tools/news.mjs.
export const autoNews = (root = ROOT) => {
  const at = join(root, 'data', 'news');
  return existsSync(at)
    ? readdirSync(at)
        .filter(f => f.endsWith('.json'))
        .sort()
        .map(f => JSON.parse(readFileSync(join(at, f), 'utf8')))
    : [];
};

// In data/ a long text has one sentence on each line and an empty line between paragraphs. This puts it back into running text.
const running = t =>
  t
    .trim()
    .split(/\n\s*\n/)
    .map(p => p.trim().replace(/\s*\n\s*/g, ' '))
    .join('\n\n');
const unwrap = v =>
  typeof v === 'string'
    ? v.includes('\n')
      ? running(v)
      : v
    : Array.isArray(v)
      ? v.map(unwrap)
      : v && typeof v === 'object'
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, unwrap(x)]))
        : v;

export function load(root = ROOT) {
  const have = readdirSync(join(root, 'data'))
    .filter(f => f.endsWith('.js'))
    .map(f => f.slice(0, -3));
  const code = have.map(f => readFileSync(join(root, 'data', f + '.js'), 'utf8')).join('\n;\n');
  const names = [
    ...new Set([...Object.values(KINDS), ...Object.values(ROWS)].map(k => k.list).concat(Object.values(EXTRA).flat()))
  ];
  const d = vm.runInNewContext(
    `${code}\n;({${names.map(n => `${n}: typeof ${n} === 'undefined' ? undefined : ${n}`).join(',')}})`
  );
  for (const k of [...Object.values(KINDS), ...Object.values(ROWS)]) d[k.list] = (d[k.list] ?? []).map(unwrap);
  d.PICTURES ??= [];
  d.CAUSES ??= {};
  d.ABBREVIATIONS ??= {};
  d.WANTED ??= [];
  d.WAVEFORMS ??= [];
  d.SITE_PAGES ??= [];
  d.CHANGES ??= [];
  d.STRUCTURES ??= {};
  d.SAME ??= {};
  for (const { item, key, source } of autoNews(root)) {
    d.NEWS.push(item);
    d.SOURCES[key] ??= source;
  }
  const searched = join(root, 'evidence', '_searches.json');
  d.SEARCHED = existsSync(searched) ? JSON.parse(readFileSync(searched, 'utf8')) : {};
  return d;
}

// What the site says it has. A document at two addresses is one source (data/same.js).
export const sourceKeys = d => Object.keys(d.SOURCES).filter(k => !Object.hasOwn(d.SAME, k));
export const grouped = n => n.toLocaleString('en-US');
export const counts = d => ({
  drugs: d.DRUGS.length,
  sources: sourceKeys(d).length,
  people: d.PEOPLE.length,
  cases: d.CASES.length
});
// What an address points to, whatever its form: a PMC or PubMed number, a label on DailyMed, a record on Zenodo, or the page.
export const documentAt = address => {
  const u = decodeURIComponent(address);
  for (const [kind, form] of [
    ['pmc', /PMC(\d+)/i],
    ['pubmed', /pubmed\.ncbi[^/]*\/(\d+)/i],
    ['label', /setid=([0-9a-f-]{36})/i],
    ['zenodo', /zenodo\.org\/records\/(\d+)/i]
  ]) {
    const m = u.match(form);
    if (m) return `${kind} ${m[1].toLowerCase()}`;
  }
  return u
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/#.*$/, '')
    .replace(/\/$/, '')
    .toLowerCase();
};

export const slug = s =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ø/g, 'o')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
export const entries = (d, kinds = Object.keys(KINDS)) =>
  kinds.flatMap(kind => d[KINDS[kind].list].map(x => ({ kind, x, ref: `${kind}-${x.id}` })));
export const bare = t => t.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');
export const linksIn = t => [...String(t ?? '').matchAll(/\[\[([^|\]]+)\|([^\]]+)\]\]/g)].map(m => m[1]);
export const words = t =>
  bare(t)
    .replace(/^## .*$/gm, '')
    .split(/\s+/)
    .filter(w => /[\p{L}\p{N}]/u.test(w)).length;
export const textOf = (kind, x) => [x.one, ...KINDS[kind].parts.map(p => x[p])].filter(Boolean).join('\n\n');

// Every piece of an entry that needs rows in the ledger: [part, text]
export const partsOf = (kind, x) =>
  [
    ['one', x.one],
    ...KINDS[kind].parts.map(p => [p, x[p]]),
    ...(KINDS[kind].more ?? []).map(p => [p, x[p]]),
    ['disagree', x.disagree],
    ...Object.entries(x.spec ?? {}).map(([k, v]) => ['spec.' + k, v])
  ].filter(p => p[1]);
export function drugPassages(rows, fallback) {
  const groups = [];
  for (const r of rows) {
    const id = r.section ?? fallback;
    if (groups.at(-1)?.id !== id) groups.push({ id, claims: [] });
    groups.at(-1).claims.push(r);
  }
  return groups;
}

// Sentences are joined by a space, paragraphs by a blank line. Headings start with "## " and need no row.
export const joinRows = rows =>
  rows.map((r, i) => (i === 0 ? '' : r.para ? '\n\n' : ' ') + (r.head ? `## ${r.head}\n\n` : '') + r.text).join('');

const SHORT =
  /(?:\b(?:Dr|Mr|Mrs|Ms|St|No|vs|Jr|Sr|Prof|Inc|Co|Ltd|etc|Fig|approx|ca|e\.g|i\.e|a\.m|p\.m|U\.S|U\.K|Ph\.D|M\.D)|\b[A-Z])\.$/;
export function sentences(t) {
  const out = [];
  for (const para of t.split(/\n\n+/)) {
    if (para.startsWith('## ')) continue;
    let from = 0;
    for (const m of para.matchAll(/[.!?]+[”’")\]]*(?=\s+(?:[“‘"(]|\[\[)?[\p{Lu}\p{N}])/gu)) {
      const s = para.slice(from, m.index + m[0].length);
      if (SHORT.test(bare(s).replace(/[”’")\]]+$/, ''))) continue;
      out.push(s.trim());
      from = m.index + m[0].length;
    }
    if (para.slice(from).trim()) out.push(para.slice(from).trim());
  }
  return out;
}

export const ledgerFile = (kind, id) => `evidence/${kind}-${id}.json`;
export const ledger = (root, kind, id) => {
  const f = join(root, ledgerFile(kind, id));
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null;
};
export const cites = r =>
  r.source ? [{ source: r.source, quote: r.quote, checked: r.checked, unmatched: r.unmatched }, ...(r.also ?? [])] : [];

// House style. Returns what is wrong with a piece of text.
const BANNED = [
  'it is worth noting',
  'worth noting',
  'revolutioni',
  'paved the way',
  'game changer',
  'game-changer',
  'stands as a testament',
  'testament to',
  'little did',
  'needless to say',
  'the rest is history',
  'changed forever',
  'changed everything',
  'groundbreaking',
  'pivotal',
  'delve',
  'tapestry',
  'landscape of',
  'played a crucial role',
  'plays a crucial role',
  'a crucial role',
  'in the annals',
  'unsung hero',
  'ever-evolving',
  'not only',
  'at the end of the day',
  'cutting edge',
  'cutting-edge',
  'citation needed',
  'lesson:'
];
const DOSE =
  /\d[\d.,]*\s*(?:to \d[\d.,]*\s*)?(?:mg|mcg|µg|μg|ug|ml|mL|milligrams?|micrograms?|millilit(?:er|re)s?|cc|grams?|drops|units)\b|\/\s?kg\b|\bper kilogram\b/;
// Amounts are allowed in one place, the dose part of a drug, by the owner's decision of December 25, 2026.
export function style(t, { entry = true, part = '' } = {}) {
  const s = bare(t),
    bad = [];
  if (/[\u2013\u2014]|--| - /.test(s)) bad.push('dash used as punctuation');
  if (entry && s.includes(';')) bad.push('semicolon');
  if (entry && /\?(?=[”’"]?(\s|$))/.test(s.replace(/[“‘"][^”’"]*[”’"]/g, ''))) bad.push('question');
  if (part !== 'dose' && DOSE.test(s)) bad.push(`looks like a dose: ${s.match(DOSE)[0]}`);
  for (const b of BANNED) if (s.toLowerCase().includes(b)) bad.push(`banned phrase: ${b}`);
  if (/ {2}/.test(s)) bad.push('double space');
  return bad;
}
// The drug pages name a route by its standard term: intravenously, intramuscularly, subcutaneously, per os, rectally, as an infusion.
const PLAIN_ROUTE =
  /\bby (?:vein|mouth|muscle|rectum)\b|\b(?:in)?to (?:a|the) (?:vein|muscle|artery)\b|\b(?:inject\w*|given|dose) under the skin\b|\b(?:a|slow|continuous) drip\b/i;
export const plainRoute = t =>
  PLAIN_ROUTE.test(bare(t ?? '')) ? [`plain words for a route: ${bare(t).match(PLAIN_ROUTE)[0]}`] : [];
export const opening = t =>
  bare(t)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .split(/\s+/)
    .slice(0, 3)
    .join(' ');
