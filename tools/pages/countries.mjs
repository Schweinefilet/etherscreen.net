// The countries and the access map. The figures are in data/workforce.js, the written histories in data/countries.js.
import { KINDS, slug } from '../lib.mjs';
import { box, page, table, html, bars, dl, folded, esc } from './html.mjs';

const MINIMUM = 5; // doctors per 100,000 people, as the World Federation recommends
const PER = 'Doctors who give anesthesia, per 100,000 people';
const thousands = n => n.toLocaleString('en-US');

export function setup(c) {
  const { d, all, a, link, notes, sourceList } = c;

  /* One object per place: its name and shape from data/world.js, its figures from data/workforce.js */
  const places = Object.entries(d.WORLD.places).map(([code, [name, shape, dot]]) => {
    const w = d.WORKFORCE[code];
    return { code, name, id: slug(name), shape, dot, ...w, value: w?.rate ?? w?.rate2016 };
  });
  const byCode = Object.fromEntries(places.map(p => [p.code, p])),
    known = places.filter(p => p.value !== undefined).sort((x, y) => x.name.localeCompare(y.name)),
    rated = [...known].sort((x, y) => y.value - x.value),
    written = Object.fromEntries(d.COUNTRIES.map(x => [x.id, x])),
    rank = p => rated.indexOf(p) + 1;
  const change = p => (p.rate !== undefined && p.rate2016 > 0 ? (p.survey ?? p.rate) / p.rate2016 : undefined);
  const percent = p => {
    const ratio = change(p);
    if (ratio === undefined) return '';
    const delta = (ratio - 1) * 100;
    return `${delta > 0 ? '+' : ''}${Number(delta.toFixed(1))}%`;
  };
  const hasChange = known.some(p => change(p) !== undefined);

  const to = (k, words) => `<a href="${esc(d.SOURCES[k][1])}">${esc(words)}</a>`,
    toCountry = p => `<a href="/countries/${p.id}/">${p.name}</a>`,
    old = p => (p.rate === undefined ? ' <span class="yr">2016</span>' : ''); // marks a figure from the older survey

  const countryFacts = p => {
    const per = `${p.value} per 100,000 people`,
      total = p.rate !== undefined && p.doctors ? `, ${thousands(p.doctors)} in all` : '',
      source = p.from
        ? `${to(p.fromSource, p.from[0].toUpperCase() + p.from.slice(1))}. The ${to('gaws', '2024 survey')} says ${p.survey}`
        : to('gaws', p.rate === undefined ? '2016 workforce survey' : '2024 workforce survey');
    return [
      ['Doctors who give anesthesia', per + total],
      ['Source', source],
      ['Nurses and others', p.others === undefined ? 'Not reported' : `${p.others} per 100,000 people`],
      [
        'In the 2016 survey',
        p.rate === undefined || p.rate2016 === undefined ? undefined : `${p.rate2016} per 100,000 people`
      ],
      ['Change since 2016', change(p) === undefined ? undefined : percent(p) + (p.from ? ' between surveys' : '')],
      [
        'Second source',
        p.second ? `${link(p.second.text)} ${to(p.second.source, d.SOURCES[p.second.source][0])}` : undefined
      ],
      ['Rank', `${rank(p)} of ${rated.length}`],
      ['Minimum', `${p.value >= MINIMUM ? 'Meets' : 'Below'} the recommended ${MINIMUM} per 100,000`]
    ];
  };

  /* Entries that belong to a country, by the place or country they name */
  const ALSO = { IRN: ['Persia'], GBR: ['England', 'Scotland', 'Wales', 'Northern Ireland', 'Britain', 'London'] };
  const belongs = p =>
    all.filter(({ kind, x }) => {
      if (['country', 'page'].includes(kind)) return false;
      if (x.countries?.includes(p.code)) return true;
      const named = String(x.country ?? x.where ?? '')
        .split(/, (?:then|born in) |, | then /)
        .map(s => s.trim());
      return named.some(s => s === p.name || ALSO[p.code]?.includes(s));
    });

  /* The boxes of a country page */
  const ranking = p => {
    const i = rated.indexOf(p),
      near = rated.slice(Math.max(0, i - 2), i + 3);
    return box('Next to it in the ranking', `<p>${PER}</p>` + bars(near.map(n => [toCountry(n) + old(n), n.value])));
  };
  const onSite = p => {
    const l = belongs(p),
      row = e => `<li>${a(e.ref)}<span>${KINDS[e.kind].title}</span></li>`;
    return l.length
      ? box(
          'On this site',
          folded(l, l => `<ul class="d">${html(l.map(row))}</ul>`)
        )
      : '';
  };
  const links = p =>
    html(
      `<p class="more"><a href="/access/?c=${p.code.toLowerCase()}">Show it on the map</a><br>`,
      `<a href="/compare/?a=country-${p.id}">Compare with another</a></p>`
    );

  // A country without a written history: the same page, with sentences worked out from its figures
  const plainCountry = p => {
    const f = notes(),
      are = p.value === 1 ? 'is 1 doctor who gives' : `are ${p.value} doctors who give`,
      survey = p.rate === undefined ? ', by the 2016 survey' : '',
      text = html(
        '<div class="body"><div class="one">',
        `<p>There ${are} anesthesia for every 100,000 people here${survey}.${f.mark([p.from ? p.fromSource : 'gaws'])}</p>`,
        '</div>',
        `<p>That is number ${rank(p)} of the ${rated.length} places with a figure. `,
        `It ${p.value >= MINIMUM ? 'meets' : 'is below'} the minimum of ${MINIMUM} that the `,
        `World Federation of Societies of Anaesthesiologists recommends.${f.mark(['wfsa5'])}</p>`,
        '</div>'
      );
    const left = page(p.name, text) + ranking(p) + box('Sources', f.list(), 'srcs'),
      right = box('Facts', dl(countryFacts(p))) + onSite(p) + links(p);
    return {
      path: `countries/${p.id}`,
      title: p.name,
      section: 'Countries',
      desc: `Anesthesia in ${p.name}: ${p.value} doctors for every 100,000 people, and how that compares.`,
      active: 'countries',
      crumb: ['countries', 'Countries'],
      body: `<div class="cols"><div>${left}</div><div>${right}</div></div>`
    };
  };

  const countryList = () => {
    const rows = known.map(p => {
      return [
        written[p.id] ? `<b>${toCountry(p)}</b>` : toCountry(p),
        p.value + (p.rate === undefined ? ' (2016)' : ''),
        p.others ?? 'Not reported',
        ...(hasChange ? [percent(p)] : [])
      ];
    });
    const intro = html(
      `<p>${PER}. `,
      hasChange && 'Change compares the two surveys. Japan and Tanzania use national figures in the Doctors column. ',
      d.COUNTRIES.length > 0 && 'Names in bold have a written history. ',
      '<a href="/access/">See the map</a>.</p>'
    );
    return {
      path: 'countries',
      title: 'Countries',
      section: 'World',
      desc: `${known.length} countries and who gives anesthesia in each.`,
      active: 'countries',
      css: 'list.css',
      scripts: ['table.js'],
      body: page(
        'Countries',
        intro +
          table(
            ['Country', 'Doctors', 'Nurses and others', ...(hasChange ? ['Change since 2016'] : [])],
            rows,
            'stack rows labeled sort',
            true,
            'Country'
          )
      )
    };
  };

  /* The access map. js/map.js draws it into the empty svg from js/world.json. */
  const KEY = ['Under 1', '1 to 3', '3 to 5', '5 to 10', '10 to 20', '20 or more']; // the steps are in js/map.js
  const map = () => {
    const short = known.filter(p => p.value < MINIMUM).length;
    return html(
      '<div class="map" id="map">\n',
      '<p class="map-lead">Doctors who give anesthesia, for every 100,000 people. ',
      `The World Federation says a country needs at least ${MINIMUM}. `,
      `<b>${short} of the ${known.length} places with a figure fall short.</b></p>\n`,
      '<div class="map-tools">',
      '<select id="mf" aria-label="Find a country"><option value="">Find a country</option></select>',
      '<select id="mw" aria-label="What the map shows">',
      '<option value="doctors">Doctors</option>',
      '<option value="everyone">Everyone who gives anesthesia</option>',
      hasChange && '<option value="change">Change since 2016</option>',
      '</select>',
      '<span class="map-zoom">',
      '<button id="mi" aria-label="Zoom in">+</button>',
      '<button id="mo" aria-label="Zoom out">&minus;</button>',
      '<button id="mr">Whole world</button>',
      '</span></div>\n',
      '<div class="map-box">',
      `<svg id="ms" viewBox="0 0 ${d.WORLD.width} ${d.WORLD.height}" role="img" `,
      'aria-label="World map of who gives anesthesia. The same numbers are in the table below."></svg>',
      '<div class="map-tip" id="mt" hidden></div></div>\n',
      '<ul class="map-key" id="mk">',
      KEY.map((words, i) => `<li><i class="k${i}"></i>${words}</li>`),
      '<li><i class="kx"></i>No figure</li></ul>\n',
      '<p class="map-out" id="mp" role="status">Point at a country, or tap one.</p></div>'
    );
  };
  const mapTable = () => {
    const rows = known.map(p => [
      toCountry(p),
      p.rate === undefined ? 'No newer figure' : p.rate + (p.survey === undefined ? '' : ` (survey: ${p.survey})`),
      p.others ?? 'Not reported',
      p.rate2016 ?? '',
      ...(hasChange ? [percent(p)] : [])
    ]);
    return html(
      '<details class="map-table"><summary>Every country in a table</summary>',
      '<div class="scroll" tabindex="0" role="region" aria-label="Table of countries">',
      table(['Country', 'Doctors', 'Nurses and others', '2016 survey', ...(hasChange ? ['Change'] : [])], rows, ''),
      '</div></details>'
    );
  };
  const access = () => {
    const few = d.FIGURES.compare.map(code => byCode[code]).map(p => [toCountry(p) + old(p), p.value]);
    return {
      path: 'access',
      title: 'Access map',
      section: 'World',
      desc: 'Who gives anesthesia, country by country.',
      active: 'access',
      css: 'map.css',
      scripts: ['map.js'],
      body: html(
        page('Access map', map() + mapTable()),
        '<div class="two">',
        box('A few to compare', `<p>${PER}</p>${bars(few, 40)}`),
        box('Sources', sourceList(d.FIGURES.accessSources)),
        '</div>'
      )
    };
  };

  /* For the scripts and the open data */
  const pick = (p, keys) => Object.fromEntries(keys.map(k => [k, p[k]]));
  const FIGURES = ['doctors', 'rate', 'others', 'rate2016', 'survey', 'from'];
  const world = () => ({
    width: d.WORLD.width,
    height: d.WORLD.height,
    places: Object.fromEntries(
      places.map(p => [
        p.code,
        {
          name: p.name,
          id: p.value !== undefined ? p.id : undefined,
          change: change(p),
          ...pick(p, ['shape', 'dot', ...FIGURES])
        }
      ])
    )
  });
  const workforce = () => known.map(p => pick(p, ['code', 'name', ...FIGURES]));

  // For the page of a written history, which hands over its entry. A place without a figure adds nothing.
  const forEntry =
    (f, none = '') =>
    x => {
      const p = known.find(p => p.id === x.id);
      return p ? f(p) : none;
    };
  return {
    byCode,
    known,
    rated,
    written,
    countryFacts,
    facts: forEntry(countryFacts, []),
    ranking: forEntry(ranking),
    onSite: forEntry(onSite),
    links: forEntry(links),
    pages: entryPage => [
      countryList(),
      ...known.map(p => (written[p.id] ? entryPage('country', written[p.id]) : plainCountry(p)))
    ],
    access,
    world,
    workforce
  };
}
