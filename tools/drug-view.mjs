// The page of a drug: facts, a strip of key figures, a bar of links, then the sections in one column. views.mjs calls this.
// Figures come from data/numbers.js. data/number-text.js holds what the page says in place of the import's working notes.
import { list, citations, missing, columns, unitDose } from './numbers.mjs';
import { cites } from './lib.mjs';

const LABEL = { mac: 'MAC', blood_gas: 'Blood gas partition', pka: 'pKa', ...columns };
export const label = k => LABEL[k] ?? (k[0].toUpperCase() + k.slice(1)).replaceAll('_', ' ');
const inLine = k => ['pka', 'mac'].includes(k) ? label(k) : label(k).toLowerCase();
export const figure = v => {
  const value = String(v.value), unit = v.unit;
  if (!unit || unit === '-' || unitDose(unit) || (value.includes(unit) && !/\d$/.test(value))) return value;
  if (/^(?:half-life|pKa)$/.test(unit) || /^(?:terminal |elimination )?half-life |^blood\/gas|^blood-brain/.test(unit) || value.includes(unit.split(',')[0])) return value + ' (' + unit + ')';
  return value + ' ' + unit;
};
// The route a figure's own text names. Onset and duration fall back on the routes of the drug.
const ROUTES = [['Intravenous', /intravenous|by vein|\bIV\b/i], ['Intramuscular', /intramuscular|by muscle|\bIM\b/i], ['Spinal', /intrathecal|spinal (?:injection|anaesthesia)/i], ['Epidural', /\bepidural/i], ['Dental injection', /dental injection/i], ['Skin patch', /transdermal|patch/i], ['By mouth', /\boral(?:ly)?\b|by mouth/i]];
export function routeOf(v, fallback) {
  const text = [v.value, v.unit, v.studied, v.quote].join(' ');
  if (v.route) return v.route;
  const found = ROUTES.filter(r => r[1].test(text)).map(r => r[0]);
  return found.includes('Dental injection') ? 'Dental injection' : found.map((r, i) => i ? r.toLowerCase() : r).join(' or ') || fallback || '';
}
export const DIRECTIONS = { organ: 'What the drug does', drug: 'What organ failure does to the drug', pregnancy: 'Pregnancy and the placenta' };

// The rows of one figure, one for each route, as the page prints them.
export function figureRows(x, k, v, text) {
  const key = x.id + '.' + k, unit = unitDose(v.unit) ? v.unit : '', timed = ['onset', 'duration'].includes(k);
  const studied = [text.studied[key] ?? v.studied, unit].filter(Boolean).join(', ');
  const own = [...new Set([v.source, ...list(v.also).map(a => a.source), ...list(v.note).map(t => t.source).filter(Boolean)])];
  const other = text.other[key] ? { text: text.other[key], sources: list(v.disagree).map(a => a.source) } : null;
  const rows = text.rows[key]?.map(r => ({ route: r.route, value: r.value, studied: r.studied ?? studied, sources: r.sources ?? own })) ?? [{ route: text.routes[key] ?? (timed ? routeOf(v, x.route) : ''), value: figure(v), studied, sources: own }];
  if (other) rows[0].other = other;
  return rows;
}

// Facts that the old Data and Spec sheet boxes both gave. The year goes when the row it belongs to already says it, and so does a name.
export function mergeFacts(x) {
  const s = x.spec ?? {}, is = x.yearIs, year = String(x.year), merged = [];
  const home = /approv|released|available|sold/.test(is) ? ['approvals'] : /introduced/.test(is) ? ['approvals', 'firstPatient'] : /patent/.test(is) ? [] : /made|isolated|crystal|described|chemistry/.test(is) && !/first patient/.test(is) ? ['made'] : ['firstPatient'];
  const at = x.id === 'ether' ? undefined : home.find(k => s[k]?.includes(year)); // for ether the year and the first patient are two events
  if (at) merged.push(['Year', `${year} ${is}`, at]);
  const who = x.who === 'Not found' ? [] : x.who.split(', ').filter(n => { const k = ['made', 'firstPatient', 'maker'].find(k => s[k]?.includes(n)); if (k) merged.push(['Who', n, k]); return !k; });
  return { year: !at, who: who.join(', '), noWho: x.who === 'Not found', merged };
}

