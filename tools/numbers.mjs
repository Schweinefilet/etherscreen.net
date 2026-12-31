import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { cached, holds } from './read.mjs';
import { ROOT, load, style } from './lib.mjs';

export const list = x => (x == null ? [] : [x].flat());
export const missing = v => !v || v.value == null || String(v.value).trim() === '' || ['not found', 'does not apply'].includes(v.value);
export const citations = v => [
  ...(missing(v) ? [] : [v]),
  ...list(v.also),
  ...list(v.disagree),
  ...list(v.note).filter(t => t.source || t.quote)
];
export const rows = x =>
  ['fields', 'organs'].flatMap(group => Object.entries(x[group]).map(([key, v]) => ({ group, key, v })));
// Legacy half_life values include metabolites and unspecified phases. Never infer an endpoint from a unit.
export const timing = {
  iv_bolus_onset: 'Single IV bolus onset',
  iv_bolus_duration: 'Single IV bolus clinical duration',
  brain_equilibration: 'Blood-brain equilibration half-time',
  redistribution: 'Redistribution',
  infusion_awakening: 'Awakening after infusion',
  terminal_half_life: 'Terminal elimination half-life',
  context_sensitive_half_time: 'Context-sensitive half-time',
  half_life: 'Reported half-life'
};
export const columns = {
  half_life: 'Half-life',
  clearance: 'Clearance',
  volume_of_distribution: 'Volume of distribution',
  protein_binding: 'Protein binding'
};
const present = s => typeof s === 'string' && !!s.trim();
// A clearance or volume unit is not an administered amount.
export const dose = s => style(String(s)).find(t => t.startsWith('looks like a dose'));
export const unitDose = s => dose(String(s).replace(/^(?:mL|ml|L)(?:\/(?:min|hr|h))?\/kg\b/, 'volume'));
export function conflict(x, spec, key) {
  const old = spec?.[key === 'mac' ? 'mac' : 'bloodGas'],
    v = x.fields[key];
  if (!old || missing(v)) return false;
  const numbers = s =>
    String(s)
      .match(/\d+(?:\.\d+)?/g)
      ?.map(Number)
      .join(',');
  return !numbers(old) || numbers(old) !== numbers(v.value);
}

// Changes when an import changes any text that data/number-text.js rewrites.
export const fingerprint = n =>
  createHash('sha256')
    .update(
      JSON.stringify(
        n.drugs.map(x => [x.id, rows(x).map(({ key, v }) => [key, v.value, v.unit, v.context, v.studied, v.note, v.disagree])])
      )
    )
    .digest('hex')
    .slice(0, 12);
// data/number-text.js has to cover the import it was written for.
export function textProblems({ NUMBERS: n, NUMBER_TEXT: t, SOURCES }) {
  const bad = [],
    all = new Map(n.drugs.flatMap(x => rows(x).map(({ key, v }) => [x.id + '.' + key, v])));
  if (t.fingerprint !== fingerprint(n))
    bad.push('the import changed. Read data/number-text.js against it, then set the fingerprint to ' + fingerprint(n));
  for (const part of ['values', 'notes', 'studied', 'rows', 'routes', 'other'])
    for (const k of Object.keys(t[part])) if (!all.has(k)) bad.push(part + ': no such figure ' + k);
  for (const [k, v] of all) {
    if (v.note && v.value !== 'does not apply' && t.notes[k] === undefined)
      bad.push(k + ': its note has no reader text');
    if (v.disagree && !t.other[k] && !t.rows[k]?.some(r => r.sources))
      bad.push(k + ': its disagreement has no reader text');
    if (v.value === 'not found' && !t.notes[k]) bad.push(k + ': no reason for the missing figure');
  }
  // A clearance or a volume of distribution is a volume by nature, as in unitDose
  for (const [k, s] of Object.entries(t.values)) {
    const said = dose(
      /\.(?:clearance|volume_of_distribution)$/.test(k) ? s.replace(/\b(?:mL|L)\b(?:\/(?:min|h|kg))*/g, 'volume') : s
    );
    if (said) bad.push(k + ': ' + said);
  }
  for (const part of ['notes', 'other'])
    for (const [k, s] of Object.entries(t[part]))
      if (dose(s.replace(/\b(?:mL|L)\/(?:kg|min)\b/g, 'volume'))) bad.push(k + ': ' + dose(s));
  for (const [k, l] of Object.entries(t.rows))
    for (const r of l)
      for (const s of r.sources ?? []) if (!Object.hasOwn(SOURCES, s)) bad.push(k + ': unknown source ' + s);
  return bad;
}

