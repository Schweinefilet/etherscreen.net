// The open data as something to cite and to deposit. Everything is made from data/open-data.js and the built tables.
//   node tools/open-data.mjs    builds the site, then packs release/etherscreen-open-data-VERSION-DATE.zip for Zenodo
// build.mjs writes CITATION.cff and docs/DATA-DICTIONARY.md with repoFiles() below. It uploads nothing.
import { deflateRawSync, crc32 } from 'node:zlib';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, load, grouped } from './lib.mjs';

const DOI = /^10\.\d{4,9}\/[^\s"<>{}]+$/;
export const doiLink = o => `https://doi.org/${o.doi}`;
const year = o => o.date.slice(0, 4);
const fullName = o => `${o.author.given} ${o.author.family}`;
export const isOpen = o => Object.keys(o.tables).filter(t => o.tables[t].open);
export const notOpen = o => Object.keys(o.tables).filter(t => !o.tables[t].open);
export const zipName = o => `etherscreen-open-data-${o.version}-${o.date}.zip`;

// What is wrong with data/open-data.js. check.mjs prints it.
export const faults = d => {
  const o = d.OPEN_DATA,
    bad = [];
  if (o.doi !== '' && !DOI.test(o.doi)) bad.push(`doi: "${o.doi}" is not a bare DOI, such as 10.5281/zenodo.123`);
  if (!/^\d+\.\d+\.\d+$/.test(o.version)) bad.push('version: needs three numbers, such as 1.0.0');
  if (!/^\d{4}-\d\d-\d\d$/.test(o.date) || Number.isNaN(Date.parse(o.date))) bad.push('date: needs YYYY-MM-DD');
  for (const [name, t] of Object.entries(o.tables))
    if (!t.open && (!t.owner || !t.why)) bad.push(`${name}: a table that is left out needs an owner and a reason`);
  return bad;
};

/* How to cite it */
// One line to paste, for all the tables or for one. It ends in an address, so that no full stop sticks to it. The DOI joins it once data/open-data.js has one.
export const citation = (o, table) =>
  [
    `${o.author.family}, ${o.author.given}.`,
    table && `${o.tables[table].title}. In:`,
    `${o.title}. Version ${o.version}. ${year(o)}.`,
    `${o.license.short} (${o.license.address}).`,
    o.address,
    o.doi && doiLink(o)
  ]
    .filter(Boolean)
    .join(' ');
// What every place has to say about the license. The README, LICENSE, LICENSE-DATA and the page are written by hand, and gate 16 reads the names back out of each.
export const licensed = o =>
  `The ${isOpen(o).length} open data tables and the entry texts inside them are licensed under ${o.license.name} (${o.license.short}): ${isOpen(o).join(', ')}.`;
export const unlicensed = o =>
  `The tables ${notOpen(o).join(' and ')} are not licensed, because their contents belong to others`;
export const bibtex = o => {
  const fields = {
    author: `{${o.author.family}, ${o.author.given}}`,
    title: `{{${o.title}}}`,
    year: `{${year(o)}}`,
    version: `{${o.version}}`,
    ...(o.doi ? { doi: `{${o.doi}}` } : {}),
    url: `{${o.address}}`,
    note: `{Data set, ${o.license.short}, ${o.license.address}}`
  };
  const lines = Object.entries(fields).map(([k, v]) => `  ${k} = ${v}`);
  return `@misc{duong${year(o)}etherscreen,\n${lines.join(',\n')}\n}\n`;
};
export const ris = o =>
  [
    ['TY', 'DATA'],
    ['AU', `${o.author.family}, ${o.author.given}`],
    ['TI', o.title],
    ['PY', year(o)],
    ['DA', o.date.replaceAll('-', '/')],
    ['ET', o.version],
    ...(o.doi ? [['DO', o.doi]] : []),
    ['UR', o.address],
    ['N1', `License: ${o.license.name} (${o.license.short}), ${o.license.address}`],
    ['ER', '']
  ]
    .map(([k, v]) => `${k}  - ${v}`)
    .join('\r\n') + '\r\n';
const quoted = t => `"${t.replace(/["\\]/g, '\\$&')}"`;
export const cff = o =>
  [
    'cff-version: 1.2.0',
    `message: ${quoted(`To cite the open data of etherscreen.net, use this. ${licensed(o)} ${o.license.address} ${unlicensed(o)}. The code and the rest of the site keep their own terms.`)}`,
    'type: dataset',
    `title: ${quoted(o.title)}`,
    `abstract: ${quoted(o.about)}`,
    'authors:',
    `  - family-names: ${quoted(o.author.family)}`,
    `    given-names: ${quoted(o.author.given)}`,
    `version: ${quoted(o.version)}`,
    `date-released: ${o.date}`,
    ...(o.doi ? [`doi: ${quoted(o.doi)}`] : []),
    `url: ${quoted(o.address)}`,
    `license: ${o.license.id}`,
    'keywords:',
    ...o.keywords.map(k => `  - ${quoted(k)}`)
  ].join('\n') + '\n';

/* The dictionary. {classes}, {status} and {causes} are filled in from the data. */
const codes = list =>
  Object.entries(list)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v[0] : v}`)
    .join(', ');
const meaning = (d, text) =>
  text.replace('{classes}', codes(d.CLASSES)).replace('{status}', codes(d.STATUS)).replace('{causes}', codes(d.CAUSES));
export const dictionaryRows = (d, tables) =>
  tables.flatMap(table =>
    Object.entries(d.OPEN_DATA.tables[table].columns).map(([column, [type, text]]) => ({
      table,
      column,
      type,
      meaning: meaning(d, text)
    }))
  );
const cell = t => (/[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t);
export const dictionaryCsv = (d, tables) =>
  ['table,column,type,meaning', ...dictionaryRows(d, tables).map(r => Object.values(r).map(cell).join(','))].join(
    '\n'
  ) + '\n';
const READING =
  'Each table is one JSON and one CSV file in UTF-8 with the same rows. A value that is missing is left out of the JSON and empty in the CSV. In the CSV an object or a list stands in one cell, as JSON. A dot in a column name below is a value inside an object, `[]` is an item of a list and `*` stands for any name.';
export const dictionary = (d, tables) => {
  const o = d.OPEN_DATA;
  const one = name => {
    const t = o.tables[name],
      terms = t.open ? `License: ${o.license.short}.` : `**Not under ${o.license.short}.** Owner: ${t.owner}. ${t.why}`,
      rows = Object.entries(t.columns).map(([k, [type, text]]) => `| \`${k}\` | ${type} | ${meaning(d, text)} |`);
    return `## ${name}\n\n${t.title}. ${t.holds} ${terms}\n\n| Column | Type | Meaning |\n| --- | --- | --- |\n${rows.join('\n')}\n`;
  };
  return `# Data dictionary\n\nEvery column of every table, version ${o.version}. ${READING}\n\n${tables.map(one).join('\n')}`;
};

