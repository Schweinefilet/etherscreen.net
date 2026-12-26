// Tries the phone preview the way a phone would: in a frame, at 320, 390 and 400 pixels, every page, then menus, search, a footnote, the map, compare and Back.
//   node tools/preview-check.mjs [folder] [picture folder]    after node tools/preview.mjs [folder]
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOOLS } from './lib.mjs';
import { serve, chrome, lookAtLayout } from './browser.mjs';

const dir = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '../preview')),
  pics = process.argv[3],
  bad = [],
  wait = ms => new Promise(r => setTimeout(r, ms));
const names = Object.keys(
  JSON.parse(readFileSync(join(dir, 'js/preview.js'), 'utf8').match(/^const NAMES = (.*);$/m)[1])
);
const site = await serve(dir),
  puppeteer = createRequire(TOOLS + '/')('puppeteer-core'),
  browser = await (puppeteer.default ?? puppeteer).launch({ ...(await chrome()), headless: true });
if (pics) mkdirSync(pics, { recursive: true });
const open = async (w, hash = '') => {
  const tab = await browser.newPage();
  await tab.setViewport({ width: w, height: 740, hasTouch: true, deviceScaleFactor: 2 });
  tab.on('pageerror', e => bad.push(`${w}px script error: ${e.message}`));
  tab.on('requestfailed', r => bad.push(`${w}px did not load ${r.url()}`));
  tab.on('response', r => {
    if (r.status() > 399 && !r.url().endsWith('favicon.ico')) bad.push(`${w}px ${r.status()} ${r.url()}`);
  });
  await tab.setContent(
    `<meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0"><iframe sandbox="allow-scripts allow-same-origin allow-popups" src="http://127.0.0.1:${site.port}/index.html${hash}" style="border:0;width:100%;height:740px;display:block"></iframe>`
  );
  const f = await (await tab.waitForSelector('iframe')).contentFrame();
  await f.waitForSelector('main h1');
  if ((await f.evaluate(() => innerWidth)) !== w) throw Error('the frame is not a phone wide');
  return { tab, f, w };
};
const at = (f, name) =>
  f.waitForFunction(n => location.hash === '#' + n && document.querySelector('main h1'), { timeout: 5000 }, name);
