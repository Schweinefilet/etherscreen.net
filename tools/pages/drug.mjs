// Keep the original citation allocation order even when a passage moves on the page.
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

export const sections = {
  identity: 'Identity and structure',
  glance: 'High yield',
  effects: 'Effect profile',
  indications: 'Indications',
  works: 'Mechanism',
  disagree: 'Where the sources disagree',
  organs: 'Organ effects',
  numbers: 'Pharmacokinetics',
  dose: 'Dosing',
  adverse: 'Adverse effects',
  precautions: 'Contraindications and precautions',
  interactions: 'Interactions',
  populations: 'Special populations',
  toxicity: 'Toxicity and reversal',
  pris: 'Propofol infusion syndrome (PRIS)',
  monitoring: 'Monitoring',
  reasoning: 'Clinical reasoning and pearls',
  alternatives: 'Alternatives',
  practice: 'Practice',
  chemistry: 'Chemistry and formulation',
  history: 'History',
  related: 'Related cases, myths and techniques',
  sources: 'Sources and review status'
};

export const levels = { intro: 'Introductory', student: 'Medical student', advanced: 'Advanced' };
export const effectStates = ['Present', 'Absent', 'Variable', 'Unknown', 'Inapplicable'];

// The ordered list itself is the text equivalent. Only the connecting arrows are decorative.
function mechanism(steps, answer) {
  if (!steps.length) return '';
  return html(
    '<label class="levels" hidden>Explanation level <select>',
    Object.entries(levels).map(([key, name]) =>
      `<option value="${key}"${key === 'student' ? ' selected' : ''}>${name}</option>`
    ),
    '</select></label>',
    Object.entries(levels).map(([key, name]) => html(
      `<figure data-level="${key}"><figcaption>${name} mechanism diagram</figcaption><ol>`,
      steps.filter(step => step.level === key).map((step, i) =>
        `<li>${i ? '<span aria-hidden="true">↓ </span>' : ''}<strong>${esc(step.label)}</strong>${answer(step)}</li>`
      ),
      '</ol></figure>'
    ))
  );
}

