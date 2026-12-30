// Holds the drug pages against an older build of the site: nothing lost, nothing taller, nothing broken.
//   node tools/drug-pages-check.mjs <folder of the older build> [--shots <folder>]
// Needs Chrome, as tools/browser.mjs does. Prints one line for each check and exits 1 if one fails.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, load, bare, ledger, drugPassages, joinRows } from './lib.mjs';
import { list, missing } from './numbers.mjs';
import { mergeFacts, sections } from './pages/drug.mjs';
import { figureRows, figure, label } from './pages/figures.mjs';
import { launch, serve, lookAtLayout } from './browser.mjs';

const before = process.argv[2],
  shots = process.argv.includes('--shots') && process.argv[process.argv.indexOf('--shots') + 1];
if (!before || !existsSync(join(before, 'drugs/ketamine/index.html'))) {
  console.error('Usage: node tools/drug-pages-check.mjs <folder of the older build>');
  process.exit(1);
}
const d = load(),
  ids = d.DRUGS.map(x => x.id),
  T = d.NUMBER_TEXT,
  dist = join(ROOT, 'dist');
const squash = t => t.replace(/\s+/g, ' ').trim();
let failed = 0;
const say = (ok, name, note, bad = []) => {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}. ${note}`);
  for (const b of bad) console.log('      ' + b);
};

// In the page: every piece of text with the sources it cites, every link, and the plain text.
const read = () => {
  const main = document.querySelector('main'),
    sq = t => t.replace(/\s+/g, ' ').trim();
  const src = Object.fromEntries(
    [...main.querySelectorAll('.notes li')].map(li => [
      '#' + li.id,
      li.querySelector('a:not(.back)').getAttribute('href')
    ])
  );
  const clean = html => {
    const e = document.createElement('div');
    e.innerHTML = html;
    e.querySelectorAll('.fn').forEach(x => x.remove());
    return sq(e.textContent);
  };
  const cited = html => {
    const e = document.createElement('div');
    e.innerHTML = html;
    return [...e.querySelectorAll('.fn a')].map(a => src[a.getAttribute('href')]);
  };
  const units = [];
  for (const e of main.querySelectorAll('h1, .in p, .in dd, .in li, figcaption, .in td, .in summary, .syr b')) {
    if (e.closest('.srcs')) continue;
    const box = e.closest('.box')?.querySelector('h2, h1')?.textContent ?? '',
      name = e.tagName === 'DD' ? sq(e.previousElementSibling.textContent) : '';
    for (const part of e.innerHTML.split(/<br\s*\/?>/)) {
      const t = clean(part);
      if (t) units.push({ t, box, name, src: cited(part) });
    }
  }
  // One claim: a run of sentences up to its mark
  const claims = [];
  for (const p of main.querySelectorAll('.one p, .body p, .box p, dd, td')) {
    let run = '';
    for (const n of p.childNodes) {
      if (n.nodeName === 'BR') {
        run = '';
        continue;
      }
      if (n.classList?.contains('fn')) {
        if (sq(run)) claims.push([sq(run), [...n.querySelectorAll('a')].map(a => src[a.getAttribute('href')])]);
        run = '';
      } else run += n.textContent;
    }
  }
  const copy = main.cloneNode(true);
  copy.querySelectorAll('.fn,.back,.pn').forEach(x => x.remove());
  copy.querySelectorAll('br,p,li,dd,dt,td,th,h1,h2,h3,div,summary').forEach(x => x.append(' '));
  return {
    units,
    claims,
    text: sq(copy.textContent),
    links: [
      ...new Set([...main.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => !h.startsWith('#')))
    ],
    related: [...main.querySelectorAll('#related a')].map(a => a.getAttribute('href')),
    sources: Object.values(src).concat([...main.querySelectorAll('.srcs .links a')].map(a => a.getAttribute('href'))),
    back: [...main.querySelectorAll('.notes li')].map(li => li.querySelectorAll('.back').length)
  };
};
// Blank space: the tallest stretch of main with nothing in the left third, middle third or right third of it.
const blank = () => {
  const main = document.querySelector('main').getBoundingClientRect(),
    out = [0, ''],
    rects = [];
  const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
  while (w.nextNode())
    if (
      w.currentNode.data.trim() &&
      !(w.currentNode.parentElement.closest('details:not([open])') && !w.currentNode.parentElement.closest('summary'))
    ) {
      const r = document.createRange();
      r.selectNodeContents(w.currentNode);
      rects.push(...r.getClientRects());
    }
  for (const e of document.querySelectorAll('main svg, main img, main .syr, main h1, main h2, main nav, main summary'))
    rects.push(e.getBoundingClientRect());
  for (const [i, side] of ['left', 'middle', 'right'].entries()) {
    const l = main.left + (main.width / 3) * i + 12,
      r = l + main.width / 3 - 24;
    let y = main.top;
    for (const b of rects.filter(b => b.height && b.right > l && b.left < r).sort((a, b) => a.top - b.top)) {
      if (b.top - y > out[0]) {
        out[0] = b.top - y;
        out[1] = side;
      }
      y = Math.max(y, b.bottom);
    }
    if (main.bottom - y > out[0]) {
      out[0] = main.bottom - y;
      out[1] = side;
    }
  }
  return [Math.round(out[0]), out[1]];
};

const [oldWeb, newWeb] = [await serve(before), await serve(dist)],
  browser = await launch();
const got = {},
  queue = [...ids],
  sideways = [];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    const tab = await browser.newPage();
    while (queue.length) {
      const id = queue.shift(),
        g = (got[id] = {});
      for (const [when, web] of [
        ['old', oldWeb],
        ['new', newWeb]
      ])
        for (const width of [1280, 390]) {
          await tab.setViewport({ width, height: 900 });
          await tab.goto(`http://127.0.0.1:${web.port}/drugs/${id}/`, { waitUntil: 'load' });
          await tab.evaluate(() => document.fonts.ready);
          g[when + width] = await tab.evaluate(() => document.documentElement.scrollHeight);
          if (width === 1280) {
            g[when] = await tab.evaluate(read);
            g[when + 'Blank'] = await tab.evaluate(blank);
          }
          if (when === 'new') {
            for (const b of await tab.evaluate(lookAtLayout)) sideways.push(`${id} at ${width}: ${b}`);
            if (width === 390) {
              g.scrolls = await tab.evaluate(() => document.documentElement.scrollWidth > innerWidth);
              g.stack = await tab.evaluate(() =>
                [...document.querySelectorAll('.figs tbody tr:not(.group)')].every(
                  r => getComputedStyle(r).display === 'grid'
                )
              );
            }
            if (width === 1280)
              g.shape = await tab.evaluate(() => {
                const at = s => document.querySelector(s),
                  ord = [...document.querySelectorAll('.drug [id]')].filter(e => e.matches('section')).map(e => e.id),
                  bar = !!at('.jump'),
                  summary = at('#glance h2')?.textContent;
                return {
                  ok: !!(at('.drug .lead, .drug .infobox') && !at('.cols')),
                  ord,
                  bar,
                  summary,
                  empty: [...document.querySelectorAll('.box .in')].filter(e => !e.textContent.trim()).length,
                  doseSeen: [...document.querySelectorAll('#dose p, .glance .dose p')].every(
                    p => !p.closest('details')
                  ),
                  notice: !at('#dose') || /No anesthesiologist has reviewed/.test(at('#dose').textContent)
                };
              });
          }
        }
    }
    await tab.close();
  })
);

