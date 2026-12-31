// Opens the built site in a real browser for the scoreboard: layout, accessibility, weight, old links and the keyboard.
// Needs Chrome, and two test tools that stay out of the repo:
//   mkdir -p ~/.etherscreen-tools && cd ~/.etherscreen-tools && npm install puppeteer-core axe-core
// On a machine with no Chrome, add @sparticuz/chromium to that line. It has no graphics card to draw the live cloth in the header with, and takes most of a second for each picture of it,
// so there the pages are tested with the still picture, as a reader without WebGL sees them. On a Mac or PC with Chrome the live cloth is tested. ETHERSCREEN_TOOLS names another folder and CHROME another browser.
import { createServer } from 'node:http';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';
import { TOOLS } from './lib.mjs';

const need = createRequire(TOOLS + '/'),
  PLAIN = ['--no-first-run', '--disable-extensions', '--disable-background-networking', '--hide-scrollbars'];
export async function chrome() {
  const here = [
    process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium'
  ].find(f => f && existsSync(f));
  if (here) return { executablePath: here, args: process.getuid?.() === 0 ? [...PLAIN, '--no-sandbox'] : PLAIN };
  let pack;
  try {
    pack = need('@sparticuz/chromium');
  } catch {
    throw new Error('No Chrome found. Set CHROME to its path.');
  }
  pack = pack.default ?? pack;
  return {
    executablePath: await pack.executablePath(),
    args: [...PLAIN, '--no-sandbox', '--disable-gpu', '--disable-3d-apis', '--disable-dev-shm-usage']
  };
}
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.csv': 'text/csv'
};
const LIMIT = 250 * 1024;

export const launch = async () => need('puppeteer-core').launch(await chrome());
export const serve = (dir, port = 0) =>
  new Promise(done => {
    const s = createServer((q, a) => {
      let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const f = join(dir, p);
      if (!f.startsWith(dir) || !existsSync(f) || !extname(f)) {
        a.writeHead(404, { 'content-type': TYPES['.html'] });
        return a.end(existsSync(join(dir, '404.html')) ? readFileSync(join(dir, '404.html')) : 'Not found');
      }
      a.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
      a.end(readFileSync(f));
    }).listen(port, '127.0.0.1', () => done({ port: s.address().port, close: () => s.close() }));
  });
const list = root => {
  const out = [];
  const walk = p => {
    for (const f of readdirSync(join(root, 'dist', p), { withFileTypes: true }))
      f.isDirectory() ? walk(p + f.name + '/') : f.name.endsWith('.html') && out.push(p + f.name);
  };
  walk('');
  return out;
};
const address = f => '/' + f.replace(/index\.html$/, '');

// Runs in the page. Finds text that runs past the edge or is cut off.
export const lookAtLayout = () => {
  const W = document.documentElement.clientWidth,
    bad = [];
  if (document.documentElement.scrollWidth > W + 1)
    bad.push(`scrolls sideways (${document.documentElement.scrollWidth} in ${W})`);
  for (const e of document.querySelectorAll('body *')) {
    if ((e.closest('svg') && e.tagName !== 'svg') || e.closest('.unseen,.scroll,[hidden],.skip')) continue;
    const s = getComputedStyle(e);
    if (s.display === 'none' || s.visibility === 'hidden') continue;
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (r.right > W + 1 || r.left < -1) {
      bad.push(
        `<${e.tagName.toLowerCase()} ${e.className?.baseVal ?? e.className}> is too wide (${Math.round(r.right)} in ${W})`
      );
      break;
    }
    if (
      /hidden|clip/.test(s.overflowX) &&
      e.scrollWidth > e.clientWidth + 1 &&
      e.textContent.trim() &&
      e !== document.body
    ) {
      bad.push(`<${e.tagName.toLowerCase()} ${e.className}> cuts off its text`);
      break;
    }
  }
  if (!document.querySelector('main h1')) bad.push('no heading');
  return bad;
};
const smallTargets = () =>
  [...document.querySelectorAll('nav a, nav button, main button, main select, main input, main summary')]
    .filter(e => {
      const r = e.getBoundingClientRect();
      return r.width && r.height && (r.height < 43.5 || r.width < 43.5) && !e.closest('[hidden]');
    })
    .slice(0, 3)
    .map(e => `target under 44 pixels: ${e.outerHTML.slice(0, 70)}`);