await Promise.all(
  [320, 390, 400].map(async w => {
    const { tab, f } = await open(w);
    for (const n of names) {
      await f.evaluate(n => {
        document.querySelector('main').textContent = '';
        location.hash = n;
      }, n);
      try {
        await f.waitForSelector('main h1', { timeout: 5000 });
      } catch {
        bad.push(`${w}px ${n}: nothing drawn`);
        continue;
      }
      for (const b of await f.evaluate(lookAtLayout)) bad.push(`${w}px ${n}: ${b}`);
      if (w === 320)
        for (const b of await f.evaluate(() =>
          [...document.querySelectorAll('main a[href^="/"]')]
            .map(a => a.getAttribute('href'))
            .filter(h => !/^\/(data\/.|feed\.xml)/.test(h) && !nameOf(new URL(h, 'https://x.y').pathname, ''))
        ))
          bad.push(`${n} links to ${b}, which has no page`);
    }
    await tab.close();
  })
);
const steps = {
  async menu({ f, shot }) {
    await f.tap('nav .m button');
    await f.waitForSelector('.m.on .sub');
    await shot('menu');
    await f.tap('.m.on .sub a');
    await at(f, 'drugs');
  },
  async search({ f, shot }) {
    await f.type('#q', 'clorofrm');
    await f.waitForSelector('#results a');
    await shot('search');
    await f.tap('#results a');
    await at(f, 'drugs-chloroform');
    if (await f.evaluate(() => !document.querySelector('#results').hidden)) throw 'results stay open';
  },
  async footnote({ f, shot }) {
    await f.evaluate(() => {
      location.hash = 'drugs-morphine';
    });
    await at(f, 'drugs-morphine');
    await f.waitForSelector('.fn a');
    await f.tap('.fn a');
    await f.waitForSelector('.notes li.is-target');
    await wait(100);
    await shot('footnote');
    if (
      !(await f.evaluate(() => {
        const r = document.querySelector('.is-target').getBoundingClientRect();
        return r.top >= -1 && r.top < innerHeight;
      }))
    )
      throw 'the note is off screen';
    await f.tap('.is-target a.back');
    if (
      !(await f.evaluate(() => {
        const r = document.activeElement.getBoundingClientRect();
        return r.top >= -1 && r.top < innerHeight && document.activeElement !== document.body;
      }))
    )
      throw 'no way back up';
  },
  async map({ f, shot }) {
    await f.evaluate(() => {
      location.hash = 'access';
    });
    await at(f, 'access');
    await f.waitForSelector('#ms path[data-c]');
    await f.select('#mf', 'KEN');
    await wait(300);
    await f.evaluate(() => document.querySelector('#ms').scrollIntoView());
    await shot('map');
    await f.tap('#mi');
    const l = await f.evaluate(() =>
      [...document.querySelectorAll('main a')].find(a => a.textContent === 'Open its page')?.click()
    );
    await at(f, 'countries-kenya');
  },
  async 'map from a link'({ f }) {
    await f.evaluate(() => go('/access/?c=ken'));
    await at(f, 'access--c-ken');
    await f.waitForFunction(
      () =>
        /Kenya/.test(document.querySelector('main').innerText) &&
        [...document.querySelectorAll('main a')].some(a => a.textContent === 'Open its page')
    );
  },
  async compare({ f, shot }) {
    await f.evaluate(() => {
      location.hash = 'compare';
    });
    await at(f, 'compare');
    await f.waitForSelector('#co table');
    await f.select('#cb', 'drug-halothane');
    await shot('compare');
    await at(f, 'compare--a-drug-ether--b-drug-halothane');
  },
  async back({ f }) {
    await f.evaluate(() => go('/drugs/'));
    await at(f, 'drugs');
    await wait(100);
    await f.evaluate(() => scrollTo(0, 900));
    await f.evaluate(() => go('/drugs/ether/'));
    await at(f, 'drugs-ether');
    await wait(100);
    if (await f.evaluate(() => scrollY)) throw 'a new page opens part way down';
    await f.evaluate(() => history.back());
    await at(f, 'drugs');
    await wait(200);
    if (Math.abs((await f.evaluate(() => scrollY)) - 900) > 5) throw 'Back loses the place';
  },
  async random({ f }) {
    await f.waitForSelector('#random');
    await wait(200);
    await f.tap('#random');
    await f.waitForFunction(() => location.hash.length > 1);
  },
  async 'data file'({ f }) {
    await f.evaluate(() => {
      location.hash = 'data';
    });
    await at(f, 'data');
    await f.waitForSelector('main a[href$=".csv"]');
    await f.evaluate(() => document.querySelector('main a[href$=".csv"]').click());
    await f.waitForSelector('#preview-note');
  },
  async 'cold link'({ w }) {
    const { tab, f } = await open(w, '#cases-stevenson');
    if (await f.evaluate(() => /No such page/.test(document.title))) bad.push('cold link');
    await tab.close();
  }
};
if (!names.includes('cases-stevenson'))
  steps['cold link'] = async ({ w }) => {
    const n = names.find(n => n.startsWith('cases-')),
      { tab, f } = await open(w, '#' + n);
    if (await f.evaluate(() => /No such page/.test(document.title))) throw 'wrong page';
    await tab.close();
  };
await Promise.all(
  [320, 390].map(async w => {
    for (const [name, step] of Object.entries(steps)) {
      const p = await open(w);
      try {
        await step({
          ...p,
          shot: async s => {
            if (pics) writeFileSync(join(pics, `${s}-${w}.png`), await p.tab.screenshot());
          }
        });
      } catch (e) {
        bad.push(`${w}px ${name}: ${e.message ?? e}`);
      }
      await p.tab.close();
    }
  })
);
await browser.close();
site.close();
console.log(
  bad.length
    ? [...new Set(bad)].slice(0, 40).join('\n') + `\n${bad.length} to fix.`
    : `${names.length} pages at 3 widths, and ${Object.keys(steps).length} things a reader does. All good.`
);
process.exitCode = bad.length ? 1 : 0;