const tab = await browser.newPage();
if (shots)
  for (const id of (process.env.SHOW ?? 'ketamine,atropine,prilocaine,tsusensan').split(','))
    for (const width of [1280, 390]) {
      await tab.setViewport({ width, height: 900 });
      await tab.goto(`http://127.0.0.1:${newWeb.port}/drugs/${id}/`, { waitUntil: 'load' });
      await tab.evaluate(() => {
        return document.fonts.ready;
      });
      await new Promise(r => setTimeout(r, 900));
      await tab.screenshot({ path: join(shots, `${id}-${width}.png`), fullPage: true });
    }
await browser.close();
oldWeb.close();
newWeb.close();

// 1. The template
const ORDER = ['glance', 'works', 'disagree', 'numbers', 'organs', 'history', 'related', 'sources'];
const wrong = ids.flatMap(id => {
  const s = got[id].shape,
    study = d.STUDY?.[id],
    want = (study ? ['glance', ...Object.keys(sections)] : ORDER).filter(k => s.ord.includes(k));
  return [
    !s.ok && 'old layout',
    s.ord.join() !== want.join() && 'order ' + s.ord,
    s.bar && 'a bar of links',
    !study &&
      s.ord.includes('glance') &&
      s.summary !== 'Summary' &&
      'the strip is called ' + s.summary,
    s.empty && 'an empty box',
    !s.doseSeen && 'a folded dose',
    !s.notice && 'a dose without its notice',
    !got[id].stack && 'rows that do not stack',
    got[id].new.back.some(n => n !== 1) && 'a source without one return link'
  ]
    .filter(Boolean)
    .map(t => `${id}: ${t}`);
});
say(
  !wrong.length,
  'Template',
  `${ids.length - new Set(wrong.map(w => w.split(':')[0])).size} of ${ids.length} pages build and use the new template`,
  wrong
);