export function setup(c) {
  const { d, SPEC, SEARCHED, byRef, into, link, a, statusTag, classTag, syringe, picture, molecule, eventsOf } = c;
  const T = d.NUMBER_TEXT;

  // f holds the footnotes and rows(part) the rows of the ledger. Footnotes are numbered in the order they are drawn.
  return function drugPage(x, { ref, f, rows, prev, next }) {
    const study = d.STUDY?.[x.id];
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
      `<div class="lead"><section class="box">${syringe(x, true)}<div class="in"><div class="body">${one}</div></div></section>`,
      `${factsBox}</div>`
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
          '<p class="mute">No anesthesiologist has <a href="/method/#checks">reviewed</a> this dose. Original units retained. <a href="#disagree">Check the age discrepancy.</a></p>',
          groups.map(({ heading, claims, note }) => html(
            `<h4>${esc(heading)}</h4>`,
            claims.map(row => f.prose([row])).join(' '),
            `<p class="key">${esc(note)}${f.mark(sourcesOf(claims.flatMap(cites)))}</p>`
          ))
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
    const dose =
      x.dose &&
      cell(
        doseName,
        doseCell(),
        study ? ' class="dose"' : ` class="dose${bare(x.dose).length > 400 ? ' long' : ''}" id="dose"`
      );
    const [onset, duration, halfLife, target] = [
      n?.fields.iv_bolus_onset ? 'iv_bolus_onset' : 'onset',
      n?.fields.iv_bolus_duration ? 'iv_bolus_duration' : 'duration',
      'half_life', 'target'
    ].map(figureCell);

    // Group adjacent rows before rendering so shared footnotes stay together.
    const content = {};
    const distribute = (part, fallback) => {
      const groups = study ? drugPassages(rows(part), fallback) : [];
      if (!groups.length && x[part]) content[fallback] = f.prose(rows(part), x[part]);
      for (const { id, claims } of groups) content[id] = html(content[id], f.prose(claims));
    };
    distribute('works', 'works');
    if (x.disagree) content.disagree = f.prose(rows('disagree'), x.disagree);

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
      const parameters = study?.filter(item => item.section === 'organs' && item.group) ?? [];
      const group = ([direction, title]) => {
        const l = shown.filter(([, v]) => v.direction === direction && !missing(v));
        const extra = parameters.filter(item => item.group === direction);
        return (
          (l.length > 0 || extra.length > 0) &&
          html(
            `<tbody><tr class="group"><th colspan="3" scope="rowgroup">${title}</th></tr>`,
            l.map(([k, v]) => figureRows(n, k, v, T).map(r => row(label(k), '', r))),
            extra.map(({ id, label, direction, text, observation, context, source }) => html(
              `<tr id="study-${id}"><td>${esc(label)}</td><td><b>${esc(direction)}.</b> ${esc(text)}`,
              observation && ` <strong>${esc(observation)}</strong>`,
              `${f.mark([source])}</td><td>${esc(context)}</td></tr>`
            )),
            '</tbody>'
          )
        );
      };
      const groups = html(Object.entries(DIRECTIONS).map(group)),
        rest = under(shown);
      return html(
        groups && table('organs', [parameters.length ? 'Organ or parameter' : 'Organ', 'Effect', 'Studied in'], groups),
        rest && `<div class="under">${rest}</div>`
      );
    };

    if (n) {
      content.numbers = numbers();
      content.organs = organs();
    }

    /* History */
    const dates = eventsOf(ref),
      date = e => `<p class="date"><b><a href="/timeline/#${e.id}">${when(e.on)}</a></b> ${bare(e.text)}</p>`;
    distribute('body', 'history');
    content.history = html(
      `<div class="body story">${content.history}`,
      x.picture && picture(x.picture),
      dates.length > 0 && '<h3>On the timeline</h3>',
      dates.slice(0, 8).map(date),
      dates.length > 8 && more(`${dates.length - 8} more`, html(dates.slice(8).map(date))),
      '</div>'
    );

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
      topics.length > 0 && `<div><h3>Further reading</h3>${eight(topics, linksHere)}</div>`,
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

    // Drugs without study data keep the compact reference layout.
    if (!study) {
      const glance = [dose, onset, duration, halfLife, target].filter(Boolean);
      const summary =
        glance.length > 0 &&
        box('Summary', `<div class="glance${glance.length === 1 ? ' solo' : ''}">${html(glance)}</div>`, '', 'glance');
      /* The short texts share a row on a wide screen, each as wide as its length asks for */
      const text = (id, title, inner) => {
        const length = inner.replace(/<[^>]+>/g, '').length;
        return box(title, inner, '', id).replace('<section', `<section style="flex-grow:${length}"`);
      };
      const short = html(
        x.works && text('works', 'How it works', content.works),
        x.disagree && text('disagree', 'Where the sources disagree', content.disagree)
      );
      const texts = short && `<div class="texts">${short}</div>`;

      const section = (id, title, inner, cls = '') => inner && box(title, inner, cls, id);
      return html(
        '<div class="drug">',
        lead,
        summary,
        texts,
        n && section('numbers', 'Numbers', content.numbers),
        n && section('organs', 'Organs', content.organs),
        section('history', 'History', content.history),
        section('related', 'Related', related),
        section('sources', 'Sources', f.list(true) + f.rest(x.sources), 'srcs'),
        '</div>'
      );
    }

    const evidence = c.ledger('study', x.id) ?? [];
    const answer = ({ id, text, source, status }) =>
      `<p id="study-${id}">${status ? `<strong>${esc(status)}.</strong> ` : ''}${esc(text)}${f.mark([source])}</p>`;
    content.works = html(content.works, mechanism(study.filter(c => c.level), answer));
    for (const claim of study) {
      const { section, label, level, group } = claim;
      if (level || group || ['early-fall', 'long-fall'].includes(claim.id)) continue;
      const relatedEntry = byRef[claim.related];
      const body = html(
        answer(claim),
        relatedEntry && `<p>${a(claim.related, esc(KINDS[relatedEntry.kind].title + ' · ' + relatedEntry.x.name))}</p>`
      );
      const fold = claim.expand || section === 'practice' || (section === 'reasoning' && label);
      const item = fold ? more(esc(label), body) : label ? cell(esc(label), body) : body;
      content[section] = html(content[section], item);
    }
    if (study.some(c => c.status)) {
      content.effects = html(content.effects, '<p class="key">Absent means no reliable clinical effect. Variable means the effect can differ. Unknown means evidence is insufficient. Inapplicable means the question does not apply.</p>');
    }
    const strip = (...cells) => {
      const items = html(cells);
      return items && `<div class="glance">${items}</div>`;
    };
    content.glance = strip(target, onset, content.glance);
    content.effects = strip(content.effects, duration);
    const curves = ['early-fall', 'long-fall'].map(id => study.find(c => c.id === id));
    if (curves.every(Boolean)) content.numbers += declineGraph(curves, answer);
    if (halfLife) content.numbers = html(halfLife, content.numbers);
    if (dose) content.dose = dose;
    content.related = related;

    const reversal = study.find(c => c.id === 'reversal');
    if (content.toxicity && reversal)
      content.toxicity += `<p><a href="#study-reversal">Reversal</a> · ${esc(reversal.text)}${f.mark([reversal.source])}</p>`;
    const datesChecked = [...new Set(evidence.flatMap(cites).map(r => r.checked))].sort();
    const verified = datesChecked.length
      ? `<p>Study notes only. Sources checked ${datesChecked.map(esc).join(', ')}.</p>`
      : '';
    content.sources = html(
      verified,
      '<p>No clinician review is documented for the study notes or dosing.</p>',
      f.list(true),
      f.rest(x.sources)
    );

    const titles = { ...sections };
    if (!topics.length) titles.related = 'Related';
    if (dose && !content.glance) content.dose = `<div id="glance">${dose}</div>`;
    const shown = Object.keys(titles).filter(id => id === 'identity' || content[id]);
    const links = html(shown.map(id => `<a href="#${id}">${titles[id]}</a>`));
    return html(
      '<div class="drug study">',
      `<details class="contents box"><summary>Jump to section</summary>${links}</details>`,
      '<div class="reading">',
      shown.map(id =>
        id === 'identity'
          ? `<div id="identity">${lead}</div>`
          : box(titles[id], content[id], id === 'sources' ? 'srcs' : '', id)
      ),
      '</div></div>'
    );
  };
}

