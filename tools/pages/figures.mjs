// The words of a drug figure: its name, its value in the style of the site, the route and who was studied.
// The figures are in data/numbers.js as they were imported. data/number-text.js holds the ones that no rule here puts right.
import { list, columns, timing, unitDose } from '../numbers.mjs';

const LABEL = { mac: 'MAC', blood_gas: 'Blood gas partition', pka: 'pKa', ...columns, ...timing };
export const label = k => LABEL[k] ?? (k[0].toUpperCase() + k.slice(1)).replaceAll('_', ' ');
export const inLine = k => (['pka', 'mac'].includes(k) ? label(k) : label(k).toLowerCase());
// The page prints the import in the site's own style: American spelling, % and one form for each unit. The import keeps the words of its sources, and so do the downloads.
const AMERICAN = [
  [/haem(?=o|a|at)/g, 'hem'],
  [/Haem(?=o|a|at)/g, 'Hem'],
  [/aemi(?=a|c)/g, 'emi'],
  [/naesth/g, 'nesth'],
  [/oesoph/g, 'esoph'],
  [/\bpaed/g, 'ped'],
  [/\bPaed/g, 'Ped'],
  [/oedema/g, 'edema'],
  [/dyspnoea/g, 'dyspnea'],
  [/apnoea/g, 'apnea'],
  [/rrhoea/g, 'rrhea'],
  [/faec(?=es|al)/g, 'fec'],
  [/foet/g, 'fet'],
  [/caesar/g, 'cesar'],
  [/\blitre/g, 'liter'],
  [/centre/g, 'center'],
  [/labour/g, 'labor'],
  [/tumour/g, 'tumor'],
  [/colour/g, 'color'],
  [/sulph/g, 'sulf'],
  [/labelled/g, 'labeled'],
  [
    /(metabol|hydrol|recogn|random|antagon|ventil|hospital|stabil|normal|character|anesthet|util|organ|neutral|ion|minim|maxim|summar|standard|general|optim)i?s(e[ds]?|ing|ation)\b/g,
    (w, a, b) =>
      /^(?:hydrol)$/.test(a)
        ? w.replace('lys', 'lyz')
        : /is(?:e[ds]?|ing|ation)$/.test(w)
          ? w.replace(/is(e[ds]?|ing|ation)$/, 'iz$1')
          : w
  ]
];
export const plain = t =>
  AMERICAN.reduce((s, [a, b]) => s.replace(a, b), String(t))
    .replace(/(\w)'(?=\w|\s)/g, '$1’')
    .replace(/"([^"]*)"/g, '“$1”')
    .replace(/(\d) percent\b/g, '$1%')
    .replace(/ ?\+\/- ?/g, ' ± ')
    .replace(/ degrees C\b/g, ' °C')
    .replace(/(\d) C\b/g, '$1 °C')
    .replace(/2 1\/2 hours/g, '2.5 hours')
    .replace(/\/hr\b/g, '/h')
    .replace(/\.ml-1\b/g, '/mL')
    .replace(/\bm[lL]\/min\/kg\b/g, 'mL/kg/min')
    .replace(/;”/g, '”')
    .replace(/\/minute\b/g, '/min')
    .replace(/\/mL\/(?=min)/g, '/mL/')
    .replace(/(\d) liters?\b/g, '$1 L')
    .replace(/(\d) ml\b/g, '$1 mL')
    .replace(/\b([a-z]+) \1\b/g, '$1');
export const tidy = t => {
  const s = plain(t)
    .replace(/; ([a-z])/g, (_, c) => '. ' + c.toUpperCase())
    .replace(/; /g, ', ');
  return /^[a-z](?![A-Z]|H\b)/.test(s) ? s[0].toUpperCase() + s.slice(1) : s;
};
// What the row is called does not need saying again after the figure.
const SAID = /^(?:half-life|pKa|percent|hours|minutes|days|blood\/gas partition coefficient)$/,
  AGAIN =
    /,? ?(?:\([^)]*\) ?)?(?:(?:apparent|total|mean|average|systemic|plasma|body|serum|metabolic|estimated|steady-state|oral) )*(?:volume of distribution|space of distribution|clearance rate|clearance)\b/;
export const figure = v => {
  const value = String(v.value);
  let unit = v.unit;
  if (
    !unit ||
    unit === '-' ||
    (SAID.test(unit) && (/pKa|half|blood/.test(unit) || value.includes(unit))) ||
    unitDose(unit) ||
    (value.includes(unit) && !/\d$/.test(value))
  )
    return value;
  if (/^percent/.test(unit))
    return /percent$/.test(value)
      ? value + unit.slice(7)
      : /percent/.test(value) || !/\d$/.test(value)
        ? value
        : value + ' ' + unit;
  unit = unit
    .replace(AGAIN, '')
    .replace(/^blood\/gas partition coefficient ?/, '')
    .trim();
  const [name, ...rest] = unit.split(', '),
    more = rest.join(', ');
  if (name && value.includes(name) && !/\d$/.test(value))
    return value + (more && !value.includes(more) ? ', ' + more : '');
  return !unit ? value : value + (/half-life/.test(unit) && !/\d$/.test(value) ? ', ' : ' ') + unit;
};
// A figure as it stands on a page. data/number-text.js has the ones that no rule puts right.
export const said = (T, key, v) => [T.values?.[key] ?? tidy(figure(v)), v.context].filter(Boolean).join(' ');
// The route a figure's own text names. Onset and duration fall back on the routes of the drug.
const ROUTES = [
  ['Intravenous', /intravenous|by vein|\bIV\b/i],
  ['Intramuscular', /intramuscular|by muscle|\bIM\b/i],
  ['Spinal', /intrathecal|spinal (?:injection|anaesthesia)/i],
  ['Epidural', /\bepidural/i],
  ['Dental injection', /dental injection/i],
  ['Skin patch', /transdermal|patch/i],
  ['By mouth', /\boral(?:ly)?\b|by mouth/i]
];
export function routeOf(v, fallback) {
  const text = [v.value, v.unit, v.studied, v.quote].join(' ');
  if (v.route) return v.route;
  const found = ROUTES.filter(r => r[1].test(text)).map(r => r[0]);
  return found.includes('Dental injection')
    ? 'Dental injection'
    : found.map((r, i) => (i ? r.toLowerCase() : r)).join(' or ') || fallback || '';
}
export const DIRECTIONS = {
  organ: 'What the drug does',
  drug: 'What organ failure does to the drug',
  pregnancy: 'Pregnancy and the placenta'
};

// The rows of one figure, one for each route, as the page prints them.
export function figureRows(x, k, v, text) {
  const key = x.id + '.' + k,
    unit = unitDose(v.unit) ? v.unit : '',
    timed = ['onset', 'duration'].includes(k);
  const studied = tidy([text.studied[key] ?? v.studied, unit].filter(Boolean).join(', '));
  const own = [
    ...new Set([
      v.source,
      ...list(v.also).map(a => a.source),
      ...list(v.note)
        .map(t => t.source)
        .filter(Boolean)
    ])
  ];
  const other = text.other[key] ? { text: tidy(text.other[key]), sources: list(v.disagree).map(a => a.source) } : null;
  const rows = text.rows[key]?.map(r => ({
    route: r.route,
    value: tidy(r.value),
    studied: r.studied === undefined ? studied : tidy(r.studied),
    sources: r.sources ?? own
  })) ?? [
    { route: text.routes[key] ?? (timed ? routeOf(v, x.route) : ''), value: said(text, key, v), studied, sources: own }
  ];
  if (other) rows[0].other = other;
  return rows;
}
