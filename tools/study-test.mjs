// Run after node build.mjs. Uses the same Chrome and test dependencies as the browser gates.
// Tests propofol in detail, then every drug that has an entry in STUDY. ONLY=ketamine,etomidate limits the second part while a batch is written.
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { safetyProblems } from './study-safety.mjs';
import { ROOT, load, ledger } from './lib.mjs';
import { sections } from './pages/drug.mjs';
import { launch, serve, lookAtLayout } from './browser.mjs';

const { SOURCES, STUDY, STUDY_NOTES, NUMBERS, DRUGS } = load();
const notes = ledger(ROOT, 'study', 'propofol');
const doses = ledger(ROOT, 'drug', 'propofol').filter(r => r.part === 'dose');
assert.deepEqual(safetyProblems(notes, doses, SOURCES), []);
for (const remove of [
  row => delete row.checked,
  row => delete row.source,
  row => delete row.quote,
  row => delete row.also[0].checked,
  row => delete row.heading,
  row => delete row.note,
  row => { row.source = 'oaPropofol'; }
]) {
  const copy = structuredClone(doses);
  remove(copy[0]);
  assert.ok(safetyProblems(notes, copy, SOURCES).length);
}
assert.ok(safetyProblems([{ ...notes[0], checked: undefined }], doses, SOURCES).length);
const originalAmounts = [
  '2 to 2.5 mg/kg', '1 to 1.5 mg/kg', '2.5 to 3.5 mg/kg',
  '100 to 200 mcg/kg per minute', '50 to 100 mcg/kg per minute', '125 to 300 mcg/kg per minute',
  '25 to 75 mcg/kg per minute', '80% of the usual dose', '5 to 50 mcg/kg per minute'
];
originalAmounts.forEach((amount, i) => assert.ok(doses[i].text.includes(amount)));
assert.match(doses[8].text, /no more than 4 mg\/kg per hour unless the benefit outweighs the risk/);
assert.equal(doses.length, 10);

