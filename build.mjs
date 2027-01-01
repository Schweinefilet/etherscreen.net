// Writes the finished site to dist/. Nothing to install.
//   node build.mjs          builds everything
//   node build.mjs --serve  builds, then serves it at http://localhost:8080
import {
  mkdtempSync,
  renameSync,
  mkdirSync,
  writeFileSync,
  rmSync,
  cpSync,
  existsSync,
  readFileSync,
  readdirSync,
  statSync
} from 'node:fs';
import { join, dirname } from 'node:path';
import { ROOT, load, ledger } from './tools/lib.mjs';
import { card } from './tools/card.mjs';
import { repoFiles } from './tools/open-data.mjs';
import * as view from './tools/pages/index.mjs';

const t0 = Date.now(),
  d = load(),
  DIST = join(ROOT, 'dist'),
  SITE = 'https://etherscreen.net';
const links = existsSync(join(ROOT, 'evidence/_links.json'))
  ? JSON.parse(readFileSync(join(ROOT, 'evidence/_links.json'), 'utf8'))
  : {};
const site = view.setup(d, { links, ledger: (k, id) => ledger(ROOT, k, id), SITE });

// Comments and spacing stay in the repo. A reader's browser gets the rest, because an entry page may not weigh more than 250 KB.
const slimCss = t =>
  t
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ?([{};,]) ?/g, '$1')
    .replace(/([{;][a-z-]+): /g, '$1:')
    .replace(/;}/g, '}')
    .trim();
// No text in the scripts may run over the end of a line, because the indents go.
const slimJs = t =>
  t
    .replace(/^\s*\/\/.*\n|^\s*\/\*.*\*\/\s*\n/gm, '')
    .replace(/ +\/\/ [^\n`]*$/gm, '')
    .replace(/^\s+/gm, '');

// A failed or overlapping build must not leave half a site in dist.
// It is put together in .build and then swapped in. What a stopped build left there goes after a day.
const BUILDS = join(ROOT, '.build');
mkdirSync(BUILDS, { recursive: true });
for (const f of readdirSync(BUILDS))
  if (Date.now() - statSync(join(BUILDS, f), { throwIfNoEntry: false })?.mtimeMs > 864e5)
    rmSync(join(BUILDS, f), { recursive: true, force: true });
const work = mkdtempSync(join(BUILDS, 'run-'));
const stage = join(work, 'next'),
  previous = join(work, 'previous');
let keep = false;
try {
  const out = (f, t) => {
    mkdirSync(dirname(join(stage, f)), { recursive: true });
    writeFileSync(join(stage, f), t);
  };
  const map = [],
    pages = new Set();
  for (const p of site.pages()) {
    const file = p.path === '404' ? '404.html' : (p.path ? p.path + '/' : '') + 'index.html';
    if (pages.has(file)) throw new Error(`Duplicate page: ${file}`);
    pages.add(file);
    const pic = p.path === '404' ? null : 'cards/' + (p.path ? p.path.replace(/\//g, '-') : 'home') + '.jpg';
    out(file, site.shell(p, pic));
    if (pic) {
      out(pic, card(p.cardTitle || p.title || 'etherscreen.net', p.section ?? ''));
      map.push(p.path);
    }
  }
  for (const f of ['css', 'fonts', 'favicon.svg', 'apple-touch-icon.png', 'img'])
    if (existsSync(join(ROOT, f))) cpSync(join(ROOT, f), join(stage, f), { recursive: true });
  for (const f of ['site.css', 'drug.css', 'list.css', 'map.css', 'feed.css'])
    out('css/' + f, slimCss(readFileSync(join(ROOT, 'css', f), 'utf8')));
  for (const f of ['site.js', 'table.js', 'map.js', 'compare.js', 'home.js', 'drape.js'])
    out('js/' + f, slimJs(readFileSync(join(ROOT, 'js', f), 'utf8')));
  cpSync(join(ROOT, 'js/drape.json'), join(stage, 'js/drape.json'));
  for (const [f, x] of Object.entries(site.files())) out(f, typeof x === 'string' ? x : JSON.stringify(x));
  out(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${map.map(p => `<url><loc>${SITE}/${p ? p + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`
  );
  out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  out(
    '_headers',
    '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n'
  ); // read by Cloudflare, not served
  for (const file of pages) {
    if (!existsSync(join(stage, file))) throw new Error(`Missing page: ${file}`);
  }
  try {
    renameSync(DIST, previous);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
  try {
    renameSync(stage, DIST);
  } catch (err) {
    if (existsSync(previous) && !existsSync(DIST)) {
      keep = true;
      renameSync(previous, DIST);
      keep = false;
    }
    throw err;
  }
  // CITATION.cff and the data dictionary stand in the repo itself
  for (const [f, t] of Object.entries(repoFiles(d))) {
    const at = join(ROOT, f);
    if (!existsSync(at) || readFileSync(at, 'utf8') !== t) writeFileSync(at, t);
  }
  console.log(`dist/ has ${pages.size} pages. ${((Date.now() - t0) / 1000).toFixed(1)} s.`);
} finally {
  if (!keep) rmSync(work, { recursive: true, force: true });
}
if (process.argv.includes('--serve')) {
  const { serve } = await import('./tools/browser.mjs');
  await serve(DIST, 8080);
  console.log('http://localhost:8080');
}
