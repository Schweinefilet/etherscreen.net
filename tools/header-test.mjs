// The count line in the header, against data/: node tools/header-test.mjs
// 1. Counts the drugs, sources, people and cases again, straight from the files, and compares them with the line on every built page. Gate 16 runs this part too.
// 2. Changes the data and the page in memory, to prove that the comparison fails when the two disagree.
// 3. Opens the site in Chrome at 320, 360, 390 and 1280 px with the longest date of the year, and measures the line. Needs the tools named in tools/browser.mjs. --no-browser leaves this part out.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, load } from './lib.mjs';

const GROUPED = /^\d{1,3}(,\d{3})*$/;
// Counted here in its own way, so that a fault in counts() in tools/lib.mjs shows
export const expected = d => {
  const again = new Set(Object.keys(d.SAME));
  let sources = 0;
  for (const k in d.SOURCES) if (!again.has(k)) sources++;
  const say = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
  return `${say(d.DRUGS.length)} drugs | ${say(sources)} sources | ${say(d.PEOPLE.length)} people | ${say(d.CASES.length)} cases`;
};
const plain = h => h.replace(/<[^>]*>/g, '');
export const checkPage = (page, want) => {
  const line = page.match(/<span id="tally">([\s\S]*?)<\/span><\/div>/)?.[1],
    bad = [];
  if (!line) return ['no count line'];
  if (plain(line) !== want) bad.push(`the header says "${plain(line)}", and data/ says "${want}"`);
  if (!/<a href="\/sources\/">[\d,]+ sources<\/a>/.test(line)) bad.push('the source count does not link to /sources/');
  // The number of sources anywhere else on the page
  for (const m of plain(page.replace(/<(script|style)[\s\S]*?<\/\1>/g, '')).matchAll(/(\d[\d,]*) sources\b/g))
    if (!GROUPED.test(m[1])) bad.push(`"${m[0]}" has no comma`);
  return bad;
};
export const checkHeader = (root = ROOT) => {
  const want = expected(load(root)),
    bad = [];
  let pages = 0;
  for (const f of readdirSync(join(root, 'dist'), { recursive: true })) {
    if (!f.endsWith('.html')) continue;
    pages++;
    bad.push(...checkPage(readFileSync(join(root, 'dist', f), 'utf8'), want).map(b => `${f}: ${b}`));
  }
  if (!pages) bad.push('there is no dist/ to read');
  return { bad, want, pages };
};

/* In the browser */
const WIDTHS = [320, 360, 390, 1280];
const LONGEST = 'September 28, 2026';
const measure = date => {
  document.querySelector('#date').textContent = date;
  const text = e => {
      // The letters only, without the room for a finger around the link
      const boxes = [],
        walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) {
        const r = document.createRange();
        r.selectNodeContents(walk.currentNode);
        boxes.push(...[...r.getClientRects()].filter(b => b.width));
      }
      const side = (k, f) => Math.round(f(...boxes.map(b => b[k])) * 10) / 10;
      return {
        left: side('left', Math.min),
        right: side('right', Math.max),
        top: side('top', Math.min),
        bottom: side('bottom', Math.max)
      };
    },
    t = document.querySelector('#tally'),
    a = t.querySelector('a').getBoundingClientRect(),
    under = document.elementFromPoint(a.left + a.width / 2, a.top + a.height / 2);
  return {
    line: t.innerText,
    date: text(document.querySelector('#date')),
    tally: text(t),
    height: t.getBoundingClientRect().height,
    row: parseFloat(getComputedStyle(t).lineHeight),
    touch: Math.round(a.height),
    onTop: under?.closest('a')?.getAttribute('href'),
    page: document.documentElement.scrollWidth
  };
};
async function look(root) {
  const { launch, serve } = await import('./browser.mjs'),
    site = await serve(join(root, 'dist')),
    browser = await launch(),
    bad = [];
  try {
    for (const width of WIDTHS)
      for (const path of ['/', '/drugs/ether/', '/sources/']) {
        const page = await browser.newPage();
        await page.setViewport({ width, height: 800, deviceScaleFactor: 2 });
        await page.goto(`http://127.0.0.1:${site.port}${path}`, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        const m = await page.evaluate(measure, LONGEST),
          sameRow = m.tally.top < m.date.bottom && m.date.top < m.tally.bottom,
          gap = Math.round((sameRow ? m.tally.left - m.date.right : m.tally.top - m.date.bottom) * 10) / 10,
          lines = Math.round(m.height / m.row),
          wrong = [
            lines !== 1 && `${lines} lines`,
            (m.tally.left < 0 || m.tally.right > width || m.date.left < 0) && 'runs past the edge',
            m.page > width && `the page is ${m.page} px wide`,
            (sameRow ? gap < 8 : gap < 0) && `${gap} px from the date`,
            m.onTop !== '/sources/' && 'something covers the link'
          ].filter(Boolean);
        console.log(
          `${String(width).padStart(4)} px ${path.padEnd(14)} ${wrong.length ? 'BAD' : 'ok '} "${m.line}" ${lines} line, x ${m.tally.left} to ${m.tally.right}, ` +
            `date "${LONGEST}" x ${m.date.left} to ${m.date.right}, ${sameRow ? 'gap' : 'date is on the row above, gap'} ${gap} px, page ${m.page} px, link ${m.touch} px high`
        );
        bad.push(...wrong.map(w => `${width} px ${path}: ${w}`));
        await page.close();
      }
  } finally {
    await browser.close();
    site.close();
  }
  return bad;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { bad, want, pages } = checkHeader();
  console.log(`data/ says:  ${want}\n${pages} pages read, ${bad.length} with a fault in the count line`);

  const d = load(ROOT),
    page = readFileSync(join(ROOT, 'dist/index.html'), 'utf8'),
    faults = {
      'a drug added to the data': [page, expected({ ...d, DRUGS: [...d.DRUGS, {}] })],
      'a source added to the data': [
        page,
        expected({ ...d, SOURCES: { ...d.SOURCES, planted: ['x', 'https://x', 'A'] } })
      ],
      'a person taken out of the data': [page, expected({ ...d, PEOPLE: d.PEOPLE.slice(1) })],
      'a case taken out of the data': [page, expected({ ...d, CASES: d.CASES.slice(1) })],
      'a number typed into the header': [page.replace(/(<span id="tally">)\d+/, '$199'), want],
      'the comma gone from the header': [page.replace(/(\d),(\d{3} sources<\/a>)/, '$1$2'), want]
    };
  for (const [what, [p, w]] of Object.entries(faults)) {
    const hit = checkPage(p, w)[0];
    console.log(`${hit ? 'CAUGHT' : 'MISSED'}  ${what}${hit ? ': ' + hit : ''}`);
    if (!hit) bad.push('missed: ' + what);
  }
  if (!process.argv.includes('--no-browser')) bad.push(...(await look(ROOT)));
  for (const b of bad.slice(0, 20)) console.log('  ' + b);
  console.log(bad.length ? `HEADER FAIL, ${bad.length} faults` : 'HEADER PASS');
  process.exitCode = bad.length ? 1 : 0;
}
