import { KINDS, bare, cites, linksIn, drugPassages } from '../lib.mjs';
import { citations, missing } from '../numbers.mjs';
import { box, html, when, esc } from './html.mjs';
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

// The boxes of a drug with more to say, in reading order. The keys are their addresses. The names are those of the other drug pages.
// The major hazard of a drug is in the box "hazard", with its title in STUDY_NOTES. Propofol keeps the older address "pris".
export const sections = {
  glance: 'Summary',
  dose: 'Standard dose',
  works: 'How it works',
  effects: 'What it does',
  indications: 'What it is used for',
  disagree: 'Where the sources disagree',
  numbers: 'Numbers',
  organs: 'Organs',
  adverse: 'Side effects',
  pris: 'Propofol infusion syndrome',
  hazard: 'Main hazard',
  precautions: 'Warnings',
  populations: 'Age, pregnancy, liver and kidneys',
  monitoring: 'Monitoring',
  interactions: 'With other drugs',
  toxicity: 'Overdose',
  chemistry: 'In the vial',
  history: 'History',
  related: 'Related',
  sources: 'Sources'
};
// Boxes that share a row on a wide screen
const shared = [
  ['works', 'effects'],
  ['indications', 'disagree'],
  ['adverse', 'pris', 'hazard'],
  ['precautions', 'populations'],
  ['interactions', 'toxicity', 'chemistry']
];
// Here the sentences moved over from the short text come after the others
const movedLast = ['indications', 'chemistry'];

