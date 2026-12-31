// Writes the longer part of a drug page. One text file for each drug holds the sentences, the doses, the figures and the evidence for all of them.
//   node tools/study.mjs check <file ...>   opens each source, looks for each quote word for word and says what is wrong. Changes nothing
//   node tools/study.mjs add <file ...>     checks, then writes data/study.js, the ledgers, new sources, doses and figures. A drug that is there is replaced
//   node tools/study.mjs show <drug id>     prints a drug in the same form
// The form is described in tools/STUDY-FORM.md.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, load, bare, style, plainRoute, sentences, joinRows, ledger, ledgerFile, cites, entries } from './lib.mjs';
import { read, holds, nearest, done } from './read.mjs';
import { save, saveSources } from './entry.mjs';
import { sections } from './pages/drug.mjs';
import { safetyProblems } from './study-safety.mjs';
import { importNumbers, fingerprint, list, missing } from './numbers.mjs';
import { TOPICS } from './gold.mjs';

const today = new Date().toISOString().slice(0, 10);
export const SEARCHES = join(ROOT, 'evidence', '_study-searches.json');
const FREE = Object.keys(sections).filter(k => !['dose', 'related', 'sources'].includes(k));

export function parse(src, name = 'form') {
  const out = { sources: [], drugs: [], errors: [] };
  let x, at, para = false, n = 0;
  for (const line of src.split('\n')) {
    n++;
    const oops = m => out.errors.push(`${name} line ${n}: ${m}`);
    let m;
    if (/^\s*#(?!#)/.test(line)) continue;
    if (!line.trim()) { para = true; continue; }
    if ((m = line.match(/^@source\s+(.*)$/))) {
      const [key, grade, label, url] = m[1].split(/\s+\|\s+/);
      if (!url) oops('a source needs key | grade | label | address');
      else out.sources.push({ key: key.trim(), grade, label, url: url.trim() });
      continue;
    }
    if ((m = line.match(/^@study\s+(\S+)\s*$/))) {
      x = { id: m[1], notes: {}, locators: {}, searched: {}, claims: [], dose: [], moves: [], fields: [], drops: [], plain: '', corrected: [] };
      out.drugs.push(x);
      at = null;
      continue;
    }
    if (!x) { oops('text before the first @study'); continue; }
    if ((m = line.match(/^\s+=\s*(\S+)\s*\|\s*(.+)$/))) {
      if (!at) { oops('evidence with nothing above it'); continue; }
      const c = { source: m[1], quote: m[2].trim() };
      if (!at.source) Object.assign(at, c); else (at.also ??= []).push(c);
      continue;
    }
    if ((m = line.match(/^\s+note:\s*(.+)$/))) {
      if (!at?.group || !at.key) oops('a note belongs under a figure'); else at.note = m[1].trim();
      continue;
    }
    if ((m = line.match(/^\s+see:\s*(\S+)$/))) {
      if (!at?.section) oops('"see" belongs under a sentence'); else at.related = m[1];
      continue;
    }
    if ((m = line.match(/^(hazard|doseline|plain|corrected):\s*(.+)$/))) {
      if (m[1] === 'plain') x.plain = m[2].trim();
      else if (m[1] === 'corrected') x.corrected.push(m[2].trim());
      else x.notes[m[1] === 'hazard' ? 'hazard' : 'dose'] = m[2].trim();
      at = null; continue;
    }
    if ((m = line.match(/^locator (\S+):\s*(.+)$/))) { x.locators[m[1]] = m[2].trim(); at = null; continue; }
    if ((m = line.match(/^searched ([\w.]+):\s*(.+?)\s+\|\s+(.+)$/))) {
      x.searched[m[1]] = { on: today, opened: m[2].split(/\s*,\s*/), why: m[3].trim() };
      at = null; continue;
    }
    if ((m = line.match(/^move (\w+) \| (\w+) \| (.+)$/))) { x.moves.push({ to: m[1], part: m[2], start: m[3].trim() }); at = null; continue; }
    if ((m = line.match(/^drop (\w+)$/))) { x.drops.push(m[1]); at = null; continue; }
    if ((m = line.match(/^(field|organ) (\w+)\s+\|\s+(.+)$/))) {
      const p = m[3].split(/\s+\|\s+/).map(s => s.trim());
      at = { group: m[1] === 'field' ? 'fields' : 'organs', key: m[2], value: p[0] };
      if (p[0] !== 'not found' && p[0] !== 'does not apply') {
        if (m[1] === 'field') Object.assign(at, { unit: p[1], studied: p[2] });
        else Object.assign(at, { unit: '-', direction: p[1], studied: p[2] });
        for (const extra of p.slice(3)) {
          const e = extra.match(/^(route|context|compare|why|print)=(.+)$/);
          if (!e) oops('after the third part only route=, context=, compare=, why= and print=');
          else at[e[1]] = e[2];
        }
      }
      x.fields.push(at);
      continue;
    }
    if ((m = line.match(/^\[(\w+)\]\s+(\S+)(?:\s+\|\s+(.+))?$/))) {
      at = { id: m[2], section: m[1], open: true };
      if (m[3]) {
        const p = m[3].split(/\s+\|\s+/).map(s => s.trim());
        Object.assign(at, { label: p[0], group: p[1], direction: p[2], context: p[3], ...(p[4] && { observation: p[4] }) });
      }
      if (para && x.claims.at(-1)?.section === m[1] && !m[3]) at.para = true;
      para = false;
      x.claims.push(at);
      continue;
    }
    if ((m = line.match(/^dose:\s*(.+?)\s+\|\s+(.+)$/))) {
      at = { heading: m[1], note: m[2], part: 'dose', open: true };
      if (x.dose.length) at.para = true;
      x.dose.push(at); continue;
    }
    if (at?.open) {
      // An empty line may stand before the bracket or after it
      if (para && at.section && !at.label && x.claims.at(-2)?.section === at.section) at.para = true;
      at.text = line.trim(); delete at.open; para = false; continue; }
    if (at?.part === 'dose') { at = { part: 'dose', text: line.trim() }; x.dose.push(at); continue; }
    oops(`not understood: ${line.slice(0, 60)}`);
  }
  return out;
}

async function check(p, d) {
  const bad = [...p.errors], keys = { ...d.SOURCES }, rename = {},
    byUrl = Object.fromEntries(Object.entries(d.SOURCES).map(([k, s]) => [s[1], k])),
    known = new Set(entries(d).map(e => e.ref));
  for (const s of p.sources) {
    if (!/^[ABCD]$/.test(s.grade)) bad.push(`source ${s.key}: grade must be A, B, C or D`);
    if (!/^https?:\/\//.test(s.url)) bad.push(`source ${s.key}: bad address`);
    if (/[\u2013\u2014]/.test(s.label)) bad.push(`source ${s.key}: dash in the label`);
    if (byUrl[s.url]) rename[s.key] = byUrl[s.url];
    else {
      let k = s.key, i = 2;
      while (keys[k]) k = s.key + i++;
      rename[s.key] = k; keys[k] = [s.label, s.url, s.grade]; byUrl[s.url] = k;
    }
  }
  const pages = {};
  const quote = async (where, c, limit = 25) => {
    c.source = rename[c.source] ?? c.source;
    const s = keys[c.source];
    if (!s) return bad.push(`${where}: unknown source ${c.source}`);
    if (c.quote.split(/\s+/).length > limit) bad.push(`${where}: quote is ${c.quote.split(/\s+/).length} words, ${limit} is the limit`);
    const page = (pages[c.source] ??= await read(s[1]).catch(e => ({ error: e.message })));
    if (page.error) return bad.push(`${where}: ${c.source} could not be opened: ${page.error}`);
    if (!holds(page.text, c.quote)) {
      const near = nearest(page.text, c.quote);
      bad.push(`${where}: quote is not on the page (${c.source}): "${c.quote}"${near ? `\n    page: "${near.quote.split(' ').slice(0, 40).join(' ')}"` : ''}`);
    }
    c.checked = today;
  };
  for (const x of p.drugs) {
    const drug = d.DRUGS.find(y => y.id === x.id), ids = new Set();
    if (!drug) { bad.push(`${x.id}: no such drug`); continue; }
    for (const r of [...x.claims, ...x.dose]) {
      const isDose = r.part === 'dose', w = `${x.id} ${isDose ? 'dose' : `[${r.section}] ${r.id}`}`;
      if (!r.text) { bad.push(`${w}: no sentence`); continue; }
      if (!r.source) { bad.push(`${w}: no evidence`); continue; }
      const all = [r.heading, r.note, r.text, r.label, r.context, r.observation, r.direction].filter(Boolean).join(' ');
      for (const s of style(isDose ? r.text : all, { part: isDose ? 'dose' : '' })) bad.push(`${w}: ${s}`);
      for (const s of [r.text, r.heading, r.note, r.label, r.context, r.observation].flatMap(plainRoute)) bad.push(`${w}: ${s}`);
      if (isDose) for (const s of style([r.heading, r.note].filter(Boolean).join(' '))) bad.push(`${w}: heading or note ${s}`);
      if (/['"]/.test(bare(all))) bad.push(`${w}: straight quotes. Use ’ “ ”`);
      if (sentences(r.text).length !== 1) bad.push(`${w}: one sentence to a row`);
      if (!/[.!?][”’")]*$/.test(bare(r.text))) bad.push(`${w}: does not end like a sentence`);
      for (const c of [r, ...(r.also ?? [])]) await quote(w, c);
      if (isDose) {
        if (cites(r).some(c => keys[c.source]?.[2] !== 'A')) bad.push(`${w}: a dose needs grade A sources only`);
        continue;
      }
      if (!/^[a-z][a-z0-9-]*$/.test(r.id) || ids.has(r.id) || r.id === 'dose') bad.push(`${w}: invalid, repeated or reserved id`);
      ids.add(r.id);
      if (!FREE.includes(r.section) || (r.section === 'pris' && x.id !== 'propofol')) bad.push(`${w}: no such box`);
      if (/\[\[/.test(r.text)) bad.push(`${w}: no links in the text. Use "see:"`);
      if (!'AB'.includes(keys[r.source]?.[2] ?? '-')) bad.push(`${w}: needs a grade A or B source`);
      if (r.also?.some(c => c.source !== r.source)) bad.push(`${w}: one source to a sentence. Give the other source its own sentence`);
      if (r.related && !known.has(r.related)) bad.push(`${w}: no entry ${r.related}`);
      if (r.label && !(r.section === 'organs' && ['organ', 'drug', 'pregnancy'].includes(r.group) && r.direction && r.context)) bad.push(`${w}: incomplete organ row`);
    }
    if (x.claims.some(c => c.section === 'hazard') !== !!x.notes.hazard) bad.push(`${x.id}: the hazard box needs a title and sentences`);
    if (x.notes.dose && !x.claims.some(c => c.section === 'disagree')) bad.push(`${x.id}: doseline leads to an empty box`);
    x.locators = Object.fromEntries(Object.entries(x.locators).map(([k, t]) => [rename[k] ?? k, t]));
    const used = new Set([...x.claims, ...x.dose].flatMap(cites).map(c => c.source));
    for (const [k, t] of Object.entries(x.locators)) {
      if (!used.has(k)) bad.push(`${x.id}: locator for ${k}, which no sentence cites`);
      for (const s of style(t, { part: 'dose' }).filter(s => /dash/.test(s))) bad.push(`${x.id}: locator ${s}`);
    }
    for (const [k, s] of Object.entries(x.searched)) {
      if (![...FREE, 'dose', 'hazard', ...Object.keys(TOPICS)].includes(k)) bad.push(`${x.id}: searched ${k}, which is no box`);
      if (s.why.length < 30) bad.push(`${x.id}: say what was looked for in ${k} and what was missing`);
      s.opened = s.opened.map(o => rename[o] ?? o);
      for (const o of s.opened) {
        const url = keys[o]?.[1] ?? (/^https?:/.test(o) ? o : null);
        if (!url) { bad.push(`${x.id}: searched ${k}: unknown source ${o}`); continue; }
        await read(url).catch(e => bad.push(`${x.id}: searched ${k}: ${o} could not be opened: ${e.message}`));
      }
    }
    if (x.dose.length) {
      for (const s of safetyProblems([], x.dose.map(r => ({ type: 'claim', ...r })), keys)) bad.push(`${x.id}: ${s}`);
      const now = joinRows(x.dose);
      for (const r of (ledger(ROOT, 'drug', x.id) ?? []).filter(r => r.part === 'dose'))
        if (!now.includes(r.text) && !x.corrected.length) bad.push(`${x.id}: the old dose sentence is gone: "${r.text}". Keep it, or say why with "corrected:"`);
    } else if (drug.dose && !(ledger(ROOT, 'drug', x.id) ?? []).some(r => r.heading)) bad.push(`${x.id}: the dose has no headings yet`);
    const L = ledger(ROOT, 'drug', x.id) ?? [];
    for (const m of x.moves) {
      const hit = L.filter(r => r.part === m.part && bare(r.text).startsWith(m.start));
      if (hit.length !== 1) bad.push(`${x.id}: move finds ${hit.length} sentences that start with "${m.start}"`);
      if (!['body', 'works'].includes(m.part) || !['chemistry', 'adverse', 'indications'].includes(m.to)) bad.push(`${x.id}: move only from body or works, to chemistry, adverse or indications`);
    }
    for (const v of x.fields) {
      const w = `${x.id} ${v.key}`;
      if (missing(v)) { if (!v.note) bad.push(`${w}: say in a note where it was looked for`); }
      else {
        if (!v.source) bad.push(`${w}: no evidence`);
        if (!v.studied) bad.push(`${w}: say who was studied`);
      }
      for (const c of v.source ? [v, ...(v.also ?? [])] : []) await quote(w, c, 25);
      for (const s of [v.value, v.unit, v.studied, v.context, v.note, v.route, v.print].flatMap(t => plainRoute(t))) bad.push(`${w}: ${s}`);
      // The printed wording may move the unit but never bring in a number
      const digits = t => String(t ?? '').match(/\d+(?:[.,]\d+)*/g) ?? [], held = digits([v.value, v.unit].join(' '));
      if (v.print && (digits(v.print).some(n => !held.includes(n)) || digits(v.value).some(n => !digits(v.print).includes(n)))) bad.push(`${w}: print= has other numbers than the value`);
      if (v.source && ![v, ...(v.also ?? [])].some(c => 'AB'.includes(keys[c.source]?.[2] ?? '-'))) bad.push(`${w}: needs a grade A or B source`);
      for (const s of style([v.value, v.note].filter(Boolean).join(' ').replace(/\b(?:mL|L)\/(?:kg|min|h)\b(?:\/(?:min|h|kg))?/g, 'volume'))) if (/dose/.test(s)) bad.push(`${w}: ${s}`);
    }
  }
  return { bad, keys };
}

/* Writing */
const q = v => JSON.stringify(v);
const ident = k => (/^[a-zA-Z_]\w*$/.test(k) ? k : q(k));
const ORDER = ['id', 'section', 'para', 'related', 'label', 'group', 'direction', 'context', 'observation', 'text', 'source'];
export function saveStudy(d) {
  const file = join(ROOT, 'data', 'study.js'), old = readFileSync(file, 'utf8');
  const before = name => old.slice(0, old.indexOf(`const ${name} =`)).split('\n').filter(l => l.startsWith('//')).slice(name === 'STUDY_LOCATORS' ? 0 : -1).join('\n');
  const block = (id, rows) => `  ${ident(id)}: ${rows}`;
  const ids = d.DRUGS.map(x => x.id).filter(id => d.STUDY[id]);
  ids.sort((a, b) => (b === 'propofol') - (a === 'propofol'));
  writeFileSync(file, [
    before('STUDY_LOCATORS'),
    'const STUDY_LOCATORS = {\n' + ids.map(id => block(id, `{\n${Object.entries(d.STUDY_LOCATORS[id] ?? {}).map(([k, t]) => `    ${ident(k)}: ${q(t)}`).join(',\n')}\n  }`)).join(',\n') + '\n};\n',
    '// What the template needs to know about one drug: the title of its hazard box, and a line beside the dose that leads to "Where the sources disagree".',
    'const STUDY_NOTES = {\n' + ids.filter(id => Object.keys(d.STUDY_NOTES[id] ?? {}).length).map(id => block(id, `{ ${Object.entries(d.STUDY_NOTES[id]).map(([k, t]) => `${k}: ${q(t)}`).join(', ')} }`)).join(',\n') + '\n};\n',
    'const STUDY = {\n' + ids.map(id => block(id, `[\n${d.STUDY[id].map(c => `    { ${ORDER.filter(k => c[k] !== undefined).map(k => `${k}: ${q(c[k])}`).join(', ')} }`).join(',\n')}\n  ]`)).join(',\n') + '\n};\n'
  ].join('\n'));
}
const writeRows = (kind, id, rows) => writeFileSync(join(ROOT, ledgerFile(kind, id)), '[\n' + rows.map(r => '  ' + q(r)).join(',\n') + '\n]\n');
const evidence = r => ({ source: r.source, quote: r.quote, checked: r.checked, ...(r.also && { also: r.also }) });

function numbers(x, d) {
  const N = structuredClone(d.NUMBERS), was = N.drugs.find(y => y.id === x.id), drug = d.DRUGS.find(y => y.id === x.id);
  const it = was ?? { id: x.id, name: drug.name, plain: x.plain, fields: {}, organs: {} };
  if (!was) N.drugs.push(it);
  if (x.plain) it.plain = x.plain;
  const file = join(ROOT, 'data', 'number-text.js');
  let T = readFileSync(file, 'utf8');
  const forget = k => (T = T.split('\n').filter(l => !l.startsWith(`    "${x.id}.${k}":`)).join('\n'));
  for (const k of x.drops) { delete it.fields[k]; delete it.organs[k]; forget(k); }
  const added = [], printed = [];
  for (const v of x.fields) {
    const { group, key, note, compare, why, print, ...rest } = v;
    forget(key);
    // An organ with nothing found still needs its heading in the table
    if (group === 'organs' && missing(v)) rest.direction ??= { liver: 'drug', kidney: 'drug', uterus: 'pregnancy' }[key] ?? 'organ';
    // A figure that only gets a better description keeps its place in Compare
    const kept = it[group][key]?.value === rest.value && it[group][key]?.unit === rest.unit && it[group][key].compare;
    it[group][key] = { ...rest, ...(note && { note: [note] }), ...(kept && { compare: kept }) };
    delete it[group][key].checked;
    for (const a of it[group][key].also ?? []) delete a.checked;
    if (compare) {
      const [n, unit, how] = compare.split(',').map(s => s.trim());
      it[group][key].compare = { n: +n, unit, converted: false, comparable: how ?? 'yes', ...(why && { why }) };
    }
    if (print) printed.push(`    "${x.id}.${key}": ${q(print)},`);
    if (note && v.value !== 'does not apply') added.push(`    "${x.id}.${key}": ${q(note)},`);
  }
  const shape = (o, first) => Object.fromEntries([...first.filter(k => k in o), ...Object.keys(o).filter(k => !first.includes(k))].map(k => [k, o[k]]));
  it.fields = shape(it.fields, ['onset', 'iv_bolus_onset', 'duration', 'iv_bolus_duration', 'brain_equilibration', 'redistribution', 'infusion_awakening', 'half_life', 'terminal_half_life', 'context_sensitive_half_time', 'clearance', 'volume_of_distribution', 'protein_binding', 'pka', 'mac', 'blood_gas', 'metabolism', 'elimination', 'target']);
  it.organs = shape(it.organs, ['heart', 'lungs', 'brain', 'liver', 'kidney', 'uterus']);
  N.generated = today;
  const S = load().SOURCES, cited = new Set([...N.sources, ...N.drugs.flatMap(y => ['fields', 'organs'].flatMap(g => Object.values(y[g]))).flatMap(v => [v, ...list(v.also), ...list(v.disagree), ...list(v.note)]).map(c => c?.source).filter(Boolean)]);
  const still = new Set(N.drugs.flatMap(y => ['fields', 'organs'].flatMap(g => Object.values(y[g]))).flatMap(v => [v, ...list(v.also), ...list(v.disagree), ...list(v.note)]).map(c => c?.source).filter(Boolean));
  importNumbers({ generated: N.generated, units: { weight_basis: N.weight_basis }, sources: Object.fromEntries([...cited].filter(k => still.has(k)).map(k => [k, S[k]])), drugs: N.drugs });
  T = T.replace(/( {2}values: \{\n)/, (_, a) => a + printed.map(l => l + '\n').join(''));
  T = T.replace(/( {2}notes: \{\n)/, (_, a) => a + added.map(l => l + '\n').join(''));
  T = T.replace(/fingerprint: "\w+"/, () => `fingerprint: "${fingerprint(load().NUMBERS)}"`);
  writeFileSync(file, T);
}

function write(p, keys, d) {
  // New sources first, because the figures are imported against them
  const S = { ...d.SOURCES };
  // Only what is cited gets in. A page that was opened in a search and not cited is logged by its address.
  const cited = new Set(p.drugs.flatMap(x => [...x.claims, ...x.dose, ...x.fields]).flatMap(cites).map(c => c.source));
  for (const s of p.sources) for (const [k, v] of Object.entries(keys)) if (v[1] === s.url && cited.has(k)) S[k] = v;
  for (const x of p.drugs) for (const s of Object.values(x.searched)) s.opened = s.opened.map(o => (S[o] ? o : keys[o]?.[1] ?? o));
  saveSources(S);
  d.SOURCES = S;
  const log = existsSync(SEARCHES) ? JSON.parse(readFileSync(SEARCHES, 'utf8')) : {};
  let changedDrugs = false;
  for (const x of p.drugs) {
    d.STUDY[x.id] = x.claims.map(({ quote, checked, also, ...c }) => c);
    d.STUDY_LOCATORS[x.id] = x.locators;
    d.STUDY_NOTES[x.id] = x.notes;
    writeRows('study', x.id, x.claims.map(c => ({
      part: c.id, type: 'claim', text: c.text, ...evidence(c),
      ...(c.direction && { direction: c.direction, context: c.context, ...(c.observation && { observation: c.observation }) })
    })));
    if (Object.keys(x.searched).length) log[x.id] = x.searched; else delete log[x.id];
    if (x.dose.length || x.moves.length) {
      const L = ledger(ROOT, 'drug', x.id), drug = d.DRUGS.find(y => y.id === x.id);
      for (const m of x.moves) for (const r of L) if (r.part === m.part && bare(r.text).startsWith(m.start)) r.section = m.to;
      let rows = L;
      if (x.dose.length) {
        const fresh = x.dose.map(r => ({ part: 'dose', text: r.text, ...(r.para && { para: true }), type: 'claim', ...evidence(r), ...(r.heading && { heading: r.heading, note: r.note }) }));
        const i = L.findIndex(r => r.part === 'dose'), rest = L.filter(r => r.part !== 'dose');
        const spot = i >= 0 ? L.slice(0, i).filter(r => r.part !== 'dose').length : rest.filter(r => !r.part.startsWith('spec.')).length;
        rows = [...rest.slice(0, spot), ...fresh, ...rest.slice(spot)];
        drug.dose = joinRows(fresh);
        const was = new Set(L.flatMap(cites).map(c => c.source)), now = [...new Set(rows.flatMap(cites).map(c => c.source))];
        drug.sources = [...new Set([...drug.sources.filter(k => now.includes(k) || !was.has(k)), ...now])];
      }
      writeRows('drug', x.id, rows);
      changedDrugs = true;
    }
  }
  if (changedDrugs) save('drug', d.DRUGS);
  saveStudy(d);
  writeFileSync(SEARCHES, JSON.stringify(Object.fromEntries(Object.entries(log).sort()), null, 1) + '\n');
  for (const x of p.drugs) if (x.fields.length || x.drops.length) numbers(x, load());
}

function show(id, d) {
  const out = [`@study ${id}`], rows = ledger(ROOT, 'study', id) ?? [], N = d.STUDY_NOTES[id] ?? {};
  const proof = r => { for (const c of cites(r)) out.push(`  = ${c.source} | ${c.quote}`); };
  if (N.hazard) out.push(`hazard: ${N.hazard}`);
  if (N.dose) out.push(`doseline: ${N.dose}`);
  for (const [k, t] of Object.entries(d.STUDY_LOCATORS[id] ?? {})) out.push(`locator ${k}: ${t}`);
  const log = existsSync(SEARCHES) ? JSON.parse(readFileSync(SEARCHES, 'utf8'))[id] ?? {} : {};
  for (const [k, s] of Object.entries(log)) out.push(`searched ${k}: ${s.opened.join(', ')} | ${s.why}`);
  for (const r of (ledger(ROOT, 'drug', id) ?? []).filter(r => r.section)) out.push(`move ${r.section} | ${r.part} | ${bare(r.text)}`);
  for (const r of (ledger(ROOT, 'drug', id) ?? []).filter(r => r.part === 'dose')) {
    if (r.heading) out.push('', `dose: ${r.heading} | ${r.note}`);
    out.push(r.text); proof(r);
  }
  let last;
  for (const c of d.STUDY[id] ?? []) {
    if (c.para || c.section !== last) out.push('');
    last = c.section;
    out.push(`[${c.section}] ${c.id}${c.label ? ` | ${[c.label, c.group, c.direction, c.context, c.observation].filter(Boolean).join(' | ')}` : ''}`, c.text);
    proof(rows.find(r => r.part === c.id) ?? {});
    if (c.related) out.push(`  see: ${c.related}`);
  }
  return out.join('\n');
}

if (process.argv[1]?.endsWith('/study.mjs')) {
  const [cmd, ...files] = process.argv.slice(2), d = load();
  if (cmd === 'show') console.log(show(files[0], d));
  else if (cmd === 'check' || cmd === 'add') {
    const p = { sources: [], drugs: [], errors: [] };
    for (const f of files) { const one = parse(readFileSync(f, 'utf8'), f.split('/').pop()); for (const k of Object.keys(p)) p[k].push(...one[k]); }
    const { bad, keys } = await check(p, d);
    if (bad.length) console.log(`${bad.join('\n')}\n\n${bad.length} to fix`);
    else {
      if (cmd === 'add') write(p, keys, d);
      const { judge } = await import('./gold.mjs');
      for (const x of p.drugs) {
        const empty = cmd === 'add' ? judge(x.id) : judge(x.id, { ...d, STUDY: { ...d.STUDY, [x.id]: x.claims }, STUDY_NOTES: { ...d.STUDY_NOTES, [x.id]: x.notes }, STUDY_LOCATORS: { ...d.STUDY_LOCATORS, [x.id]: x.locators } }, { study: x.claims, dose: x.dose.length ? x.dose : undefined, searches: x.searched, fields: x.fields, moves: x.moves });
        console.log(`${cmd === 'add' ? 'Wrote' : 'Good:'} ${x.id}, ${x.claims.length} sentences, ${x.dose.length} on the dose, ${x.fields.length} figures.${empty.length ? '\n  Still to do for gold.mjs:\n  ' + empty.join('\n  ') : ' Gold.'}`);
      }
    }
    await done();
    process.exit(bad.length ? 1 : 0);
  } else console.log('check, add or show. See the top of this file.');
}
