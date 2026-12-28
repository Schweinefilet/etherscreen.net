// Run after node build.mjs. Uses the same Chrome and test dependencies as the browser gates.
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { ROOT } from './lib.mjs';
import { launch, serve, lookAtLayout } from './browser.mjs';

const browser = await launch();
const web = await serve(join(ROOT, 'dist'));
const base = `http://127.0.0.1:${web.port}/drugs/`;
const expected =
  'identity glance effects indications works organs numbers dose adverse precautions interactions populations toxicity monitoring reasoning alternatives practice chemistry history related sources'.split(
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
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  web.close();
}