export function setup({ d, SPEC, SEARCHED, box, page, link, a, esc, bare, when, byRef, KINDS, statusTag, classTag, syringe, picture, molecule, eventsOf, into, X }) {
  const T = d.NUMBER_TEXT;
  const table = (cls, heads, body) => `<table class="figs ${cls}"><thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>${body}</table>`;
  const more = (summary, html) => `<details><summary>${summary}</summary>${html}</details>`;
  const pairs = l => `<dl>${l.map(([k, t]) => `<dt>${k}</dt><dd>${t}</dd>`).join('')}</dl>`;
  const eight = (l, row) => { const ul = l => `<ul class="d">${l.map(row).join('')}</ul>`; return ul(l.slice(0, 8)) + (l.length > 8 ? more(`${l.length - 8} more`, ul(l.slice(8))) : ''); };

  return function drugPage(x, { f, rows, prev, next }) {
    const ref = 'drug-' + x.id, n = d.NUMBERS.drugs.find(a => a.id === x.id), marks = k => [...new Set(rows(k).flatMap(cites).map(c => c.source))];
    const one = `<div class="one">${f.prose(rows('one'), x.one)}</div>${molecule(x, rows, f)}`;

    // 1. One box of facts
    const m = mergeFacts(x), gone = [], spec = k => x.spec?.[k] ? link(x.spec[k]) + (marks('spec.' + k).length ? f.mark(marks('spec.' + k)) : '') : '';
    const has = { mac: n && !missing(n.fields.mac), bloodGas: n && !missing(n.fields.blood_gas) };
    const fact = k => { if (has[k]) return; const t = spec(k); if (t) return [SPEC[k], t]; if (['mac', 'bloodGas', 'gwp'].includes(k) && x.cls !== 'vol' || k === 'left' && x.status === 'use' || k === 'replacedBy' && x.status !== 'gone') return; if (SEARCHED[ref]?.[k]) gone.push(SPEC[k]); };
    const facts = [['Class', classTag(x.cls)], ['Status', statusTag(x.status)], fact('family'), m.year && ['Year', `${x.year} <span class="yr">${x.yearIs}</span>`], fact('made'), fact('firstPatient'), m.who && ['Who', m.who], ...['approvals', 'maker', 'origin', 'route', 'who'].map(fact), x.from && ['Older relative', a('drug-' + x.from)], ...['replacedBy', 'left', 'aka', 'mac', 'bloodGas', 'gwp'].map(fact)].filter(Boolean);
    if (m.noWho) gone.push('Who');
    const lower = t => /^(WHO|MAC)/.test(t) ? t : t.toLowerCase();
    const top = `<div class="lead"><div>${page(x.name, `<div class="body">${one}</div>`)}</div><div>${syringe(x.cls, x.name, d.CLASSES[x.cls][0], x.year)}${box('Facts', `<dl class="facts">${facts.map(([k, t]) => `<div><dt>${k}</dt><dd>${t}</dd></div>`).join('')}</dl>` + (gone.length ? `<p class="mute">Not found: ${gone.map(lower).join(', ')}</p>` : ''))}</div></div>`;

    // 2. The strip. It repeats what the sections say, word for word.
    const reviewed = what => `<p class="mute">No anesthesiologist has <a href="/method/#checks">reviewed</a> this ${what}.</p>`, doseName = x.status === 'gone' ? 'Dose when it was in use' : 'Standard dose';
    const cell = (name, html, cls = '') => `<div${cls && ` class="${cls}"`}><h3>${name}</h3>${html}</div>`;
    const glance = [];
    if (x.dose) {
      const l = rows('dose'), first = l.slice(l.findIndex(r => /\d/.test(r.text) && !/^The (?:dental solution|label’s doses)/.test(r.text))), take = first.slice(0, x.id === 'ketamine' ? 2 : 1);
      const said = take.map(r => r.text).join(' '), route = /vein|muscle|mouth|skin|breath|inhal|gas|nose|epidural|spinal|infusion|block|patch|vapor|dentist|gum|ether|bottle/i.test(said) || !x.spec?.route ? '' : `<p><b>${bare(x.spec.route)}</b></p>`;
      glance.push(cell(doseName, route + f.prose(take.map((r, i) => i ? { ...r, para: false } : r), said) + (l.length > take.length ? '<p><a href="#dose">The full dose section</a></p>' : '') + reviewed('dose'), 'dose'));
    }
    for (const k of ['onset', 'duration', 'half_life', 'target']) {
      const v = n?.fields[k]; if (!v || missing(v)) continue;
      const l = figureRows(n, k, v, T);
      glance.push(cell(label(k), l.map(r => { const route = r.route || (k === 'half_life' ? (T.routes[x.id + '.half_life'] ?? routeOf(v)) : ''); return `<p>${route ? `<b>${esc(route)}</b><br>` : ''}${esc(r.value)}${f.mark(r.sources)}</p>`; }).join('')));
    }

    // 4. The text
    const parts = [];
    const add = (id, title, html, cls = '') => { if (html) parts.push([id, box(title, html, cls, id), html.replace(/<[^>]+>/g, '').length]); };
    const text = () => {
      add('works', 'How it works', x.works && f.prose(rows('works'), x.works));
      add('dose', doseName, x.dose && f.prose(rows('dose'), x.dose) + reviewed('section'));
      add('disagree', 'Where the sources disagree', x.disagree && f.prose(rows('disagree'), x.disagree));
    };

    // 5 and 6. Figures and organs
    const line = (name, route, r) => `<tr><td>${name}${route ? ` <span class="mute">${esc(route)}</span>` : ''}</td><td>${esc(r.value)}${f.mark(r.sources)}${r.other ? `<br>${esc(r.other.text)}${f.mark(r.other.sources)}` : ''}</td><td>${r.studied ? esc(r.studied) : ''}</td></tr>`;
    const under = items => {
      const lost = items.filter(([, v]) => v.value === 'not found'), noted = items.filter(([k, v]) => !missing(v) && T.notes[x.id + '.' + k]);
      return (lost.length ? more(`Not found: ${lost.map(([k]) => inLine(k)).join(', ')}`, pairs(lost.map(([k, v]) => { const s = [...new Set(citations(v).map(c => c.source))]; return [label(k), esc(T.notes[x.id + '.' + k]) + (s.length ? f.mark(s) : '')]; }))) : '')
        + (noted.length ? more('Notes on these figures', pairs(noted.map(([k]) => [label(k), esc(T.notes[x.id + '.' + k])]))) : '');
    };
    const figures = () => {
      if (!n) return;
      const shown = Object.entries(n.fields).filter(([, v]) => v.value !== 'does not apply'), found = shown.filter(([, v]) => !missing(v));
      add('numbers', 'Numbers', `<p>${esc(n.plain)}</p>` + (found.length ? '<p>Figures come from different studies. Reference only.</p>' + table('numbers', ['Measure', 'Value', 'Studied in'], `<tbody>${found.map(([k, v]) => figureRows(n, k, v, T).map(r => line(label(k), r.route, r)).join('')).join('')}</tbody>`) : '')
        + `<div class="under">${under(shown)}<p class="more"><a href="/numbers/">All drug numbers</a> | <a href="/compare/?a=${ref}">Compare with another</a></p></div>`);
      const organs = Object.entries(n.organs).filter(([, v]) => v.value !== 'does not apply');
      const groups = Object.entries(DIRECTIONS).map(([dir, title]) => { const l = organs.filter(([, v]) => v.direction === dir && !missing(v)); return l.length ? `<tbody><tr class="group"><th colspan="3" scope="rowgroup">${title}</th></tr>${l.map(([k, v]) => figureRows(n, k, v, T).map(r => line(label(k), '', r)).join('')).join('')}</tbody>` : ''; }).join('');
      add('organs', 'Organs', (groups ? table('organs', ['Organ', 'Effect', 'Studied in'], groups) : '') + (u => u && `<div class="under">${u}</div>`)(under(organs)));
    };

    // 7. History
    const dates = eventsOf(ref), date = e => `<p class="date"><b><a href="/timeline/#${e.id}">${when(e.on)}</a></b> ${bare(e.text)}</p>`;
    const history = () => add('history', 'History', `<div class="body story">${f.prose(rows('body'), x.body)}${x.picture ? picture(x.picture) : ''}${X.after?.('drug', x) ?? ''}${dates.length ? `<h3>On the timeline</h3>${dates.slice(0, 8).map(date).join('')}${dates.length > 8 ? more(`${dates.length - 8} more`, dates.slice(8).map(date).join('')) : ''}` : ''}</div>`);
    if (n) { text(); figures(); history(); } else { history(); text(); }

    // 8. Related
    const others = d.DRUGS.filter(o => o.cls === x.cls && o !== x), back = into[ref] ?? [];
    const kin = [others.length && `<div><h3>Same class</h3>${eight(others, o => `<li>${a('drug-' + o.id)}<span>${o.year}</span></li>`)}</div>`, back.length && `<div><h3>What links here</h3>${eight(back, b => `<li>${a(b)}<span>${KINDS[byRef[b].kind].title}</span></li>`)}</div>`,
      `<div><h3>Next in the database</h3>${prev ? `<p>Previous: ${a('drug-' + prev.id)}</p>` : ''}${next ? `<p>Next: ${a('drug-' + next.id)}</p>` : ''}${n ? '' : `<p><a href="/compare/?a=${ref}">Compare with another</a></p>`}</div>`].filter(Boolean);
    add('related', 'Related', `<div class="kin${kin.length < 3 ? ' no' : ''}">${kin.join('')}</div>`);

    // 9. Sources, with one link back to the first place each is used
    add('sources', 'Sources', f.list(true) + f.rest(x.sources), 'srcs');
    // The three short texts share a row on a wide screen, each as wide as its length asks for
    const short = parts.filter(p => ['works', 'dose', 'disagree'].includes(p[0])), row = `<div class="texts">${short.map(p => p[1].replace('<section', `<section style="flex-grow:${p[2]}"`)).join('')}</div>`;
    const html = parts.map(p => p === short[0] ? row : short.includes(p) ? '' : p[1]).join('');
    return `<div class="drug">${top}${glance.length ? box('Summary', `<div class="glance${glance.length === 1 ? ' solo' : ''}">${glance.join('')}</div>`, '', 'glance') : ''}${html}</div>`;
  };
}
