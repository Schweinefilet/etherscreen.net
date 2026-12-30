// Which drug pages have the depth of /drugs/propofol/. A drug passes when it has its sentences in STUDY, a study ledger behind each of them,
// and every box that propofol has. A box may be empty only when evidence/_study-searches.json says what was opened and why nothing was written.
//   node tools/gold.mjs             lists all drugs and exits 0 only when all pass
//   node tools/gold.mjs --selftest  plants one fault at a time and shows that each is caught
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, load, ledger, cites, joinRows } from './lib.mjs';
import { missing } from './numbers.mjs';
import { cached, CACHE } from './read.mjs';

// The boxes of propofol that hold sentences or figures. The hazard box has its own title on each page.
export const BOXES = ['glance', 'dose', 'works', 'effects', 'indications', 'disagree', 'numbers', 'organs', 'adverse', 'hazard',
  'precautions', 'populations', 'monitoring', 'interactions', 'toxicity', 'chemistry'];
// One box answers several questions. Each needs a sentence or its own logged search.
export const TOPICS = {
  'populations.age': /\b(age|aged|older|elderly|geriatric|child|children|pediatric|infants?|newborns?|neonates?|adults?)\b/i,
  'populations.pregnancy': /\b(pregnan\w*|labor|placenta\w*|fetus|fetal|obstetric\w*|cesarean|breast\w*|milk|birth)\b/i,
  'populations.liver': /\b(liver|hepatic|cirrhosis)\b/i,
  'populations.kidney': /\b(kidneys?|renal)\b/i
};
const read = f => (existsSync(join(ROOT, f)) ? JSON.parse(readFileSync(join(ROOT, f), 'utf8')) : {});

// What a drug still lacks. "draft" is an entry that is not written yet.
export function judge(id, d = load(), draft = {}) {
  const bad = [], x = d.DRUGS.find(y => y.id === id), claims = d.STUDY?.[id];
  if (!claims?.length) return ['no entry in STUDY'];
  const rows = draft.study ?? ledger(ROOT, 'study', id);
  if (!rows?.length) return ['no study ledger'];
  const own = ledger(ROOT, 'drug', id) ?? [],
    searches = draft.searches ?? read('evidence/_study-searches.json')[id] ?? {},
    dose = draft.dose ?? own.filter(r => r.part === 'dose'),
    n = d.NUMBERS.drugs.find(y => y.id === id);
  for (const c of claims) {
    const r = rows.find(r => (r.part ?? r.id) === c.id);
    if (!r || r.text !== c.text || !cites(r).length || cites(r).some(e => !e.quote?.trim() || !e.checked)) bad.push(`no evidence for ${c.id}`);
  }
  const moved = new Set([...own.map(r => r.section), ...(draft.moves ?? []).map(m => m.to)]),
    has = k => claims.some(c => c.section === k),
    figures = group => Object.values(n?.[group] ?? {}).some(v => !missing(v)) || (draft.fields ?? []).some(v => v.group === group && !missing(v));
  const full = {
    dose: dose.length > 0 && dose.every((r, i) => (i > 0 && !r.para) || (r.heading && r.note)),
    disagree: has('disagree') || !!x.disagree,
    numbers: figures('fields'),
    organs: figures('organs') || has('organs'),
    hazard: has('hazard') || has('pris'),
    indications: has('indications') || moved.has('indications'),
    chemistry: has('chemistry') || moved.has('chemistry')
  };
  const logged = k => {
    const s = searches[k];
    if (!s) return false;
    if (!/^\d{4}-\d\d-\d\d$/.test(s.on ?? '') || !(s.why?.length >= 30) || !s.opened?.length) return false;
    // The pages it names were really opened, where this machine keeps the text of the sources
    return s.opened.every(o => {
      const url = d.SOURCES[o]?.[1] ?? (/^https?:/.test(o) ? o : null);
      return url && (!existsSync(CACHE) || !!cached(url));
    });
  };
  for (const k of BOXES) if (!(full[k] ?? has(k)) && !logged(k)) bad.push(`${k}: empty, and no search is logged`);
  const about = joinRows(claims.filter(c => c.section === 'populations').map(c => ({ text: c.text })));
  for (const [k, words] of Object.entries(TOPICS)) if (!words.test(about) && !logged(k) && !logged('populations')) bad.push(`${k}: not answered, and no search is logged`);
  if (claims.filter(c => c.section === 'glance').length < 3) bad.push('glance: say what it is for, how it wears off and its main risks');
  if (claims.some(c => c.section === 'hazard') && !d.STUDY_NOTES?.[id]?.hazard) bad.push('hazard: no title');
  const uses = {};
  for (const c of claims) uses[c.source] = (uses[c.source] ?? 0) + 1;
  for (const [k, times] of Object.entries(uses)) if (times >= 5 && !d.STUDY_LOCATORS?.[id]?.[k]) bad.push(`no locator for ${k}, cited ${times} times`);
  return bad;
}