// 2. Old against new. What the page says differently comes from the data, so the list is worked out from there and not from the page.
const merged = [],
  reworded = [],
  lost = [],
  tally = { pieces: 0, same: 0, claims: 0, moved: 0 };
for (const x of d.DRUGS) {
  const o = got[x.id].old,
    w = got[x.id].new,
    n = d.NUMBERS.drugs.find(a => a.id === x.id),
    has = t => w.text.includes(squash(t)),
    known = new Set(),
    out = [];
  const swap = (from, to, what) => {
    known.add(squash(from));
    for (const t of [to].flat()) if (t && !has(t)) lost.push(`${x.id}: the new wording is not on the page: ${t}`);
    out.push(
      `${x.id}. ${what}: "${squash(from)}" ${[to].flat().filter(Boolean).length ? `is now "${squash([to].flat().filter(Boolean).join('" and "'))}"` : 'left out'}`
    );
  };
  if (d.STUDY?.[x.id]) {
    const rows = ledger(ROOT, 'drug', x.id);
    for (const part of ['works', 'body']) {
      const original = rows.filter(r => r.part === part);
      if (!original.some(r => r.section)) continue;
      const passages = drugPassages(original, part).map(group => bare(joinRows(group.claims)));
      for (const paragraph of bare(joinRows(original)).split('\n\n'))
        if (!has(paragraph)) swap(paragraph, passages, 'redistributed ' + part);
    }
    // The number folded away changes when cases, myths and techniques get their own list.
    if (o.related.every(link => w.related.includes(link)))
      for (const u of o.units) if (u.box === 'Related' && /^\d+ more$/.test(u.t)) known.add(u.t);
  }
  for (const [row, said, k] of mergeFacts(x).merged) {
    merged.push(
      `${x.id}. ${row} "${said}" is in ${k}: "${squash(x.spec[k].replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1'))}"`
    );
  }
  known.add(squash(x.who));
  if (x.who !== 'Not found') for (const p of x.who.split(', ')) if (!has(p)) lost.push(`${x.id}: ${p}`);
  known.add(`${x.year} ${x.yearIs}`);
  if (!has(String(x.year))) lost.push(`${x.id}: ${x.year}`);
  if (n)
    for (const g of ['fields', 'organs'])
      for (const [k, v] of Object.entries(n[g])) {
        if (v.value === 'does not apply') continue;
        const key = x.id + '.' + k,
          raw = list(v.note).join(' ');
        if (v.note)
          for (const u of o.units) {
            const t = u.t.replace(/^Not found\. /, '');
            if (u.name === label(k) && t === squash(raw)) swap(u.t, T.notes[key], k + ' note');
          }
        if (missing(v)) {
          known.add('Not found.');
          continue;
        }
        const rows = figureRows(n, k, v, T);
        for (const u of o.units)
          if (u.name === label(k)) {
            if (u.t.startsWith('Studied in ')) {
              const t = u.t.slice(11);
              if (has(t)) known.add(u.t);
              else swap(u.t, rows.map(r => r.studied).filter(Boolean), k);
              if (!has(t)) for (const r of rows) if (r.studied && !has(r.studied)) lost.push(`${key}: ${r.studied}`);
            } else if (u.t.startsWith('Sources disagree.')) {
              if (T.other[key]) swap(u.t, T.other[key], k);
              else {
                swap(u.t, rows.at(-1).value, k + ', now a row of its own');
              }
            } else if (u.t.startsWith('Spec sheet differs.')) {
              known.add(u.t);
              merged.push(`${x.id}. "${u.t}" is the same figure as "${figure(v)}"`);
            } else if (u.t === squash(figure(v)) && T.rows[key]) {
              known.add(u.t);
              out.push(
                `${x.id}. ${k}: "${u.t}" is now one row for each route: ${rows.map(r => `${r.route}, ${r.value}`).join(' | ')}`
              );
              for (const r of rows) if (!has(r.value)) lost.push(`${key}: ${r.value}`);
            } else if (
              (['onset', 'duration'].includes(k) && u.t === x.spec?.route) ||
              (['onset', 'duration'].includes(k) &&
                (u.t === n.route || /^(Intravenous|Intramuscular|Dental injection)( or Intramuscular)?$/.test(u.t)))
            ) {
              known.add(u.t);
              if (rows[0].route !== u.t)
                out.push(`${x.id}. ${k}: the route "${u.t}" is now "${rows.map(r => r.route).join('", "')}"`);
            }
          }
      }
  for (const s of ['Data', 'Spec sheet'])
    for (const u of o.units) if (u.box === s && u.t === 'Not found') known.add('Not found');
  for (const u of o.units) {
    if (/^And \d+ more\.$/.test(u.t)) {
      known.add(u.t);
      continue;
    } // the rest of the links are now on the page
    tally.pieces++;
    if (has(u.t)) {
      tally.same++;
      continue;
    }
    if (known.has(u.t) || known.has(squash(u.t.replace(/^Not found\. /, '')))) continue;
    const m = u.t.match(/^(.*?)(\d{4})$/);
    if (
      /What links here|Same class/.test(u.box) &&
      has(
        m
          ? m[1]
          : u.t.replace(
              /(Drugs|People|Kit|Case files|Techniques|Ideas|Fields|The job|Places|Documents|Myths|Culture|Hard history|Countries|Pages)$/,
              ''
            )
      )
    ) {
      tally.same++;
      continue;
    }
    if (
      u.box === 'Numbers' &&
      u.t === 'Figures come from different studies. Reference only.' &&
      !Object.values(n.fields).some(v => !missing(v))
    ) {
      out.push(`${x.id}. "${u.t}" left out, since the page has no figures`);
      continue;
    }
    lost.push(`${x.id} [${u.box}${u.name ? ', ' + u.name : ''}] ${u.t}`);
  }
  reworded.push(...new Set(out));
  // Every citation: the same words have at least the same sources
  const now = {};
  for (const [t, s] of w.claims) ((now[t] ??= new Set()), s.forEach(k => now[t].add(k)));
  const cited = new Set(w.claims.flatMap(c => c[1]));
  for (const [t, s] of o.claims) {
    const at = s.filter(k => !(now[t] ?? cited).has(k));
    now[t] ? tally.claims++ : tally.moved++;
    if (at.length) lost.push(`${x.id}: "${t.slice(0, 60)}" lost ${at}`);
  }
  for (const s of new Set(o.sources)) if (!w.sources.includes(s)) lost.push(`${x.id}: lost the source ${s}`);
  for (const l of o.links) if (!w.links.includes(l)) lost.push(`${x.id}: lost the link ${l}`);
}
// Any number that stood on the old page and is nowhere on the new one, with nothing taken on trust
const numbers = t => new Set(t.replace(/(\d),(?=\d{3}\b)/g, '$1').match(/\d+(?:\.\d+)?/g) ?? []),
  gone = ids.flatMap(id => {
    const n = numbers(got[id].new.text);
    return [...numbers(got[id].old.text)]
      .filter(k => !n.has(k))
      .map(k => {
        const u = got[id].old.units.find(u => numbers(u.t).has(k));
        return `${id}: ${k} in "${u?.t.slice(0, 230) ?? '?'}"`;
      });
  });
