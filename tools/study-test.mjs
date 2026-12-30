// Run after node build.mjs. Uses the same Chrome and test dependencies as the browser gates.
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { safetyProblems } from './study-safety.mjs';
import { ROOT, load, ledger } from './lib.mjs';
import { launch, serve, lookAtLayout } from './browser.mjs';

const { SOURCES, STUDY } = load();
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
  'indications dose precautions adverse pris toxicity interactions populations monitoring pharmacology works effects organs numbers chemistry history disagree related sources'.split(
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
  for (const id of ['propofol', 'tsusensan']) {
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
        assert.deepEqual(await page.$$eval('.reading > [id]', list => list.map(e => e.id)), expected);
        assert.deepEqual(await page.$$eval('.contents li > a', list => list.map(e => e.hash.slice(1))), expected);
        // An article, with nothing to choose, answer or unfold in the text
        assert.equal(await page.$('.reading :is(select, input)'), null);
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
          return !(el && (c.section === 'lead' ? el.closest('#glance') : el.closest('section')?.id === c.section) &&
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
        if (width < 821) {
          await enter('.contents summary');
          await page.keyboard.press('Tab');
          assert.equal(await page.evaluate(() => document.activeElement.hash), '#indications');
          assert.deepEqual(await page.evaluate(lookAtLayout), []);
        } else assert.ok(await page.$eval('.contents', e => e.open));
        await enter('.contents a[href="#numbers"]');
        await page.waitForFunction(open => location.hash === '#numbers' &&
          document.querySelector('.contents').open === open, {}, width >= 821);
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
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  web.close();
}
