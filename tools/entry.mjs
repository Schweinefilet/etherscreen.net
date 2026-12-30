// Writes and changes entries. One text file holds the entry and the evidence behind each sentence, and this splits it
// into data/ (what readers see) and evidence/ (what backs it).
//   node tools/entry.mjs edit <kind-id>      opens an entry in your editor with the quote under each sentence. Save and close it, and it is
//                                            checked and written. The editor is the one in $EDITOR, otherwise VS Code or nano
//   node tools/entry.mjs sync                after a text was changed by hand in data/, brings the evidence in step and prints every changed
//                                            sentence with its quote, to be read again. "sync --dry" only prints
//   node tools/entry.mjs check <file>        says what is wrong, changes nothing
//   node tools/entry.mjs add <file>          checks, then writes. An entry with the same id is replaced
//   node tools/entry.mjs show <kind-id ...>  prints entries in the same form, ready to edit and add again
//   node tools/entry.mjs verify              opens the source of every quote marked "unmatched" and takes the mark off when the words are there. What is left is listed in evidence/_unmatched.txt
// --offline, with check or add, is for a machine that cannot reach the source. The quote is then kept with the mark "unmatched",
// gate 2 fails on it, and verify settles it later on a machine that can.
// The form is described in tools/ENTRY-FORM.md.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import {
  KINDS,
  ROWS,
  ROOT,
  load,
  slug,
  bare,
  words,
  style,
  sentences,
  joinRows,
  ledger,
  ledgerFile,
  cites,
  linksIn,
  entries,
  partsOf,
  autoNews
} from './lib.mjs';
import { cached, read, holds, nearest, done } from './read.mjs';

const today = new Date().toISOString().slice(0, 10);
const NUMBER = new Set(['year', 'born', 'died', 'left', 'leftYear', 'order']);
const LISTY = new Set(['teachers', 'students', 'aka', 'related', 'months']);
const TEXTY = new Set(['one', 'body', 'happened', 'why', 'changed', 'disagree', 'text', 'works', 'dose']);
const isText = k => TEXTY.has(k) || k.startsWith('spec.');

