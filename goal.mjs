// The scoreboard. GOAL.md section 10 says what each gate means.
//   node goal.mjs              runs all 16 gates and exits 0 only when all pass
//   node goal.mjs --only=2,12  runs some of them
//   node goal.mjs --selftest   plants one fault per gate in a copy and shows that each is caught
//   node goal.mjs --copy       only makes the built copy the gates read, and prints where it is. Pass it on as GOAL_COPY, and delete it after
//   node goal.mjs --all        prints every problem instead of the first few
import {
  readFileSync,
  writeFileSync,
  existsSync,
  readdirSync,
  mkdirSync,
  cpSync,
  rmSync,
  mkdtempSync,
  statSync
} from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import {
  KINDS,
  ROWS,
  ROOT,
  load,
  autoNews,
  entries,
  ledger,
  cites,
  partsOf,
  joinRows,
  drugPassages,
  sentences,
  bare,
  words,
  style,
  opening,
  linksIn,
  textOf,
  slug
} from './tools/lib.mjs';
import { rows as numberRows, citations, dose, unitDose, list, problems as numberProblems } from './tools/numbers.mjs';
import { cached, holds } from './tools/read.mjs';
import { checkHeader } from './tools/header-test.mjs';
import { checkOpenData } from './tools/open-data-test.mjs';

const DAY = 864e5,
  args = process.argv.slice(2),
  flag = n => args.find(a => a.startsWith(`--${n}`));
const age = date => (Date.now() - Date.parse(date)) / DAY;
const text = (root, f) => (existsSync(join(root, f)) ? readFileSync(join(root, f), 'utf8') : '');
const json = (root, f) => {
  try {
    return JSON.parse(text(root, f));
  } catch {
    return null;
  }
};
export const pageFile = (kind, x) =>
  KINDS[kind].path ? `${KINDS[kind].path}/${x.id}/index.html` : `${x.id}/index.html`;
export const distPages = root => {
  const out = [],
    walk = p => {
      for (const f of readdirSync(join(root, 'dist', p), { withFileTypes: true }))
        f.isDirectory() ? walk(join(p, f.name)) : f.name.endsWith('.html') && out.push(join(p, f.name));
    };
  if (existsSync(join(root, 'dist'))) walk('');
  return out;
};
const unhtml = h =>
  h
    .replace(/<sup\b[\s\S]*?<\/sup>/g, '')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');
