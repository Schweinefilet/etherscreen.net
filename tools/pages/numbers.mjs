// The tables of drug numbers, one page for each way to sort them, and the same figures for the Compare page.
import { list, missing, columns, timing, dose } from '../numbers.mjs';
import { page, table, html, esc } from './html.mjs';
import { plain, tidy, said, label, figureRows } from './figures.mjs';

// Keep the old /numbers/half-life/ address as an alphabetical timing index.
const measures = Object.keys(columns).filter(k => k !== 'half_life');
const fields = ['half_life', ...measures];

// "yes", "within class" or "no": whether a figure may be set beside those of other drugs
const units = { clearance: 'mL/kg/min', volume_of_distribution: 'L/kg', protein_binding: 'percent bound' };
export function mode(k, v) {
  const c = v?.compare;
  if (missing(v) || !v.unit?.trim() || !units[k] || !Number.isFinite(c?.n) || c.unit !== units[k]) return 'no';
  if (k === 'volume_of_distribution' && !/steady[ -]state|Vss/i.test(v.unit)) return 'no';
  if (k === 'protein_binding' && /free fraction|erythrocytes|unbound/i.test(v.value + ' ' + v.unit)) return 'no';
  return c.comparable === 'yes' || c.comparable === 'within class' ? c.comparable : 'no';
}

function times(T, drug) {
  return Object.keys(timing).flatMap(k => {
    const v = drug.fields[k];
    if (!v || v.value === 'does not apply') return [];
    if (missing(v)) return [[label(k), 'Not found', { mode: 'no', endpoint: k }]];
    const lines = figureRows(drug, k, v, T).map(r =>
      [r.route, r.value, r.other?.text].filter(Boolean).join(' '));
    return [[label(k), lines.join('\n'), { mode: 'no', endpoint: k }]];
  });
}

/* What one cell says, a line for each part */
const notes = v =>
  list(v.note)
    .map(a => (typeof a === 'string' ? a : (a.text ?? a.note ?? a.value)))
    .filter(t => t && !dose(t))
    .join(' ');
const conflict = (T, a) =>
  html(
    'Sources disagree. ',
    a.value != null && said(T, '', a) + '. ',
    notes(a) ? tidy(notes(a)) : dose(a.quote) ? 'See the source.' : a.quote
  );
function summary(T, key, v) {
  const k = key.split('.')[1];
  if (missing(v)) return v?.value === 'not found' ? 'Not found' : '';
  const c = v.compare,
    parts = [said(T, key, v)];
  if (mode(k, v) !== 'no' && c.converted && v.unit !== c.unit) parts.push(plain(`${c.n} ${c.unit}`) + ' (converted)');
  if (mode(k, v) === 'no') parts.push(`Not comparable. ${c?.why ? tidy(c.why) + '.' : 'No common measure.'}`);
  if (mode(k, v) === 'within class') parts.push('Within class only. ' + tidy(c.why || ''));
  // The reader text for a disagreement, or the other figure where the drug page gives it a row of its own
  const other = T.other[key]
    ? [tidy(T.other[key])]
    : T.rows[key]
      ? T.rows[key].filter(r => r.sources).map(r => `${r.route}: ${tidy(r.value)}`)
      : list(v.disagree).map(a => conflict(T, a));
  return [...parts, ...other].join('\n');
}

// The rows of one drug on the Compare page
export function comparison(d, x) {
  const drug = d.NUMBERS.drugs.find(a => a.id === x.id);
  if (!drug) return [];
  return [...times(d.NUMBER_TEXT, drug), ...measures.map(k => {
    const v = drug.fields[k];
    return [
      columns[k],
      summary(d.NUMBER_TEXT, `${x.id}.${k}`, v) || 'No figure',
      { mode: mode(k, v), endpoint: k, cls: drug.class || x.cls, unit: v?.compare?.unit }
    ];
  })];
}

// Figures that can be compared come first, then those that can only be compared inside their class, then the rest
const RANK = { yes: 0, 'within class': 1, no: 2 };
export const order = key => (a, b) => {
  const byName = a.name.localeCompare(b.name);
  if (key === 'name' || key === 'half_life') return byName;
  const u = a.fields[key],
    v = b.fields[key],
    rank = t => (missing(t) ? 3 : RANK[mode(key, t)]);
  if (rank(u) !== rank(v)) return rank(u) - rank(v);
  if (rank(u) >= 2) return byName;
  if (rank(u) === 1 && a.class !== b.class) return a.class.localeCompare(b.class);
  return u.compare.unit.localeCompare(v.compare.unit) || u.compare.n - v.compare.n || byName;
};

// Every sort order has its own address
export function numberPages({ d }) {
  const drugs = d.NUMBERS.drugs.map(x => ({ ...x, name: d.DRUGS.find(a => a.id === x.id).name })),
    orders = { name: 'Drug', ...columns, half_life: 'Timing' },
    path = k => (k === 'name' ? 'numbers' : 'numbers/' + k.replaceAll('_', '-')),
    basis = d.NUMBERS.weight_basis;

  const cell = (x, k) => {
    if (k === 'half_life') return times(d.NUMBER_TEXT, x)
      .map(([title, value]) => `<b>${esc(title)}</b> ${esc(value).replaceAll('\n', '<br>')}`).join('<br>') || 'No figure';
    const v = x.fields[k],
      text = esc(summary(d.NUMBER_TEXT, `${x.id}.${k}`, v)).replaceAll('\n', '<br>');
    return mode(k, v) === 'no' ? `<span class="mute">${text}</span>` : text;
  };
  const row = x => [
    `<b><a href="/drugs/${x.id}/#numbers">${esc(x.name)}</a></b><br>${esc(x.class)}`,
    ...fields.map(k => cell(x, k))
  ];
  return Object.entries(orders).map(([key, title]) => {
    const by = title.toLowerCase(),
      sort = Object.entries(orders).filter(([k]) => k !== 'half_life').map(([k, t]) => (k === key ? `<b>${t}</b>` : `<a href="/${path(k)}/">${t}</a>`));
    return {
      path: path(key),
      title: key === 'half_life' ? 'Drug timing by name' : key === 'name' ? 'Drug numbers' : 'Drug numbers by ' + by,
      section: 'Drugs',
      active: 'numbers',
      css: 'list.css',
      desc: `Drug half-life, clearance, volume of distribution and protein binding. Sorted by ${key === 'half_life' ? 'name' : by}.`,
      body: page(
        'Drug numbers',
        html(
          '<p>Figures come from different studies. Reference only.</p>',
          '<p>Timing includes different endpoints and is never ranked. Follow a drug name for study details and sources.</p>',
          `<p>Sort by ${sort.join(' · ')}</p>`,
          basis &&
            `<details><summary>The weight used for figures marked converted</summary><p>${esc(tidy(basis))}</p></details>`,
          table(Object.values(orders), [...drugs].sort(order(key)).map(row), 'stack drug-figures', false)
        )
      )
    };
  });
}