export async function run(root, only) {
  const puppeteer = need('puppeteer-core'),
    axe = readFileSync(need.resolve('axe-core/axe.min.js'), 'utf8');
  const web = await serve(join(root, 'dist')),
    base = `http://127.0.0.1:${web.port}`;
  const browser = await puppeteer.launch({ ...(await chrome()), headless: true });
  const out = { old: [], look: [], access: [], weight: [], note: '', accessNote: '', weightNote: '' },
    pages = only ?? list(root);
  const seen = {},
    typeOf = f => {
      const p = f.split('/');
      return p.length > 2 ? p[0] + '/*' : f;
    };
  const sample = new Set(
    only ??
      pages.filter(f => {
        const t = typeOf(f);
        seen[t] = (seen[t] ?? 0) + 1;
        return seen[t] <= 2;
      })
  );
  let heaviest = [0, ''],
    opened = 0;
  const queue = [...pages],
    entry = f => f.split('/').length > 2;
  await Promise.all(
    Array.from({ length: Math.min(8, queue.length) }, async () => {
      const tab = await browser.newPage();
      let now = '',
        bytes = 0,
        extern = [];
      tab.on('pageerror', e => out.look.push(`${now}: script error: ${e.message.split('\n')[0]}`));
      tab.on('console', m => {
        if (m.type() === 'error') out.look.push(`${now}: ${m.text().slice(0, 120)}`);
      });
      tab.on('request', r => {
        if (!r.url().startsWith(base) && !r.url().startsWith('data:')) extern.push(r.url());
      });
      tab.on('response', async r => {
        try {
          const b = await r.buffer();
          if (!/\/pictures\/|\/img\/p-/.test(r.url())) bytes += b.length;
        } catch {}
      });
      while (queue.length) {
        const f = queue.shift();
        now = f;
        for (const scheme of ['light', 'dark'])
          for (const width of [320, 768, 1280]) {
            await tab.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }]);
            await tab.setViewport({ width, height: 900 });
            bytes = 0;
            extern = [];
            const r = await tab.goto(base + address(f), { waitUntil: 'load' });
            opened++;
            if (!r.ok() && f !== '404.html') out.look.push(`${f}: ${r.status()}`);
            for (const b of await tab.evaluate(lookAtLayout)) out.look.push(`${f} at ${width} ${scheme}: ${b}`);
            if (extern.length) out.weight.push(`${f}: loads ${extern[0]}`);
            if (scheme === 'light' && width === 1280) {
              await tab.evaluate(() => document.fonts.ready);
              await new Promise(r => setTimeout(r, 20));
              if (entry(f)) {
                if (bytes > heaviest[0]) heaviest = [bytes, f];
                if (bytes >= LIMIT) out.weight.push(`${f}: ${Math.round(bytes / 1024)} KB, the limit is ${LIMIT / 1024} KB`);
              }
            }
            if (sample.has(f) && width !== 768) {
              await tab.evaluate(axe);
              const v = await tab.evaluate(() =>
                axe
                  .run(document, {
                    runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
                    resultTypes: ['violations']
                  })
                  .then(r =>
                    r.violations
                      .filter(v => ['serious', 'critical'].includes(v.impact))
                      .map(v => `${v.id}: ${v.nodes[0].html.slice(0, 90)}`)
                  )
              );
              for (const x of v) out.access.push(`${f} at ${width} ${scheme}: ${x}`);
              if (width === 320) for (const x of await tab.evaluate(smallTargets)) out.access.push(`${f}: ${x}`);
            }
          }
      }
      await tab.close();
    })
  );
  out.note = `${pages.length} pages opened at 3 widths, light and dark, ${opened} times in all`;
  out.weightNote = `heaviest entry page ${Math.round(heaviest[0] / 1024)} KB (${heaviest[1]})`;
  if (!only) {
    await keyboard(browser, base, out);
  }
  if (!only || process.env.OLD) await oldLinks(browser, base, root, out);
  out.accessNote = `${sample.size} pages of every type${only ? '' : ', then the keyboard walk'}`;
  await browser.close();
  web.close();
  return out;
}

