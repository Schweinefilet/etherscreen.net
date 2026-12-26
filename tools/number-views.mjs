import { list, citations, missing, columns, dose, unitDose, conflict as specConflict } from './numbers.mjs';

const warning = '<p>Figures come from different studies. Reference only.</p>';
const label = k => ({mac:'MAC', blood_gas:'Blood gas partition', pka:'pKa', ...columns})[k] ?? (k[0].toUpperCase() + k.slice(1)).replaceAll('_',' ');
const figure = v => {
  const value = String(v.value), unit = v.unit;
  if (!unit || unit === '-' || unitDose(unit) || (value.includes(unit) && !/\d$/.test(value))) return value;
  if (/^(?:half-life|pKa)$/.test(unit) || /^(?:terminal |elimination )?half-life |^blood\/gas|^blood-brain/.test(unit) || value.includes(unit.split(',')[0]))
    return value + ' (' + unit + ')';
  return value + ' ' + unit;
};
function routeFor(x,v) {
  if (v.route) return v.route;
  const text = [v.value,v.unit,v.studied,v.quote].join(' ');
  if (/dental injection/i.test(text)) return 'Dental injection';
  const routes = [];
  if (/intravenous|by vein|\bIV\b/i.test(text)) routes.push('Intravenous');
  if (/intramuscular|by muscle|\bIM\b/i.test(text)) routes.push('Intramuscular');
  return routes.join(' or ') || x.route;
}
const notes = v => list(v.note).map(a => typeof a === 'string' ? a : a.text ?? a.note ?? a.value).filter(t => t && !dose(t)).join(' ');
const conflict = a => 'Sources disagree. ' + (a.value != null ? figure(a) + '. ' : '') + (notes(a) || (dose(a.quote) ? 'See the source.' : a.quote));
const directions = {organ:'What the drug does',drug:'What organ failure does to the drug',pregnancy:'Pregnancy and the placenta'};
export function numberBoxes(x, spec, f, {box, dl, esc}) {
  if (!x) return '';
  const describe = ([k,v]) => {
    const route = ['onset','duration'].includes(k) ? esc(routeFor(x,v)) + '<br>' : '';
    if (missing(v)) {
      const keys = [...new Set(citations(v).map(a => a.source))];
      return [esc(label(k)), '<span class="mute">Not found. ' + esc(notes(v)) + '</span>' + (keys.length ? f.mark(keys) : '')];
    }
    const study = [v.studied, unitDose(v.unit) && v.unit].filter(Boolean).join(', ');
    const other = ['mac','blood_gas'].includes(k) && specConflict(x,spec,k)
      ? '<br>Spec sheet differs. ' + esc(k === 'mac' ? spec.mac : spec.bloodGas) : '';
    const marks = f.mark([...new Set([v.source,...list(v.also).map(a => a.source),...list(v.note).map(t => t.source).filter(Boolean)])]);
    return [esc(label(k)), route + esc(figure(v)) + marks + other + '<br><span class="mute">Studied in ' + esc(study) + '</span>'
      + list(v.disagree).map(a => '<br>' + esc(conflict(a)) + f.mark([a.source])).join('')
      + (notes(v) ? '<br>' + esc(notes(v)) : '')];
  };
  const show = o => Object.entries(o).filter(([,v]) => v.value !== 'does not apply');
  const organs = Object.entries(directions).map(([dir,title]) => {
    const items = show(x.organs).filter(([,v]) => v.direction === dir);
    return items.length ? '<h3>' + title + '</h3>' + dl(items.map(describe)) : '';
  }).join('');
  return box('Numbers','<p>' + esc(x.plain) + '</p>' + warning + dl(show(x.fields).map(describe)) + '<p class="more"><a href="/numbers/">All drug numbers</a></p>', 'figures','numbers')
    + (organs ? box('Organs',organs,'figures') : '');
}

const fields = Object.keys(columns);
const mode = v => Number.isFinite(v?.compare?.n) && !missing(v) ? v.compare.comparable : 'no';
function summary(v) {
  if (missing(v)) return v?.value === 'not found' ? 'Not found' : '';
  const c = v.compare;
  const parts = [figure(v)];
  if (Number.isFinite(c?.n)) {
    const common = c.n + ' ' + c.unit;
    if (!parts[0].includes(common) || c.converted) parts.push(common + (c.converted ? ' (converted)' : ''));
  }
  if (mode(v) === 'no') parts.push('Not comparable. ' + (c?.why ? c.why[0].toUpperCase() + c.why.slice(1) + '.' : 'No common measure.'));
  if (mode(v) === 'within class') parts.push('Within class only. ' + (c.why || ''));
  return [...parts,...list(v.disagree).map(conflict)].join('\n');
}
export function comparison(d,x) {
  const drug = d.NUMBERS.drugs.find(a => a.id === x.id);
  if (!drug) return [];
  return fields.map(k => {
    const v = drug.fields[k];
    return [columns[k],summary(v) || 'No figure',{mode:mode(v), cls:drug.class || x.cls, unit:v?.compare?.unit}];
  });
}

// Every sort order is a static address. Restricted comparisons stay in their own class.
export function numberPages({d,esc,page,table}) {
  const drugs = d.NUMBERS.drugs.map(x => ({...x,name:d.DRUGS.find(a => a.id === x.id).name}));
  const orders = {name:'Drug',...columns};
  const path = k => k === 'name' ? 'numbers' : 'numbers/' + k.replaceAll('_','-');
  const cell = v => {
    const text = esc(summary(v)).replaceAll('\n','<br>');
    return mode(v) === 'no' ? '<span class="mute">' + text + '</span>' : text;
  };
  return Object.entries(orders).map(([key,title]) => {
    const basis = d.NUMBERS.weight_basis ? '<p>Weight for conversions<br>' + esc(d.NUMBERS.weight_basis) + '</p>' : '';
    const sort = Object.entries(orders).map(([k,t]) => k === key ? '<b>' + t + '</b>' : '<a href="/' + path(k) + '/">' + t + '</a>').join(' · ');
    const ordered = [...drugs].sort((a,b) => {
      const name = a.name.localeCompare(b.name);
      if (key === 'name') return name;
      const u = a.fields[key], v = b.fields[key];
      const group = t => missing(t) ? 3 : ({yes:0,'within class':1,no:2})[mode(t)];
      const diff = group(u) - group(v);
      if (diff || group(u) >= 2) return diff || name;
      if (group(u) === 1 && a.class !== b.class) return a.class.localeCompare(b.class);
      return u.compare.unit.localeCompare(v.compare.unit) || u.compare.n - v.compare.n || name;
    });
    const body = ordered.map(x => ['<b><a href="/drugs/' + x.id + '/#numbers">' + esc(x.name) + '</a></b><br>' + esc(x.class),...fields.map(k => cell(x.fields[k]))]);
    return {path:path(key),title:key === 'name' ? 'Drug numbers' : 'Drug numbers by ' + title.toLowerCase(),section:'Drugs',active:'numbers',
      desc:'Drug half-life, clearance, volume of distribution and protein binding. Sorted by ' + title.toLowerCase() + '.',
      body:page('Drug numbers',warning + '<p>Sort by ' + sort + '</p>' + basis + table(Object.values(orders),body,'stack drug-figures',false))};
  });
}
