// Writes the finished site to dist/. Nothing to install.
//   node build.mjs          builds everything
//   node build.mjs --serve  builds, then serves it at http://localhost:8080
import { mkdirSync, writeFileSync, rmSync, cpSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { KINDS, ROOT, load, entries, ledger, bare, slug, linksIn, partsOf, cites, words, textOf } from './tools/lib.mjs';
import { card } from './tools/card.mjs';
import * as view from './tools/views.mjs';

const t0 = Date.now(), d = load(), DIST = join(ROOT, 'dist'), SITE = 'https://etherscreen.net';
const links = existsSync(join(ROOT, 'evidence/_links.json')) ? JSON.parse(readFileSync(join(ROOT, 'evidence/_links.json'), 'utf8')) : {};
const site = view.setup(d, { links, ledger: (k, id) => ledger(ROOT, k, id), SITE });

rmSync(DIST, { recursive: true, force: true });
const out = (f, t) => { mkdirSync(dirname(join(DIST, f)), { recursive: true }); writeFileSync(join(DIST, f), t); };
const map = [];
for (const p of site.pages()) {
  const file = p.path === '404' ? '404.html' : (p.path ? p.path + '/' : '') + 'index.html';
  const pic = p.path === '404' ? null : 'cards/' + (p.path ? p.path.replace(/\//g, '-') : 'home') + '.png';
  out(file, site.shell(p, pic));
  if (pic) { out(pic, card(p.cardTitle ?? p.title ?? 'etherscreen.net', p.section ?? '')); map.push(p.path); }
}
for (const f of ['css', 'fonts', 'favicon.svg', 'img']) if (existsSync(join(ROOT, f))) cpSync(join(ROOT, f), join(DIST, f), { recursive: true });
for (const f of ['site.js', 'map.js', 'compare.js', 'home.js']) if (existsSync(join(ROOT, 'js', f))) cpSync(join(ROOT, 'js', f), join(DIST, 'js', f));
for (const [f, x] of Object.entries(site.files())) out(f, typeof x === 'string' ? x : JSON.stringify(x));
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${map.map(p => `<url><loc>${SITE}/${p ? p + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
out('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`dist/ has ${map.length + 1} pages. ${((Date.now() - t0) / 1000).toFixed(1)} s.`);
if (process.argv.includes('--serve')) { const { serve } = await import('./tools/browser.mjs'); await serve(DIST, 8080); console.log('http://localhost:8080'); }
