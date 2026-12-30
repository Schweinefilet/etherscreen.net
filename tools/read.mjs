// Opens a source and keeps its text on this machine, outside the repo, so that quotes can be checked word for word.
//   node tools/read.mjs <address or source key> [word or phrase ...]   prints the text, or only the lines around each phrase
//   node tools/read.mjs --search <words>                               looks for papers in Europe PMC, open ones first
// It says what it is and it takes no for an answer. A site that refuses is not tried another way.
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import vm from 'node:vm';
import { TOOLS, ROOT } from './lib.mjs';

export const CACHE = join(TOOLS, 'cache');
const AGENT = 'Mozilla/5.0 (compatible; source-checker/1.0)';
const REFUSAL =
  /checking your browser|just a moment\.\.\.|enable javascript and cookies|captcha|access denied|403 forbidden|are you a robot|verify you are human|unusual traffic/i;
const file = url => join(CACHE, createHash('sha1').update(url).digest('hex') + '.json');
export const cached = url => (existsSync(file(url)) ? JSON.parse(readFileSync(file(url), 'utf8')) : null);

const NAMED = {
  nbsp: ' ',
  shy: '\u00ad',
  thinsp: ' ',
  minus: '−',
  plusmn: '±',
  reg: '®',
  trade: '™',
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  kappa: 'κ',
  le: '≤',
  ge: '≥',
  aacute: 'á',
  oacute: 'ó',
  iacute: 'í',
  egrave: 'è',
  ccedil: 'ç',
  ntilde: 'ñ',
  aring: 'å',
  aelig: 'æ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  eacute: 'é',
  oslash: 'ø',
  ouml: 'ö',
  uuml: 'ü',
  auml: 'ä',
  deg: '°',
  middot: '·',
  pound: '£',
  times: '×'
};
const decode = s =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n] ?? m);
const strip = html =>
  decode(
    html
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<(script|style|noscript|svg|nav|template)\b[\s\S]*?<\/\1>/gi, ' ')
      .replace(
        /<\/(p|div|li|h\d|tr|section|article|title|abstract|sec|caption|ref|blockquote|dd|dt)>|<br\s*\/?>/gi,
        '\n'
      )
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/[ \t\u00a0]+/g, ' ')
    .replace(/ ?\n[ \n]*/g, '\n')
    .trim();

// NCBI allows three requests a second from one address. Helpers share a file so that they take turns.
async function turn() {
  const f = join(CACHE, '..', 'ncbi-turn');
  for (;;) {
    let last = 0;
    try {
      last = statSync(f).mtimeMs;
    } catch {}
    if (Date.now() - last > 500) {
      writeFileSync(f, '');
      return;
    }
    await new Promise(done => setTimeout(done, 200 + Math.random() * 300));
  }
}

// A page whose text only appears once its scripts have run, or a paper the library shows in a browser but does not hand out as a file,
// is opened in Chrome, one at a time. A page that asks whether we are human counts as a refusal and is left alone.
let queue = Promise.resolve(),
  chrome;
const show = url =>
  (queue = queue
    .catch(() => {})
    .then(async () => {
      chrome ??= await (await import('./browser.mjs')).launch();
      const tab = await chrome.newPage();
      try {
        const r = await tab.goto(url, { waitUntil: 'networkidle2', timeout: 45000 }).catch(() => null);
        await new Promise(done => setTimeout(done, 1500));
        const text = await tab.evaluate(() => document.body?.innerText ?? '');
        if (r && r.status() >= 400)
          throw new Error(`${r.status()} from ${new URL(url).host} in a browser too. Use another source.`);
        if (text.length < 3000 && REFUSAL.test(text))
          throw new Error(`${new URL(url).host} refuses programs. Use another source.`);
        return text.replace(/[ \t\u00a0]+/g, ' ').trim();
      } finally {
        await tab.close();
      }
    }));
export const done = async () => {
  await queue.catch(() => {});
  await chrome?.close();
  chrome = null;
};

// The copy that the Internet Archive holds, for a page that is gone or a site that is down. Never used for a site that refuses.
// The Archive answers few requests at a time, so its pages are asked for one by one, and after "too many requests" we wait as long as it says.
let line = Promise.resolve();
const fromArchive = url =>
  (line = line
    .catch(() => {})
    .then(async () => {
      let r;
      for (const wait of [30, 60, 120, 0]) {
        r = await fetch(url, { headers: { 'user-agent': AGENT }, signal: AbortSignal.timeout(90000) }).catch(
          () => null
        );
        if (r && r.status !== 429 && r.status < 500) break;
        const say = +r?.headers.get('retry-after');
        if (wait) {
          const s = say > 0 && say < 300 ? say : wait;
          console.log(`The Internet Archive asks us to wait ${s} seconds.`);
          await new Promise(done => setTimeout(done, s * 1000));
        }
      }
      await new Promise(done => setTimeout(done, 5000));
      return r;
    }));