// Drawing coordinates only. Both curves start at their own end-of-administration level.
function declineGraph(curves, answer) {
  return `<fieldset class="decline">
    <legend>Propofol after administration stops</legend>
    <p>Qualitative drawing. Both axes are relative and unitless. Each line starts at its own initial level. The lines cannot predict a waking time.</p>
    <label><input type="radio" name="trace" checked> Both lines</label>
    <label><input type="radio" name="trace" value="bolus"> Bolus (solid)</label>
    <label><input type="radio" name="trace" value="infusion"> Prolonged infusion (dashed)</label>
    <svg viewBox="0 0 300 182" role="img" aria-labelledby="curve-title" aria-describedby="curve-text">
      <title id="curve-title">Relative plasma propofol over time after a bolus or prolonged infusion</title>
      <desc id="curve-text">The solid line falls sharply at first. The dashed line can fall more slowly. The table explains both patterns.</desc>
      <text x="5" y="16">Plasma concentration (relative)</text>
      <text x="3" y="42">High</text><text x="3" y="144">Low</text>
      <path d="M44 29V145H294" fill="none" stroke="currentColor"/>
      <path class="bolus" d="M45 36C62 121 105 127 288 136" stroke="currentColor" fill="none" stroke-width="3"/>
      <path class="infusion" d="M45 36C96 91 174 99 288 111" stroke="var(--link)" fill="none" stroke-width="3" stroke-dasharray="8 4"/>
      <text x="43" y="166">Stop</text><text x="165" y="166" text-anchor="middle">Time (relative)</text>
      <text x="294" y="166" text-anchor="end">Later</text>
    </svg>
    <table><caption>How plasma levels change after stopping</caption>
    <thead><tr><th scope="col">Setting</th><th scope="col">Pattern</th></tr></thead>
    <tbody>${curves.map(c => `<tr><th scope="row">${esc(c.label)}</th><td>${answer(c)}</td></tr>`).join('')}</tbody>
    </table></fieldset>`;
}