async function oldLinks(browser, base, root, out) {
  const queue = JSON.parse(readFileSync(join(root, 'data/old-links.json'), 'utf8'));
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      const tab = await browser.newPage();
      while (queue.length) {
        const [hash, want] = queue.shift();
        await tab.goto('about:blank');
        await tab.goto(`${base}/#${hash}`, { waitUntil: 'load' });
        try {
          await tab.waitForFunction(
            w => location.pathname + location.search + location.hash === w && document.readyState === 'complete',
            { timeout: 5000 },
            want
          );
          const ok = await tab.evaluate(
            () => !!document.querySelector('main h1') && !/No such page/.test(document.title)
          );
          if (!ok) throw 0;
        } catch {
          out.old.push(
            `#${hash} ends at ${await tab.evaluate(() => location.pathname + location.search + location.hash)}, not ${want}`
          );
        }
      }
      await tab.close();
    })
  );
}

async function keyboard(browser, base, out) {
  const tab = await browser.newPage();
  await tab.setViewport({ width: 1280, height: 900 });
  const step = async (what, fn) => {
    try {
      if (!(await fn())) out.access.push(`keyboard: ${what}`);
    } catch (e) {
      out.access.push(`keyboard: ${what} (${String(e.message ?? e).slice(0, 80)})`);
    }
  };
  const wait = ms => new Promise(r => setTimeout(r, ms)),
    focus = () => tab.evaluate(() => document.activeElement?.outerHTML.slice(0, 200));
  await tab.goto(base + '/', { waitUntil: 'load' });
  await step('the first Tab reaches the skip link', async () => {
    await tab.keyboard.press('Tab');
    return /skip/i.test(await focus());
  });
  await step('the skip link moves to the content', async () => {
    await tab.keyboard.press('Enter');
    await wait(50);
    return tab.evaluate(() => !!document.activeElement.closest('main'));
  });
  await step('a menu opens with Enter and closes with Escape', async () => {
    await tab.focus('nav .m button');
    await tab.keyboard.press('Enter');
    const open = await tab.$eval('nav .m button', b => b.getAttribute('aria-expanded') === 'true');
    await tab.keyboard.press('Tab');
    const inside = await tab.evaluate(() => !!document.activeElement.closest('.sub'));
    await tab.keyboard.press('Escape');
    return (
      open &&
      inside &&
      (await tab.$eval(
        'nav .m button',
        b => b.getAttribute('aria-expanded') === 'false' && document.activeElement === b
      ))
    );
  });
  await step('search finds an entry with a typo and opens it from the keyboard', async () => {
    await tab.focus('#q');
    await tab.keyboard.type('sugamadex');
    await tab.waitForSelector('#results a', { timeout: 4000 });
    await tab.waitForFunction(() => /sugammadex/i.test(document.querySelector('#results a')?.textContent), {
      timeout: 3000
    });
    await tab.keyboard.press('ArrowDown');
    await Promise.all([tab.waitForNavigation({ timeout: 4000 }), tab.keyboard.press('Enter')]);
    return /sugammadex/.test(tab.url());
  });
  // The longer drug pages give each footnote its own place at the source, #s1-r1. The other pages lead to #s1. Both are walked.
  for (const [page, place] of [
    ['/drugs/ether/', /^#s\d+-r\d+$/],
    ['/people/morton/', /^#s\d+$/]
  ])
    await step(`a footnote leads to its source and back on ${page}`, async () => {
      await tab.goto(base + page, { waitUntil: 'load' });
      await tab.focus('sup.fn a');
      const from = await tab.evaluate(() => document.activeElement.id);
      await tab.keyboard.press('Enter');
      await wait(50);
      const hash = await tab.evaluate(() => location.hash);
      if (!from || !place.test(hash)) return false;
      const back = `${hash} a.back[href="#${from}"]`;
      if (!(await tab.$(back))) return false;
      await tab.focus(back);
      await tab.keyboard.press('Enter');
      await wait(50);
      return tab.evaluate(id => location.hash === '#' + id, from);
    });
  await step('the map answers to its list of countries', async () => {
    await tab.goto(base + '/access/', { waitUntil: 'load' });
    await tab.waitForSelector('#mf option[value=KEN]', { timeout: 4000 });
    await tab.focus('#mf');
    await tab.select('#mf', 'KEN');
    await wait(100);
    return tab.$eval('#mp', p => /Kenya/.test(p.textContent) && /\d/.test(p.textContent));
  });
  await tab.close();
}
