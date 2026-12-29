// The page of one entry. Drugs have their own layout in drug.mjs. The rest have the text on the left, facts and links on the right.
import { KINDS, bare, slug } from '../lib.mjs';
import { box, page, html, dl, folded, when, esc } from './html.mjs';
import * as drugs from './drug.mjs';

const HEADS = { happened: 'What happened', why: 'Why', changed: 'What changed' };

export function setup(c, countries) {
  const { d, SITE, byRef, a, notes, ledger, picture, sourceList, eventsOf, into, short } = c;
  const drugPage = drugs.setup(c);

  // An entry names its teachers or its students. Either way both people show the link.
  const kin = (x, mine, theirs) => {
    const ids = [...(x[mine] ?? []), ...d.PEOPLE.filter(p => p[theirs]?.includes(x.id)).map(p => p.id)];
    return [...new Set(ids)].map(id => a('person-' + id)).join(', ');
  };

  // The rows of the Facts box. A row with no value is left out.
  const FACTS = {
    person: x => [
      ['Life', x.life],
      ['Country', x.country],
      ['Teachers', kin(x, 'teachers', 'students')],
      ['Students', kin(x, 'students', 'teachers')]
    ],
    kit: x => [
      ['Year', `${x.year} <span class="yr">${x.yearIs}</span>`],
      ['Who', x.who]
    ],
    case: x => [
      ['Year', x.year],
      ['Where', x.where],
      ['Cause', d.CAUSES[x.cause]],
      ['Field', x.field && byRef['field-' + x.field] ? a('field-' + x.field) : undefined]
    ],
    tech: x => [
      ['Year', x.year],
      ['Who', x.who]
    ],
    idea: x => [
      ['Year', x.year],
      ['Who', x.who]
    ],
    place: x => [
      ['Where', x.where],
      ['Open to visitors', x.open],
      ['Checked', x.checked && when(x.checked)]
    ],
    doc: x => [
      ['Year', x.year],
      ['Who', x.who],
      ['Read it', x.link ? `<a href="${esc(x.link)}">The original</a>` : undefined]
    ],
    culture: x => [
      ['Year', x.year],
      ['Kind', x.type]
    ],
    country: x => countries.facts(x)
  };

  // What search engines are told. Anything not listed is an Article.
  const birth = x => x.born && x.life.includes(x.born) && !/ and /.test(x.name) && { birthDate: String(x.born) };
  const death = x => x.died && x.life.includes(x.died) && { deathDate: String(x.died) };
  const TYPES = {
    person: x => ({ '@type': 'Person', name: x.name, ...birth(x), ...death(x) }),
    drug: x => ({
      '@type': 'Drug',
      name: x.name,
      ...(x.spec?.aka && { alternateName: bare(x.spec.aka) })
    }),
    place: x => ({
      '@type': 'Place',
      name: x.name,
      address: x.where,
      ...(x.lat && { geo: { '@type': 'GeoCoordinates', latitude: +x.lat, longitude: +x.lon } })
    })
  };

  function columns(kind, x, { ref, f, rows, prev, next }) {
    const K = KINDS[kind],
      facts = FACTS[kind]?.(x) ?? [],
      dates = eventsOf(ref),
      back = into[ref] ?? [],
      step = (word, y) => `<span>${y ? `${word}: ${a(`${kind}-${y.id}`)}` : ''}</span>`;

    // A long page has a list of its parts: beside the text on a wide screen, folded under the first line on a narrow one
    const heads = rows(K.parts[0]).flatMap(r => r.head ?? []),
      contents =
        heads.length > 2 &&
        `<ul class="links">${html(heads.map(h => `<li><a href="#${slug(h)}">${esc(h)}</a></li>`))}</ul>`;

    // Drawn in the order of the page, because the footnotes are numbered as they are drawn
    const text = html(
      '<div class="body">',
      `<div class="one">${f.prose(rows('one'), x.one)}</div>`,
      contents && `<details class="narrow"><summary>On this page</summary>${contents}</details>`,
      K.parts.map(p => (K.parts.length > 1 ? `<h2>${HEADS[p]}</h2>` : '') + f.prose(rows(p), x[p])),
      '</div>',
      `<div class="pn">${step('Previous', prev)}${step('Next', next)}</div>`
    );
    const left = html(
      page(x.name, text),
      x.disagree && box('Where the sources disagree', f.prose(rows('disagree'), x.disagree)),
      kind === 'country' && countries.ranking(x)
    );
    const sources = f.list()
      ? box('Sources', f.list() + f.rest(x.sources), 'srcs')
      : x.sources?.length
        ? box('Sources', sourceList(x.sources))
        : '';

    const date = e => `<p><b><a href="/timeline/#${e.id}">${when(e.on)}</a></b><br>${bare(e.text)}</p>`;
    const backLink = b => `<li>${a(b)}<span>${KINDS[byRef[b].kind].title}</span></li>`;
    const right = html(
      x.picture && picture(x.picture),
      facts.some(r => r[1]) && box('Facts', dl(facts)),
      kind === 'country' && countries.onSite(x),
      dates.length > 0 &&
        box(
          'On the timeline',
          folded(dates, l => html(l.map(date)))
        ),
      back.length > 0 &&
        box(
          'What links here',
          folded(back, l => `<ul class="d">${html(l.map(backLink))}</ul>`)
        ),
      kind === 'person' && `<p class="more"><a href="/compare/?a=${ref}">Compare with another</a></p>`,
      kind === 'country' && countries.links(x)
    );
    return html(
      `<div class="cols${contents ? ' essay' : ''}"><div>${left}${sources}</div><div>${right}</div>`,
      contents && box('On this page', contents, 'toc'),
      '</div>'
    );
  }

  return function entryPage(kind, x) {
    const K = KINDS[kind],
      L = ledger(kind, x.id) ?? [],
      list = d[K.list],
      i = list.indexOf(x),
      parts = {
        ref: `${kind}-${x.id}`,
        f: notes(kind === 'drug' && d.STUDY?.[x.id] ? (d.STUDY_LOCATORS[x.id] ?? {}) : null),
        rows: p => L.filter(r => r.part === p),
        prev: list[i - 1],
        next: list[i + 1]
      };
    return {
      path: `${K.path}/${x.id}`,
      title: x.name,
      section: K.title,
      desc: short(x.one.length > 60 ? x.one : x.one + ' ' + x[K.parts[0]]),
      body: kind === 'drug' ? drugPage(x, parts) : columns(kind, x, parts),
      ...(kind === 'drug' && { css: 'drug.css', study: !!d.STUDY?.[x.id] }),
      ld: [
        {
          '@context': 'https://schema.org',
          ...(TYPES[kind]?.(x) ?? { '@type': 'Article', headline: x.name }),
          description: short(x.one),
          url: `${SITE}/${K.path}/${x.id}/`
        }
      ],
      crumb: [K.path, K.title],
      active: K.path
    };
  };
}
