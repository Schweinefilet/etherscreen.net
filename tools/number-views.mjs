import { list, missing, columns, dose } from './numbers.mjs';
import { figure } from './drug-view.mjs';

const warning = '<p>Figures come from different studies. Reference only.</p>';
const notes = v => list(v.note).map(a => typeof a === 'string' ? a : a.text ?? a.note ?? a.value).filter(t => t && !dose(t)).join(' ');
const conflict = a => 'Sources disagree. ' + (a.value != null ? figure(a) + '. ' : '') + (notes(a) || (dose(a.quote) ? 'See the source.' : a.quote));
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
