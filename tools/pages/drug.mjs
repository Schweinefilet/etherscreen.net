// The page of a drug, from top to bottom: text and facts, summary, how it works, dose, disagreements,
// numbers, organs, history, related, sources.
import { KINDS, bare, cites } from '../lib.mjs';
import { citations, missing } from '../numbers.mjs';
import { box, page, html, when, esc } from './html.mjs';
import { label, inLine, tidy, routeOf, DIRECTIONS, figureRows } from './figures.mjs';

// The year and the people often stand in another fact as well, such as "First made". Then they are not said twice.
// Gives what is left to show, and what was merged into which fact.
export function mergeFacts(x) {
  const s = x.spec ?? {},
    is = x.yearIs,
    year = String(x.year),
    merged = [];
  const home = /approv|available|sold/.test(is)
    ? ['approvals']
    : /introduced/.test(is)
      ? ['approvals', 'firstPatient']
      : /patent/.test(is)
        ? []
        : /made|isolated|crystal|described|chemistry/.test(is) && !/first patient/.test(is)
          ? ['made']
          : ['firstPatient'];
  // For ether the year and the first patient are two events
  const at = x.id === 'ether' ? undefined : home.find(k => s[k]?.includes(year));
  if (at) merged.push(['Year', `${year} ${is}`, at]);

  const noWho = x.who === 'Not found';
  const who = (noWho ? [] : x.who.split(', ')).filter(name => {
    const k = ['made', 'firstPatient', 'maker'].find(k => s[k]?.includes(name));
    if (k) merged.push(['Who', name, k]);
    return !k;
  });
  return { year: !at, who: who.join(', '), noWho, merged };
}

const table = (cls, heads, body) =>
  html(
    `<table class="figs ${cls}"><thead><tr>`,
    heads.map(h => `<th scope="col">${h}</th>`),
    `</tr></thead>${body}</table>`
  );
const more = (summary, inner) => `<details><summary>${summary}</summary>${inner}</details>`;
const pairs = l => `<dl>${html(l.map(([k, t]) => `<dt>${k}</dt><dd>${t}</dd>`))}</dl>`;
const sourcesOf = l => [...new Set(l.map(c => c.source))];

// The first eight rows, and the rest behind a line
const eight = (l, row) => {
  const ul = l => `<ul class="d">${html(l.map(row))}</ul>`;
  return ul(l.slice(0, 8)) + (l.length > 8 ? more(`${l.length - 8} more`, ul(l.slice(8))) : '');
};
const reviewed = what =>
  `<p class="mute">No anesthesiologist has <a href="/method/#checks">reviewed</a> this ${what}.</p>`;