const browser = await launch();
const web = await serve(join(ROOT, 'dist'));
const base = `http://127.0.0.1:${web.port}/drugs/`;
const expected =
  'glance dose works effects indications disagree numbers organs adverse pris precautions populations monitoring interactions toxicity chemistry history related sources'.split(
    ' '
  );
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const enter = async selector => {
    await page.focus(selector);
    await page.keyboard.press('Enter');
  };
  // A drug without study data shows the shorter layout. Once every drug has it, propofol is left.
  const short = DRUGS.find(x => !STUDY[x.id] && !x.dose)?.id;
  for (const id of ['propofol', ...(short ? [short] : [])]) {
    const study = id === 'propofol';
    const url = base + id + '/';
    for (const width of [320, 768, 1280]) {
      await page.setViewport({ width, height: 760 });
      await page.goto(url);
      await page.reload();
      assert.deepEqual(await page.evaluate(lookAtLayout), []);
      assert.equal(await page.$eval('link[rel=canonical]', a => new URL(a.href).pathname), '/drugs/' + id + '/');
      assert.ok(await page.$('#history'));
      assert.equal(!!(await page.$('#dose')), study);
      assert.deepEqual(
        await page.evaluate(() => {
          const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
          return ids.filter((id, i) => ids.indexOf(id) !== i);
        }),
        []
      );
      if (study) {
        assert.deepEqual(await page.$$eval('.drug section[id]', list => list.map(e => e.id)), expected);
        // The same template as the other drugs
        assert.ok(await page.$('.drug > .lead .syr h1'));
        assert.ok(await page.$$eval('.drug section[id]', list => list.every(e => e.matches('.box') && e.querySelector('h2'))));
        // Nothing to choose, answer or unfold in the text
        assert.equal(await page.$('.drug :is(select, input)'), null);
        assert.doesNotMatch(await page.$eval('main', el => el.textContent), /high yield|medical student|pearls|recall the/i);
        assert.ok(await page.$$eval('#glance, #dose, #study-watch, #study-allergy, #study-perfusion', els =>
          els.length === 5 && els.every(el => el.getClientRects().length)));
        const section = selector => page.$eval(selector, el => el.innerText);
        assert.match(await section('#study-pain'), /does not relieve pain/);
        assert.match(await section('#study-analgesia'), /no reliable pain-relieving effect.*surgical analgesia/);
        assert.match(await section('#study-respiration'), /stop/);
        assert.match(await section('#study-risks'), /low blood pressure, stopped breathing/);
        assert.match(await section('#organs'), /Apnea over 60 seconds in 12%/);
        assert.match(await section('#study-resistance'), /23% below baseline/);
        assert.match(await section('#study-acute'), /Unknown/);
        assert.doesNotMatch(await section('#works'), /dexmedetomidine/);
        assert.match(await section('#indications'), /dexmedetomidine/);
        assert.match(await section('#study-reversal'), /no specific antagonist/);
        assert.match(await section('#sources'), /Sources last checked \w+ \d+, \d{4}/);
        assert.ok(await page.$('#precautions a[href="/myths/egg-allergy-propofol/"]'));
        assert.ok(await page.$('#pris a[href="/cases/propofol-infusion/"]'));
        assert.deepEqual(await page.$$eval('#dose h3', list => list.map(e => e.textContent)),
          doses.filter(r => r.heading).map(r => r.heading));
        const dosing = await page.$eval('#dose', el => el.textContent);
        for (const row of doses) for (const part of [row.text, row.note ?? '']) assert.ok(dosing.includes(part), part);
        // Every sentence stands open in its section, and the next number after it leads to its source
        const checks = await page.evaluate(claims => claims.filter(c => {
          const el = document.getElementById('study-' + c.id);
          const marks = [...(el?.closest('p, tr')?.querySelectorAll('.fn a') ?? [])];
          const ref = marks.find(a => el.contains(a) || el.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING);
          return !(el && el.closest('section')?.id === c.section &&
            !el.closest('details') && el.getClientRects().length && ref &&
            document.querySelector(ref.hash).closest('li').querySelector('a[href^="http"]').getAttribute('href') === c.url);
        }).map(c => c.id), STUDY.propofol.map(c => ({ ...c, url: SOURCES[c.source][1] })));
        assert.deepEqual(checks, []);
        // The numbers count up in the order of the text
        const order = await page.$$eval('.fn a', l => [...new Set(l.map(a => +a.textContent))]);
        assert.deepEqual(order, order.map((_, i) => i + 1));
        assert.match(await page.$eval('#dose', el => el.innerText), /No anesthesiologist has reviewed this dose/);
        assert.match(await page.$eval('#sources', el => el.innerText), /No clinician review/);
        assert.ok(
          await page.$$eval('.fn a', links => links.every(a => document.querySelector(a.hash).querySelector('a.back')))
        );
      }
      const mark = study ? '#works .fn a' : '.fn a';
      const [target, source] = await page.$eval(mark, a => ['#' + a.id, a.hash]);
      await enter(mark);
      await page.waitForFunction(hash => location.hash === hash, {}, source);
      await enter(source + ' .back[href="' + target + '"]');
      await page.waitForFunction(
        hash => location.hash === hash && document.querySelector(hash).getClientRects().length,
        {},
        target
      );
    }
    console.log(id + ' passed at 320, 768 and 1280 pixels');
  }
  // Follow multiple uses of the same source without relying on click handlers.
  await page.setViewport({ width: 320, height: 680 });
  for (const enabled of [false, true]) {
    await page.setJavaScriptEnabled(enabled);
    await page.goto(base + 'propofol/');
    assert.deepEqual(await page.evaluate(lookAtLayout), []);
    assert.match(await page.$eval('#study-structure', e => e.textContent), /2,6-diisopropylphenol/);
    const refs = await page.$$eval('.fn a', links => links.map(a => {
      const target = document.querySelector(a.hash);
      return [a.id, a.hash, target.querySelector('.back').hash, target.closest('li').id];
    }));
    assert.equal(new Set(refs.map(r => r[1])).size, refs.length);
    for (const [id, , back] of refs) assert.equal(back, '#' + id);
    const seen = new Set();
    let repeats = 0;
    for (const selector of ['.one', '#chemistry', '#disagree', '#numbers', '#history .story']) {
      const ids = await page.$$eval(selector + ' .fn a', links => links.map(a => a.id));
      assert.ok(ids.length, selector);
      for (const id of ids) {
        const [, hash, back, note] = refs.find(r => r[0] === id);
        if (seen.has(note)) repeats++;
        seen.add(note);
        await enter(back);
        await page.waitForSelector(hash + ':target .back', { visible: true, timeout: 3000 });
        assert.ok(await page.$eval(hash, e => {
          const rect = e.getBoundingClientRect();
          return rect.top >= 0 && rect.bottom <= innerHeight &&
            e.closest('li').querySelector('a[href^="http"]').getBoundingClientRect().top < innerHeight &&
            document.documentElement.scrollWidth <= innerWidth;
        }), hash);
        await enter(hash + ' .back');
        await page.waitForSelector(back + ':target', { visible: true, timeout: 3000 });
        assert.ok(await page.$eval(back, a => {
          const rect = a.getBoundingClientRect();
          return rect.top >= 0 && rect.bottom <= innerHeight;
        }), back);
      }
    }
    assert.ok(repeats >= 2);
    console.log('Repeated source returns passed at 320 with scripts ' + (enabled ? 'on' : 'off'));
  }
  // Every drug with a longer page
  await page.setJavaScriptEnabled(true);
  const only = process.env.ONLY?.split(',');
  const all = Object.keys(STUDY).filter(id => !only || only.includes(id));
  for (const id of all) {
    const rows = ledger(ROOT, 'study', id), own = ledger(ROOT, 'drug', id), dosed = own.filter(r => r.part === 'dose');
    const drug = DRUGS.find(x => x.id === id), n = NUMBERS.drugs.find(x => x.id === id);
    assert.deepEqual(safetyProblems(rows, dosed, SOURCES), [], id);
    if (dosed.length) assert.ok(safetyProblems(rows, dosed.map((r, i) => (i ? r : { ...r, note: '' })), SOURCES).length, id);
    for (const width of [320, 1280]) {
      await page.setViewport({ width, height: 760 });
      await page.goto(base + id + '/');
      assert.deepEqual(await page.evaluate(lookAtLayout), [], id + ' at ' + width);
      const boxes = await page.$$eval('.drug section[id]', list => list.map(e => [e.id, e.querySelector('h2')?.textContent]));
      const order = Object.keys(sections), ids = boxes.map(b => b[0]);
      // The same boxes in the same order under the same names. Only the hazard box is named after the drug's own hazard.
      assert.deepEqual(ids, order.filter(k => ids.includes(k)), id);
      for (const [k, title] of boxes) assert.equal(title, (k === 'hazard' && STUDY_NOTES[id].hazard) || sections[k], id);
      for (const c of STUDY[id]) assert.ok(ids.includes(c.section), id + ' ' + c.section);
      assert.equal(ids.includes('dose'), !!drug.dose, id);
      assert.equal(ids.includes('numbers'), !!n || STUDY[id].some(c => c.section === 'numbers'), id);
      assert.equal(await page.$('.drug :is(select, input)'), null, id);
      const main = await page.$eval('main', el => el.textContent);
      const stray = main.match(/high yield|medical student|\bpearls\b|recall the/i) ?? main.match(/undefined|\bNaN\b|\[object/);
      assert.equal(stray?.[0], undefined, id);
      const doses = await page.$eval('#dose', el => [el.textContent, [...el.querySelectorAll('h3')].map(h => h.textContent)]).catch(() => null);
      if (doses) {
        assert.match(doses[0], /No anesthesiologist has reviewed this dose/, id);
        assert.deepEqual(doses[1], dosed.filter(r => r.heading).map(r => r.heading), id);
        for (const r of dosed) for (const part of [r.text, r.note ?? '']) assert.ok(doses[0].includes(part.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1')), id + ' ' + part);
      }
      assert.match(await page.$eval('#sources', el => el.innerText), /Sources last checked \w+ \d+, \d{4}. No clinician review/, id);
      // Every sentence stands open in its own box, and the next number after it leads to its source
      const lost = await page.evaluate(claims => claims.filter(c => {
        const el = document.getElementById('study-' + c.id);
        const marks = [...(el?.closest('p, tr')?.querySelectorAll('.fn a') ?? [])];
        const ref = marks.find(a => el.contains(a) || el.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING);
        return !(el && el.textContent.includes(c.text) && el.closest('section')?.id === c.section && !el.closest('details') && el.getClientRects().length &&
          ref && document.querySelector(ref.hash).closest('li').querySelector('a[href^="http"]').getAttribute('href') === c.url &&
          (!c.link || el.closest('section').querySelector(`a[href="${c.link}"]`)));
      }).map(c => c.id), STUDY[id].map(({ id, text, section, source, related }) => ({ id, text, section, url: SOURCES[source][1], link: related && related.startsWith('case-') ? '/cases/' + related.slice(5) + '/' : null })));
      assert.deepEqual(lost, [], id);
      for (const claim of STUDY[id].filter(c => c.source === 'samhsaHelp')) {
        const link = await page.$eval('#study-' + claim.id + ' a', a => [a.textContent, a.href]);
        assert.deepEqual(link, ['SAMHSA’s National Helpline', SOURCES[claim.source][1]], id);
      }
      const [counted, twice, back] = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map(e => e.id), links = [...document.querySelectorAll('.fn a')];
        return [[...new Set(links.map(a => +a.textContent))], ids.filter((id, i) => ids.indexOf(id) !== i),
          links.every(a => document.querySelector(a.hash)?.querySelector('a.back')?.hash === '#' + a.id)];
      });
      assert.deepEqual(counted, counted.map((_, i) => i + 1), id);
      assert.deepEqual(twice, [], id);
      assert.ok(back, id);
      const curve = await page.$$eval('.decline', l => l.map(e => e.textContent).join(' '));
      if (curve) assert.ok(curve.includes(drug.name.toLowerCase()) && /no scale/.test(curve), id);
      assert.equal(!!curve, ['early-fall', 'long-fall'].every(k => STUDY[id].some(c => c.id === k)), id);
    }
  }
  console.log(all.length + ' of ' + DRUGS.length + ' drugs passed at 320 and 1280 pixels');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  web.close();
}