say(
  !lost.length,
  'Old against new',
  `${tally.pieces} pieces of text, ${tally.same} word for word, the rest on the lists below. ${tally.claims} cited passages have the same words and at least the same sources, and the sources of the ${tally.moved} reworded ones are all still cited in the text. ${lost.length} lost`,
  lost
);
if (process.argv.includes('--lists')) {
  console.log(`\nMerged duplicates, ${merged.length}`);
  merged.forEach(t => console.log('  ' + t));
  console.log(`\nReworded or left out, ${reworded.length}`);
  reworded.forEach(t => console.log('  ' + t));
}
console.log(`\nNumbers on an old page and nowhere on the new one, ${gone.length}`);
gone.forEach(t => console.log('  ' + t));

// 3. Heights
console.log('\nHeight in pixels, before and after\n' + 'drug'.padEnd(20) + '1280'.padStart(14) + '390'.padStart(20));
for (const id of ids) {
  const g = got[id],
    c = w => `${g['old' + w]} ${g['new' + w]} ${Math.round((g['new' + w] / g['old' + w] - 1) * 100)}%`.padStart(18);
  console.log(id.padEnd(18) + c(1280) + '  ' + c(390));
}
const cut = 1 - got.ketamine.new1280 / got.ketamine.old1280,
  tall = ids.flatMap(id =>
    [1280, 390]
      .filter(w => got[id]['new' + w] > got[id]['old' + w])
      .map(w => `${id} at ${w}: ${got[id]['old' + w]} to ${got[id]['new' + w]}`)
  );