const archived = url => {
  try {
    const a = Object.values(JSON.parse(readFileSync(join(ROOT, 'evidence', '_links.json'), 'utf8'))).find(
      l => l.url === url
    )?.archive;
    return a?.replace(/(\/web\/\d+)\//, '$1id_/');
  } catch {
    return null;
  }
};

export async function read(url, fresh = false, look = false) {
  const kept = !fresh && cached(url);
  if (kept?.v === 2 && (!look || kept.shown || kept.pdf)) return kept;
  let from = url,
    m;
  // The National Library of Medicine offers its open papers and abstracts to programs at these addresses.
  if ((m = url.match(/ncbi\.nlm\.nih\.gov\/.*PMC(\d+)/)))
    from = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pmc&id=${m[1]}`;
  else if ((m = url.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/)))
    from = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${m[1]}&rettype=abstract&retmode=text`;
  // PubChem offers its records to programs here. The page itself is empty until its scripts run.
  else if ((m = url.match(/^https:\/\/pubchem\.ncbi\.nlm\.nih\.gov\/compound\/(\d+)$/)))
    from = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${m[1]}/property/Title,MolecularFormula,IUPACName,SMILES,Charge,AtomStereoCount,DefinedAtomStereoCount,UndefinedAtomStereoCount/JSON`;
  let r, why;
  for (let i = 0; i < (from.includes('eutils') ? 5 : 2); i++) {
    if (from.includes('eutils')) await turn();
    try {
      r = await fetch(from, { headers: { 'user-agent': AGENT }, signal: AbortSignal.timeout(40000) });
    } catch (e) {
      why = e;
      r = null;
    }
    if (r && !(r.status === 429 && from.includes('eutils'))) break;
    await new Promise(done => setTimeout(done, 1500 * 2 ** i * (0.7 + Math.random())));
  }
  if ((!r || [404, 410, 500, 502, 503, 504].includes(r.status)) && archived(url)) {
    const copy = await fromArchive(archived(url));
    if (copy) {
      from = archived(url);
      r = copy;
    }
  }
  if (!r) throw new Error(`no answer from ${new URL(from).host} (${why?.cause?.code ?? why?.name}). Try again later.`);
  const type = r.headers.get('content-type') || '',
    bytes = Buffer.from(await r.arrayBuffer());
  let text,
    shown = false,
    pdf = false;
  if (type.includes('pdf') || bytes.subarray(0, 5).toString() === '%PDF-') {
    pdf = true;
    const p = join(tmpdir(), 'read-' + process.pid + '-' + Math.random().toString(36).slice(2) + '.pdf');
    writeFileSync(p, bytes);
    // Once as it looks on the page, and once in reading order, for pages with two columns.
    text = [['-layout'], []]
      .map(o => execFileSync('pdftotext', [...o, p, '-'], { maxBuffer: 1e9 }).toString())
      .join('\n\n')
      .replace(/[ \t]+/g, ' ');
  } else {
    const raw = new TextDecoder(/charset=([\w-]+)/i.exec(type)?.[1] || 'utf-8').decode(bytes);
    text =
      from.includes('/rest/pug/') && from.endsWith('/JSON')
        ? Object.entries(JSON.parse(raw).PropertyTable?.Properties?.[0] ?? {})
            .map(([k, v]) => `${k}: ${v}`)
            .join('\n')
        : type.includes('text/plain')
          ? raw
          : strip(raw);
    // A PubMed record with no abstract is short, and that is all there is.
    if (
      r.ok &&
      r.status !== 202 &&
      (look ||
        (text.length < 400 && !/db=pubmed|\/rest\/pug\//.test(from)) ||
        (from.includes('db=pmc') && !/<body[\s>]/.test(raw)))
    ) {
      text = await show(url);
      shown = true;
    }
  }
  if (!r.ok || (text.length < 3000 && REFUSAL.test(text)))
    throw new Error(
      `${r.status} from ${new URL(from).host}. ${REFUSAL.test(text) ? 'It refuses programs. Use another source.' : ''}`
    );
  if (text.length < 80) throw new Error('The page came back with no text in it.');
  const page = { v: 2, shown, pdf, url, date: new Date().toISOString().slice(0, 10), text };
  mkdirSync(CACHE, { recursive: true });
  writeFileSync(file(url), JSON.stringify(page));
  return page;
}

// Spelling of quotes, dashes and spaces does not count. The words do.
export const plain = s =>
  s
    .normalize('NFKC')
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/[“”«»]/g, '"')
    .replace(/[‐‑‒–—−]/g, '-')
    .replace(/\u00ad|-\s*\n\s*/g, '')
    .replace(/\s*\[\s*[\d,\s-]+\]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ([,.;:)])/g, '$1')
    .replace(/\( /g, '(')
    .toLowerCase();
export const holds = (text, quote) => {
  const t = plain(text),
    t2 = plain(text.replace(/-\s*\n\s*/g, '-')),
    bits = plain(quote)
      .split(/\s*(?:\.\.\.|…)\s*/)
      .filter(Boolean);
  const inOrder = t => {
    let at = 0;
    for (const b of bits) {
      const i = t.indexOf(b, at);
      if (i < 0) return false;
      at = i + b.length;
    }
    return bits.length > 0;
  };
  if (inOrder(t) || inOrder(t2)) return true;
  // Scans break words over lines. A small raised letter or number can stand apart from its word. Compare once more with every hyphen and space taken out.
  const flat = s => s.replace(/-|\s/g, ''),
    f = flat(plain(text));
  let at = 0;
  return (
    bits.length > 0 &&
    bits.every(b => {
      const i = f.indexOf(flat(b), at);
      at = i + 1;
      return i >= 0;
    })
  );
};

// The words on the page that come closest to a quote, for a quote that was copied with small mistakes. A number that differs rules a passage out.
export function nearest(text, quote) {
  const word = w => plain(w).replace(/[^\p{L}\p{N}%]/gu, ''),
    toks = text
      .replace(/\u00ad|-\s*\n\s*/g, '')
      .split(/\s+/)
      .filter(Boolean),
    t = toks.map(word),
    q = quote.split(/\s+/).map(word).filter(Boolean),
    n = q.length;
  const bag = {};
  for (const w of q) bag[w] = (bag[w] ?? 0) + 1;
  let have = {},
    hits = 0;
  const len = Math.min(n + 3, t.length),
    spots = [];
  const put = (w, by) => {
    if (!bag[w]) return;
    const was = Math.min(have[w] ?? 0, bag[w]);
    have[w] = (have[w] ?? 0) + by;
    hits += Math.min(have[w], bag[w]) - was;
  };
  for (let i = 0; i < t.length; i++) {
    put(t[i], 1);
    if (i >= len) put(t[i - len], -1);
    if (i >= len - 1 && hits >= n * 0.5) spots.push([hits, i - len + 1]);
  }
  let best = null;
  for (const [, at] of spots.sort((a, b) => b[0] - a[0]).slice(0, 40)) {
    const w = t.slice(at, at + len),
      L = Array.from({ length: n + 1 }, () => new Array(w.length + 1).fill(0));
    for (let i = n - 1; i >= 0; i--)
      for (let j = w.length - 1; j >= 0; j--)
        L[i][j] = q[i] === w[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    let i = 0,
      j = 0,
      first = -1,
      last = -1;
    while (i < n && j < w.length)
      if (q[i] === w[j]) {
        if (first < 0) first = j;
        last = j;
        i++;
        j++;
      } else L[i + 1][j] >= L[i][j + 1] ? i++ : j++;
    const score = L[0][0] / Math.max(n, last - first + 1);
    if (!best || score > best.score) best = { score, quote: toks.slice(at + first, at + last + 1).join(' ') };
  }
  if (!best) return null;
  const nums = s =>
    plain(s)
      .match(/\d[\d.,]*/g)
      ?.map(x => x.replace(/[.,]+$/, ''))
      .sort()
      .join(' ') ?? '';
  return { ...best, same: nums(best.quote) === nums(quote) };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const [what, ...find] = process.argv.slice(2);
  try {
    if (what === '--search') {
      const r = await (
        await fetch(
          'https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=lite&pageSize=12&query=' +
            encodeURIComponent(find.join(' ')),
          { headers: { 'user-agent': AGENT } }
        )
      ).json();
      for (const x of r.resultList.result)
        console.log(
          `${x.pmcid ? 'OPEN https://pmc.ncbi.nlm.nih.gov/articles/' + x.pmcid : x.pmid ? 'abstract https://pubmed.ncbi.nlm.nih.gov/' + x.pmid + '/' : '-'} | ${x.authorString?.slice(0, 50)} | ${x.title} | ${x.journalTitle || ''} ${x.pubYear}`
        );
    } else {
      const S = vm.runInNewContext(readFileSync(new URL('../data/sources.js', import.meta.url), 'utf8') + ';SOURCES');
      const url = S[what]?.[1] || what,
        { text } = await read(url);
      const lines = text.split('\n');
      if (!find.length) {
        console.log(text.slice(0, 24000));
        if (text.length > 24000)
          console.log(`\n[${text.length} characters in all. Add words to see the lines around them.]`);
      } else
        for (const f of find) {
          const hits = lines.map((l, i) => (plain(l).includes(plain(f)) ? i : -1)).filter(i => i >= 0);
          console.log(`## ${f}: ${hits.length} lines`);
          for (const i of hits.slice(0, 8)) {
            const l = lines[i],
              at = plain(l).indexOf(plain(f));
            console.log(
              '- ' +
                (l.length > 700
                  ? l.slice(Math.max(0, at - 300), at + 400)
                  : lines
                      .slice(Math.max(0, i - 1), i + 2)
                      .join(' / ')
                      .slice(0, 700))
            );
          }
        }
    }
    await done();
  } catch (e) {
    console.log(`Could not open it: ${e.message}`);
    await done();
    process.exit(1);
  }
}
