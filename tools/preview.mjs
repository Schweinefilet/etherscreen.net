// Makes a private phone preview of the site, for a viewer that shows one page in a sandboxed frame and has no real addresses.
//   node tools/preview.mjs [folder]    default: preview/, which git ignores
// It reads dist/ after a fresh build and changes nothing in it. Every page goes into a few JSON files, and one page shows them by a plain name:
// /drugs/ether/ becomes #drugs-ether, and /access/?c=ken becomes #access--c-ken. The site's own scripts run unchanged, with their addresses passed in.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'),
  dist = join(root, 'dist'),
  out = resolve(process.argv[2] ?? join(root, 'preview'));
execFileSync(process.execPath, [join(root, 'build.mjs')], { cwd: root, stdio: 'inherit' });
rmSync(join(out, 'pages'), { recursive: true, force: true });
for (const d of ['pages', 'img', 'js', 'css']) mkdirSync(join(out, d), { recursive: true });
const read = f => readFileSync(join(dist, f), 'utf8'),
  need = (m, what) => {
    if (!m) throw Error(`preview: ${what}`);
    return m;
  };

/* Every page, by address */
const files = readdirSync(dist, { recursive: true })
    .map(f => f.split('\\').join('/'))
    .filter(f => f.endsWith('index.html') || f === '404.html')
    .sort(),
  parts = {},
  names = {};
for (const f of files) {
  const html = read(f),
    url = f === '404.html' ? '/404/' : '/' + f.replace(/index\.html$/, ''),
    name = url.split('/').filter(Boolean).join('-') || 'home';
  if (names[name]) throw Error(`preview: ${url} and ${names[name][0]} would share the name ${name}`);
  const section = url.split('/').filter(Boolean).length > 1 ? url.split('/')[1] : url === '/' ? 'home' : 'lists';
  names[name] = [url, section];
  (parts[section] ??= []).push([
    url,
    need(html.match(/<title>(.*?)<\/title>/s), `no title in ${f}`)[1],
    [...html.matchAll(/<script src="(\/js\/(?!site\.js|drape\.js)[^"]+)"/g)].map(m => m[1]),
    need(html.match(/<main id="main">([\s\S]*)<\/main>/), `no main in ${f}`)[1]
  ]);
}
for (const [s, rows] of Object.entries(parts))
  writeFileSync(join(out, 'pages', s + '.json'), '[\n' + rows.map(r => JSON.stringify(r)).join(',\n') + '\n]\n');

/* The site's scripts, each in a function that is handed the frame's stand-ins for location, history and fetch */
// site.js is read from the repo and not from dist/, because the build takes out the comment that marks where it is cut
const site = readFileSync(join(root, 'js/site.js'), 'utf8'),
  cut = site.indexOf('/* Tables that sort and filter */');
need(cut > 0, 'js/site.js no longer has its tables part');
need(site.trimEnd().endsWith('}'), 'js/site.js no longer ends in a block');
const wrap = (name, code) => `scripts[${JSON.stringify(name)}] = (location, history, fetch) => {\n${code}\n};\n`;
let js =
  'const scripts = {};\n' +
  wrap('site', site.slice(0, cut) + '}') +
  wrap('tables', '{ const $$ = s => document.querySelectorAll(s);\n' + site.slice(cut));
js += wrap('drape', read('js/drape.js'));
for (const s of new Set(
  Object.values(parts)
    .flat()
    .flatMap(r => r[2])
))
  js += wrap(s, read(s.slice(1)));
