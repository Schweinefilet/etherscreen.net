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
  'identity glance effects indications works disagree organs numbers dose adverse precautions interactions populations toxicity pris monitoring reasoning alternatives practice chemistry history related sources'.split(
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
        const visibleLevel = () => page.$$eval('[data-level]', figures =>
          figures.filter(el => el.getClientRects().length).map(el => el.dataset.level)
        );
        assert.deepEqual(await visibleLevel(), ['student']);
        const warnings = () => page.$$eval('#study-risks, #study-watch, #study-allergy, #dose, #study-perfusion',
          els => els.filter(el => el.getClientRects().length).map(el => el.innerText));
        const initial = await warnings();
        assert.equal(initial.length, 5);
        await page.focus('.levels select');
        for (const [key, level] of [['ArrowDown', 'advanced'], ['Home', 'intro'], ['ArrowDown', 'student']]) {
          await page.keyboard.press(key);
          assert.deepEqual(await visibleLevel(), [level]);
          assert.equal(await page.evaluate(() => document.activeElement.value), level);
          assert.deepEqual(await warnings(), initial);
          assert.deepEqual(await page.evaluate(lookAtLayout), []);
          assert.ok(await page.$$eval('[data-level]:not([hidden]) li', steps =>
            steps.length >= 3 && steps.every(step => step.scrollWidth <= step.clientWidth &&
              step.getBoundingClientRect().right <= innerWidth && !!step.querySelector('.fn a'))));
        }
        const section = selector => page.$eval(selector, el => el.innerText);
        assert.match(await section('#study-pain'), /None/);
        assert.match(await section('#study-analgesia'), /Absent.*surgical analgesia/);
        assert.match(await section('#study-respiration'), /stop/);
        assert.match(await section('#study-risks'), /Hypotension, apnea/);
        assert.match(await section('#organs'), /Apnea over 60 seconds in 12%/);
        assert.match(await section('#study-resistance'), /23% below baseline/);
        assert.match(await section('#study-acute'), /Unknown/);
        assert.doesNotMatch(await section('#works'), /dexmedetomidine/);
        assert.match(await section('#alternatives'), /dexmedetomidine/);
        assert.doesNotMatch(await section('#study-acute'), /None|Absent/);
        assert.match(await section('#study-reversal'), /No specific antagonist/);
        assert.match(await section('#sources'), /Sources checked \d{4}-\d\d-\d\d/);
        assert.ok(await page.$('#precautions a[href="/myths/egg-allergy-propofol/"]'));
        assert.ok(await page.$('#pris a[href="/cases/propofol-infusion/"]'));
        assert.deepEqual(await page.$$eval('#dose h4', list => list.map(e => e.textContent)),
          doses.filter(r => r.heading).map(r => r.heading));
        assert.deepEqual(await page.$$eval('#dose p:not(.mute):not(.key)', list => list.map(e => e.firstChild.textContent)),
          doses.map(r => r.text));
        const safety = STUDY.propofol.filter(c =>
          ['adverse', 'precautions', 'populations', 'toxicity', 'pris', 'monitoring', 'disagree'].includes(c.section));
        const checks = await page.evaluate(claims => claims.every(c => {
          const el = document.getElementById('study-' + c.id);
          const ref = el?.querySelector('.fn a');
          return el?.closest('section')?.id === c.section && !!el.closest('details') === !!c.expand &&
            (c.expand || !!el.getClientRects().length) && ref &&
            document.querySelector(ref.hash).closest('li').querySelector('a[href^="http"]').getAttribute('href') === c.url;
        }), safety.map(c => ({ ...c, url: SOURCES[c.source][1] })));
        assert.ok(checks, 'each safety claim has its intended visibility and citation');
        await enter('#adverse summary');
        await page.waitForSelector('#study-pressure-detail', { visible: true });
        await enter('#reasoning summary');
        assert.ok(await page.$eval('#study-pulse', el => el.closest("details").open));
        await page.goto(url + '#study-advanced1');
        await page.waitForSelector('#study-advanced1', { visible: true });
        assert.deepEqual(await visibleLevel(), ['advanced']);
        assert.match(await page.$eval('#dose', el => el.innerText), /No anesthesiologist has reviewed this dose/);
        assert.match(await page.$eval('#sources', el => el.innerText), /No clinician review/);
        assert.ok(
          await page.$$eval('.fn a', links => links.every(a => document.querySelector(a.hash).querySelector('a.back')))
        );
        if (width < 821) {
          await enter('.contents summary');
          await page.keyboard.press('Tab');
          assert.equal(await page.evaluate(() => document.activeElement.hash), '#identity');
          assert.deepEqual(await page.evaluate(lookAtLayout), []);
          await enter('.contents a[href="#practice"]');
          await page.waitForFunction(() => location.hash === '#practice' && !document.querySelector('.contents').open);
        } else {
          assert.equal(await page.$eval('.contents', e => getComputedStyle(e).position), 'sticky');
          await enter('.contents a[href="#practice"]');
        }
        await enter('#practice summary');
      }
      const mark = study ? '#practice .fn a' : '.fn a';
      const [target, source] = await page.$eval(mark, a => ['#' + a.id, a.hash]);
      await enter(mark);
      await page.waitForFunction(hash => location.hash === hash, {}, source);
      if (study) await page.$eval('#practice details', e => (e.open = false));
      await enter(source + ' .back[href="' + target + '"]');
      await page.waitForFunction(
        hash => location.hash === hash && document.querySelector(hash).getClientRects().length,
        {},
        target
      );
      if (study) {
        await page.goto(url + '#study-recall');
        await page.reload();
        await page.waitForSelector('#study-recall', { visible: true });
      }
    }
    console.log(id + ' passed at 320, 768 and 1280 pixels');
  }
  // Follow multiple uses of the same source without relying on click handlers.
  await page.setViewport({ width: 320, height: 680 });
  for (const enabled of [false, true]) {
    await page.setJavaScriptEnabled(enabled);
    await page.goto(base + 'propofol/');
    assert.deepEqual(await page.evaluate(lookAtLayout), []);
    assert.ok(await page.$eval('.molecule a[href="#study-structure"]', a =>
      document.querySelector(a.hash).textContent.includes('2,6-diisopropylphenol')
    ));
    const refs = await page.$$eval('.fn a', links => links.map(a => {
      const target = document.querySelector(a.hash);
      return [a.id, a.hash, target.querySelector('.back').hash, target.closest('li').id];
    }));
    assert.equal(new Set(refs.map(r => r[1])).size, refs.length);
    for (const [id, , back] of refs) assert.equal(back, '#' + id);
    const seen = new Set();
    let repeats = 0;
    for (const selector of ['.one', '#chemistry', '#study-single-bolus', '#study-long-fall', '#history .story']) {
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