// What the owner pastes into Zenodo's form. It stands in NEEDS-OWNER.md between two marks, so that it follows the version and the title.
const MARKS = ['<!-- zenodo:start -->', '<!-- zenodo:end -->'];
export const steps = d => {
  const o = d.OPEN_DATA;
  const field = (name, text) => `${name}\n\n\`\`\`\n${text}\n\`\`\`\n`;
  return `## Deposit the open data on Zenodo

${o.doi ? `The DOI in \`data/open-data.js\` is ${doiLink(o)}.` : 'There is no DOI yet, and none is shown anywhere.'} The DOI is taken before the files go up, so that the files can name it.

The owner decided on January 1, 2027 that the ${isOpen(o).length} tables and the entry texts inside them are ${o.license.short}.

1. Release \`main\` to \`live\`, so that the public site names the license before Zenodo does: \`cd ~/etherscreen.net && git switch main && git pull && git push origin main:live\`. If git refuses, run \`git fetch origin && git merge origin/live\` and then \`git push origin main main:live\`. Open https://etherscreen.net/data/ and look at it.
2. Sign in at https://zenodo.org, press the plus sign at the top and choose New upload.
3. Under Digital Object Identifier, answer No to “Do you already have a DOI for this upload?” and press “Get a DOI now!”. Save the draft. If the draft is deleted, the DOI is lost.
4. In \`data/open-data.js\` put the DOI between the quotes of \`doi: ''\`, without https://doi.org/ in front.
5. Run \`node tools/open-data.mjs\`, then \`node tools/open-data-test.mjs\`. The last line has to be OPEN DATA PASS. The DOI is now in every citation, the BibTeX, the RIS, \`CITATION.cff\` and the package.
6. Drag \`release/${zipName(o)}\` into Files on the draft.
7. Fill in the form with the fields below. Leave every field that is not named here empty.
8. Press Preview, read it, then Publish.
9. Put the DOI on the site: \`git commit -am "Add the DOI of the open data" && git push origin main main:live\`.

For a later version, change \`version\` and \`date\` in \`data/open-data.js\`, press New version on the Zenodo record and start again at step 3. Each version has its own DOI.

The button in step 3 is in Zenodo’s own help pages. The form itself could not be opened from the machine that wrote this, so a label may read a little differently.

${[
  field('Resource type', 'Dataset'),
  field('Title', o.title),
  field('Publication date', o.date),
  field('Creators, Add creator, Person. Family name', o.author.family),
  field('Given names. Leave identifiers and affiliations empty', o.author.given),
  field(
    'Description',
    `${o.about}\n\nThe package holds ${isOpen(o).length} tables, each as JSON and CSV, with a data dictionary, the license and a README. ${licensed(o)} Two tables of the site are left out because their contents belong to others: ${notOpen(
      o
    )
      .map(t => o.tables[t].title.toLowerCase())
      .join(', and ')}. Titles and short quotations inside the texts belong to their authors.`
  ),
  field('Licenses. Zenodo fills this one in by itself, so check that it says', o.license.name),
  field('Copyright, if the form asks', `© 2026 ${fullName(o)}`),
  field('Keywords and subjects, one at a time', o.keywords.join('\n')),
  field('Languages', 'English'),
  field('Version', o.version),
  field('Publisher', 'Zenodo'),
  field('Related works, Add related work. Relation', 'Is derived from'),
  field('Identifier', o.address),
  field('Scheme', 'URL'),
  field('Resource type of the related work', 'Dataset'),
  field('Visibility of the files and the record', 'Public')
].join('\n')}`;
};
const between = (text, inside) => {
  const [a, b] = MARKS.map(m => text.indexOf(m));
  return a < 0 || b < a ? text : `${text.slice(0, a + MARKS[0].length)}\n${inside}${text.slice(b)}`;
};