say(cut >= 0.35, 'Ketamine at 1280', `${(cut * 100).toFixed(1)}% shorter, the goal is 35%`);
say(!tall.length, 'Height', `${tall.length} pages taller at either width`, tall);

// 4. Layout
const side = ids.filter(id => got[id].scrolls);
say(
  !side.length && !sideways.length,
  'Sideways',
  `${side.length} of ${ids.length} pages scroll sideways at 390`,
  sideways
);
const holes = ids.filter(id => got[id].newBlank[0] > 300).map(id => `${id}: ${got[id].newBlank.join('px, ')}`),
  was = ids.filter(id => got[id].oldBlank[0] > 300).length;
say(
  !holes.length,
  'Blank areas',
  `${holes.length} pages with one over 300px at 1280. Largest ${Math.max(...ids.map(id => got[id].newBlank[0]))}px. The same test finds ${was} in the older build, ketamine ${got.ketamine.oldBlank[0]}px`,
  holes
);

// 5. Links and anchors, the whole site
const files = [];
const walk = p => {
  for (const f of readdirSync(join(dist, p), { withFileTypes: true }))
    f.isDirectory() ? walk(p + f.name + '/') : f.name.endsWith('.html') && files.push(p + f.name);
};
walk('');
const html = Object.fromEntries(
    files.map(f => ['/' + f.replace(/index\.html$/, ''), readFileSync(join(dist, f), 'utf8')])
  ),
  idsIn = Object.fromEntries(
    Object.entries(html).map(([p, h]) => [p, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]))])
  );
let links = 0;
const broken = [];
for (const [p, h] of Object.entries(html))
  for (const m of h.matchAll(/\shref="([^"]+)"/g)) {
    const u = new URL(m[1].replace(/&amp;/g, '&'), 'http://x' + p);
    if (u.host !== 'x') continue;
    links++;
    const page = html[u.pathname];
    if (!page && !existsSync(join(dist, u.pathname))) broken.push(`${p}: ${m[1]}`);
    else if (page && u.hash && !idsIn[u.pathname].has(decodeURIComponent(u.hash.slice(1))))
      broken.push(`${p}: ${m[1]}`);
  }
const twice = ids.filter(id => {
  const l = [...html[`/drugs/${id}/`].matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  return new Set(l).size !== l.length;
});
say(
  !broken.length && !twice.length,
  'Links',
  `${links} internal links and anchors on ${files.length} pages, ${broken.length} broken`,
  [...new Set(broken)].slice(0, 20).concat(twice.map(t => t + ': an id used twice'))
);
console.log(failed ? `\n${failed} checks fail` : '\nAll checks pass');
process.exit(failed ? 1 : 0);
