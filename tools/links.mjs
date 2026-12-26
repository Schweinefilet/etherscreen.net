// Asks every source whether it still answers, and writes evidence/_links.json for gate 7.
//   node tools/links.mjs            checks the sources not checked in the last 20 days
//   node tools/links.mjs --all      checks them all again
// ok       the page came back
// archive  the page did not come back, or the site refuses programs, and the Internet Archive has a copy at this address
// gone     the site says the page no longer exists, and there is no copy
// A source with none of the three stays a fault in gate 7. A site that refuses is not asked another way.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, load } from './lib.mjs';
import { cached } from './read.mjs';

const AT = join(ROOT, 'evidence', '_links.json'),
  AGENT = 'Mozilla/5.0 (compatible; source-checker/1.0)',
  DAY = 864e5;
const today = new Date().toISOString().slice(0, 10),
  S = load().SOURCES,
  old = existsSync(AT) ? JSON.parse(readFileSync(AT, 'utf8')) : {},
  log = {};
const fresh = d => d && Date.now() - Date.parse(d) < 20 * DAY,
  wait = ms => new Promise(done => setTimeout(done, ms));

async function ask(url, ms = 25000) {
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': AGENT }, signal: AbortSignal.timeout(ms) });
      if (r.status !== 429 || i) return r;
      await r.body?.cancel();
    } catch {
      /* try once more */
    }
    await wait(2000);
  }
  return null;
}
let line = Promise.resolve(); // The archive is asked one address at a time.
const copy = url =>
  (line = line.then(async () => {
    const r = await ask('https://archive.org/wayback/available?url=' + encodeURIComponent(url));
    await wait(300);
    if (!r?.ok) return null;
    const c = (await r.json().catch(() => null))?.archived_snapshots?.closest;
    return c?.available ? c.url.replace(/^http:/, 'https:') : null;
  }));

const todo = [];
for (const [k, [, url]] of Object.entries(S)) {
  const was = old[k];
  if (!process.argv.includes('--all') && was?.url === url && fresh(was.checked) && (was.ok || was.archive || was.gone))
    log[k] = was;
  else todo.push([k, url]);
}
let n = 0;
const next = todo.values();
const save = () =>
  writeFileSync(
    AT,
    JSON.stringify(
      Object.fromEntries(
        Object.keys(S)
          .filter(k => log[k])
          .map(k => [k, log[k]])
      ),
      null,
      1
    ) + '\n'
  );
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (const [k, url] of next) {
      const l = (log[k] = { url, checked: today });
      if (cached(url)?.date === today) l.ok = true;
      else {
        const r = await ask(url);
        await r?.body?.cancel();
        l.status = r?.status ?? 0;
        if (r?.ok) l.ok = true;
        else {
          const c = await copy(url);
          if (c) l.archive = c;
          else if ([404, 410].includes(l.status)) l.gone = true;
        }
      }
      if (++n % 25 === 0) {
        save();
        console.log(`${n} of ${todo.length} sources asked`);
      }
    }
  })
);
save();
const all = Object.values(log),
  left = Object.entries(log).filter(([, l]) => !l.ok && !l.archive && !l.gone);
console.log(
  `${all.filter(l => l.ok).length} answered, ${all.filter(l => l.archive).length} have a copy, ${all.filter(l => l.gone).length} are gone, ${left.length} left${left.length ? ': ' + left.map(([k, l]) => `${k} (${l.status || 'no answer'})`).join(', ') : ''}.`
);
