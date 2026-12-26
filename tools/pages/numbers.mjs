// The tables of drug numbers, one page for each way to sort them, and the same figures for the Compare page.
import { list, missing, columns, dose } from '../numbers.mjs';
import { page, table, html, esc } from './html.mjs';
import { plain, tidy, said } from './figures.mjs';

const fields = Object.keys(columns);

// "yes", "within class" or "no": whether a figure may be set beside those of other drugs
const mode = v => (Number.isFinite(v?.compare?.n) && !missing(v) ? v.compare.comparable : 'no');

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
  if (missing(v)) return v?.value === 'not found' ? 'Not found' : '';
  const c = v.compare,
    parts = [said(T, key, v)];
  if (Number.isFinite(c?.n) && c.converted) parts.push(plain(`${c.n} ${c.unit}`) + ' (converted)');
  if (mode(v) === 'no') parts.push(`Not comparable. ${c?.why ? tidy(c.why) + '.' : 'No common measure.'}`);
  if (mode(v) === 'within class') parts.push('Within class only. ' + tidy(c.why || ''));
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
  return fields.map(k => {
    const v = drug.fields[k];
    return [
      columns[k],
      summary(d.NUMBER_TEXT, `${x.id}.${k}`, v) || 'No figure',
      { mode: mode(v), cls: drug.class || x.cls, unit: v?.compare?.unit }
    ];
  });
}

// Figures that can be compared come first, then those that can only be compared inside their class, then the rest
const RANK = { yes: 0, 'within class': 1, no: 2 };
const order = key => (a, b) => {
  const byName = a.name.localeCompare(b.name);
  if (key === 'name') return byName;
  const u = a.fields[key],
    v = b.fields[key],
    rank = t => (missing(t) ? 3 : RANK[mode(t)]);
  if (rank(u) !== rank(v)) return rank(u) - rank(v);
  if (rank(u) >= 2) return byName;
  if (rank(u) === 1 && a.class !== b.class) return a.class.localeCompare(b.class);
  return u.compare.unit.localeCompare(v.compare.unit) || u.compare.n - v.compare.n || byName;
};

// Every sort order has its own address
export function numberPages({ d }) {
  const drugs = d.NUMBERS.drugs.map(x => ({ ...x, name: d.DRUGS.find(a => a.id === x.id).name })),
    orders = { name: 'Drug', ...columns },
    path = k => (k === 'name' ? 'numbers' : 'numbers/' + k.replaceAll('_', '-')),
    basis = d.NUMBERS.weight_basis;

  const cell = (x, k) => {
    const v = x.fields[k],
      text = esc(summary(d.NUMBER_TEXT, `${x.id}.${k}`, v)).replaceAll('\n', '<br>');
    return mode(v) === 'no' ? `<span class="mute">${text}</span>` : text;
  };
  const row = x => [
    `<b><a href="/drugs/${x.id}/#numbers">${esc(x.name)}</a></b><br>${esc(x.class)}`,
    ...fields.map(k => cell(x, k))
  ];
  return Object.entries(orders).map(([key, title]) => {
    const by = title.toLowerCase(),
      sort = Object.entries(orders).map(([k, t]) => (k === key ? `<b>${t}</b>` : `<a href="/${path(k)}/">${t}</a>`));
    return {
      path: path(key),
      title: key === 'name' ? 'Drug numbers' : 'Drug numbers by ' + by,
      section: 'Drugs',
      active: 'numbers',
      css: 'list.css',
      desc: `Drug half-life, clearance, volume of distribution and protein binding. Sorted by ${by}.`,
      body: page(
        'Drug numbers',
        html(
          '<p>Figures come from different studies. Reference only.</p>',
          `<p>Sort by ${sort.join(' · ')}</p>`,
          basis &&
            `<details><summary>The weight used for figures marked converted</summary><p>${esc(tidy(basis))}</p></details>`,
          table(Object.values(orders), [...drugs].sort(order(key)).map(row), 'stack drug-figures', false)
        )
      )
    };
  });
}
