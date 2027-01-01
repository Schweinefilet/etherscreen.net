// The pages that list things: one table for each kind of entry, the graveyard, the label colors, the timeline, the terms and the sources.
import { KINDS, bare, grouped, sourceKeys } from '../lib.mjs';
import { box, page, table, html, jump, options, when } from './html.mjs';

export function setup(c) {
  const { d, all, a, link, refs, sourceLink, sourceList, classTag, statusTag, label } = c;

  const year = x => `${x.year} <span class="yr">${x.yearIs}</span>`;
  const name = (kind, x) => `<b>${a(`${kind}-${x.id}`)}</b>`;
  // The menus above a table. Each filters one column, counted from 0. js/table.js does the work, so they stay hidden without it.
  const filter = (id, ...menus) =>
    html(
      `<div class="f" data-filter="${id}" hidden>`,
      menus.map(
        ([col, what, any, values]) =>
          `<select data-col="${col}" aria-label="${what}" autocomplete="off"><option value="">${any}</option>${options(values.map(v => [v, v]))}</select>`
      ),
      '</div>'
    );

  // Every list is one table: the name first, then the year, and the first sentence of the entry last
  const list = (kind, heads, cells = () => []) =>
    table(
      [...heads, 'In a line'],
      d[KINDS[kind].list].map(x => [name(kind, x), ...cells(x), bare(x.one)]),
      'stack rows sort',
      true,
      SORTED[kind]
    );
  // The heading that a list is in order of. The other lists have an order of their own.
  const SORTED = { person: 'Life', kit: 'Year', case: 'Year', doc: 'Year' };

  // title is only needed where it differs from the one in tools/lib.mjs
  const LISTS = {
    drug: {
      title: 'Drug database',
      desc: 'Every drug on the site in one table that sorts and filters by year, class and status.',
      table: () =>
        html(
          filter(
            'drugs',
            [4, 'Status', 'Any status', Object.values(d.STATUS).map(s => s[0])],
            [2, 'Class', 'Any class', Object.values(d.CLASSES).map(s => s[0])]
          ),
          table(
            ['Drug', 'Year', 'Class', 'Who', 'Status'],
            d.DRUGS.map(x => [name('drug', x), year(x), classTag(x.cls), x.who, statusTag(x.status)]),
            'stack rows sort drugs',
            true,
            'Year'
          ),
          '<p class="mute">The year is the first patient where a source gives one. ',
          'Where it is something else, such as an approval, the table says so.</p>'
        )
    },
    person: {
      desc: 'The people who made anesthesia, in order of birth.',
      table: () => list('person', ['Person', 'Life', 'Country'], x => [x.life, x.country])
    },
    kit: {
      desc: 'A short list of the things that changed the job.',
      table: () => list('kit', ['Item', 'Year', 'Who'], x => [x.year, x.who])
    },
    case: {
      desc: 'What went wrong, or nearly did, and what changed because of it.',
      table: () => {
        const causes = [...new Set(d.CASES.map(x => d.CAUSES[x.cause]).filter(Boolean))].sort();
        return html(
          filter('cases', [3, 'Cause', 'Any cause', causes]),
          list('case', ['Case', 'Year', 'Where', 'Cause'], x => [x.year, x.where, d.CAUSES[x.cause] ?? ''])
        );
      }
    },
    doc: {
      desc: 'The papers and letters that made the field, with a link to each original.',
      table: () => list('doc', ['Document', 'Year', 'Who'], x => [x.year, x.who])
    },
    place: {
      desc: 'Where it happened, and what is there now.',
      table: () => list('place', ['Place', 'Where'], x => [x.where])
    },
    culture: {
      desc: 'Paintings, films, novels, stamps and words.',
      table: () => list('culture', ['Work', 'Year', 'Kind'], x => [x.year, x.type])
    },
    tech: {
      desc: 'How anesthesia is given, who first did it that way, and what it replaced.',
      table: () => list('tech', ['Technique', 'Year', 'Who'], x => [x.year, x.who])
    },
    idea: {
      desc: 'The concepts behind the work and where they came from.',
      table: () => list('idea', ['Idea', 'Year', 'Who'], x => [x.year, x.who])
    },
    field: { desc: 'One long page for each part of the specialty.', table: () => list('field', ['Field']) },
    job: { desc: 'Who gives anesthesia, how they train and what the work is.', table: () => list('job', ['Subject']) },
    myth: {
      desc: 'What people say, what the evidence says, and where the story came from.',
      table: () => list('myth', ['Myth'])
    },
    hard: {
      desc: 'Who was experimented on, who was left out, and what the profession refused to do.',
      table: () => list('hard', ['Subject'])
    }
  };

  const listPage = kind => {
    const L = LISTS[kind],
      { path, title } = { ...KINDS[kind], ...(L.title && { title: L.title }) };
    return {
      path,
      title,
      section: 'Database',
      desc: L.desc,
      active: path,
      css: 'list.css',
      scripts: ['table.js'],
      body: page(title, `<p>${L.desc}</p>${L.table()}`)
    };
  };

  const graveyard = () => {
    const title = 'The graveyard',
      desc = 'Drugs that were withdrawn, restricted or replaced.',
      rows = d.DRUGS.filter(x => ['lim', 'gone'].includes(x.status)).map(x => [
        name('drug', x),
        year(x),
        statusTag(x.status),
        bare(x.spec?.left ?? '')
      ]);
    return {
      path: 'graveyard',
      title,
      section: 'Drugs',
      desc,
      active: 'drugs',
      css: 'list.css',
      scripts: ['table.js'],
      body: page(
        title,
        `<p>${desc}</p>` + table(['Drug', 'Year', 'Status', 'Why'], rows, 'stack rows sort', true, 'Year')
      )
    };
  };

  const labels = () => {
    const title = 'Label color code',
      desc = 'The colors of American syringe labels and the drugs behind each.',
      noLabel = ['vol', 'old', 'oth'], // gases, drugs from before labels, and the rest have no color of their own
      drugs = cls => d.DRUGS.filter(x => x.cls === cls).map(x => a('drug-' + x.id)),
      colors = Object.keys(d.CLASSES)
        .filter(cls => !noLabel.includes(cls))
        .map(cls => label(cls, `<b>${d.CLASSES[cls][0]}</b>`, `<span class="list">${drugs(cls).join(', ')}</span>`));
    return {
      path: 'labels',
      title,
      section: 'Drugs',
      desc,
      active: 'labels',
      body:
        page(title, `<p>${desc}</p><div class="two">${html(colors)}</div>`) +
        box('Sources', sourceList(d.FIGURES.labelSources))
    };
  };

  // The timeline in parts, each named by its first year
  const ERAS = [0, 1846, 1900, 1920, 1950, 1980, 2000];
  const timeline = () => {
    const desc = `${d.EVENTS.length} dated events in the history of anesthesia.`,
      kinds = [...new Set(d.EVENTS.map(e => e.kind))].sort(),
      eras = ERAS.map((from, i) => {
        const to = (ERAS[i + 1] ?? Infinity) - 1,
          year = e => +e.on.slice(0, 4);
        return {
          id: 'from-' + from,
          name: !from ? `Before ${ERAS[1]}` : to === Infinity ? `Since ${from}` : `${from} to ${to}`,
          events: d.EVENTS.filter(e => year(e) >= from && year(e) <= to)
        };
      });
    const row = e =>
      html(
        `<tr><td><b id="${e.id}">${when(e.on).replaceAll(' ', '&nbsp;')}</b></td>`,
        `<td>${e.kind}</td><td>${link(e.text)}${refs(e.sources)}</td></tr>`
      );
    const heads = ['Date', 'Kind', 'What happened'].map(h => `<th scope="col">${h}</th>`);
    return {
      path: 'timeline',
      title: 'Timeline',
      section: 'History',
      desc,
      active: 'timeline',
      css: 'list.css',
      scripts: ['table.js'],
      body: page(
        'Timeline',
        html(
          `<p>${desc}</p>`,
          filter('timeline', [1, 'Kind', 'Everything', kinds]),
          jump(
            'Eras',
            eras.map(e => [e.id, e.name])
          ),
          `<table class="stack rows dates"><thead><tr>${html(heads)}</tr></thead>`,
          eras.map(e =>
            html(
              `<tbody id="${e.id}"><tr class="era"><th colspan="3" scope="rowgroup">${e.name}</th></tr>`,
              e.events.map(row),
              '</tbody>'
            )
          ),
          '</table>'
        )
      )
    };
  };

  const terms = () => {
    const title = 'Terms and slang',
      desc = `${d.TERMS.length} words from the operating room, explained.`,
      letters = {}, // the first term under each letter
      rows = d.TERMS.map(t => `<p id="${t.id}"><b>${t.name}</b><br>${link(t.text)}${refs(t.sources)}</p>`);
    for (const t of d.TERMS) letters[t.name.replace(/^The /i, '')[0].toUpperCase()] ??= t.id;
    return {
      path: 'terms',
      title,
      section: 'Reference',
      desc,
      active: 'terms',
      css: 'list.css',
      body: page(
        title,
        `<p>${desc}</p>${jump(
          'A to Z',
          Object.entries(letters).map(([l, id]) => [id, l])
        )}<div class="body terms">${html(rows)}</div>`
      )
    };
  };

  const GRADES = {
    A: 'Primary papers, courts, coroners, regulators and archives',
    B: 'Scholarly histories, reviews, museums and societies',
    C: 'Journalism',
    D: 'Encyclopedias, blogs and forums'
  };
  const sources = () => {
    const used = sourceKeys(d)
        .map(k => [k, d.SOURCES[k]])
        .sort((x, y) => x[1][0].localeCompare(y[1][0])),
      total = grouped(used.length),
      // A document at a second address keeps one line, with both links
      again = k =>
        Object.keys(d.SAME)
          .filter(s => d.SAME[s] === k)
          .map(s => `. Also ${sourceLink(s)}`),
      jumps = Object.entries(GRADES).map(([g, words]) => `<a href="#${g.toLowerCase()}">${words}</a>`),
      graded = Object.entries(GRADES).map(([g, words]) => {
        const items = used.filter(s => s[1][2] === g).map(([k]) => `<li>${sourceLink(k)}${html(again(k))}</li>`);
        return box(`${g}. ${words}`, `<ul class="links cols2">${html(items)}</ul>`, '', g.toLowerCase());
      }),
      split = all.filter(e => e.x.disagree).map(e => `<li>${a(e.ref)}. ${bare(e.x.disagree)}</li>`);
    return {
      path: 'sources',
      title: 'Sources',
      section: 'Reference',
      desc: `All ${total} sources, by kind.`,
      active: 'sources',
      body: html(
        page(
          'Sources',
          `<p>${total} sources, by kind. <a href="/method/">How they are used</a>.</p><p>${jumps.join(' | ')}</p>`
        ),
        graded,
        box('Where the sources disagree', `<ul class="links">${html(split)}</ul>`)
      )
    };
  };

  return { listPage, more: () => [graveyard(), labels(), timeline(), terms(), sources()] };
}