export const repoFiles = d => ({
  'NEEDS-OWNER.md': between(readFileSync(join(ROOT, 'NEEDS-OWNER.md'), 'utf8'), steps(d)),
  'CITATION.cff': cff(d.OPEN_DATA),
  'docs/DATA-DICTIONARY.md': `<!-- Made by build.mjs from data/open-data.js. Change it there. -->\n${dictionary(d, Object.keys(d.OPEN_DATA.tables))}`
});

/* The package for Zenodo */
export const readme = (d, rowsOf) => {
  const o = d.OPEN_DATA;
  return `# ${o.title}

Version ${o.version}, ${o.date}. By ${fullName(o)}. ${o.doi ? `DOI: ${doiLink(o)}` : `Address: ${o.address}`}

${o.about}

## Files

${isOpen(o)
  .map(t => `- \`data/${t}.json\` and \`.csv\`: ${grouped(rowsOf(t))} rows. ${o.tables[t].holds}`)
  .join('\n')}
- \`DATA-DICTIONARY.md\`: what every column means. \`data-dictionary.csv\` is the same as a table.
- \`LICENSE.txt\`: the license.
- \`CITATION.cff\`, \`citation.bib\`, \`citation.ris\`: how to cite the data.

${READING.replace(' below', '')}

Entries point to each other and to their sources by id and key. A key in the column \`sources\` is a row in the table sources. ${grouped(
    Object.keys(d.SAME).length
  )} sources are listed at two addresses, and \`same_as\` marks the second one.

## License

${licensed(o)} The license is at ${o.license.address} and in \`LICENSE.txt\`. You may copy, change and republish them, also commercially, if you credit ${fullName(o)}, link the license and say what you changed. Titles and short quotations inside the texts belong to their authors.

## Left out

${unlicensed(o)}.

${notOpen(o)
  .map(t => `- ${o.tables[t].title} (\`${t}\`). ${o.tables[t].why} Owner: ${o.tables[t].owner}.`)
  .join('\n')}