writeFileSync(
  join(out, 'js/preview.js'),
  js +
    `const NAMES = ${JSON.stringify(names)};\n` +
    String.raw`
const urls = Object.fromEntries(Object.entries(NAMES).map(([n, [u]]) => [u, n])), main = document.querySelector('#main'), nav = document.querySelector('nav[aria-label=Main]');
const cache = {}, grab = f => cache[f] ??= fetch(f).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).catch(e => { delete cache[f]; throw e; });
const nameOf = (path, query) => { const n = urls[path]; return n && [n, ...[...new URLSearchParams(query)].map(p => p.join('-'))].join('--'); };
const split = name => { const [n, ...q] = name.split('--'), at = NAMES[n]; return at ? { path: at[0], section: at[1], search: q.length ? '?' + q.map(p => p.replace('-', '=')).join('&') : '' } : null; };
const here = () => location.hash.slice(1) || 'home';
let shown = null, jump = null, turn = 0; const seen = new Map();
const say = t => { let p = document.querySelector('#preview-note'); if (!p) { p = document.createElement('p'); p.id = 'preview-note'; p.setAttribute('role', 'status'); document.body.append(p); } p.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => p.remove(), 5000); };
const land = id => { main.querySelectorAll('.is-target').forEach(e => e.classList.remove('is-target')); const e = id && document.getElementById(id); if (!e) return false; e.classList.add('is-target'); e.scrollIntoView(); if (!e.matches('a,button,input,select')) e.tabIndex = -1; e.focus({ preventScroll: true }); return true; };
const go = href => { // an address of the real site, such as /drugs/ether/#s2
  const u = new URL(href, 'https://etherscreen.net'), n = nameOf(u.pathname, u.search), id = u.hash.slice(1);
  if (!n) return say('That file is part of the real site. It is not in this preview.');
  if (n === shown) return id ? land(id) : scrollTo(0, 0);
  seen.set(shown, scrollY); jump = id || true; location.hash = n;
};
const show = async () => {
  const name = here(), at = split(name) ?? split('404'), mine = ++turn; if (name === shown) return;
  let rows; try { rows = await grab('pages/' + at.section + '.json'); } catch { if (mine === turn) { say('That page did not load. Try again.'); if (shown === null) main.textContent = 'The page did not load. Reload to try again.'; } return; }
  if (mine !== turn) return;
  const [, title, own, html] = rows.find(r => r[0] === at.path), top = at.path.split('/')[1] ?? '';
  shown = name; main.innerHTML = html; const t = document.createElement('textarea'); t.innerHTML = title; document.title = t.value;
  nav.querySelectorAll('a').forEach(a => { if (a.dataset.u === at.path) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  nav.querySelectorAll('.m').forEach(m => m.classList.toggle('here', !!top && [...m.querySelectorAll('a')].some(a => a.dataset.u.split('/')[1] === top)));
  const loc = { pathname: at.path, search: at.search, hash: '', get href() { return at.path + at.search; }, set href(v) { go(v); }, replace: go };
  const past = { replaceState: (s, t, to) => { const n = nameOf(at.path, new URL(to, 'https://etherscreen.net' + at.path).search); if (n && mine === turn) { shown = n; try { history.replaceState(null, '', '#' + n); } catch {} } } };
  for (const s of ['tables', ...own]) scripts[s](loc, past, asked);
  if (jump === true) scrollTo(0, 0); else if (jump) land(jump); else scrollTo(0, seen.get(name) ?? 0);
  if (jump === true) { const h = main.querySelector('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  jump = null;
};
const asked = u => grab(u.replace(/^\//, '')).then(v => ({ ok: true, json: async () => v }));
nav.querySelectorAll('a').forEach(a => { a.dataset.u = a.getAttribute('href'); });
scripts.site({ pathname: '/', search: '', hash: '' }, { replaceState() {} }, asked); scripts.drape(location, history, asked);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; const h = a.getAttribute('href');
  if (h.startsWith('/')) { e.preventDefault(); const r = document.querySelector('#results'); if (r.contains(a)) { r.hidden = true; document.querySelector('#q').blur(); } go(h); }
  else if (h.startsWith('#')) { e.preventDefault(); land(h.slice(1)); }
  else if (/^https?:/.test(h)) { a.target = '_blank'; a.rel = 'noopener'; }
});
addEventListener('hashchange', show); show();
`
);
for (const f of ['compare', 'drape', 'home', 'previews', 'search', 'world'])
  copyFileSync(join(dist, `js/${f}.json`), join(out, `js/${f}.json`));
copyFileSync(join(dist, 'img/drape.webp'), join(out, 'img/drape.webp'));
copyFileSync(join(dist, 'favicon.svg'), join(out, 'favicon.svg'));
const font = readFileSync(join(dist, 'fonts/archivo-800.woff2')).toString('base64');
writeFileSync(
  join(out, 'css/site.css'),
  need(read('css/site.css').includes('/fonts/archivo-800.woff2') && read('css/site.css'), 'the font moved')
    .replace('/fonts/archivo-800.woff2', `data:font/woff2;base64,${font}`)
    .replaceAll(':target', '.is-target') +
    read('css/drug.css') +
    '\n#preview-note{position:fixed;inset:auto 8px 8px;z-index:9;margin:0;padding:8px 10px;background:#123;color:#fff}\nmain h1:focus{outline:0}\n'
);

/* The one page: the home page's frame around whatever is asked for */
const home = read('index.html'),
  body = need(home.match(/<body>([\s\S]*?)<script src="\/js\/site\.js"/), 'the frame moved')[1].replace(
    /<main id="main">[\s\S]*<\/main>/,
    '<main id="main"><p>Loading.</p></main>'
  );
writeFileSync(
  join(out, 'index.html'),
  `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>etherscreen.net</title>
<meta name="claude:search" content="etherscreen.net is a dense reference site about the history of anesthesiology, laid out like an old enthusiast portal. Browse the drug database, people, case files, kit, a dated timeline, a world access map, country pages, death rates and terms, with sources under each entry. Private preview of every page. Boxes with dark title bars, underlined links, surgical green ground. Anesthesia wiki, encyclopedia, history site.">
<meta name="description" content="The ultimate anesthesiology site.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="stylesheet" href="css/site.css">
</head>
<body>${body}<script src="js/preview.js"></script>
</body>
</html>
`
);
console.log(`${out} has ${files.length} pages in ${Object.keys(parts).length} files.`);