if (process.argv[1]?.endsWith('/gold.mjs')) {
  const d = load();
  if (process.argv.includes('--selftest')) {
    const id = 'propofol', S = d.STUDY[id], rows = ledger(ROOT, 'study', id), at = STUDY => ({ ...d, STUDY: { ...d.STUDY, [id]: STUDY } });
    const faults = [
      ['nothing planted', () => judge(id), /^$/],
      ['no entry', () => judge(id, at(undefined)), /no entry in STUDY/],
      ['no ledger', () => judge(id, d, { study: [] }), /no study ledger/],
      ...BOXES.filter(k => !['works', 'numbers', 'organs', 'disagree', 'dose', 'hazard', 'adverse', 'indications', 'chemistry'].includes(k)).map(k => [
        `the box ${k} emptied`, () => judge(id, at(S.filter(c => c.section !== k)), { searches: {} }), new RegExp(`${k}: empty`)]),
      ['the hazard box emptied', () => judge(id, at(S.filter(c => c.section !== 'pris')), { searches: {} }), /hazard: empty/],
      ['a dose without headings', () => judge(id, d, { dose: [{ text: 'A dose.' }] }), /dose: empty/],
      ['no figures', () => judge(id, { ...d, NUMBERS: { ...d.NUMBERS, drugs: [] } }), /numbers: empty/],
      ['nothing on pregnancy', () => judge(id, at(S.filter(c => !['pregnant', 'newborn'].includes(c.id)))), /populations\.pregnancy/],
      ['a sentence without a quote', () => judge(id, d, { study: rows.map((r, i) => (i ? r : { ...r, quote: '' })) }), /no evidence for/],
      ['a search that opened nothing', () => judge(id, at(S.filter(c => c.section !== 'toxicity')), { searches: { toxicity: { on: '2026-12-30', opened: [], why: 'Nothing was found on this in the label.' } } }), /toxicity: empty/],
      ['a search in a page never opened', () => judge(id, at(S.filter(c => c.section !== 'toxicity')), { searches: { toxicity: { on: '2026-12-30', opened: ['https://example.org/never'], why: 'Nothing was found on this in the label.' } } }), /toxicity: empty/]
    ];
    let missed = 0;
    for (const [what, run, want] of faults) {
      const got = run().join('\n'), ok = want.test(got);
      if (!ok) missed++;
      console.log(`${ok ? 'caught' : 'MISSED'}  ${what}: ${got.split('\n')[0] || 'passes'}`);
    }
    process.exit(missed ? 1 : 0);
  }
  let good = 0;
  for (const x of [...d.DRUGS].sort((a, b) => a.name.localeCompare(b.name))) {
    const bad = judge(x.id, d);
    if (!bad.length) good++;
    console.log(`${bad.length ? 'FAIL' : 'PASS'}  ${x.id.padEnd(20)} ${bad.length ? bad.slice(0, 4).join('. ') + (bad.length > 4 ? ` and ${bad.length - 4} more` : '') : `${d.STUDY[x.id].length} sentences`}`);
  }
  console.log(`${good}/${d.DRUGS.length}`);
  process.exit(good === d.DRUGS.length ? 0 : 1);
}
