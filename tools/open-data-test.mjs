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
import { bibtex, ris, cff, citation, dictionary, packageFiles, zipName, isOpen, notOpen, zip } from './open-data.mjs';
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
    for (const want of [o.author.family, o.author.given, o.title, o.version, o.date.slice(0, 4), o.address])
      if (!t.includes(want)) bad.push(`${where} does not have "${want}"`);
    if (o.doi && !t.includes(o.doi)) bad.push(`${where} does not have the DOI`);
    if (!o.doi && /\bdoi\b|doi\.org|\b10\.\d{4,9}\//i.test(t)) bad.push(`${where} shows a DOI, and there is none`);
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
    // Each table has its license or its owner on the page
    const row =
      page
        .match(new RegExp(`<li>[^\n]*?/data/${t}\\.json"[^\n]*?</li>`))?.[0]
        .split('<li>')
        .at(-1) ?? '';
    if (
      x.open
        ? !row.endsWith(`. ${o.license.short}</li>`)
        : !row.includes(`Not under ${o.license.short}`) || !row.includes(`Owner: ${x.owner}`)
    )
      bad.push(`/data/ does not say whose ${t} is`);
  }
  // The places that speak of the license
  const scope = at('LICENSE-DATA').split('=====')[0],
    named = scope.match(/^ {2}(.+)$/m)?.[1].split(', ') ?? [];
  if (named.join() !== isOpen(o).join()) bad.push('LICENSE-DATA does not name the same tables as data/open-data.js');
  for (const t of notOpen(o)) {
    if (!scope.includes(`${t} (`)) bad.push(`LICENSE-DATA does not say that ${t} is left out`);
    if (!at('README.md').includes('`' + t + '`')) bad.push(`README.md does not say that ${t} is left out`);
  }
  if (!at('LICENSE-DATA').includes('Creative Commons Attribution 4.0 International Public License'))
    bad.push('LICENSE-DATA has no license text');
  if (at('dist/data/license.txt') !== at('LICENSE-DATA')) bad.push('/data/license.txt is not LICENSE-DATA');
  for (const want of [
    o.license.address,
    'all rights reserved. The code is under the MIT License. Each picture has its own license'
  ])
    if (!page.includes(want)) bad.push(`/data/ does not say "${want}"`);
  for (const f of ['dist/index.html', 'dist/data/index.html', 'dist/drugs/ether/index.html'])
    if (
      !plain(at(f).split('<footer>')[1] ?? '').includes(
        `All rights reserved, except for the open data marked ${o.license.short}.`
      )
    )
      bad.push(`${f}: the footer does not agree with /data/`);
  if (!at('README.md').includes(o.license.short)) bad.push('README.md does not name the license of the open data');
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
  say(
    `without one none of them shows a DOI (doi is ${JSON.stringify(o.doi)} now)`,
    checkCitations({ ...o, doi: '' }, render({ ...o, doi: '' }))
  );
  caught('a DOI left in the texts when the value is empty', checkCitations({ ...o, doi: '' }, withDoi));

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
