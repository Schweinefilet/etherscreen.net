// Run after the build, with the browser dependencies used by study-test.mjs.
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { ROOT } from './lib.mjs';
import { launch, serve, lookAtLayout } from './browser.mjs';
import { mode, order } from './pages/numbers.mjs';
import { figure, plain } from './pages/figures.mjs';
import { missing } from './numbers.mjs';

for (const value of [null, undefined, '', 'not found', 'does not apply']) assert.ok(missing({ value }));
assert.equal(missing({ value: 0 }), false);
for (const unit of ['seconds', 'minutes', 'hours', 'days']) {
  assert.equal(figure({ value: '1 to 3', unit }), '1 to 3 ' + unit);
  assert.equal(figure({ value: '3 ' + unit, unit }), '3 ' + unit);
}
assert.equal(plain('23 to 50 mL/min/kg'), '23 to 50 mL/kg/min');
const clearance = { value: '1', unit: 'mL/kg/min', compare: { comparable: 'yes', unit: 'mL/kg/min', n: 1 } };
assert.equal(mode('clearance', clearance), 'yes');
for (const unit of [undefined, '', 'L/h', 'mL/min']) {
  assert.equal(mode('clearance', { ...clearance, compare: { ...clearance.compare, unit } }), 'no');
}
assert.equal(mode('clearance', undefined), 'no');
assert.equal(mode('half_life', clearance), 'no');
assert.equal(mode('volume_of_distribution', { value: '1', unit: 'L/kg, Vz',
  compare: { comparable: 'yes', unit: 'L/kg', n: 1 } }), 'no');
const drug = (name, n) => ({ name, fields: { half_life: { ...clearance, compare: { ...clearance.compare, n } } } });
assert.ok(order('half_life')(drug('A', 50), drug('B', 1)) < 0);

const browser = await launch();
const web = await serve(join(ROOT, 'dist'));
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const visit = path => page.goto('http://127.0.0.1:' + web.port + path);
  const check = async text => {
    assert.deepEqual(await page.evaluate(lookAtLayout), []);
    for (const part of ['Single IV bolus onset', '40 seconds from the start of injection',
      'Single IV bolus clinical duration', '4 to 6 minutes', 'Blood-brain equilibration half-time',
      '1 to 3 minutes', 'Redistribution', 'Awakening after infusion', '10 to 15 minutes after a long infusion',
      'minimum effective concentration', 'Terminal elimination half-life', '1 to 3 days after a 10-day infusion',
      'Context-sensitive half-time', 'plasma concentration to fall by 50%', '23 to 50 mL/kg/min',
      '60 L/kg at steady state after a 10-day infusion', '1.2 to 1.7%']) assert.ok(text.includes(part), part);
    assert.doesNotMatch(text, /48 hours|98\.5%|undefined|NaN/);
  };
  for (const width of [320, 768, 1280]) {
    await page.setViewport({ width, height: 800 });
    await visit('/drugs/propofol/');
    await check(await page.$eval('#numbers', el => el.textContent));
    assert.equal(await page.$$eval('.decline tbody tr', rows => rows.length), 2);
    await page.focus('.decline input');
    for (const expected of [['bolus'], ['infusion'], ['bolus', 'infusion']]) {
      await page.keyboard.press('ArrowRight');
      assert.deepEqual(await page.$$eval('.decline path[class]', paths =>
        paths.filter(p => p.getClientRects().length).map(p => p.getAttribute('class'))), expected);
    }
    await visit('/numbers/half-life/');
    await check(await page.$eval('.drug-figures a[href="/drugs/propofol/#numbers"]', a => a.closest('tr').textContent));
    await visit('/compare/?a=drug-propofol&b=drug-etomidate');
    await page.waitForSelector('#co tbody');
    await check(await page.$eval('#co', el => el.textContent));
    assert.equal(await page.$$eval('#co tbody tr', rows => rows.filter(r =>
      /half-life|half-time|bolus|awakening/i.test(r.cells[0].textContent) && !r.querySelector('.no')).length), 0);
    console.log('Drug, Numbers and Compare passed at ' + width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  web.close();
}