export function problems({ NUMBERS: n, DRUGS, SOURCES }) {
  const bad = [],
    seen = new Set();
  for (const x of n.drugs) {
    if (!DRUGS.some(y => y.id === x.id)) bad.push('unknown drug ' + x.id);
    if (seen.has(x.id)) bad.push('duplicate drug ' + x.id);
    seen.add(x.id);
    if (!present(x.plain)) bad.push(x.id + ': missing plain line');
    for (const [k, t] of Object.entries(x))
      if (typeof t === 'string' && dose(t)) bad.push(x.id + '.' + k + ': ' + dose(t));
    for (const { group, key, v } of rows(x)) {
      const fail = msg => bad.push(x.id + '.' + key + ': ' + msg);
      if (!v || !(present(v.value) || Number.isFinite(v.value))) {
        fail('missing value');
        continue;
      }
      if (group === 'organs' && !['organ', 'drug', 'pregnancy'].includes(v.direction)) fail('missing organ direction');
      for (const a of citations(v)) {
        if (!present(a.source) || !Object.hasOwn(SOURCES, a.source)) fail('missing or unknown source ' + a.source);
        if (!present(a.quote)) fail('missing quote');
      }
      if (missing(v)) {
        if (!list(v.note).length) fail('missing search note');
        continue;
      }
      if (!present(v.unit)) fail('missing unit');
      if (!present(v.studied)) fail('missing study group');
      if (['onset', 'duration'].includes(key) && !present(v.route || x.route)) fail('missing route');
      if (['terminal_half_life', 'infusion_awakening'].includes(key) && !present(v.context))
        fail('missing administration context');
      const c = v.compare;
      if (Object.hasOwn(timing, key) && key !== 'half_life' && c && c.comparable !== 'no')
        fail('timing endpoints are descriptive');
      if (c) {
        if (!['yes', 'no', 'within class'].includes(c.comparable)) fail('unknown comparison');
        if (c.comparable !== 'no' && !Number.isFinite(c.n)) fail('comparable value needs a number');
        if (Number.isFinite(c.n) && !present(c.unit)) fail('missing comparison unit');
        if (c.comparable === 'no' && !present(c.why)) fail('missing comparison reason');
      }
      if (unitDose(c?.unit)) fail(unitDose(c.unit));
      for (const text of [
        v.value,
        v.route,
        v.context,
        c?.why,
        ...citations(v)
          .slice(1)
          .map(a => a.value)
      ])
        if (dose(text)) fail(dose(text));
    }
  }
  return bad;
}