export function setup(c) {
  const { d, SPEC, SEARCHED, byRef, into, link, a, statusTag, classTag, syringe, picture, molecule, eventsOf } = c;
  const T = d.NUMBER_TEXT;

  // f holds the footnotes and rows(part) the rows of the ledger. Footnotes are numbered in the order they are drawn.
  return function drugPage(x, { ref, f, rows, prev, next }) {
    const n = d.NUMBERS.drugs.find(a => a.id === x.id),
      doseName = x.status === 'gone' ? 'Dose when it was in use' : 'Standard dose',
      noteOn = k => esc(tidy(T.notes[x.id + '.' + k])),
      marks = keys => (keys.length ? f.mark(keys) : '');

    /* Text and facts */
    const one = `<div class="one">${f.prose(rows('one'), x.one)}</div>${molecule(x, rows, f)}`;

    const inNumbers = { mac: 'mac', bloodGas: 'blood_gas' }; // facts that the Numbers section gives when it has them
    const factName = k => (k === 'left' && x.status === 'lim' ? 'Why it is limited' : SPEC[k]);
    // An empty fact is only "not found" where the reader would look for it
    const beside = k =>
      (['mac', 'bloodGas', 'gwp'].includes(k) && x.cls !== 'vol') ||
      (k === 'left' && x.status === 'use') ||
      (k === 'replacedBy' && x.status !== 'gone');
    const notFound = [];
    const fact = k => {
      if (inNumbers[k] && n && !missing(n.fields[inNumbers[k]])) return;
      if (x.spec?.[k]) return [factName(k), link(x.spec[k]) + marks(sourcesOf(rows('spec.' + k).flatMap(cites)))];
      if (!beside(k) && SEARCHED[ref]?.[k]) notFound.push(factName(k));
    };
    const m = mergeFacts(x);
    const facts = [
      ['Class', classTag(x.cls)],
      ['Status', statusTag(x.status)],
      fact('family'),
      m.year && ['Year', `${x.year} <span class="yr">${x.yearIs}</span>`],
      fact('made'),
      fact('firstPatient'),
      m.who && ['Who', m.who],
      ...['approvals', 'maker', 'origin', 'route', 'who'].map(fact),
      x.from && ['Older relative', a('drug-' + x.from)],
      ...['replacedBy', 'left', 'aka', 'mac', 'bloodGas', 'gwp'].map(fact)
    ].filter(Boolean);
    if (m.noWho) notFound.push('Who');
    const lower = t => (/^(WHO|MAC)/.test(t) ? t : t.toLowerCase());
    const factsBox = box(
      'Facts',
      html(
        '<dl class="facts">',
        facts.map(([k, t]) => `<div><dt>${k}</dt><dd>${t}</dd></div>`),
        '</dl>',
        notFound.length > 0 && `<p class="mute">Not found: ${notFound.map(lower).join(', ')}</p>`
      )
    );
    const lead = html(
      `<div class="lead"><div>${page(x.name, `<div class="body">${one}</div>`)}</div>`,
      `<div>${syringe(x.cls, x.name, d.CLASSES[x.cls][0], x.year)}${factsBox}</div></div>`
    );

    /* Summary. It repeats what the sections say, word for word. */
    const cell = (name, inner, cls = '') => `<div${cls && ` class="${cls}"`}><h3>${name}</h3>${inner}</div>`;
    const doseCell = () => {
      // From the first sentence with a figure in it
      const all = rows('dose'),
        start = all.findIndex(r => /\d/.test(r.text) && !/^The (?:dental solution|label’s doses)/.test(r.text)),
        take = all.slice(start).slice(0, x.id === 'ketamine' ? 2 : 1),
        said = take.map(r => r.text).join(' ');
      const saysRoute =
        /vein|muscle|mouth|skin|breath|inhal|gas|nose|epidural|spinal|infusion|block|patch|vapor|dentist|gum|ether|bottle/i;
      return html(
        !saysRoute.test(said) && x.spec?.route && `<p><b>${bare(x.spec.route)}</b></p>`,
        f.prose(
          take.map((r, i) => (i ? { ...r, para: false } : r)),
          said
        ),
        all.length > take.length && '<p><a href="#dose">The full dose section</a></p>',
        reviewed('dose')
      );
    };
    const figureCell = k => {
      const v = n?.fields[k];
      if (!v || missing(v)) return;
      const line = r => {
        const route = r.route || (k === 'half_life' ? (T.routes[x.id + '.half_life'] ?? routeOf(v)) : '');
        return `<p>${route ? `<b>${esc(route)}</b><br>` : ''}${esc(r.value)}${f.mark(r.sources)}</p>`;
      };
      return cell(label(k), html(figureRows(n, k, v, T).map(line)));
    };
    const glance = [
      x.dose && cell(doseName, doseCell(), 'dose'),
      ...['onset', 'duration', 'half_life', 'target'].map(figureCell)
    ].filter(Boolean);
    const summary =
      glance.length > 0 &&
      box('Summary', `<div class="glance${glance.length === 1 ? ' solo' : ''}">${html(glance)}</div>`, '', 'glance');

    /* The three short texts share a row on a wide screen, each as wide as its length asks for */
    const text = (id, title, inner) => {
      const length = inner.replace(/<[^>]+>/g, '').length;
      return box(title, inner, '', id).replace('<section', `<section style="flex-grow:${length}"`);
    };
    const short = html(
      x.works && text('works', 'How it works', f.prose(rows('works'), x.works)),
      x.dose && text('dose', doseName, f.prose(rows('dose'), x.dose) + reviewed('section')),
      x.disagree && text('disagree', 'Where the sources disagree', f.prose(rows('disagree'), x.disagree))
    );
    const texts = short && `<div class="texts">${short}</div>`;

    /* Numbers and organs */
    const row = (name, route, r) =>
      html(
        `<tr><td>${name}${route ? ` <span class="mute">${esc(route)}</span>` : ''}</td>`,
        `<td>${esc(r.value)}${f.mark(r.sources)}`,
        r.other && `<br>${esc(r.other.text)}${f.mark(r.other.sources)}`,
        `</td><td>${r.studied ? esc(r.studied) : ''}</td></tr>`
      );
    // Behind a line under each table: what was looked for and not found, and the notes on the figures
    const under = items => {
      const lost = items.filter(([, v]) => v.value === 'not found'),
        noted = items.filter(([k, v]) => !missing(v) && T.notes[x.id + '.' + k]);
      return html(
        lost.length > 0 &&
          more(
            `Not found: ${lost.map(([k]) => inLine(k)).join(', ')}`,
            pairs(lost.map(([k, v]) => [label(k), noteOn(k) + marks(sourcesOf(citations(v)))]))
          ),
        noted.length > 0 && more('Notes on these figures', pairs(noted.map(([k]) => [label(k), noteOn(k)])))
      );
    };
    const applies = group => Object.entries(n[group]).filter(([, v]) => v.value !== 'does not apply');

    const numbers = () => {
      const shown = applies('fields'),
        found = shown.filter(([, v]) => !missing(v)),
        lines = html(found.map(([k, v]) => figureRows(n, k, v, T).map(r => row(label(k), r.route, r))));
      return html(
        `<p>${esc(tidy(n.plain))}</p>`,
        found.length > 0 && '<p>Figures come from different studies. Reference only.</p>',
        found.length > 0 && table('numbers', ['Measure', 'Value', 'Studied in'], `<tbody>${lines}</tbody>`),
        `<div class="under">${under(shown)}`,
        '<p class="more"><a href="/numbers/">All drug numbers</a> | ',
        `<a href="/compare/?a=${ref}">Compare with another</a></p></div>`
      );
    };
    const organs = () => {
      const shown = applies('organs');
      const group = ([direction, title]) => {
        const l = shown.filter(([, v]) => v.direction === direction && !missing(v));
        return (
          l.length > 0 &&
          html(
            `<tbody><tr class="group"><th colspan="3" scope="rowgroup">${title}</th></tr>`,
            l.map(([k, v]) => figureRows(n, k, v, T).map(r => row(label(k), '', r))),
            '</tbody>'
          )
        );
      };
      const groups = html(Object.entries(DIRECTIONS).map(group)),
        rest = under(shown);
      return html(
        groups && table('organs', ['Organ', 'Effect', 'Studied in'], groups),
        rest && `<div class="under">${rest}</div>`
      );
    };

    /* History */
    const dates = eventsOf(ref),
      date = e => `<p class="date"><b><a href="/timeline/#${e.id}">${when(e.on)}</a></b> ${bare(e.text)}</p>`;
    const history = () =>
      html(
        `<div class="body story">${f.prose(rows('body'), x.body)}`,
        x.picture && picture(x.picture),
        dates.length > 0 && '<h3>On the timeline</h3>',
        dates.slice(0, 8).map(date),
        dates.length > 8 && more(`${dates.length - 8} more`, html(dates.slice(8).map(date))),
        '</div>'
      );

    /* Related */
    const others = d.DRUGS.filter(o => o.cls === x.cls && o !== x),
      back = into[ref] ?? [];
    const sameClass = o => `<li>${a('drug-' + o.id)}<span>${o.year}</span></li>`,
      linksHere = b => `<li>${a(b)}<span>${KINDS[byRef[b].kind].title}</span></li>`;
    const kin = [
      others.length > 0 && `<div><h3>Same class</h3>${eight(others, sameClass)}</div>`,
      back.length > 0 && `<div><h3>What links here</h3>${eight(back, linksHere)}</div>`,
      html(
        '<div><h3>Next in the database</h3>',
        prev && `<p>Previous: ${a('drug-' + prev.id)}</p>`,
        next && `<p>Next: ${a('drug-' + next.id)}</p>`,
        !n && `<p><a href="/compare/?a=${ref}">Compare with another</a></p>`,
        '</div>'
      )
    ].filter(Boolean);
    const related = `<div class="kin${kin.length < 3 ? ' no' : ''}">${html(kin)}</div>`;

    const section = (id, title, inner, cls = '') => inner && box(title, inner, cls, id);
    return html(
      '<div class="drug">',
      lead,
      summary,
      texts,
      n && section('numbers', 'Numbers', numbers()),
      n && section('organs', 'Organs', organs()),
      section('history', 'History', history()),
      section('related', 'Related', related),
      section('sources', 'Sources', f.list(true) + f.rest(x.sources), 'srcs'),
      '</div>'
    );
  };
}