The pictures, the code and the rest of the text of the site are not part of this data set and keep their own terms.

## How to cite

Paste this:

\`\`\`
${citation(o)}
\`\`\`

For one table, put its title before the title of the whole:

\`\`\`
${citation(o, isOpen(o)[0])}
\`\`\`
`;
};
export const packageFiles = (root = ROOT, d = load(root)) => {
  const o = d.OPEN_DATA,
    at = t => readFileSync(join(root, 'dist/data', t)),
    tables = isOpen(o);
  return {
    'README.md': Buffer.from(readme(d, t => JSON.parse(at(t + '.json')).length)),
    'LICENSE.txt': readFileSync(join(root, 'LICENSE-DATA')),
    'CITATION.cff': Buffer.from(cff(o)),
    'citation.bib': Buffer.from(bibtex(o)),
    'citation.ris': Buffer.from(ris(o)),
    'DATA-DICTIONARY.md': Buffer.from(dictionary(d, tables)),
    'data-dictionary.csv': Buffer.from(dictionaryCsv(d, tables)),
    ...Object.fromEntries(tables.flatMap(t => ['.json', '.csv'].map(x => [`data/${t}${x}`, at(t + x)])))
  };
};

// A plain zip file. Every entry carries the date of the version, so the same data gives the same file to the byte.
export const zip = (files, date) => {
  const [y, m, day] = date.split('-').map(Number),
    stamp = ((y - 1980) << 9) | (m << 5) | day,
    parts = [],
    index = [];
  let at = 0;
  for (const [name, data] of Object.entries(files)) {
    const n = Buffer.from(name),
      body = deflateRawSync(data, { level: 9 }),
      head = Buffer.alloc(26);
    head.writeUInt16LE(20, 0); // version needed
    head.writeUInt16LE(0x0800, 2); // names are UTF-8
    head.writeUInt16LE(8, 4); // deflate
    head.writeUInt16LE(stamp, 8);
    head.writeUInt32LE(crc32(data), 10);
    head.writeUInt32LE(body.length, 14);
    head.writeUInt32LE(data.length, 18);
    head.writeUInt16LE(n.length, 22);
    parts.push(Buffer.from('PK\x03\x04', 'latin1'), head, n, body);
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE((0o100644 << 16) >>> 0, 6); // an ordinary file that everybody can read
    tail.writeUInt32LE(at, 10);
    index.push(Buffer.from('PK\x01\x02\x14\x03', 'latin1'), head, tail, n);
    at += 30 + n.length + body.length;
  }
  const size = index.reduce((s, b) => s + b.length, 0),
    count = Object.keys(files).length,
    end = Buffer.alloc(22);
  end.write('PK\x05\x06', 'latin1');
  end.writeUInt16LE(count, 8);
  end.writeUInt16LE(count, 10);
  end.writeUInt32LE(size, 12);
  end.writeUInt32LE(at, 16);
  return Buffer.concat([...parts, ...index, end]);
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (spawnSync(process.execPath, [join(ROOT, 'build.mjs')], { stdio: 'inherit' }).status) process.exit(1);
  const d = load(ROOT),
    bad = faults(d);
  if (bad.length) {
    console.log(bad.join('\n'));
    process.exit(1);
  }
  const files = packageFiles(ROOT, d),
    made = zip(files, d.OPEN_DATA.date),
    name = join('release', zipName(d.OPEN_DATA));
  mkdirSync(join(ROOT, 'release'), { recursive: true });
  writeFileSync(join(ROOT, name), made);
  console.log(
    `${name}: ${Object.keys(files).length} files, ${Math.round(made.length / 1024)} KB. ${d.OPEN_DATA.doi ? `DOI ${d.OPEN_DATA.doi}` : 'No DOI yet'}.`
  );
}