export function importNumbers(input) {
  const d = load(),
    unknown = new Set(),
    added = [],
    keys = new Map();
  const pick = (obj, names, where) =>
    Object.fromEntries(
      Object.entries(obj).filter(([k]) => {
        if (names.split(' ').includes(k)) return true;
        unknown.add(where + '.' + k);
        return false;
      })
    );
  const n = pick(input, 'generated drugs sources units', 'file');
  if (input.units) pick(input.units, 'weight_basis', 'units');
  delete n.units;
  delete n.sources;
  if (input.units?.weight_basis) n.weight_basis = input.units.weight_basis;
  const register = (key, source) => {
    if (!Array.isArray(source) || !/^https?:\/\//.test(source[1]) || !/^[ABCD]$/.test(source[2]))
      throw Error('invalid source ' + key);
    let id = Object.keys(d.SOURCES).find(k => d.SOURCES[k][1] === source[1]);
    if (!id) {
      id = key;
      for (let i = 2; id in d.SOURCES; i++) id = key + i;
      d.SOURCES[id] = source;
      added.push('  ' + JSON.stringify(id) + ': ' + JSON.stringify(source));
    }
    keys.set(key, id);
    return id;
  };
  for (const [k, s] of Object.entries(input.sources)) register(k, s);
  const remap = a => {
    const key = String(a.source);
    if (!keys.has(key) && /^\d{6,9}$/.test(key)) {
      const url = 'https://pubmed.ncbi.nlm.nih.gov/' + key + '/';
      const known = Object.values(d.SOURCES).find(s => s[1] === url);
      if (!known) {
        const page = cached(url);
        if (!page || !a.quote || !holds(page.text, a.quote)) throw Error('Missing verified PubMed source ' + key);
      }
      register(key, known ?? ['PubMed ' + key, url, 'A']);
    }
    a.source = keys.get(key) ?? a.source;
  };
  n.drugs = input.drugs.map(raw => {
    const x = pick(raw, 'id name class route plain fields organs', 'drug');
    const drug = d.DRUGS.find(y => y.id === x.id);
    if (!drug) throw Error('unknown drug ' + x.id);
    x.name ??= drug.name;
    x.class ??= d.CLASSES[drug.cls][0];
    x.route ??= drug.spec?.route;
    for (const { group, key, v } of rows(x)) {
      const item = pick(v, 'value unit context studied route source quote direction note compare also disagree', 'value');
      if (item.note)
        item.note = list(item.note).map(t =>
          typeof t === 'string' ? t : pick(t, 'text note value source quote', 'note')
        );
      if (item.compare) item.compare = pick(item.compare, 'n unit converted comparable why', 'compare');
      if (!missing(item)) remap(item);
      for (const t of list(item.note)) if (t.source || t.quote) remap(t);
      for (const k of ['also', 'disagree'])
        if (item[k])
          item[k] = list(item[k]).map(ref => {
            const a = pick(ref, 'source quote note value unit studied', k);
            remap(a);
            return a;
          });
      x[group][key] = item;
    }
    return x;
  });
  n.sources = [...new Set(keys.values())];
  const errors = problems({ ...d, NUMBERS: n });
  if (errors.length) throw Error(errors.join('\n'));
  const issues = [];
  for (const x of n.drugs) {
    const spec = d.DRUGS.find(y => y.id === x.id).spec;
    for (const key of ['mac', 'blood_gas'])
      if (conflict(x, spec, key)) {
        const old = key === 'mac' ? spec.mac : spec.bloodGas;
        issues.push(
          '- ' +
            x.id +
            ' ' +
            key +
            '. Spec sheet ' +
            old +
            '. Imported ' +
            x.fields[key].value +
            (x.fields[key].unit === '-' ? '' : ' ' + x.fields[key].unit) +
            '.'
        );
      }
  }
  const owner = join(ROOT, 'NEEDS-OWNER.md');
  const prior = readFileSync(owner, 'utf8');
  const section = issues.length
    ? '\n<!-- numbers:start -->\n## Check these spec sheets before release\n\n' +
      issues.join('\n') +
      '\n<!-- numbers:end -->\n'
    : '';
  const next = prior.replace(/\n<!-- numbers:start -->[\s\S]*?<!-- numbers:end -->\n/, '') + section;
  if (prior !== next) writeFileSync(owner, next);
  const path = join(ROOT, 'data/sources.js'),
    old = readFileSync(path, 'utf8');
  if (added.length) {
    if (!/\s*};\s*$/.test(old)) throw Error('unexpected sources.js ending');
    writeFileSync(
      path,
      old.replace(/\s*};\s*$/, () => ',\n' + added.join(',\n') + '\n};\n')
    );
  }
  const json = JSON.stringify(n, null, 2);
  writeFileSync(join(ROOT, 'data/numbers.js'), 'const NUMBERS = ' + json + ';\n');
  writeFileSync(join(ROOT, 'evidence/_numbers.json'), json + '\n');
  console.log(n.drugs.length + ' drugs. Added ' + added.length + ' sources. Ignored ' + [...unknown].join(', '));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv[2] !== 'import' || !process.argv[3]) throw Error('Usage: node tools/numbers.mjs import <file>');
    importNumbers(JSON.parse(readFileSync(process.argv[3], 'utf8')));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