export function setup(c) {
  const { d, SPEC, SEARCHED, byRef, into, link, a, statusTag, classTag, syringe, picture, molecule, eventsOf } = c;
  const T = d.NUMBER_TEXT;

  // f holds the footnotes and rows(part) the rows of the ledger. Footnotes are numbered in the order they are drawn.
  return function drugPage(x, { ref, f, rows, prev, next }) {
    const study = d.STUDY?.[x.id],
      own = d.STUDY_NOTES?.[x.id] ?? {},
      titleOf = id => (id === 'hazard' && own.hazard) || sections[id];
    const n = d.NUMBERS.drugs.find(a => a.id === x.id),
      doseName = x.status === 'gone' ? 'Dose when it was in use' : 'Standard dose',
      noteOn = k => esc(tidy(T.notes[x.id + '.' + k])),
      marks = keys => (keys.length ? f.mark(keys) : '');

    // One paragraph for the sentences up to the next "para". A number stands after the last sentence of its source.
    const paragraphs = claims =>
      html(
        claims.map((claim, i) => {
          const next = claims[i + 1],
            last = !next || next.para;
          return html(
            i === 0 || claim.para ? '<p>' : ' ',
            `<span id="study-${claim.id}">`,
            claim.source === 'samhsaHelp'
              ? esc(claim.text).replace(
                  'SAMHSA’s National Helpline',
                  `<a href="${esc(d.SOURCES[claim.source][1])}">SAMHSA’s National Helpline</a>`
                )
              : esc(claim.text),
            '</span>',
            (last || next.source !== claim.source) && f.mark([claim.source]),
            last && '</p>'
          );
        })
      );
    const claimsIn = id => (study ?? []).filter(claim => claim.section === id && !claim.group);

    /* Text and facts */
    const opening = `<div class="one">${f.prose(rows('one'), x.one)}</div>`;
    const drawing = molecule(x, rows, f);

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
      ...['replacedBy', 'left', 'aka', 'short', 'mac', 'bloodGas', 'gwp'].map(fact)
    ].filter(Boolean);
    if (m.noWho) notFound.push('Who');
    const lower = t => (/^(WHO|MAC)/.test(t) ? t : t.toLowerCase());
    const factsBox = (top = '') =>
      box(
        'Facts',
        html(
          top,
          '<dl class="facts">',
          facts.map(([k, t]) => `<div><dt>${k}</dt><dd>${t}</dd></div>`),
          '</dl>',
          notFound.length > 0 && `<p class="mute">Not found: ${notFound.map(lower).join(', ')}</p>`
        )
      );
    const lead = () =>
      html(
        `<div class="lead"><section class="box">${syringe(x, true)}<div class="in"><div class="body">${opening}${drawing}</div></div></section>`,
        `${factsBox()}</div>`
      );

    /* Summary and dose */
    const cell = (name, inner, more = '') => `<div${more}><h3>${name}</h3>${inner}</div>`;
    const doseCell = () => {
      const saysRoute =
        /vein|muscle|mouth|skin|breath|inhal|gas|nose|epidural|spinal|infusion|block|patch|vapor|dentist|gum|ether|bottle/i;
      const doses = rows('dose');
      if (doses[0]?.heading) {
        const groups = [];
        for (const row of doses) {
          if (row.heading) groups.push({ heading: row.heading, note: row.note, claims: [] });
          groups.at(-1).claims.push(row);
        }
        return html(
          '<p class="mute">No anesthesiologist has <a href="/method/#checks">reviewed</a> this dose.',
          own.dose && ` <a href="#disagree">${esc(own.dose)}</a>`,
          '</p>',
          '<div class="doses">',
          groups.map(({ heading, claims, note }) =>
            html(
              `<div><h3>${esc(heading)}</h3>`,
              f.prose(claims.map((row, i) => (i ? row : { ...row, para: false }))),
              `<p class="note">${esc(note)}${f.mark(sourcesOf(claims.flatMap(cites)))}</p></div>`
            )
          ),
          '</div>'
        );
      }
      return html(
        !saysRoute.test(x.dose) && x.spec?.route && `<p><b>${bare(x.spec.route)}</b></p>`,
        f.prose(rows('dose'), x.dose),
        '<p class="mute">No anesthesiologist has <a href="/method/#checks">reviewed</a> this dose.</p>'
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
    const doseBox = () =>
      x.dose && cell(doseName, doseCell(), ` class="dose${bare(x.dose).length > 400 ? ' long' : ''}" id="dose"`);
    const strip = () =>
      [
        n?.fields.iv_bolus_onset ? 'iv_bolus_onset' : 'onset',
        n?.fields.iv_bolus_duration ? 'iv_bolus_duration' : 'duration',
        // The final half-life stands in for a missing one, but not when it was measured after an infusion
        !n?.fields.half_life && n?.fields.terminal_half_life && !/infusion/.test(n.fields.terminal_half_life.context)
          ? 'terminal_half_life'
          : 'half_life',
        'target'
      ].map(figureCell);

    /* Numbers and organs */
    const row = (name, route, r) =>
      html(
        `<tr><td>${name}${route ? ` <span class="mute">${esc(route)}</span>` : ''}</td>`,
        `<td>${esc(r.value)}${f.mark(r.sources)}`,
        r.other && `<br>${esc(r.other.text)}${f.mark(r.other.sources)}`,
        `</td><td>${r.studied ? esc(r.studied) : ''}</td></tr>`
      );
    // Behind a line under each table: what was looked for and not found, and the notes on the figures
    const beneath = items => {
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
        !study && `<p>${esc(tidy(n.plain))}</p>`,
        found.length > 0 && '<p>Figures come from different studies. Reference only.</p>',
        found.length > 0 && table('numbers', ['Measure', 'Value', 'Studied in'], `<tbody>${lines}</tbody>`),
        `<div class="under">${beneath(shown)}`,
        '<p class="more"><a href="/numbers/">All drug numbers</a> | ',
        `<a href="/compare/?a=${ref}">Compare with another</a></p></div>`
      );
    };
    const organs = () => {
      const shown = applies('organs');
      const parameters = study?.filter(item => item.section === 'organs' && item.group) ?? [];
      const group = ([direction, title]) => {
        const l = shown.filter(([, v]) => v.direction === direction && !missing(v));
        const extra = parameters.filter(item => item.group === direction);
        return (
          (l.length > 0 || extra.length > 0) &&
          html(
            `<tbody><tr class="group"><th colspan="3" scope="rowgroup">${title}</th></tr>`,
            l.map(([k, v]) => figureRows(n, k, v, T).map(r => row(label(k), '', r))),
            extra.map(({ id, label, direction, text, observation, context, source }) =>
              html(
                `<tr id="study-${id}"><td>${esc(label)}</td><td>${esc(direction)}. ${esc(text)}`,
                observation && ` ${esc(observation)}`,
                `${f.mark([source])}</td><td>${esc(context)}</td></tr>`
              )
            ),
            '</tbody>'
          )
        );
      };
      const groups = html(Object.entries(DIRECTIONS).map(group)),
        rest = beneath(shown);
      return html(
        groups && table('organs', [parameters.length ? 'Organ or parameter' : 'Organ', 'Effect', 'Studied in'], groups),
        rest && `<div class="under">${rest}</div>`
      );
    };

    /* History */
    const history = text => {
      const dates = eventsOf(ref),
        date = e => `<p class="date"><b><a href="/timeline/#${e.id}">${when(e.on)}</a></b> ${bare(e.text)}</p>`;
      return html(
        `<div class="body story">${text}`,
        x.picture && picture(x.picture),
        dates.length > 0 && '<h3>On the timeline</h3>',
        dates.slice(0, 8).map(date),
        dates.length > 8 && more(`${dates.length - 8} more`, html(dates.slice(8).map(date))),
        '</div>'
      );
    };

    /* Related */
    // "Other" is no class, so the drugs in it are not listed as relatives
    const others = x.cls === 'oth' ? [] : d.DRUGS.filter(o => o.cls === x.cls && o !== x),
      back = into[ref] ?? [];
    const sameClass = o => `<li>${a('drug-' + o.id)}<span>${o.year}</span></li>`,
      linksHere = b => `<li>${a(b)}<span>${KINDS[byRef[b].kind].title}</span></li>`;
    const topic = b => ['case', 'myth', 'tech'].includes(byRef[b]?.kind);
    const topics = !study
      ? []
      : [...new Set([...linksIn(x.body), ...linksIn(x.one), ...linksIn(x.works), ...back].filter(topic))];
    const remaining = !study ? back : back.filter(b => !topic(b));
    const kin = [
      topics.length > 0 && `<div><h3>Cases, myths and techniques</h3>${eight(topics, linksHere)}</div>`,
      others.length > 0 && `<div><h3>Same class</h3>${eight(others, sameClass)}</div>`,
      remaining.length > 0 && `<div><h3>What links here</h3>${eight(remaining, linksHere)}</div>`,
      html(
        '<div><h3>Next in the database</h3>',
        prev && `<p>Previous: ${a('drug-' + prev.id)}</p>`,
        next && `<p>Next: ${a('drug-' + next.id)}</p>`,
        !n && `<p><a href="/compare/?a=${ref}">Compare with another</a></p>`,
        '</div>'
      )
    ].filter(Boolean);
    const related = `<div class="kin${kin.length < 3 ? ' no' : ''}">${html(kin)}</div>`;

    /* The short texts share a row on a wide screen, each as wide as its length asks for */
    const text = (id, title, inner) => {
      const length = inner.replace(/<[^>]+>/g, '').length;
      return box(title, inner, '', id).replace('<section', `<section style="flex-grow:${length}"`);
    };

    // Drugs without study data keep the compact reference layout.
    if (!study) {
      const top = lead();
      const glance = [doseBox(), ...strip()].filter(Boolean);
      const summary =
        glance.length > 0 &&
        box('Summary', `<div class="glance${glance.length === 1 ? ' solo' : ''}">${html(glance)}</div>`, '', 'glance');
      const short = html(
        x.works && text('works', 'How it works', f.prose(rows('works'), x.works)),
        x.disagree && text('disagree', 'Where the sources disagree', f.prose(rows('disagree'), x.disagree))
      );
      const texts = short && `<div class="texts">${short}</div>`;

      const section = (id, title, inner, cls = '') => inner && box(title, inner, cls, id);
      return html(
        '<div class="drug">',
        top,
        summary,
        texts,
        n && section('numbers', 'Numbers', numbers()),
        n && section('organs', 'Organs', organs()),
        section('history', 'History', history(f.prose(rows('body'), x.body))),
        section('related', 'Related', related),
        section('sources', 'Sources', f.list(true) + f.rest(x.sources), 'srcs'),
        '</div>'
      );
    }

    /* The long article. Everything is drawn in the order of the page, because the footnotes are numbered as they are drawn. */
    // Sentences of the short text that belong in this section
    const moved = id =>
      html(
        [
          ['works', 'works'],
          ['body', 'history'],
          ['disagree', 'disagree']
        ].flatMap(([part, home]) =>
          drugPassages(rows(part), home)
            .filter(group => group.id === id)
            .map(group => f.prose(group.claims))
        )
      );
    const prose = id =>
      movedLast.includes(id) ? paragraphs(claimsIn(id)) + moved(id) : moved(id) + paragraphs(claimsIn(id));
    const seeAlso = id => {
      const l = claimsIn(id).filter(claim => claim.related);
      return (
        l.length > 0 &&
        `<p class="note">See also: ${l
          .filter((c, i) => l.findIndex(o => o.related === c.related) === i)
          .map(claim => `${a(claim.related)} (${KINDS[byRef[claim.related].kind].title.toLowerCase()})`)
          .join(', ')}</p>`
      );
    };
    const checkedOn = [...new Set((c.ledger('study', x.id) ?? []).flatMap(cites).map(r => r.checked))].sort();
    const write = {
      glance: () => html(paragraphs(claimsIn('glance')), `<div class="glance">${html(strip())}</div>`),
      dose: () => x.dose && doseCell(),
      organs: () => html(n && organs(), prose('organs')),
      numbers: () =>
        html(
          n && numbers(),
          ['early-fall', 'long-fall'].every(id => study.some(claim => claim.id === id)) && declineFigure(x),
          prose('numbers')
        ),
      history: () => history(prose('history')),
      related: () => related,
      sources: () =>
        html(
          `<p>Sources last checked ${when(checkedOn.at(-1))}. No clinician review is documented for this page.</p>`,
          f.list(true),
          f.rest(x.sources)
        )
    };
    const top = lead(),
      done = new Set();
    const inner = id => html(write[id]?.() ?? prose(id), seeAlso(id));
    const boxes = Object.keys(sections).map(id => {
      if (done.has(id)) return '';
      const row = shared.find(l => l.includes(id));
      if (!row) {
        const filled = inner(id);
        return filled && box(titleOf(id), filled, id === 'sources' ? 'srcs' : '', id);
      }
      row.forEach(k => done.add(k));
      const filled = row.map(k => [k, inner(k)]).filter(([, t]) => t);
      return filled.length > 0 && `<div class="texts">${html(filled.map(([k, t]) => text(k, titleOf(k), t)))}</div>`;
    });
    return html('<div class="drug study">', top, boxes, '</div>');
  };
}

// Drawn only for a drug whose sources describe both curves, in the sentences early-fall and long-fall. Drawing coordinates only. Both curves start at their own level.
const declineFigure = ({ name }) => `<figure class="decline">
  <svg viewBox="0 0 300 182" role="img" aria-labelledby="curve-title">
    <title id="curve-title">Plasma ${esc(name.toLowerCase())} falls steeply at first after a single bolus, and more slowly after a prolonged infusion</title>
    <text x="5" y="16">Plasma level</text>
    <path d="M44 29V145H294" fill="none" stroke="currentColor"/>
    <path d="M45 36C62 121 105 127 288 136" stroke="currentColor" fill="none" stroke-width="3"/>
    <path d="M45 36C96 91 174 99 288 111" stroke="var(--link)" fill="none" stroke-width="3" stroke-dasharray="8 4"/>
    <text x="294" y="84" text-anchor="end">Prolonged infusion</text><text x="66" y="139">Bolus</text>
    <text x="43" y="166">Stop</text><text x="294" y="166" text-anchor="end">Time</text>
  </svg>
  <figcaption>Plasma levels after ${esc(name.toLowerCase())} is stopped. The drawing has no scale, and each line starts at its own level. It cannot predict a waking time.</figcaption>
</figure>`;
