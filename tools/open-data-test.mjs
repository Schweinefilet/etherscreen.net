// The open data, from the page to the package: node tools/open-data-test.mjs
// 1. The page, the footer, the README, LICENSE-DATA and the dictionary have to agree with data/open-data.js, and the dictionary with every column of every file. Gate 16 runs this part too.
// 2. Renders the site in memory with a made-up DOI, to prove that the one value reaches every place. Nothing of it is written anywhere.
// 3. Packs the Zenodo file with the one command, opens it with a reader of its own and holds every file against the build. Then damages copies of it, to prove that the reader notices.
import { inflateRawSync, crc32 } from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, load, ledger } from './lib.mjs';
import {
  bibtex,
  ris,
  cff,
  citation,
  doiLink,
  dictionary,
  packageFiles,
  zipName,
  isOpen,
  notOpen,
  zip
} from './open-data.mjs';
import * as view from './pages/index.mjs';

const plain = h => h.replace(/<[^>]*>/g, '');
const parseCsv = text => {
  const rows = [[]];
  let cell = '',
    inside = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inside) {
      if (c === '"' && text[i + 1] === '"') cell += text[++i];
      else if (c === '"') inside = false;
      else cell += c;
    } else if (c === '"') inside = true;
    else if (c === ',' || c === '\n') {
      rows.at(-1).push(cell);
      cell = '';
      if (c === '\n') rows.push([]);
    } else cell += c;
  }
  return rows.slice(0, -1);
};
// Every column of a JSON table, with what is inside an object or a list of objects
const jsonColumns = (name, table) => {
  const found = new Set(),
    object = v => v && typeof v === 'object' && !Array.isArray(v);
  for (const row of table)
    for (const [k, v] of Object.entries(row)) {
      found.add(k);
      if (name === 'numbers' && object(v))
        for (const figure of Object.values(v))
          for (const [part, x] of Object.entries(figure)) {
            found.add('*.*.' + part);
            if (object(x)) for (const p of Object.keys(x)) found.add(`*.*.${part}.${p}`);
          }
      else if (object(v)) for (const p of Object.keys(v)) found.add(`${k}.${p}`);
      else if (Array.isArray(v))
        for (const item of v.filter(object)) for (const p of Object.keys(item)) found.add(`${k}[].${p}`);
    }
  return found;
};
const differ = (what, found, listed) => [
  ...[...found].filter(k => !listed.has(k)).map(k => `${what}: the column ${k} is not in the dictionary`),
  ...[...listed].filter(k => !found.has(k)).map(k => `${what}: the dictionary lists ${k}, which no row has`)
];
export const checkColumns = (name, columns, table, csv) => {
  const without = mark => Object.keys(columns).filter(k => !columns[k][1].includes(mark)),
    [heads, ...rows] = parseCsv(csv);
  return [
    ...differ(name + '.json', jsonColumns(name, table), new Set(without('csv only'))),
    ...differ(name + '.csv', new Set(heads), new Set(without('json only').filter(k => !/[.[]/.test(k)))),
    ...(rows.some(r => r.length !== heads.length) ? [`${name}.csv: a row has the wrong number of cells`] : []),
    ...(name !== 'numbers' && rows.length !== table.length
      ? [`${name}.csv: ${rows.length} rows, and ${table.length} in the JSON`]
      : [])
  ];
};

// The four places that say how to cite it, and whether each has the DOI, or none when there is none
export const checkCitations = (o, { page, bib, risText, cffText }) => {
  const box = plain(page.split('id="cite"')[1]?.split('</section>')[0] ?? ''),
    bad = [];
  for (const [where, t] of Object.entries({
    'the cite box': box,
    'the BibTeX': bib,
    'the RIS': risText,
    'CITATION.cff': cffText
  })) {
    for (const want of [
      o.author.family,
      o.author.given,
      o.title,
      o.version,
      o.date.slice(0, 4),
      o.address,
      o.license.address
    ])
      if (!t.includes(want)) bad.push(`${where} does not have "${want}"`);
    if (o.doi && !t.includes(o.doi)) bad.push(`${where} does not have the DOI`);
    if (!o.doi && /\bdoi\b|doi\.org|\b10\.\d{4,9}\//i.test(t)) bad.push(`${where} shows a DOI, and there is none`);
  }
  return bad;
};

/* Which tables each place calls licensed, and which it leaves out. Each is read from the words a reader sees, and not from data/open-data.js. */
const names = t => t?.split(/, | and /) ?? [];
const fromWords = text => {
  const words = text.replace(/`/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'),
    open = words.match(
      /The (\d+) open data tables and the entry texts inside them are licensed under Creative Commons Attribution 4\.0 International \(CC BY 4\.0\): ([a-z, ]+)\./
    );
  return {
    count: +open?.[1],
    open: names(open?.[2]),
    out: names(words.match(/The tables ([a-z ,]+) are not licensed, because their contents belong to others/)?.[1]),
    words
  };
};
const fromPage = page => {
  const [first = '', second = ''] = (page.split('id="license"')[1] ?? '').split('<h2>Not under that license</h2>'),
    linked = part => [...part.matchAll(/<li>[^\n]*?href="\/data\/([\w-]+)\.json"/g)].map(m => m[1]);
  return {
    count: +plain(first).match(
      /The (\d+) tables in this list and the entry texts inside them are © \d+ Keith Duong and licensed under Creative Commons Attribution 4\.0 International \(CC BY 4\.0\)/
    )?.[1],
    open: linked(first.replace(/<li>/g, '\n<li>')),
    out: linked(second.split('</ul>')[0].replace(/<li>/g, '\n<li>')),
    words: plain(page)
  };
};
const fromDictionary = text => {
  const parts = text.split(/^## /m).slice(1),
    of = mark => parts.filter(p => p.includes(mark)).map(p => p.split('\n')[0]),
    open = of(' License: CC BY 4.0.');
  return { count: open.length, open, out: of('**Not under CC BY 4.0.**'), words: text };
};
// The package says it three times: in its README, in its license and by what it holds
const fromPackage = files => {
  const text = f => files[f]?.toString('utf8') ?? '',
    held = [
      ...new Set(
        Object.keys(files)
          .filter(f => f.startsWith('data/'))
          .map(f => f.slice(5).replace(/\.\w+$/, ''))
      )
    ],
    readme = fromWords(text('README.md'));
  return {
    'the README of the package': readme,
    'the license of the package': fromWords(text('LICENSE.txt')),
    'the CITATION.cff of the package': fromWords(text('CITATION.cff')),
    'what the package holds': { count: held.length, open: held, out: readme.out, words: '' }
  };
};
export const licensePlaces = (root, d) => {
  const at = f => (existsSync(join(root, f)) ? readFileSync(join(root, f), 'utf8') : '');
  return {
    '/data/': fromPage(at('dist/data/index.html')),
    'README.md': fromWords(at('README.md')),
    LICENSE: fromWords(at('LICENSE')),
    'LICENSE-DATA': fromWords(at('LICENSE-DATA').split('=====')[0]),
    'CITATION.cff': fromWords(at('CITATION.cff')),
    'docs/DATA-DICTIONARY.md': fromDictionary(at('docs/DATA-DICTIONARY.md')),
    ...fromPackage(packageFiles(root, d))
  };
};
export const checkLicense = (o, places) => {
  const bad = [],
    same = (a, b) => [...a].sort().join() === [...b].sort().join();
  for (const [where, x] of Object.entries(places)) {
    if (!same(x.open, isOpen(o)) || x.count !== isOpen(o).length) {
      const extra = x.open.filter(t => !isOpen(o).includes(t)),
        gone = isOpen(o).filter(t => !x.open.includes(t));
      bad.push(
        `${where} disagrees about the licensed tables: it says ${x.count || 'no'} tables and names ${x.open.length}, ${isOpen(o).length} are licensed` +
          `${extra.length ? `. It adds ${extra.join(', ')}` : ''}${gone.length ? `. It lacks ${gone.join(', ')}` : ''}`
      );
    }
    if (!same(x.out, notOpen(o))) bad.push(`${where} does not leave out just ${notOpen(o).join(' and ')}`);
    // Nobody may call a text reserved without the exception beside it
    for (const s of x.words.split(/\n|(?<=\.) (?=[A-Z])/))
      if (
        /rights reserved|written permission/i.test(s) &&
        !/except for the open data|not in the \d+ tables|What is not open data/.test(s)
      )
        bad.push(`${where} still reserves the entry texts: "${s.trim().slice(0, 120)}"`);
  }
  return bad;
};
// Each table on the page has its citation or its owner
export const checkRows = (o, page) => {
  const bad = [],
    rows = page.split('<li>');
  for (const [t, x] of Object.entries(o.tables)) {
    const row = (rows.find(r => r.includes(`href="/data/${t}.json"`)) ?? '').split('</li>')[0],
      cite = plain(row.match(/<span class="cite">(.*?)<\/span>/)?.[1] ?? '');
    if (!row.includes(`href="/data/${t}.csv"`)) bad.push(`/data/ has no CSV of ${t}`);
    if (!x.open) {
      if (cite || !row.includes(`Not under ${o.license.short}`) || !row.includes(`Owner: ${x.owner}`))
        bad.push(`/data/ does not say whose ${t} is`);
      continue;
    }
    for (const want of [
      `${o.author.family}, ${o.author.given}`,
      x.title,
      o.title,
      `Version ${o.version}`,
      o.date.slice(0, 4),
      o.address,
      o.license.address,
      ...(o.doi ? [doiLink(o)] : [])
    ])
      if (!cite.includes(want)) bad.push(`/data/: the citation of ${t} does not have "${want}"`);
    if (!o.doi && /\bdoi\b|doi\.org|\b10\.\d{4,9}\//i.test(cite))
      bad.push(`/data/: the citation of ${t} shows a DOI, and there is none`);
  }
  return bad;
};

export const checkOpenData = (root = ROOT) => {
  const d = load(root),
    o = d.OPEN_DATA,
    at = f => (existsSync(join(root, f)) ? readFileSync(join(root, f), 'utf8') : ''),
    page = at('dist/data/index.html'),
    bad = [];
  const files = existsSync(join(root, 'dist/data')) ? readdirSync(join(root, 'dist/data')) : [],
    built = files.filter(f => f.endsWith('.json')).map(f => f.slice(0, -5));
  for (const t of built) if (!o.tables[t]) bad.push(`data/open-data.js says nothing about the table ${t}`);
  for (const [t, x] of Object.entries(o.tables)) {
    if (!built.includes(t)) {
      bad.push(`the table ${t} was not built`);
      continue;
    }
    bad.push(...checkColumns(t, x.columns, JSON.parse(at(`dist/data/${t}.json`)), at(`dist/data/${t}.csv`)));
  }
  bad.push(...checkLicense(o, licensePlaces(root, d)), ...checkRows(o, page));
  if (!at('LICENSE-DATA').includes('Creative Commons Attribution 4.0 International Public License'))
    bad.push('LICENSE-DATA has no license text');
  if (at('dist/data/license.txt') !== at('LICENSE-DATA')) bad.push('/data/license.txt is not LICENSE-DATA');
  // The line at the foot of every page
  const foot = `All rights reserved, except for the open data and its entry texts, which are ${o.license.short}.`;
  for (const f of readdirSync(join(root, 'dist'), { recursive: true }))
    if (f.endsWith('.html') && !plain(at('dist/' + f).split('<footer>')[1] ?? '').includes(foot))
      bad.push(`${f}: the footer does not agree with /data/`);
  bad.push(
    ...checkCitations(o, {
      page,
      bib: at('dist/data/etherscreen-open-data.bib'),
      risText: at('dist/data/etherscreen-open-data.ris'),
      cffText: at('CITATION.cff')
    })
  );
  if (at('CITATION.cff') !== cff(o)) bad.push('CITATION.cff is not what data/open-data.js makes');
  if (!at('docs/DATA-DICTIONARY.md').endsWith(dictionary(d, Object.keys(o.tables))))
    bad.push('docs/DATA-DICTIONARY.md is not what data/open-data.js makes');
  return bad;
};

/* A reader of zip files that shares nothing with the writer */
export const unzip = b => {
  const files = {},
    end = b.lastIndexOf('PK\x05\x06', undefined, 'latin1');
  if (end < 0) throw new Error('not a zip file');
  let at = b.readUInt32LE(end + 16);
  for (let i = b.readUInt16LE(end + 10); i > 0; i--) {
    if (b.toString('latin1', at, at + 4) !== 'PK\x01\x02') throw new Error('the list of files is damaged');
    const [crc, packed, size] = [16, 20, 24].map(n => b.readUInt32LE(at + n)),
      [name, extra, comment] = [28, 30, 32].map(n => b.readUInt16LE(at + n)),
      local = b.readUInt32LE(at + 42),
      file = b.toString('utf8', at + 46, at + 46 + name),
      start = local + 30 + b.readUInt16LE(local + 26) + b.readUInt16LE(local + 28);
    if (b.toString('utf8', local + 30, local + 30 + name) !== file) throw new Error(`${file}: has two names`);
    const data = inflateRawSync(b.subarray(start, start + packed));
    if (data.length !== size || crc32(data) !== crc) throw new Error(`${file}: does not match its checksum`);
    files[file] = data;
    at += 46 + name + extra + comment;
  }
  return files;
};
export const checkPackage = (bytes, root = ROOT) => {
  let got;
  try {
    got = unzip(bytes);
  } catch (e) {
    return ['the zip file cannot be read: ' + e.message];
  }
  const d = load(root),
    o = d.OPEN_DATA,
    bad = [],
    want = [
      'README.md',
      'LICENSE.txt',
      'CITATION.cff',
      'citation.bib',
      'citation.ris',
      'DATA-DICTIONARY.md',
      'data-dictionary.csv'
    ];
  const text = f => got[f]?.toString('utf8') ?? '';
  for (const t of isOpen(o)) {
    for (const f of [`data/${t}.json`, `data/${t}.csv`]) {
      want.push(f);
      if (!got[f]?.equals(readFileSync(join(root, 'dist', f)))) bad.push(`${f}: is not the file on the site`);
      if (!text('README.md').includes('`data/' + t + '.json`')) bad.push(`README.md does not list ${f}`);
    }
    if (got[`data/${t}.json`] && got[`data/${t}.csv`])
      bad.push(...checkColumns(t, o.tables[t].columns, JSON.parse(text(`data/${t}.json`)), text(`data/${t}.csv`)));
    if (!text('DATA-DICTIONARY.md').includes(`\n## ${t}\n`)) bad.push(`DATA-DICTIONARY.md has no part on ${t}`);
    const rows = parseCsv(text('data-dictionary.csv')).filter(r => r[0] === t).length;
    if (rows !== Object.keys(o.tables[t].columns).length) bad.push(`data-dictionary.csv has ${rows} rows on ${t}`);
  }
  for (const f of want) if (!got[f]?.length) bad.push(`${f}: missing or empty`);
  for (const f of Object.keys(got)) if (!want.includes(f)) bad.push(`${f}: should not be in the package`);
  for (const t of notOpen(o)) {
    if (!text('README.md').includes(`(\`${t}\`). ${o.tables[t].why} Owner: ${o.tables[t].owner}.`))
      bad.push(`README.md does not say why ${t} is left out`);
    if (text('DATA-DICTIONARY.md').includes(`\n## ${t}\n`))
      bad.push(`DATA-DICTIONARY.md has ${t}, which is not in the package`);
  }
  if (!got['LICENSE.txt']?.equals(readFileSync(join(root, 'LICENSE-DATA'))))
    bad.push('LICENSE.txt is not LICENSE-DATA');
  bad.push(...checkLicense(o, fromPackage(got)));
  if (!text('README.md').includes(citation(o))) bad.push('README.md does not say how to cite the data');
  for (const [f, t] of [
    ['CITATION.cff', cff(o)],
    ['citation.bib', bibtex(o)],
    ['citation.ris', ris(o)]
  ])
    if (text(f) !== t) bad.push(`${f}: is not what data/open-data.js makes`);
  if (!o.doi && /zenodo\.\d+/.test(text('README.md') + text('CITATION.cff')))
    bad.push('a DOI is shown, and there is none');
  return bad;
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  let wrong = 0;
  const say = (what, bad) => {
      wrong += bad.length;
      console.log(
        `${bad.length ? 'FAIL' : 'PASS'}  ${what}${bad
          .slice(0, 12)
          .map(b => '\n      ' + b)
          .join('')}`
      );
    },
    caught = (what, bad) => {
      if (!bad.length) wrong++;
      console.log(`${bad.length ? 'CAUGHT' : 'MISSED'}  ${what}${bad.length ? ': ' + bad[0] : ''}`);
    };

  // The one command, as the owner runs it
  const run = spawnSync(process.execPath, [join(ROOT, 'tools/open-data.mjs')], { encoding: 'utf8' });
  console.log(run.stdout.trim() + run.stderr.trim());
  if (run.status) process.exit(1);
  const d = load(ROOT),
    o = d.OPEN_DATA,
    count = Object.values(o.tables).reduce((n, t) => n + Object.keys(t.columns).length, 0);
  say(
    `/data/, footer, README, LICENSE-DATA, citations and dictionary agree. ${Object.keys(o.tables).length} tables, ${count} columns, ${isOpen(o).length} under ${o.license.short}. Left out: ${notOpen(o).join(', ')}`,
    checkOpenData()
  );

  const sample = { ...o, doi: '10.5555/only-a-test' }, // 10.5555 is the prefix set aside for examples
    render = x => {
      const site = view.setup(
        { ...load(ROOT), OPEN_DATA: x },
        { links: {}, ledger: (k, id) => ledger(ROOT, k, id), SITE: 'https://etherscreen.net' }
      );
      const page = site.pages().find(p => p.path === 'data'),
        files = site.files();
      return {
        page: page.body,
        bib: files['data/etherscreen-open-data.bib'],
        risText: files['data/etherscreen-open-data.ris'],
        cffText: cff(x)
      };
    },
    withDoi = render(sample);
  say(
    'a DOI in data/open-data.js reaches the cite box, the BibTeX, the RIS and CITATION.cff',
    checkCitations(sample, withDoi)
  );
  say('a DOI reaches the citation under each of the 18 tables too', checkRows(sample, withDoi.page));
  say(
    `without one none of them shows a DOI (doi is ${JSON.stringify(o.doi)} now)`,
    checkCitations({ ...o, doi: '' }, render({ ...o, doi: '' }))
  );
  caught('a DOI left in the texts when the value is empty', checkCitations({ ...o, doi: '' }, withDoi));

  // The places that speak of the license, each made to disagree
  const texts = {
      '/data/': [readFileSync(join(ROOT, 'dist/data/index.html'), 'utf8'), fromPage],
      'README.md': [readFileSync(join(ROOT, 'README.md'), 'utf8'), fromWords],
      LICENSE: [readFileSync(join(ROOT, 'LICENSE'), 'utf8'), fromWords],
      'the README of the package': [packageFiles()['README.md'].toString(), fromWords]
    },
    changed = (where, change) => {
      const [t, read] = texts[where],
        other = change(t);
      if (other === t) throw new Error('the planted fault changed nothing in ' + where);
      return checkLicense(o, { [where]: read(other) });
    };
  caught(
    'the page without the terms table',
    changed('/data/', t => t.replace('href="/data/terms.json"', 'href="/x"'))
  );
  caught(
    'the page with workforce among the open tables',
    changed('/data/', t =>
      t.replace('<ul class="links"><li>', '<ul class="links"><li>Who: <a href="/data/workforce.json">JSON</a></li><li>')
    )
  );
  caught(
    'the README without kit',
    changed('README.md', t => t.replace('`kit`, ', ''))
  );
  caught(
    'the README with workforce',
    changed('README.md', t => t.replace('`kit`, ', '`kit`, `workforce`, '))
  );
  caught(
    'LICENSE that says 17',
    changed('LICENSE', t => t.replace('The 18 open', 'The 17 open'))
  );
  caught(
    'the README of the package without news',
    changed('the README of the package', t => t.replace('events, news, ', 'events, '))
  );
  caught(
    'a README that reserves everything again',
    changed('README.md', t =>
      t.replace(
        'All rights reserved, except for the open data tables and the entry texts inside them.',
        'All rights reserved.'
      )
    )
  );

  const name = join('release', zipName(o)),
    bytes = readFileSync(join(ROOT, name)),
    inside = unzip(bytes);
  say(`${name} opens, and every file in it is right`, checkPackage(bytes));
  for (const [f, b] of Object.entries(inside)) console.log(`      ${String(b.length).padStart(8)}  ${f}`);
  const files = packageFiles(),
    { 'LICENSE.txt': _, ...unlicensed } = files,
    damaged = Buffer.from(bytes);
  damaged[Math.floor(bytes.length / 2)] ^= 0xff;
  caught('a byte changed in the package', checkPackage(damaged));
  caught('the license left out', checkPackage(zip(unlicensed, o.date)));
  caught('the workforce table put in', checkPackage(zip({ ...files, 'data/workforce.csv': Buffer.from('x') }, o.date)));
  caught(
    'a table that is not the one on the site',
    checkPackage(zip({ ...files, 'data/kit.json': Buffer.from('[]') }, o.date))
  );
  const { one: _one, ...fewer } = o.tables.kit.columns,
    kit = f => readFileSync(join(ROOT, 'dist/data/kit.' + f), 'utf8');
  caught('a column without a meaning', checkColumns('kit', fewer, JSON.parse(kit('json')), kit('csv')));
  console.log(wrong ? `OPEN DATA FAIL, ${wrong} faults` : 'OPEN DATA PASS');
  process.exitCode = wrong ? 1 : 0;
}
