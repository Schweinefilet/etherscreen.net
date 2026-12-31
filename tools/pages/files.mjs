// The files beside the pages: what the scripts load when they need it, the feed, and the open data.
import { KINDS, ROWS, bare, partsOf } from '../lib.mjs';
import { rows, list, dose } from '../numbers.mjs';
import { comparison } from './numbers.mjs';
import { html, when, esc } from './html.mjs';

export function setup(c, { countries, news, homeData }) {
  const { d, SITE, all, href, short } = c;
  const written = all.filter(e => e.kind !== 'page');

  /* js/search.json: the abbreviations of data/abbreviations.js, and for each page its address, name, section, first line, keywords, and every other word of the text */
  const COMMON = new Set(
    (
      'the a an of in on at to for and or was were is are it its he she his her they their that this with by from as be ' +
      'had has have not but who which when after before into than then them no one two first more most other said'
    ).split(' ')
  );
  const fold = s =>
    String(s)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ø/gi, 'o')
      .replace(/[‘’]/g, "'")
      .toLowerCase();
  const keys = t => [...new Set(fold(bare(t)).match(/[a-z0-9]{3,}/g) ?? [])].filter(w => !COMMON.has(w)).join(' ');
  const search = made => [
    ...written.map(({ kind, x, ref }) => [
      href(ref),
      x.name,
      KINDS[kind].title,
      bare(x.one),
      keys([x.spec?.aka, x.spec?.short, x.who, x.year, x.country, x.where, x.life].filter(Boolean).join(' ')),
      keys(
        partsOf(kind, x)
          .map(p => p[1])
          .join(' ')
      )
    ]),
    ...d.TERMS.map(t => [`/terms/#${t.id}`, t.name, 'Terms', short(t.text, 120), '', keys(t.text)]),
    ...countries.known
      .filter(p => !countries.written[p.id])
      .map(p => [`/countries/${p.id}/`, p.name, 'Countries', `${p.value} doctors per 100,000 people`, '', '']),
    // Every other page, taken from what was built, so that none is missed and none is made up
    ...made
      .filter(p => p.path && p.path !== '404' && !p.path.includes('/'))
      .map(p => [`/${p.path}/`, p.title, 'Pages', p.desc ?? '', '', '']),
    ...d.EVENTS.map(e => [`/timeline/#${e.id}`, when(e.on), 'Timeline', bare(e.text), '', keys(e.text)]),
    ...news.all.map(n => [`/news/#${n.id}`, n.title, 'News', short(n.text, 120), n.date.slice(-4), keys(n.text)])
  ];

  // js/previews.json: what shows when a link is pointed at
  const previews = () =>
    Object.fromEntries([
      ...written.map(({ x, ref }) => [href(ref), bare(x.one)]),
      ...d.TERMS.map(t => [href('term-' + t.id), short(t.text, 180)])
    ]);

  /* js/compare.json. One order for every drug, the order of its page. "Not found" is only for what somebody looked for. */
  const subscript = formula =>
    formula.replace(/(?<=[A-Za-z])\d+/g, n => [...n].map(digit => '₀₁₂₃₄₅₆₇₈₉'[digit]).join(''));
  const drugFacts = x => {
    const s = x.spec ?? {},
      looked = c.SEARCHED['drug-' + x.id] ?? {},
      name = k => (k === 'left' ? 'Why it left or is limited' : c.SPEC[k]),
      spec = (...fields) =>
        fields.flatMap(k => (s[k] ? [[name(k), bare(s[k])]] : looked[k] ? [[name(k), 'Not found']] : []));
    return [
      ['Class', d.CLASSES[x.cls][0]],
      ['Status', d.STATUS[x.status][0]],
      ...spec('family'),
      ['Year', `${x.year}, ${x.yearIs}`],
      ...spec('made', 'firstPatient'),
      ['Who', x.who],
      ...spec('approvals', 'maker', 'origin', 'route', 'who', 'replacedBy', 'left', 'aka', 'short'),
      ...(s.formula ? [['Formula', subscript(s.formula)]] : []),
      ...spec('mac', 'bloodGas', 'gwp'),
      ...comparison(d, x),
      ['In a line', bare(x.one)]
    ];
  };
  const personFacts = x => [
    ['Life', x.life],
    ['Country', x.country],
    ['In a line', bare(x.one)]
  ];
  const countryFacts = p =>
    countries
      .countryFacts(p)
      .filter(f => f[1])
      .map(([k, v]) => [k, v.replace(/<[^>]+>/g, '')]);
  const compare = () =>
    Object.fromEntries([
      ...d.DRUGS.map(x => ['drug-' + x.id, { n: x.name, k: 'Drugs', u: `/drugs/${x.id}/`, f: drugFacts(x) }]),
      ...d.PEOPLE.map(x => ['person-' + x.id, { n: x.name, k: 'People', u: `/people/${x.id}/`, f: personFacts(x) }]),
      ...countries.known.map(p => [
        'country-' + p.id,
        { n: p.name, k: 'Countries', u: `/countries/${p.id}/`, f: countryFacts(p) }
      ])
    ]);

  /* feed.xml. A browser shows it as a page: css/feed.css gives it the look of the site, and the links that can be clicked are XHTML, which Atom allows inside a text. No XSLT, because browsers are dropping it. */
  const iso = t => new Date(t).toISOString();
  const XHTML = 'xmlns="http://www.w3.org/1999/xhtml"';
  const feed = () => {
    const items = [
      ...news.all.map(n => ({
        id: `${SITE}/news/#${n.id}`,
        title: n.title,
        url: n.url,
        at: `Read it at ${n.from}`,
        on: iso(n.date),
        text: bare(n.text)
      })),
      ...d.CHANGES.map(x => ({
        id: `${SITE}/changes/#${x.on}`,
        title: 'New on the site',
        url: `${SITE}/changes/#${x.on}`,
        at: 'See what changed',
        on: iso(x.on),
        text: bare(x.text)
      }))
    ]
      .sort((x, y) => y.on.localeCompare(x.on))
      .slice(0, 40);
    const entry = i =>
      html(
        `<entry><title>${esc(i.title)}</title><id>${esc(i.id)}</id><link href="${esc(i.url)}"/>`,
        `<updated>${i.on}</updated><content type="xhtml"><div ${XHTML}><p>${esc(i.text)}</p>`,
        `<p><a href="${esc(i.url)}">${esc(i.at)}</a> ${when(i.on.slice(0, 10))}</p></div></content></entry>`
      );
    const about = html(
      `<p>News about anesthesia and the larger additions to the site, newest first. To follow it, paste this address into a feed reader: ${SITE}/feed.xml</p>`,
      `<p><a href="${SITE}/">Home</a> <a href="${SITE}/news/">News</a> <a href="${SITE}/changes/">What changed</a></p>`
    );
    return html(
      '<?xml version="1.0" encoding="utf-8"?>\n<?xml-stylesheet type="text/css" href="/css/feed.css"?>\n',
      '<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">',
      `<meta ${XHTML} name="viewport" content="width=device-width,initial-scale=1"/>`,
      `<title>etherscreen.net</title><subtitle type="xhtml"><div ${XHTML}>${about}</div></subtitle><id>${SITE}/</id>`,
      `<link href="${SITE}/"/><link rel="self" href="${SITE}/feed.xml"/>`,
      `<updated>${items[0]?.on ?? iso(Date.now())}</updated><author><name>etherscreen.net</name></author>\n`,
      items.map(entry).join('\n'),
      '\n</feed>\n'
    );
  };

  /* The open data: one JSON and one CSV file for each table */
  const csv = table => {
    const heads = [...new Set(table.flatMap(r => Object.keys(r)))];
    const cell = v => {
      const t = v === undefined ? '' : String(typeof v === 'object' ? JSON.stringify(v) : v);
      return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
    };
    return [heads.join(','), ...table.map(r => heads.map(k => cell(r[k])).join(','))].join('\n') + '\n';
  };
  const clean = x => {
    const plain = (k, v) =>
      typeof v === 'string'
        ? bare(v)
        : k === 'spec'
          ? Object.fromEntries(Object.entries(v).map(([key, t]) => [key, bare(t)]))
          : v;
    return Object.fromEntries(
      Object.entries(x)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => [k, plain(k, v)])
    );
  };
  // Notes in the drug numbers are optional. The ones that hold a dose stay in the private ledger.
  const openNumbers = () => {
    const drugs = structuredClone(d.NUMBERS.drugs);
    for (const { v } of drugs.flatMap(rows))
      if (v.note) {
        v.note = list(v.note).filter(t => !dose(JSON.stringify(t)));
        if (!v.note.length) delete v.note;
      }
    return drugs;
  };
  const numberRows = drugs =>
    drugs.flatMap(x =>
      rows(x).map(({ group, key, v }) => ({
        id: x.id,
        name: x.name,
        plain: x.plain,
        route: x.route,
        group,
        key,
        ...Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'compare')),
        n: v.compare?.n,
        common_unit: v.compare?.unit,
        converted: v.compare?.converted,
        comparable: v.compare?.comparable,
        why: v.compare?.why
      }))
    );

  const NAMES = { term: 'Terms', event: 'Timeline', news: 'News', country: 'Written histories of countries' };
  const tables = Object.entries({ ...KINDS, ...ROWS }).filter(([k, K]) => k !== 'page' && d[K.list].length);
  const openData = () => {
    const f = {},
      put = (name, table, flat = table) => {
        f[`data/${name}.json`] = table;
        f[`data/${name}.csv`] = csv(flat);
      };
    for (const [, K] of tables) put(K.file, d[K.list].map(clean));
    const numbers = openNumbers();
    put('numbers', numbers, numberRows(numbers));
    put('workforce', countries.workforce());
    put(
      'sources',
      Object.entries(d.SOURCES).map(([key, [label, address, grade]]) => ({ key, label, address, grade }))
    );
    return f;
  };
  // The list of those files on the page Open data
  const downloads = () => {
    const files = [
      ...tables.map(([k, K]) => [K.file, NAMES[k] ?? K.title]),
      ['numbers', 'Drug numbers'],
      ['workforce', 'Who gives anesthesia, by country'],
      ['sources', 'Sources']
    ];
    return html(
      '<ul class="links">',
      files.map(([f, t]) => `<li>${t}: <a href="/data/${f}.json">JSON</a>, <a href="/data/${f}.csv">CSV</a></li>`),
      '</ul>'
    );
  };

  const files = made => ({
    'js/search.json': { short: d.ABBREVIATIONS, pages: search(made) },
    'js/previews.json': previews(),
    'js/compare.json': compare(),
    'js/world.json': countries.world(),
    'js/home.json': homeData(),
    'feed.xml': feed(),
    ...(d.SITE_PAGES.some(p => p.id === 'data' && !p.archived) ? openData() : {})
  });
  return { files, downloads };
}