const flat = t => bare(t).replace(/^## /gm, '').replace(/\s+/g, ' ');

// The ledger of everything that has one: [name, rows, [[part, text]], isEntry]
const booked = (root, d) => [
  ...Object.entries(d.STUDY ?? {}).map(([id, claims]) => [
    'study-' + id,
    ledger(root, 'study', id),
    claims.map(c => [c.id, c.text]),
    false
  ]),
  ...entries(d).map(({ kind, x, ref }) => [ref, ledger(root, kind, x.id), partsOf(kind, x), true]),
  ...(d.WAVEFORMS ?? []).map(w => ['waveform-' + w.id, ledger(root, 'waveform', w.id), [['text', w.text]], false]),
  ...['term', 'event', 'news'].flatMap(k =>
    d[ROWS[k].list].map(x => {
      const id = x.id ?? slug(x.name ?? x.title ?? x.on + x.text.slice(0, 20));
      return [`${k}-${id}`, ledger(root, k, id), [['text', x.text]], false];
    })
  )
];

const GATES = {
  1: [
    'Data',
    root => {
      const r = spawnSync(process.execPath, ['check.mjs'], { cwd: root, encoding: 'utf8' });
      return {
        bad:
          r.status === 0
            ? []
            : (r.stdout + r.stderr)
                .trim()
                .split('\n')
                .filter(l => l && !/^\d+ to fix$/.test(l)),
        note: r.stdout.trim().split('\n').pop()
      };
    }
  ],
  2: [
    'Ledger',
    root => {
      const d = load(root),
        bad = [];
      let claims = 0,
        voice = 0,
        seen = 0,
        unseen = 0,
        waiting = 0;
      function checkQuote(ref, claim, e) {
        if (!d.SOURCES[e.source]) bad.push(`${ref}: unknown source ${e.source}`);
        if (e.unmatched) waiting++;
        if (!e.quote?.trim() || e.quote.split(/\s+/).length > 25)
          bad.push(`${ref}: no quote, or one over 25 words, for "${claim.slice(0, 50)}"`);
        else if (d.SOURCES[e.source]) {
          const p = cached(d.SOURCES[e.source][1]);
          if (!p) unseen++;
          else {
            seen++;
            if (!holds(p.text, e.quote))
              bad.push(`${ref}: the quote is not on the page ${e.source}: "${e.quote.slice(0, 60)}"`);
          }
        }
        if (!/^\d{4}-\d\d-\d\d$/.test(e.checked ?? '') || age(e.checked) < -1)
          bad.push(`${ref}: no date for "${claim.slice(0, 50)}"`);
      }
      const ledgerNumbers = json(root, 'evidence/_numbers.json');
      if (JSON.stringify(ledgerNumbers) !== JSON.stringify(d.NUMBERS))
        bad.push('Drug numbers differ from their ledger');
      bad.push(...numberProblems(d));
      for (const x of d.NUMBERS.drugs)
        for (const { key, v } of numberRows(x)) {
          const ref = 'numbers-' + x.id + '.' + key;
          const refs = citations(v);
          if (refs.length) claims++;
          for (const a of refs) checkQuote(ref, String(v.value), { ...a, checked: d.NUMBERS.generated });
          if (unitDose(v.unit)) bad.push(ref + ': outside studied, ' + unitDose(v.unit));
          for (const t of [...list(v.note), ...refs.slice(1).flatMap(a => list(a.note))]) {
            const note = typeof t === 'string' ? t : JSON.stringify(t);
            const amount = dose(note.replace(/\b(?:mL|L)\/kg\b/g, 'volume'));
            if (amount) bad.push(ref + ': outside studied, ' + amount);
          }
        }
      for (const [ref, rows, parts, isEntry] of booked(root, d)) {
        if (!rows) {
          bad.push(`${ref}: no ledger`);
          continue;
        }
        let c = 0,
          v = 0;
        for (const [part, t] of parts)
          if (joinRows(rows.filter(r => r.part === part)) !== t)
            bad.push(`${ref}.${part}: the ledger and the text differ`);
        for (const r of rows) {
          if (!parts.some(p => p[0] === r.part)) bad.push(`${ref}: a row for ${r.part}, which the entry does not have`);
          if (!r.part.startsWith('spec.') && sentences(r.text).length !== 1)
            bad.push(`${ref}: one row holds several sentences: ${r.text.slice(0, 50)}`);
          if (r.type === 'voice') {
            v++;
            continue;
          }
          c++;
          const cs = cites(r);
          if (r.type !== 'claim' || !cs.length) bad.push(`${ref}: no source for "${r.text.slice(0, 50)}"`);
          for (const e of cs) {
            checkQuote(ref, r.text, e);
          }
        }
        claims += c;
        voice += v;
        if (isEntry && v > (c + v) / 3) bad.push(`${ref}: ${v} of ${c + v} sentences are voice`);
      }
      if (waiting)
        bad.push(
          `${waiting} quotes have not been matched against the page by a program. Run node tools/entry.mjs verify where the sources can be reached`
        );
      return {
        bad,
        note: `${claims} claims and ${voice} voice sentences. ${seen} quotes matched word for word against the page${unseen ? `, ${unseen} not on this machine` : ''}`
      };
    }
  ],
  3: [
    'Sources',
    root => {
      const d = load(root),
        bad = [],
        excused = [];
      const all = entries(d).filter(e => e.kind !== 'page' || (e.x.sources ?? []).length);
      for (const [k, s] of Object.entries(d.SOURCES))
        if (!/^[ABCD]$/.test(s[2] ?? '')) bad.push(`source ${k} has no grade`);
      for (const { x, ref } of all)
        if (!(x.sources ?? []).some(k => 'AB'.includes(d.SOURCES[k]?.[2] ?? '-')))
          x.excuse ? excused.push(ref) : bad.push(`${ref} has no grade A or B source`);
      for (const x of d.DRUGS)
        for (const r of (ledger(root, 'drug', x.id) ?? []).filter(r => r.part === 'dose'))
          if (!cites(r).some(c => d.SOURCES[c.source]?.[2] === 'A'))
            bad.push(`drug-${x.id}: a dose with no grade A source: ${r.text.slice(0, 50)}`);
      for (const x of d.NUMBERS.drugs)
        for (const { key, v } of numberRows(x)) {
          const refs = citations(v);
          if (refs.length && !refs.some(a => /^[AB]$/.test(d.SOURCES[a.source]?.[2])))
            bad.push('numbers-' + x.id + '.' + key + ' has no grade A or B source');
          for (const a of refs) if (!Object.hasOwn(d.SOURCES, a.source)) bad.push('Unknown numbers source ' + a.source);
        }
      if (excused.length > all.length * 0.05) bad.push(`${excused.length} entries are excused, which is more than 5%`);
      return { bad, note: `${all.length} entries, ${excused.length} excused` };
    }
  ],
  4: [
    'Backlog',
    root => {
      const d = load(root),
        bad = [],
        md = text(root, 'BACKLOG.md'),
        have = new Set([...entries(d).map(e => e.ref), ...d.TERMS.map(t => 'term-' + (t.id ?? slug(t.name)))]);
      const rows = [...md.matchAll(/^\| (\w+) \| ([^|]+) \| ([^|]+) \| ([^|]*)\|$/gm)]
        .map(m => m.slice(1).map(s => s.trim()))
        .filter(r => KINDS[r[0]] || ROWS[r[0]]);
      if (!rows.length) bad.push('BACKLOG.md has no leads');
      for (const [kind, lead, state, why] of rows) {
        const w = state.match(/^written(?: (\S+))?$/);
        if (w) {
          if (!w[1] || !have.has(w[1])) bad.push(`${lead}: says written, but ${w[1] ?? 'no entry'} is not there`);
        } else if (state === 'dropped') {
          if (why.length < 20) bad.push(`${lead}: dropped without a reason`);
        } else if (state === 'owner') {
          if (!text(root, 'NEEDS-OWNER.md').includes(lead)) bad.push(`${lead}: not in NEEDS-OWNER.md`);
        } else bad.push(`open: ${lead} (${kind})`);
      }
      // Every name in section 4 of GOAL.md has to be somewhere in the backlog, so that a lead cannot quietly vanish.
      const four = text(root, 'GOAL.md').split('## 4. The backlog')[1]?.split('## 5.')[0] ?? '',
        low = slug(rows.map(r => r[1]).join(' '));
      for (const m of four.matchAll(/^\*\*(Drugs|People|Kit|Case files), to about \d+\.\*\* (.+)$/gm))
        for (const lead of m[2].split(/\. (?:Find|Nothing|Any)/)[0].split(/, (?!as )/)) {
          const key = slug(lead.replace(/^(?:the|a|an) /i, '').replace(/ like .*| and the .*/, ''))
            .split('-')
            .pop();
          if (key && !low.includes(key)) bad.push(`"${lead}" from GOAL.md is not in the backlog`);
        }
      const counts = [];
      for (const [k, K] of [...Object.entries(KINDS), ...Object.entries(ROWS)])
        if (K.target) {
          const n = d[K.list].length;
          counts.push(`${k} ${n}/${K.target}`);
          if (n < K.target * 0.8) bad.push(`${K.title ?? k}: ${n} of ${K.target}, more than a fifth under`);
        }
      const months = new Set(
        d.EVENTS.map(e => e.on.split('-'))
          .filter(p => p.length === 3)
          .map(p => p[1])
      );
      if (months.size < 12) bad.push(`events cover only ${months.size} months`);
      return { bad, note: `${rows.length} leads. ${counts.join(', ')}` };
    }
  ],
  5: [
    'Old faults',
    root => {
      const d = load(root),
        bad = [],
        md = text(root, 'PROGRESS.md').split('## Old faults')[1] ?? '';
      const rows = [...md.matchAll(/^\| (\d+) \| ([^|]+) \| ([^|]*) \|/gm)].map(m => [+m[1], m[3].trim()]);
      for (let n = 1; n <= 10; n++) {
        const hash = rows.find(r => r[0] === n)?.[1].match(/[0-9a-f]{7,40}/)?.[0];
        if (!hash) {
          bad.push(`fault ${n}: no commit closes it`);
          continue;
        }
        if (spawnSync('git', ['cat-file', '-e', hash + '^{commit}'], { cwd: ROOT }).status !== 0)
          bad.push(`fault ${n}: commit ${hash} does not exist`);
      }
      const all = entries(d),
        grade = k => d.SOURCES[k]?.[2];
      const led = all.filter(e => !ledger(root, e.kind, e.x.id));
      if (led.length) bad.push(`fault 1 and 2: ${led.length} entries have no claim-level sources`);
      const screen = d.KIT.find(k => k.id === 'screen');
      if (
        !screen ||
        screen.sources.some(k => grade(k) === 'D') ||
        screen.sources.filter(k => 'AB'.includes(grade(k))).length < 3
      )
        bad.push('fault 3: the ether screen entry still leans on weak sources');
      for (const c of d.CASES)
        if (!c.sources.some(k => grade(k) === 'A')) bad.push(`fault 4: ${c.name} rests on no grade A record`);
      if (!existsSync(join(root, 'dist/drugs/ether/index.html'))) bad.push('fault 5: no real addresses');
      for (const c of ['vas', 'ach'])
        if (!d.DRUGS.some(x => x.cls === c))
          bad.push(`fault 6: no drug has the ${c === 'vas' ? 'violet' : 'green'} label`);
      const second = Object.values(d.WORKFORCE).filter(w => w.second).length;
      if (second < 30) bad.push(`fault 7: ${second} countries were checked against a second source, 30 are needed`);
      if (d.FIELDS.length < 11) bad.push(`fault 8: ${d.FIELDS.length} of 11 Fields pages`);
      const west = d.PEOPLE.filter(p => ['US', 'GB'].includes(p.base)).length;
      if (d.PEOPLE.some(p => !p.base)) bad.push('fault 8: some people have no main place of work');
      else if (west > d.PEOPLE.length / 2)
        bad.push(`fault 8: ${west} of ${d.PEOPLE.length} people worked mainly in the United States or Britain`);
      for (const p of ['about', 'corrections', 'method'])
        if (!existsSync(join(root, 'dist', p, 'index.html'))) bad.push(`fault 9: no ${p} page`);
      if (!d.PICTURES.length) bad.push('fault 10: no pictures');
      return { bad, note: `${west} of ${d.PEOPLE.length} people worked mainly in the United States or Britain` };
    }
  ],
  6: [
    'Addresses',
    async root => {
      const d = load(root),
        bad = [];
      let n = 0;
      for (const { kind, x, ref } of entries(d)) {
        const f = pageFile(kind, x),
          h = text(root, 'dist/' + f);
        n++;
        if (!h) {
          bad.push(`${ref}: no page at /${dirname(f)}/`);
          continue;
        }
        const t = unhtml(h);
        const study = kind === 'drug' && d.STUDY?.[x.id];
        const rows = study ? ledger(root, kind, x.id) : [];
        for (const [part, s] of partsOf(kind, x)) {
          if (part.startsWith('spec.')) continue;
          // A moved passage splits a paragraph. Require the complete original text in
          // the ledger, and each contiguous run in its assigned section of the page.
          const passages = rows.filter(r => r.part === part);
          if (passages.some(r => r.section)) {
            if (joinRows(passages) !== s) bad.push(`${ref}: missing text in ${part}`);
            for (const group of drugPassages(passages, part === 'body' ? 'history' : part)) {
              const section = h.split(`id="${group.id}">`)[1]?.split('</section>')[0] ?? '';
              if (!unhtml(section).includes(flat(joinRows(group.claims))))
                bad.push(`${ref}: missing passage in ${group.id}`);
            }
          } else
            for (const para of s.split('\n\n'))
              if (!t.includes(flat(para))) bad.push(`${ref}: its page is missing "${flat(para).slice(0, 50)}"`);
        }
        for (const claim of study || [])
          if (!t.includes(claim.text)) bad.push(`${ref}: missing study claim ${claim.id}`);
        if (!unhtml(h.match(/<title>(.*?)<\/title>/)?.[0] ?? '').includes(x.name)) bad.push(`${ref}: title`);
        if (!/<meta name="description" content="[^"]{20,}"/.test(h)) bad.push(`${ref}: description`);
        if (!h.includes(`<link rel="canonical" href="https://etherscreen.net/${dirname(f)}/"`))
          bad.push(`${ref}: canonical address`);
      }
      for (const t of d.TERMS)
        if (!text(root, 'dist/terms/index.html').includes(`id="${t.id ?? slug(t.name)}"`))
          bad.push(`term ${t.name}: not on the terms page`);
      const old = json(root, 'data/old-links.json') ?? [];
      if (!old.length) bad.push('no list of old # links');
      const b = await browse(root);
      bad.push(...b.old);
      return { bad, note: `${n} pages, ${old.length} old links` };
    }
  ],
  7: [
    'Links',
    root => {
      const d = load(root),
        bad = [],
        files = new Set(),
        ids = {};
      let n = 0;
      const walk = p => {
        for (const f of readdirSync(join(root, 'dist', p), { withFileTypes: true }))
          f.isDirectory() ? walk(p + f.name + '/') : files.add('/' + p + f.name);
      };
      if (!existsSync(join(root, 'dist'))) bad.push('there is no dist/');
      else walk('');
      const html = f =>
        (ids[f] ??= new Set(
          [...readFileSync(join(root, 'dist', f), 'utf8').matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
        ));
      for (const f of files)
        if (f.endsWith('.html'))
          for (const m of readFileSync(join(root, 'dist', f), 'utf8').matchAll(/\b(?:href|src)="([^"]*)"/g)) {
            const u = m[1].replace(/&amp;/g, '&');
            if (/^(https?:|mailto:|data:)/.test(u) || u === '') continue;
            n++;
            const [p, hash] = u.split('#'),
              path = p.split('?')[0],
              at = path === '' ? f : path.startsWith('/') ? (path.endsWith('/') ? path + 'index.html' : path) : null;
            if (!at || !files.has(at)) bad.push(`${f}: dead link ${u}`);
            else if (hash && at.endsWith('.html') && !html(at).has(hash)) bad.push(`${f}: nothing called ${u}`);
          }
      const log = {
        ...Object.fromEntries(autoNews(root).map(a => [a.key, { url: a.source[1], ...a.asked }])),
        ...json(root, 'evidence/_links.json')
      };
      const tally = {};
      for (const [k, s] of Object.entries(d.SOURCES)) {
        const l = log[k];
        if (!l || l.url !== s[1]) bad.push(`source ${k}: never checked`);
        else if (!(age(l.checked) <= 30)) bad.push(`source ${k}: last checked ${l.checked}`);
        else if (!l.ok && !l.archive && !l.gone) bad.push(`source ${k}: no answer, no archive copy`);
        else {
          const w = l.ok ? 'answered' : l.archive ? 'archived' : 'gone';
          tally[w] = (tally[w] ?? 0) + 1;
        }
      }
      return {
        bad,
        note: `${n} internal links. Sources: ${Object.entries(tally)
          .map(([k, v]) => `${v} ${k}`)
          .join(', ')}`
      };
    }
  ],
  8: [
    'Web of links',
    root => {
      const d = load(root),
        bad = [],
        into = {},
        all = entries(d).filter(e => e.kind !== 'page'),
        known = new Set(all.map(e => e.ref));
      const from = [
        ...entries(d).map(({ kind, x, ref }) => [ref, partsOf(kind, x).flatMap(p => linksIn(p[1]))]),
        ...['TERMS', 'EVENTS', 'NEWS'].flatMap(l => d[l].map(x => [null, linksIn(x.text)]))
      ];
      const out = {};
      let n = 0;
      for (const [ref, links] of from)
        for (const l of new Set(links))
          if (l !== ref) {
            (into[l] ??= []).push(ref);
            if (ref) out[ref] = (out[ref] ?? 0) + 1;
            n++;
          }
      for (const { ref } of all) {
        if ((into[ref]?.length ?? 0) < 2) bad.push(`${ref}: ${into[ref]?.length ?? 0} links in`);
        if ((out[ref] ?? 0) < 2) bad.push(`${ref}: ${out[ref] ?? 0} links out`);
      }
      for (const e of d.EVENTS)
        if (!linksIn(e.text).some(l => known.has(l)))
          bad.push(`event ${e.on} links to no entry: ${e.text.slice(0, 40)}`);
      return { bad, note: `${n} links between ${all.length} entries` };
    }
  ],
  9: [
    'Browser',
    async root => {
      const b = await browse(root);
      return { bad: b.look, note: b.note };
    }
  ],
  10: [
    'Access',
    async root => {
      const b = await browse(root);
      return { bad: b.access, note: b.accessNote };
    }
  ],
  11: [
    'Weight',
    async root => {
      const b = await browse(root);
      return { bad: b.weight, note: b.weightNote };
    }
  ],
  12: [
    'Style',
    root => {
      const d = load(root),
        bad = [];
      let n = 0;
      for (const { kind, x, ref } of entries(d)) {
        for (const [part, t] of partsOf(kind, x)) for (const s of style(t, { part })) bad.push(`${ref}.${part}: ${s}`);
        const K = KINDS[kind],
          w = words(textOf(kind, x));
        n += w;
        if (w < K.words[0] || w > K.words[1]) bad.push(`${ref}: ${w} words, should be ${K.words.join(' to ')}`);
      }
      for (const k of ['TERMS', 'EVENTS', 'NEWS'])
        for (const x of d[k])
          for (const s of style(x.text)) bad.push(`${k.toLowerCase()} "${bare(x.text).slice(0, 40)}": ${s}`);
      for (const f of distPages(root)) {
        const t = unhtml(readFileSync(join(root, 'dist', f), 'utf8'));
        if (/[\u2013\u2014]/.test(t)) bad.push(`dist/${f}: dash used as punctuation`);
      }
      const order = { drug: 'year', kit: 'year', case: 'year', person: 'born', doc: 'year' };
      for (const [k, K] of Object.entries(KINDS))
        if (k !== 'page') {
          const l = [...d[K.list]].sort((a, b) =>
            order[k] ? (a[order[k]] ?? a.order) - (b[order[k]] ?? b.order) : a.name.localeCompare(b.name)
          );
          for (let i = 1; i < l.length; i++)
            for (const p of ['one', K.parts[0]])
              if (l[i][p] && opening(l[i][p]) === opening(l[i - 1][p] ?? ''))
                bad.push(`${k}-${l[i].id} and ${k}-${l[i - 1].id} open the same way: "${opening(l[i][p])}"`);
        }
      return { bad, note: `${n.toLocaleString('en-US')} words` };
    }
  ],
  13: [
    'Pictures',
    root => {
      const d = load(root),
        bad = [],
        seen = new Set();
      for (const p of d.PICTURES) {
        for (const k of ['id', 'file', 'creator', 'date', 'license', 'page', 'alt', 'caption'])
          if (!String(p[k] ?? '').trim()) bad.push(`picture ${p.id ?? '?'}: no ${k}`);
        if (p.license && !/^(Public domain|CC0|CC BY(-SA)? \d\.\d|Open Government Licence)/.test(p.license))
          bad.push(`picture ${p.id}: license "${p.license}" is not an open one`);
        if (p.page && !/^https:\/\//.test(p.page)) bad.push(`picture ${p.id}: source page`);
        if (p.file && !existsSync(join(root, 'img', p.file))) bad.push(`picture ${p.id}: img/${p.file} is not there`);
        if (/\b(AI|midjourney|dall-?e|stable diffusion|generated)\b/i.test([p.creator, p.caption, p.license].join(' ')))
          bad.push(`picture ${p.id}: looks AI-generated`);
        seen.add(p.file);
      }
      const own = new Set(['drape.webp']);
      if (existsSync(join(root, 'img')))
        for (const f of readdirSync(join(root, 'img')))
          if (!own.has(f) && !seen.has(f)) bad.push(`img/${f}: no record`);
      let n = 0;
      for (const f of distPages(root))
        for (const m of readFileSync(join(root, 'dist', f), 'utf8').matchAll(/<img\b[^>]*>/g)) {
          n++;
          const src = m[0].match(/src="([^"]+)"/)?.[1] ?? '';
          if (!/\balt="[^"]+"/.test(m[0])) bad.push(`dist/${f}: a picture without alt text`);
          if (!seen.has(src.split('/').pop())) bad.push(`dist/${f}: ${src} has no record`);
        }
      return { bad, note: `${d.PICTURES.length} pictures, shown ${n} times` };
    }
  ],
  14: [
    'People',
    root => {
      const d = load(root),
        bad = [];
      let n = 0;
      const known = new Set(d.PEOPLE.flatMap(p => p.name.replace(/[“”]/g, '').split(' and ')));
      for (const c of d.CASES) {
        const rows = ledger(root, 'case', c.id) ?? [],
          names = c.people ?? [];
        if (!c.people) bad.push(`${c.name}: no list of the people it names`);
        for (const p of names) {
          if (!['living', 'recent', 'historic'].includes(p.status)) {
            bad.push(`${c.name}: ${p.name} has no status`);
            continue;
          }
          if (p.status === 'historic') continue;
          n++;
          const last = p.name.split(' ').pop(),
            mine = rows.filter(r => bare(r.text).includes(last));
          if (!mine.length || !mine.some(r => cites(r).some(s => d.SOURCES[s.source]?.[2] === 'A')))
            bad.push(`${c.name}: no grade A record behind ${p.name}`);
        }
        const listed = names.map(p => p.name).join(' ');
        for (const m of bare(KINDS.case.parts.map(p => c[p]).join(' ')).matchAll(
          /(?<![.!?”] )(?<!^)\b(\p{Lu}[\p{Ll}]+(?: \p{Lu}\.)? \p{Lu}[\p{Ll}]+)\b/gu
        ))
          if (!listed.includes(m[1].split(' ').pop()) && !(c.notPeople ?? '').includes(m[1]))
            bad.push(`${c.name}: "${m[1]}" is not in its list of people`);
      }
      return { bad, note: `${n} living or recently dead people in ${d.CASES.length} cases` };
    }
  ],
  15: [
    'Review',
    root => {
      const bad = [],
        logs = existsSync(join(root, 'reviews'))
          ? readdirSync(join(root, 'reviews'))
              .filter(f => /^review-.*\.json$/.test(f))
              .sort((a, b) =>
                (json(root, 'reviews/' + a)?.when ?? '').localeCompare(json(root, 'reviews/' + b)?.when ?? '')
              )
          : [];
      const last = logs.at(-1),
        r = last && json(root, 'reviews/' + last);
      if (!r) return { bad: ['no review yet'], note: '' };
      const wrong = r.rows.filter(x => !x.says || x.more || !x.exact),
        uniq = new Set(r.rows.map(x => x.ref + x.part + x.text));
      if (r.scope !== 'site') bad.push(`${last} covered ${r.scope}, not the whole site`);
      if (!r.seed) bad.push(`${last} has no seed`);
      if (uniq.size < 80) bad.push(`${last} sampled ${uniq.size} claims, 80 are needed`);
      if (wrong.length > 1) bad.push(`${last} found ${wrong.length} wrong`);
      for (const w of wrong) if (!w.fixed) bad.push(`${last}: not fixed: ${w.text.slice(0, 60)}`);
      const d = load(root);
      let gone = 0;
      for (const x of r.rows) {
        const m = x.ref.match(/^([a-z]+)-(.+)$/);
        if (!(ledger(root, m[1], m[2]) ?? []).some(l => l.text === x.text)) gone++;
      }
      if (gone > wrong.length + r.rows.length * 0.1)
        bad.push(`${last}: ${gone} of its sentences are no longer on the site, so it is out of date`);
      return { bad, note: `${last}: ${uniq.size} claims, ${wrong.length} wrong, seed ${r.seed}` };
    }
  ],
  16: [
    'Site pages',
    root => {
      const bad = [],
        md = text(root, 'docs/MAINTAINING.md');
      // The owner archived Open data on December 28, 2026. No other page here may be archived. While it is, its
      // text has to be kept, and the page, its files and every link to it have to be gone from the site.
      const shelved = load(root).SITE_PAGES.find(p => p.id === 'data' && p.archived);
      for (const p of ['about', 'method', 'corrections', 'changes', 'disclaimer', ...(shelved ? [] : ['data'])])
        if (words(unhtml(text(root, `dist/${p}/index.html`).split('<main')[1] ?? '')) < 60)
          bad.push(`no ${p} page, or it is empty`);
      if (shelved) {
        if (words(unhtml(shelved.html ?? '')) < 60)
          bad.push('data/site.js no longer has the text of the archived data page');
        if (existsSync(join(root, 'dist/data'))) bad.push('the data page is archived, but dist/data/ is there');
        for (const f of readdirSync(join(root, 'dist'), { recursive: true }))
          if (f.endsWith('.html') && /href="\/data\//.test(text(root, 'dist/' + f)))
            bad.push(`${f} links to the archived data page`);
      }
      for (const m of md.matchAll(/`((?:data|tools|js|css|img|evidence|reviews)\/[^`<* ]*|[\w-]+\.(?:mjs|md|html))`/g))
        if (!existsSync(join(root, m[1]))) bad.push(`docs/MAINTAINING.md mentions ${m[1]}, which does not exist`);
      for (const f of [
        ...readdirSync(join(root, 'data')),
        ...readdirSync(join(root, 'tools')),
        'build.mjs',
        'goal.mjs',
        'check.mjs'
      ])
        if (!md.includes(f)) bad.push(`docs/MAINTAINING.md does not mention ${f}`);
      // The count line in the header has to say what data/ says, on every page
      bad.push(...checkHeader(root).bad);
      // The license, the citation and the dictionary have to agree with the open data
      if (!shelved) bad.push(...checkOpenData(root));
      if (/no build step/i.test(md)) bad.push('docs/MAINTAINING.md still says there is no build step');
      return { bad, note: '' };
    }
  ]
};

// The browser gates share one run. PAGES narrows it for the self-test.
let shared = {};
const browse = root =>
  (shared[root + (process.env.PAGES ?? '')] ??= (async () => {
    if (!existsSync(join(root, 'dist'))) {
      const no = ['there is no dist/ to open'];
      return { old: no, look: no, access: no, weight: no, note: '', accessNote: '', weightNote: '' };
    }
    return (await import('./tools/browser.mjs')).run(root, process.env.PAGES?.split(','));
  })());

async function run(root, which) {
  const out = {};
  for (const n of which) {
    const t = Date.now();
    try {
      out[n] = await GATES[n][1](root);
    } catch (e) {
      out[n] = { bad: ['the gate itself failed: ' + e.stack.split('\n').slice(0, 2).join(' ')], note: '' };
    }
    out[n].time = Date.now() - t;
  }
  return out;
}

/* One fault per gate */
const edit = (root, f, fn) => {
  mkdirSync(dirname(join(root, f)), { recursive: true });
  writeFileSync(join(root, f), fn(text(root, f)));
};
const PAGE = 'drugs/ether/index.html',
  inBody = html => h =>
    h.includes('</main>')
      ? h.replace('</main>', html + '</main>')
      : `<!DOCTYPE html><html lang="en"><head><title>Ether</title></head><body><main><h1>Ether</h1>${html}</main></body></html>`;
const planted = (d, x) => `\n${d}.push(${JSON.stringify(x)});\n`;
const FAULTS = {
  1: [
    'a link to an entry that does not exist',
    r =>
      edit(
        r,
        'data/drugs.js',
        t =>
          t +
          planted('DRUGS', {
            id: 'planted',
            name: 'Planted',
            cls: 'vol',
            year: 1900,
            yearIs: 'made',
            who: 'Nobody',
            status: 'gone',
            one: 'A fault.',
            body: 'See [[drug-nothing|nothing]].',
            sources: []
          })
      ),
    /broken link.*drug-nothing/
  ],
  2: [
    'a claim with no quote',
    r =>
      edit(r, 'evidence/drug-ether.json', t => {
        const l = JSON.parse(t || '[{"part":"body","text":"Ether burns.","type":"claim","source":"wlm"}]');
        const c = l.find(x => x.type === 'claim');
        c.quote = '';
        return JSON.stringify(l);
      }),
    /drug-ether: no quote/
  ],
  3: [
    'an entry that rests on a forum',
    r => {
      edit(r, 'data/kit.js', t => t + `\nKIT[0].sources = ['planted'];\n`);
      edit(r, 'data/sources.js', t => t + `\nSOURCES.planted = ['A forum', 'https://example.org/', 'D'];\n`);
    },
    /kit-.* has no grade A or B source/
  ],
  4: [
    'a lead left open',
    r => edit(r, 'BACKLOG.md', t => t + '\n| drug | Planted lead | open | |\n'),
    /open: Planted lead/
  ],
  5: [
    'a fault closed by a commit that does not exist',
    r =>
      edit(r, 'PROGRESS.md', t =>
        (t.includes('## Old faults') ? t : t + '\n## Old faults\n').replace(
          '## Old faults',
          '## Old faults\n| 3 | planted | deadbeef0 |\n'
        )
      ),
    /commit deadbeef0 does not exist/
  ],
  6: [
    'a page without its own text',
    r =>
      edit(r, 'dist/' + PAGE, h =>
        (h || inBody('')('')).replace(/<main[\s\S]*<\/main>/, '<main><h1>Diethyl ether</h1></main>')
      ),
    /drug-ether: its page is missing/
  ],
  7: [
    'a dead internal link',
    r => edit(r, 'dist/' + PAGE, inBody('<a href="/planted/">x</a>')),
    /dead link \/planted\//
  ],
  8: [
    'an entry nobody links to',
    r =>
      edit(
        r,
        'data/kit.js',
        t =>
          t +
          planted('KIT', {
            id: 'planted',
            name: 'Planted',
            year: 1900,
            yearIs: 'made',
            who: 'Nobody',
            one: 'A fault.',
            body: 'No links.',
            sources: []
          })
      ),
    /kit-planted: 0 links in/
  ],
  9: [
    'a page that scrolls sideways',
    r => edit(r, 'dist/' + PAGE, inBody('<p style="width:1900px">A line that is far too wide.</p>')),
    /drugs\/ether.*(wide|sideways)/,
    null,
    PAGE
  ],
  10: [
    'a button with no name',
    r => edit(r, 'dist/' + PAGE, inBody('<button></button>')),
    /drugs\/ether.*button-name/,
    null,
    PAGE
  ],
  11: [
    'a page that is far too heavy',
    r => edit(r, 'dist/' + PAGE, inBody(`<p hidden>${'planted '.repeat(25000)}</p>`)),
    /drugs\/ether.*KB/,
    null,
    PAGE
  ],
  12: [
    'a dose',
    r => edit(r, 'data/kit.js', t => t + `\nKIT[0].body += ' They gave 50 mg.';\n`),
    /looks like a dose: 50 mg/
  ],
  13: [
    'a picture with no license',
    r =>
      edit(
        r,
        'data/pictures.js',
        t =>
          (t || 'const PICTURES = [];\n') +
          planted('PICTURES', {
            id: 'planted',
            file: 'none.jpg',
            creator: 'Someone',
            date: '1900',
            page: 'https://example.org/',
            alt: 'x',
            caption: 'x'
          })
      ),
    /picture planted: no license/
  ],
  14: [
    'a living person with no record behind the name',
    r => edit(r, 'data/cases.js', t => t + `\nCASES[0].people = [{ name: 'Pat Planted', status: 'living' }];\n`),
    /no grade A record behind Pat Planted/
  ],
  15: [
    'a review that left two claims wrong',
    r => {
      const row = i => ({
        ref: 'drug-ether',
        part: 'body',
        text: 'Planted ' + i,
        says: i > 1,
        more: false,
        exact: true
      });
      edit(r, 'reviews/review-planted.json', () =>
        JSON.stringify({
          when: '2999-01-01T00:00',
          scope: 'site',
          seed: 1,
          rows: Array.from({ length: 80 }, (_, i) => row(i))
        })
      );
    },
    /review-planted.json found 2 wrong/
  ],
  16: [
    'a maintenance guide that names a file that is not there',
    r => edit(r, 'docs/MAINTAINING.md', t => t + '\nSee `data/planted.js`.\n'),
    /MAINTAINING.md mentions data\/planted.js/
  ]
};

async function selftest() {
  const base = mkdtempSync(join(tmpdir(), 'goal-'));
  let caught = 0;
  for (const n of Object.keys(FAULTS)) {
    const [what, plant, sign, , page] = FAULTS[n],
      copy = join(base, 'g' + n);
    cpSync(BASE, copy, { recursive: true });
    if (page) process.env.PAGES = page;
    else delete process.env.PAGES;
    if (n === '6') process.env.PAGES = PAGE;
    shared = {};
    const before = (await run(copy, [n]))[n].bad;
    plant(copy);
    shared = {};
    const fresh = (await run(copy, [n]))[n].bad.filter(b => !before.includes(b)),
      hit = fresh.find(b => sign.test(b));
    if (hit) caught++;
    console.log(
      `${hit ? 'CAUGHT' : 'MISSED'}  ${String(n).padStart(2)} ${GATES[n][0].padEnd(13)} planted ${what}${hit ? `. The gate said: ${hit.slice(0, 110)}` : `. New problems: ${fresh.slice(0, 2).join(' | ') || 'none'}`}`
    );
    rmSync(copy, { recursive: true, force: true });
  }
  const copy = join(base, 'plain');
  cpSync(BASE, copy, { recursive: true });
  edit(copy, 'data/numbers.js', t => t + "\nNUMBERS.drugs[0].plain += ' They gave 50 mg.';\n");
  const hit = (await run(copy, ['1']))[1].bad.find(t => /\.plain: looks like a dose: 50 mg/.test(t));
  console.log((hit ? 'CAUGHT' : 'MISSED') + '  dose in a numbers plain line');
  if (!hit) process.exitCode = 1;
  rmSync(base, { recursive: true, force: true });
  console.log(`\nSELFTEST ${caught}/16 CAUGHT`);
  process.exit(caught === 16 && hit ? 0 : 1);
}

// The gates read their own copy, built here from the working files. A preview or a second build that replaces dist/ in the middle of a run cannot take a page away from them.
// GOAL_COPY names a copy that is already built, so that several runs can share one.
function snapshot() {
  if (process.env.GOAL_COPY) return process.env.GOAL_COPY;
  const copy = mkdtempSync(join(tmpdir(), 'gates-'));
  cpSync(ROOT, copy, {
    recursive: true,
    filter: f => !/\/(\.git|dist|node_modules|\.build[^/]*)(\/|$)/.test(f.slice(ROOT.length))
  });
  const r = spawnSync(process.execPath, ['build.mjs'], { cwd: copy, encoding: 'utf8' });
  process.on('exit', () => rmSync(copy, { recursive: true, force: true }));
  if (r.status !== 0) {
    console.log('The build failed.\n' + r.stderr);
    process.exit(1);
  }
  return copy;
}
const BASE = snapshot();

if (flag('copy')) {
  process.removeAllListeners('exit');
  console.log(BASE);
} else if (flag('selftest')) await selftest();
else {
  const only = flag('only')?.split('=')[1]?.split(',') ?? Object.keys(GATES),
    res = await run(BASE, only);
  let pass = 0;
  for (const n of only) {
    const { bad, note, time } = res[n];
    if (!bad.length) pass++;
    console.log(
      `${bad.length ? 'FAIL' : 'PASS'}  ${String(n).padStart(2)} ${GATES[n][0].padEnd(13)} ${bad.length ? `${bad.length} to fix. ` : ''}${note ?? ''}${time > 5000 ? ` (${Math.round(time / 1000)} s)` : ''}`
    );
    for (const b of bad.slice(0, flag('all') ? Infinity : +(flag('show')?.split('=')[1] ?? 3)))
      console.log(`          ${b}`);
  }
  console.log(`\nGATES ${pass}/${only.length} PASS`);
  process.exit(pass === only.length ? 0 : 1);
}