export function parse(src) {
  const out = { sources: [], items: [], errors: [] };
  let item = null,
    part = null,
    para = false,
    head = null,
    n = 0;
  for (const line of src.split('\n')) {
    n++;
    const oops = m => out.errors.push(`line ${n}: ${m}`);
    if (/^\s*#(?!#)/.test(line)) continue;
    let m;
    if ((m = line.match(/^@source\s+(.*)$/))) {
      const [key, grade, label, url] = m[1].split(/\s+\|\s+/);
      if (!url) oops('a source needs key | grade | label | address');
      else out.sources.push({ key: key.trim(), grade, label, url: url.trim() });
      continue;
    }
    if ((m = line.match(/^@([a-z]+)\s+(\S+)\s*$/))) {
      if (!KINDS[m[1]] && !ROWS[m[1]]) oops(`no section called ${m[1]}`);
      item = { kind: m[1], id: m[2], meta: {}, parts: {} };
      out.items.push(item);
      part = null;
      continue;
    }
    if (!line.trim()) {
      para = true;
      continue;
    }
    if (!item) {
      oops('text before the first entry');
      continue;
    }
    if ((m = line.match(/^\s+=\s*(\S+)\s*\|\s*(.+)$/))) {
      const row = part && item.parts[part].at(-1);
      if (!row) {
        oops('evidence with no sentence above it');
        continue;
      }
      row.type = 'claim';
      const c = { source: m[1], quote: m[2].trim() };
      if (!row.source) Object.assign(row, c);
      else (row.also ??= []).push(c);
      continue;
    }
    // What the template keeps on a row of a drug: the box it moves to, and the heading and note over a dose
    if ((m = line.match(/^\s+(section|heading|note):\s*(.+)$/))) {
      const row = part && item.parts[part].at(-1);
      if (row) row[m[1]] = m[2].trim();
      else oops(`${m[1]} with no sentence above it`);
      continue;
    }
    if (/^\s+~\s*$/.test(line)) {
      const row = part && item.parts[part].at(-1);
      if (row) row.type = 'voice';
      continue;
    }
    if ((m = line.match(/^([a-zA-Z][\w.]*):(?:\s+(.*))?$/))) {
      const [, k, v] = m;
      if (k === 'people' && item.kind === 'case') {
        let people;
        try {
          people = JSON.parse(v);
        } catch {}
        if (
          !Array.isArray(people) ||
          people.some(
            p => typeof p?.name !== 'string' || !p.name.trim() || !['living', 'recent', 'historic'].includes(p.status)
          )
        ) {
          oops('people must be a JSON list of names and statuses');
        } else item.meta.people = people;
        part = null;
        continue;
      }
      if (isText(k)) {
        part = k;
        item.parts[k] = [];
        para = false;
        head = null;
        if (v) item.parts[k].push({ text: v.trim() });
        continue;
      }
      item.meta[k] =
        NUMBER.has(k) && /^-?\d+$/.test(v ?? '')
          ? +v
          : LISTY.has(k)
            ? (v ?? '').split(/\s*,\s*/).filter(Boolean)
            : (v ?? '').trim();
      part = null;
      continue;
    }
    if ((m = line.match(/^## (.+)$/))) {
      head = m[1].trim();
      continue;
    }
    if (!part) {
      oops(`text outside a part: ${line.slice(0, 50)}`);
      continue;
    }
    const row = { text: line.trim() },
      rows = item.parts[part];
    if (rows.length && (para || head)) row.para = true;
    if (head) row.head = head;
    rows.push(row);
    para = false;
    head = null;
  }
  return out;
}

export async function check(p, d, { offline = false } = {}) {
  const bad = [...p.errors],
    keys = { ...d.SOURCES },
    byUrl = Object.fromEntries(Object.entries(d.SOURCES).map(([k, s]) => [s[1], k])),
    rename = {};
  for (const s of p.sources) {
    if (!/^[ABCD]$/.test(s.grade)) bad.push(`source ${s.key}: grade must be A, B, C or D`);
    if (/[\u2013\u2014]/.test(s.label)) bad.push(`source ${s.key}: dash in the label`);
    if (byUrl[s.url]) rename[s.key] = byUrl[s.url];
    else {
      let k = s.key,
        i = 2;
      while (keys[k]) k = s.key + i++;
      rename[s.key] = k;
      keys[k] = [s.label, s.url, s.grade];
      byUrl[s.url] = k;
    }
  }
  const known = new Set([
    ...entries(d).map(e => e.ref),
    ...d.TERMS.map(t => 'term-' + (t.id ?? slug(t.name))),
    ...p.items.map(i => `${i.kind}-${i.id}`),
    'slang',
    'mortality',
    'access',
    'drugs'
  ]); // the last four are pages
  for (const it of p.items) {
    const w = `${it.kind}-${it.id}`,
      K = KINDS[it.kind];
    if (it.id !== slug(it.id)) bad.push(`${w}: use plain small letters and hyphens in the id`);
    let claims = 0,
      voice = 0;
    const grades = new Set();
    for (const [part, rows] of Object.entries(it.parts)) {
      if (!rows.length) bad.push(`${w}.${part}: empty`);
      for (const r of rows) {
        const at = `${w}.${part}: "${bare(r.text).slice(0, 60)}"`;
        for (const s of style(r.text, { part })) bad.push(`${at} ${s}`);
        if (!part.startsWith('spec.') && sentences(r.text).length > 1)
          bad.push(`${at} holds more than one sentence. One to a line`);
        if (!part.startsWith('spec.') && !/[.!?][”’")]*$/.test(bare(r.text)))
          bad.push(`${at} does not end like a sentence`);
        if (/['"]/.test(bare(r.text))) bad.push(`${at} straight quotes. Use ’ “ ”`);
        if (!r.type) bad.push(`${at} has no evidence and is not marked ~`);
        for (const l of linksIn(r.text))
          if (!known.has(l) && !d.WANT_LINKS) bad.push(`${at} links to ${l}, which does not exist`);
        if (r.type === 'voice') {
          voice++;
          continue;
        }
        claims++;
        for (const c of [r, ...(r.also ?? [])]) {
          if (!c.source) continue;
          c.source = rename[c.source] ?? c.source;
          const s = keys[c.source];
          if (!s) {
            bad.push(`${at} unknown source ${c.source}`);
            continue;
          }
          grades.add(s[2]);
          const n = c.quote.split(/\s+/).length;
          if (n > 25) bad.push(`${at} quote is ${n} words. 25 is the limit`);
          let page = cached(s[1]);
          if (!page)
            try {
              if (offline) throw new Error('no answer from here');
              page = await read(s[1]);
            } catch (e) {
              if (offline && /^no answer from/.test(e.message)) {
                const was = matched(c);
                if (was) c.checked = was.checked;
                else {
                  c.unmatched = true;
                  c.checked = today;
                }
                continue;
              }
              bad.push(`${at} ${c.source} could not be opened: ${e.message}`);
              continue;
            }
          if (!holds(page.text, c.quote))
            bad.push(`${at} quote is not on the page (${c.source}): "${c.quote.slice(0, 90)}"`);
          c.checked = today;
        }
      }
    }
    for (const r of it.parts.dose ?? [])
      if (!cites(r).some(c => keys[c.source]?.[2] === 'A'))
        bad.push(
          `${w}.dose: "${bare(r.text).slice(0, 60)}" needs a grade A source, such as a label or a primary paper`
        );
    if (voice > (claims + voice) / 3) bad.push(`${w}: ${voice} of ${claims + voice} sentences are marked voice`);
    if (K) {
      if (K.words[0] && !grades.has('A') && !grades.has('B') && !it.meta.excuse)
        bad.push(`${w}: needs a grade A or B source`);
      const n = words(['one', ...K.parts].map(k => joinRows(it.parts[k] ?? [])).join('\n\n'));
      if (n < K.words[0] || n > K.words[1]) bad.push(`${w}: ${n} words, should be ${K.words.join(' to ')}`);
      for (const k of ['one', ...K.parts]) if (!it.parts[k]) bad.push(`${w}: no ${k}`);
      if (!it.meta.name) bad.push(`${w}: no name`);
      const out = new Set(
        Object.values(it.parts)
          .flat()
          .flatMap(r => linksIn(r.text))
          .filter(l => l !== w)
      );
      if (it.kind !== 'page' && out.size < 2) bad.push(`${w}: links to ${out.size} other entries, needs 2`);
    }
  }
  return { bad, keys, rename };
}

/* Writing */
const WIDE = 110;
const q = v => JSON.stringify(v);
const ident = k => (/^[a-zA-Z_]\w*$/.test(k) ? k : q(k));
const lit = v =>
  Array.isArray(v)
    ? `[${v.map(lit).join(', ')}]`
    : v && typeof v === 'object'
      ? `{ ${Object.entries(v)
          .map(([k, x]) => `${ident(k)}: ${lit(x)}`)
          .join(', ')} }`
      : q(v);
// Joins short pieces into lines of up to WIDE characters
const fill = (pieces, pad) =>
  pieces
    .reduce((lines, p) => {
      if (lines.length && (lines.at(-1) + ' ' + p).length <= WIDE) lines[lines.length - 1] += ' ' + p;
      else lines.push(pad + p);
      return lines;
    }, [])
    .join('\n');
// A long text gets one sentence on each line, as the ledger cuts it, and an empty line between paragraphs. load() in lib.mjs reads it back as running text.
const prose = (t, pad, rows) => {
  const cut =
    rows?.length && joinRows(rows) === t
      ? rows.map((r, i) => (i && r.para ? '\n' : '') + (r.head ? `${pad}  ## ${r.head}\n\n` : '') + pad + '  ' + r.text)
      : t
          .split('\n\n')
          .map(
            (p, i) => (i ? '\n' : '') + (p.startsWith('## ') ? [p] : sentences(p)).map(s => pad + '  ' + s).join('\n')
          );
  return '`\n' + cut.join('\n') + '\n' + pad + '`';
};
// A value as it stands in the file: on one line where it fits, otherwise broken up at the indent "pad"
function wrapped(v, pad, room, rows) {
  const flat = lit(v);
  if (typeof v === 'string')
    return /[`\\]|\$\{/.test(v) ||
      (flat.length <= room && !v.includes('\n')) ||
      (!v.includes('\n') && (rows?.length || sentences(v).length) < 2)
      ? flat
      : prose(v, pad, rows);
  if (flat.length <= room || !v || typeof v !== 'object') return flat;
  if (Array.isArray(v) && v.every(x => typeof x === 'string'))
    return `[\n${fill(
      v.map((x, i) => q(x) + (i < v.length - 1 ? ',' : '')),
      pad + '  '
    )}\n${pad}]`;
  const inner = Array.isArray(v)
    ? v.map(x => pad + '  ' + wrapped(x, pad + '  ', WIDE - pad.length - 2))
    : Object.entries(v).map(
        ([k, x]) => `${pad}  ${ident(k)}: ${wrapped(x, pad + '  ', WIDE - pad.length - k.length - 4)}`
      );
  return Array.isArray(v) ? `[\n${inner.join(',\n')}\n${pad}]` : `{\n${inner.join(',\n')}\n${pad}}`;
}
const SHORT = new Set([
  'id',
  'name',
  'cls',
  'year',
  'yearIs',
  'who',
  'status',
  'life',
  'born',
  'died',
  'country',
  'base',
  'where',
  'cause',
  'field'
]);
const BLANK = {
  term: 'Terms and slang. Shown in alphabetical order.',
  event: 'The timeline. "on" is a year, a year and month, or a full date.'
};
// What the daily news check wrote stays in its own files.
const auto = autoNews(),
  autoIds = new Set(auto.map(a => a.item.id)),
  autoKeys = new Set(auto.map(a => a.key));
export function save(kind, list) {
  if (kind === 'news') list = list.filter(x => !autoIds.has(x.id));
  const K = KINDS[kind] ?? ROWS[kind],
    file = join(ROOT, 'data', K.file + '.js');
  let head = `// ${BLANK[kind] ?? K.title + '.'} Change entries with tools/entry.mjs, which keeps the evidence in step.\n`,
    tail = '';
  if (existsSync(file)) {
    const old = readFileSync(file, 'utf8'),
      at = old.indexOf(`const ${K.list} = [`),
      end = old.indexOf('\n];', at);
    if (at >= 0) {
      head = old.slice(0, at);
      tail = old.slice(end + 3).replace(/^\s*\n/, '');
    }
  }
  const body = list
    .map(x => {
      const e = Object.entries(x).filter(([, v]) => v !== undefined);
      // The short facts share the first lines, then every text and list has its own
      const L = ledger(ROOT, kind, x.id),
        isShort = ([k, v]) => (ROWS[kind] ? typeof v !== 'object' && k !== 'text' : SHORT.has(k));
      const facts = e.filter(isShort).map(([k, v]) => `${ident(k)}: ${lit(v)},`);
      return `{\n${fill(facts, '  ')}\n${e
        .filter(x => !isShort(x))
        .map(
          ([k, v]) =>
            `  ${ident(k)}: ${wrapped(
              v,
              '  ',
              WIDE - k.length - 4,
              L?.filter(r => r.part === k)
            )}`
        )
        .join(',\n')}\n}`;
    })
    .join(',\n');
  writeFileSync(file, `${head}const ${K.list} = [\n${body}\n];\n${tail ? '\n' + tail : ''}`);
}
export function saveSources(S) {
  const file = join(ROOT, 'data', 'sources.js'),
    old = readFileSync(file, 'utf8');
  writeFileSync(
    file,
    old.slice(0, old.indexOf('const SOURCES')) +
      'const SOURCES = {\n' +
      Object.entries(S)
        .filter(([k]) => !autoKeys.has(k))
        .map(([k, s]) => `  ${ident(k)}: ${lit([...s])}`)
        .join(',\n') +
      '\n};\n'
  );
}
const writeLedger = (kind, id, rows) =>
  writeFileSync(
    join(ROOT, ledgerFile(kind, id)),
    '[\n' + rows.map(r => '  ' + JSON.stringify(r)).join(',\n') + '\n]\n'
  );
const citedIn = rows => [...new Set(rows.flatMap(cites).map(c => c.source))];
// The sources of an entry after a change: the old order, without what is no longer cited, and the new ones at the end.
// A source that no sentence cites was put there by hand and stays.
const sourcesNow = (old, before, after) => {
  const was = citedIn(before),
    now = citedIn(after);
  return [...new Set([...(old ?? []).filter(k => now.includes(k) || !was.includes(k)), ...now])];
};
const rowsOut = it =>
  Object.entries(it.parts).flatMap(([part, rows]) =>
    rows.map(r => ({
      part,
      text: r.text,
      ...(r.para && { para: true }),
      ...(r.head && { head: r.head }),
      type: r.type,
      ...(r.source && {
        source: r.source,
        quote: r.quote,
        checked: r.checked,
        ...(r.unmatched && { unmatched: true })
      }),
      ...(r.also && { also: r.also }),
      ...(r.section && { section: r.section }),
      ...(r.heading && { heading: r.heading, note: r.note })
    }))
  );

function put(d, it) {
  const K = KINDS[it.kind] ?? ROWS[it.kind],
    list = d[K.list],
    i = list.findIndex(x => (x.id ?? slug(x.name ?? x.title ?? '')) === it.id),
    old = list[i] ?? {};
  const rows = rowsOut(it),
    before = ledger(ROOT, it.kind, it.id) ?? [],
    fresh = { id: it.id, ...it.meta };
  const spec = {};
  for (const [part, r] of Object.entries(it.parts))
    part.startsWith('spec.') ? (spec[part.slice(5)] = joinRows(r)) : (fresh[part] = joinRows(r));
  if (Object.keys(spec).length) fresh.spec = spec;
  fresh.sources = sourcesNow(old.sources, before, rows);
  if (old.picture && !fresh.picture) fresh.picture = old.picture;
  // An entry that was there keeps the order of its fields
  const x = Object.fromEntries(
    [...new Set([...Object.keys(old), ...Object.keys(fresh)])].filter(k => k in fresh).map(k => [k, fresh[k]])
  );
  if (i < 0) list.push(x);
  else list[i] = x;
  writeLedger(it.kind, it.id, rows);
}

// A quote that a program has matched against its page stands for every entry that uses the same source and the same words.
let seen;
const matched = c =>
  (seen ??= new Map(
    readdirSync(join(ROOT, 'evidence'))
      .filter(f => /^[a-z].*\.json$/.test(f))
      .flatMap(f => JSON.parse(readFileSync(join(ROOT, 'evidence', f), 'utf8')).flatMap(cites))
      .filter(o => !o.unmatched)
      .map(o => [o.source + '|' + o.quote, o])
  )).get(c.source + '|' + c.quote);

// Lays the rows of the ledger beside a text that was changed by hand. Gives a row for each sentence:
// the old row where the words are the same, the most similar one of the changed ones with the new words, or a row with no evidence.
export function align(text, rows) {
  const out = [];
  let head;
  for (const p of text.split(/\n\n+/)) {
    if (p.startsWith('## ')) {
      head = p.slice(3);
      continue;
    }
    let rest = p,
      first = true;
    while (rest) {
      // As the ledger cuts it where it can, because a row may hold more than one sentence
      const known = rows
          .map(r => r.text)
          .filter(t => rest === t || rest.startsWith(t + ' '))
          .sort((a, b) => b.length - a.length)[0],
        piece = known ?? sentences(rest)[0];
      out.push({ text: piece, ...(first && out.length && { para: true }), ...(head && { head }) });
      rest = rest.slice(piece.length).trim();
      first = false;
      head = undefined;
    }
  }
  const wordsOf = t =>
      new Set(
        bare(t)
          .toLowerCase()
          .match(/[\p{L}\p{N}]+/gu) ?? []
      ),
    alike = (a, b) => {
      const [x, y] = [wordsOf(a), wordsOf(b)];
      return [...x].filter(w => y.has(w)).length / Math.max(x.size, y.size, 1);
    };
  const left = [...rows],
    take = r => left.splice(left.indexOf(r), 1)[0],
    from = out.map(o => {
      const r = left.find(r => r.text === o.text);
      return r && take(r);
    });
  out.forEach((o, i) => {
    if (from[i]) return;
    const best = left.map(r => [alike(r.text, o.text), r]).sort((a, b) => b[0] - a[0])[0];
    if (best?.[0] >= 0.4) from[i] = take(best[1]);
  });
  return {
    rows: out.map((o, i) => {
      const { part, text, para, head, ...evidence } = from[i] ?? {};
      return { ...o, ...evidence };
    }),
    changed: out.flatMap((o, i) => (from[i] && from[i].text !== o.text ? [{ was: from[i], now: o.text }] : [])),
    added: out.filter((o, i) => !from[i]).map(o => o.text),
    dropped: left
  };
}
const textsOf = (kind, x) => (KINDS[kind] ? partsOf(kind, x) : [['text', x.text]]);

// Brings the ledgers in step with texts that were changed by hand in data/. A sentence without evidence stops its entry.
function sync(d, { dry = false } = {}) {
  const say = [],
    stopped = [],
    touched = new Set();
  let entriesChanged = 0;
  for (const [kind, K] of Object.entries({ ...KINDS, ...ROWS }))
    for (const x of d[K.list]) {
      const L = ledger(ROOT, kind, x.id),
        ref = `${kind}-${x.id}`;
      if (!L || (kind === 'news' && autoIds.has(x.id))) continue;
      const texts = textsOf(kind, x),
        after = [],
        notes = [],
        missing = [];
      for (const [part, text] of texts) {
        const rows = L.filter(r => r.part === part);
        if (joinRows(rows) === text) {
          after.push(...rows);
          continue;
        }
        const a = align(text, rows);
        after.push(...a.rows.map(r => ({ part, ...r })));
        for (const { was, now } of a.changed)
          notes.push(
            `  ${part}\n    was: ${was.text}\n    now: ${now}`,
            ...cites(was).map(c => `    = ${c.source} | ${c.quote}`)
          );
        for (const r of a.dropped) notes.push(`  ${part}\n    gone: ${r.text}`);
        for (const t of a.added) missing.push(`  ${part}: ${t}`);
        if (!a.changed.length && !a.dropped.length && !a.added.length)
          notes.push(`  ${part}: sentences or paragraphs in a new order`);
      }
      for (const part of new Set(L.map(r => r.part)))
        if (!texts.some(t => t[0] === part)) notes.push(`  ${part}: gone, with its evidence`);
      if (missing.length) {
        stopped.push(`${ref}\n${missing.join('\n')}\n  Add the source: node tools/entry.mjs edit ${ref}`);
        continue;
      }
      if (!notes.length) continue;
      entriesChanged++;
      say.push([ref, ...notes].join('\n'));
      if (dry) continue;
      x.sources = sourcesNow(x.sources, L, after);
      writeLedger(kind, x.id, after);
      touched.add(kind);
    }
  for (const k of touched) save(k, d[(KINDS[k] ?? ROWS[k]).list]);
  if (say.length)
    console.log(
      `${say.join('\n\n')}\n\nRead each new sentence against its quote. If the quote does not say it, change one of them.\n`
    );
  if (stopped.length)
    console.log(`Sentences with no evidence yet. These entries were left as they are.\n\n${stopped.join('\n\n')}\n`);
  console.log(
    `${dry ? 'Would bring' : 'Brought'} the evidence of ${entriesChanged} entries in step. ${stopped.length} wait for a source.`
  );
  return stopped.length === 0;
}

export function show(d, ref) {
  const m = ref.match(/^([a-z]+)-(.+)$/),
    K = KINDS[m[1]] ?? ROWS[m[1]],
    x = d[K.list].find(x => (x.id ?? slug(x.name ?? '')) === m[2]);
  if (!x) return `# no ${ref}`;
  const L = ledger(ROOT, m[1], m[2]) ?? [],
    out = [`@${m[1]} ${m[2]}`],
    parts = textsOf(m[1], x);
  for (const [k, v] of Object.entries(x))
    if (!isText(k) && !['id', 'sources', 'spec'].includes(k))
      out.push(
        `${k}: ${Array.isArray(v) && k !== 'people' ? v.join(', ') : typeof v === 'object' ? JSON.stringify(v) : v}`
      );
  for (const [part, text] of parts) {
    const rows = L.filter(r => r.part === part);
    out.push(`${part}:`);
    for (const r of joinRows(rows) === text ? rows : align(text, rows).rows) {
      if (r.para) out.push('');
      if (r.head) out.push(`## ${r.head}`);
      out.push(r.text);
      if (r.type === 'voice') out.push('  ~');
      if (r.source) for (const c of [r, ...(r.also ?? [])]) out.push(`  = ${c.source} | ${c.quote}`);
      for (const k of ['section', 'heading', 'note']) if (r[k]) out.push(`  ${k}: ${r[k]}`);
    }
  }
  if (!L.length && x.sources) out.push(`# old sources: ${x.sources.map(k => `${k} ${d.SOURCES[k][1]}`).join(' , ')}`);
  return out.join('\n') + '\n';
}

// Checks a form, and writes it when nothing is wrong
async function submit(d, text, { write = false, loose = false, offline = false } = {}) {
  const p = parse(text);
  if (loose) d.WANT_LINKS = true;
  const { bad, keys } = await check(p, d, { offline });
  if (bad.length) {
    console.log(`${bad.join('\n')}\n\n${bad.length} to fix in ${p.items.length} entries`);
    return false;
  }
  if (write) {
    for (const it of p.items) put(d, it);
    for (const k of new Set(p.items.map(it => it.kind))) save(k, d[(KINDS[k] ?? ROWS[k]).list]);
    const S = { ...d.SOURCES };
    for (const s of p.sources) for (const [k, v] of Object.entries(keys)) if (v[1] === s.url) S[k] = v;
    saveSources(S);
  }
  const rows = p.items.flatMap(i => Object.values(i.parts).flat()).length;
  console.log(`${write ? 'Wrote' : 'Good:'} ${p.items.length} entries, ${rows} rows.`);
  return true;
}

// An entry as a form in the editor, and back
async function edit(d, ref, offline) {
  const [, kind, id] = ref?.match(/^([a-z]+)-(.+)$/) ?? [],
    K = KINDS[kind] ?? ROWS[kind];
  if (!K || !d[K.list].some(x => x.id === id)) {
    console.log(`No entry ${ref ?? ''}. Say the kind and the id, such as drug-ether or person-morton.`);
    process.exit(1);
  }
  if (kind === 'news' && autoIds.has(id)) {
    console.log('The daily news check wrote this one. tools/news.mjs can take it off.');
    process.exit(1);
  }
  const file = join(tmpdir(), `etherscreen-${ref}.txt`),
    form =
      `# One sentence to a line. Under it "  = source | exact quote", or "  ~" for a sentence that claims nothing.\n` +
      `# An empty line starts a paragraph. A new source goes on top: @source key | grade A to D | label | address\n\n` +
      show(d, ref);
  writeFileSync(file, form);
  const code = spawnSync('which', ['code']).status === 0 ? 'code --wait' : 'nano',
    editor = process.env.VISUAL || process.env.EDITOR || code;
  console.log(`Opened ${ref} with ${editor}. Save it and close it when you are done.`);
  if (spawnSync(`${editor} "$FORM"`, { shell: true, stdio: 'inherit', env: { ...process.env, FORM: file } }).status) {
    console.log(`${editor} did not close well. The form is in ${file}`);
    process.exit(1);
  }
  const text = readFileSync(file, 'utf8');
  if (text === form) return console.log('Nothing changed.');
  const ok = await submit(d, text, { write: true, offline });
  if (!ok)
    console.log(
      `\nNothing was written. Your text is in ${file}\nMend it there, then: node tools/entry.mjs add ${file}`
    );
  await done();
  process.exit(ok ? 0 : 1);
}

if (process.argv[1]?.endsWith('entry.mjs')) {
  const [cmd, ...rest] = process.argv.slice(2),
    d = load();
  if (cmd === 'show') {
    for (const r of rest) console.log(show(d, r));
  } else if (cmd === 'check' || cmd === 'add') {
    const ok = await submit(
      d,
      rest
        .filter(f => !f.startsWith('--'))
        .map(f => readFileSync(f, 'utf8'))
        .join('\n'),
      { write: cmd === 'add', loose: rest.includes('--loose'), offline: rest.includes('--offline') }
    );
    process.exit(ok ? 0 : 1);
  } else if (cmd === 'edit') {
    await edit(d, rest[0], rest.includes('--offline'));
  } else if (cmd === 'sync') {
    process.exit(sync(d, { dry: rest.includes('--dry') }) ? 0 : 1);
  } else if (cmd === 'verify') {
    let good = 0;
    const left = [],
      mended = [],
      S = d.SOURCES,
      tried = {},
      files = readdirSync(join(ROOT, 'evidence')).filter(f => !f.startsWith('_'));
    // Open the pages first, eight at a time. Nothing is asked of one address twice.
    const urls = [
      ...new Set(
        files.flatMap(f =>
          JSON.parse(readFileSync(join(ROOT, 'evidence', f), 'utf8'))
            .flatMap(r => [r, ...(r.also ?? [])])
            .filter(c => c.unmatched && S[c.source])
            .map(c => S[c.source][1])
        )
      )
    ];
    let n = 0;
    const next = urls.values(),
      worker = async () => {
        for (const url of next) {
          tried[url] = await read(url).catch(e => ({ error: e.message }));
          if (++n % 25 === 0 || n === urls.length) console.log(`${n} of ${urls.length} pages opened`);
        }
      };
    await Promise.all(Array.from({ length: 8 }, worker));
    // A page on which nothing at all was found may only show its text in a browser. Look at it once more that way.
    const quotes = {};
    for (const f of files)
      for (const r of JSON.parse(readFileSync(join(ROOT, 'evidence', f), 'utf8')))
        for (const c of [r, ...(r.also ?? [])])
          if (c.unmatched && S[c.source]) (quotes[S[c.source][1]] ??= []).push(c.quote);
    for (const url of urls) {
      const p = tried[url];
      if (
        !p.error &&
        !p.pdf &&
        !p.shown &&
        !quotes[url].some(q => holds(p.text, q) || nearest(p.text, q)?.score >= 0.8)
      )
        tried[url] = await read(url, false, true).catch(() => p);
    }
    for (const f of files) {
      const at = join(ROOT, 'evidence', f),
        rows = JSON.parse(readFileSync(at, 'utf8'));
      let changed = false;
      for (const r of rows)
        for (const c of [r, ...(r.also ?? [])])
          if (c.unmatched) {
            const url = S[c.source]?.[1];
            if (!url) {
              left.push(`${f}: unknown source ${c.source}`);
              continue;
            }
            const page = await (tried[url] ??= read(url).catch(e => ({ error: e.message })));
            if (page.error) left.push(`${f}: ${c.source} could not be opened: ${page.error}`);
            else if (!holds(page.text, c.quote)) {
              const n = nearest(page.text, c.quote),
                near = n && `\n    page: "${n.quote.split(' ').slice(0, 45).join(' ')}"`;
              if (n?.same && n.score >= 0.8 && n.quote.split(' ').length <= 25 && holds(page.text, n.quote)) {
                mended.push(`${f} (${c.source}): "${c.quote}"${near}\n    for: ${r.text}`);
                c.quote = n.quote;
                delete c.unmatched;
                c.checked = today;
                changed = true;
              } else
                left.push(
                  `${f}: quote is not on the page (${c.source}): "${c.quote}"${near ?? ''}\n    for: ${r.text.slice(0, 160)}`
                );
            } else {
              delete c.unmatched;
              c.checked = today;
              good++;
              changed = true;
            }
          }
      if (changed) writeFileSync(at, '[\n' + rows.map(r => '  ' + JSON.stringify(r)).join(',\n') + '\n]\n');
    }
    await done();
    const sum = `${good} quotes matched, ${mended.length} took the page’s own words, ${left.length} left.`;
    writeFileSync(
      join(ROOT, 'evidence', '_unmatched.txt'),
      `${today}. ${sum}\n\n${left.join('\n')}\n\nTook the page’s own words, to be read against the sentence:\n\n${mended.join('\n')}\n`
    );
    console.log(`${sum} The list is in evidence/_unmatched.txt.`);
    process.exit(left.length ? 1 : 0);
  } else console.log('edit, sync, check, add, show or verify. See the top of this file.');
}
