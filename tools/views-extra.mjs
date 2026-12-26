// The pages that are worked out from the data and not written: countries, news, reports, trees, compare, the search index and the open data.
import { comparison, numberPages } from './number-views.mjs';
import { rows, list, dose } from './numbers.mjs';
import { KINDS, ROWS, bare, slug, partsOf, words, linksIn } from './lib.mjs';

export function setup(c) {
  const { d, all, byRef, href, link, a, dl, box, page, table, bars, when, folded, refs, esc, short, eventsOf, sourceLink, MONTHS } = c;
  const YEAR = 365 * 864e5;

  /* Countries */
  const W = d.WORLD.places, places = Object.entries(W).map(([code, [name, shape, dot]]) => ({ code, name, id: slug(name), shape, dot, ...d.WORKFORCE[code] }));
  for (const p of places) p.value = p.rate ?? p.rate2016;
  const byCode = Object.fromEntries(places.map(p => [p.code, p])), known = places.filter(p => p.value !== undefined).sort((x, y) => x.name.localeCompare(y.name)), rated = [...known].sort((x, y) => y.value - x.value);
  const say = n => n.toLocaleString('en-US'), written = Object.fromEntries(d.COUNTRIES.map(x => [x.id, x]));
  const change = p => p.rate !== undefined && p.rate2016 !== undefined && p.rate2016 > 0 ? p.rate / p.rate2016 : undefined;
  const to = (k, words) => `<a href="${esc(d.SOURCES[k][1])}">${esc(words)}</a>`, old = p => p.rate === undefined ? ' <span class="yr">2016</span>' : '';
  const countryFacts = p => [
    ['Doctors who give anesthesia', p.rate === undefined ? `${p.rate2016} per 100,000 people` : `${p.rate} per 100,000 people${p.doctors ? `, ${say(p.doctors)} in all` : ''}`],
    ['Source', p.from ? `${to(p.fromSource, p.from[0].toUpperCase() + p.from.slice(1))}. The ${to('gaws', '2024 survey')} says ${p.survey}` : to('gaws', p.rate === undefined ? '2016 workforce survey' : '2024 workforce survey')],
    ['Nurses and others', p.others === undefined ? 'Not reported' : `${p.others} per 100,000 people`],
    ['In the 2016 survey', p.rate === undefined || p.rate2016 === undefined ? undefined : `${p.rate2016} per 100,000 people`],
    ['Second source', p.second ? `${link(p.second.text)} ${to(p.second.source, d.SOURCES[p.second.source][0])}` : undefined],
    ['Rank', `${rated.indexOf(p) + 1} of ${rated.length}`], ['Minimum', `${p.value >= 5 ? 'Meets' : 'Below'} the recommended 5 per 100,000`]
  ];
  const belongs = p => all.filter(({ kind, x }) => !['country', 'page'].includes(kind) && (x.countries?.includes(p.code) || String(x.country ?? x.where ?? '').split(/, (?:then|born in) |, | then /).some(s => s.trim() === p.name || (p.code === 'IRN' && s.trim() === 'Persia') || (p.code === 'GBR' && /^(England|Scotland|Wales|Northern Ireland|Britain|London)$/.test(s.trim())))));
  const neighbors = p => { const i = rated.indexOf(p); return rated.slice(Math.max(0, i - 2), i + 3); };
  const near = p => (p.near ?? []).map(k => byCode[k]).filter(n => n?.value !== undefined);
  const place = x => places.find(p => p.id === x.id && p.value !== undefined);
  const ranking = p => box('Next to it in the ranking', '<p>Doctors who give anesthesia, per 100,000 people</p>' + bars(neighbors(p).map(n => [`<a href="/countries/${n.id}/">${n.name}</a>${old(n)}`, n.value]), Math.max(...neighbors(p).map(n => n.value))));
  const onSite = p => { const l = belongs(p); return l.length ? box('On this site', folded(l, l => `<ul class="d">${l.map(e => `<li>${a(e.ref)}<span>${KINDS[e.kind].title}</span></li>`).join('')}</ul>`)) : ''; };
  const links = p => `<p class="more"><a href="/access/?c=${p.code.toLowerCase()}">Show it on the map</a><br><a href="/compare/?a=country-${p.id}">Compare with another</a></p>`;
  // What a country page adds to the page of an entry. A country without a written history has the same page, with two sentences worked out from its figures.
  const country = f => (kind, x) => { const p = kind === 'country' && place(x); return p ? f(p) : ''; };
  const plainCountry = p => {
    const f = c.notes(), sum = `There ${p.value === 1 ? 'is 1 doctor' : `are ${p.value} doctors`} who ${p.value === 1 ? 'gives' : 'give'} anesthesia for every 100,000 people here${p.rate === undefined ? ', by the 2016 survey' : ''}.`;
    const text = `<div class="body"><div class="one"><p>${sum}${f.mark([p.from ? p.fromSource : 'gaws'])}</p></div><p>That is number ${rated.indexOf(p) + 1} of the ${rated.length} places with a figure. It ${p.value >= 5 ? 'meets' : 'is below'} the minimum of 5 that the World Federation of Societies of Anaesthesiologists recommends.${f.mark(['wfsa5'])}</p></div>`;
    return `<div class="cols"><div>${page(p.name, text)}${ranking(p)}${box('Sources', f.list(), 'srcs')}</div><div>${box('Facts', dl(countryFacts(p)))}${onSite(p)}${links(p)}</div></div>`;
  };

  /* Dates */
  const inFull = d.EVENTS.filter(e => e.on.length === 10);
  const today = now => {
    const md = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`, hits = inFull.filter(e => e.on.slice(5) === md);
    if (hits.length) return hits.map(e => `<p><b>${e.on.slice(0, 4)}</b> ${link(e.text)}</p>`).join('');
    const ago = e => { const [, m, dd] = e.on.split('-').map(Number); let t = Date.UTC(now.getFullYear(), m - 1, dd); if (t > now) t = Date.UTC(now.getFullYear() - 1, m - 1, dd); return now - t; };
    return [...inFull].sort((x, y) => ago(x) - ago(y)).slice(0, 2).map(e => `<p><b>${when(e.on)}</b><br>${link(e.text)}</p>`).join('');
  };
  const dayCard = (k, x) => k === 'term' ? `<p><b>${x.name}</b></p><p>${link(x.text)}</p>`
    : k === 'drug' ? `${c.syringe(x.cls, x.name, d.CLASSES[x.cls][0], x.year)}<p><b>${link(x.one)}</b></p><p>${link(x.body.split('\n\n')[0])}</p><p class="more"><a href="/drugs/${x.id}/">Open the entry</a></p>`
    : k === 'case' ? `<p>${a('case-' + x.id)} <span class="mute">${x.where}, ${x.year}</span></p><p><b>${link(x.one)}</b></p><p>${link(x.happened.split('\n\n')[0])}</p>`
    : `<p><b>${a('person-' + x.id)}</b> <span class="mute">${x.life}</span></p><p>${link(x.one)}</p><p>${link(x.body.split('\n\n')[0])}</p>`;
  const news = [...d.NEWS].sort((x, y) => Date.parse(y.date) - Date.parse(x.date)), fresh = news.filter(n => Date.now() - Date.parse(n.date) < YEAR);
  const newsDate = n => { const t = new Date(n.date); return `${MONTHS[t.getMonth()]} ${t.getDate()}, ${t.getFullYear()}`; };
  const newsList = l => l.map(n => `<p id="${n.id}"><a href="${esc(n.url)}">${n.title}</a><br>${link(n.text)} <span class="mute">${n.from}, ${newsDate(n)}</span></p>`).join('');

  /* Formulary reports */
  const reports = () => {
    const D = d.DRUGS, most = f => D.filter(f).length * 2 >= D.length, dec = {}, tally = f => Object.entries(D.reduce((o, x) => { for (const k of [f(x)].flat()) if (k) o[k] = (o[k] ?? 0) + 1; return o; }, {})).sort((x, y) => y[1] - x[1]);
    for (let y = Math.floor(Math.max(1800, Math.min(...D.map(x => x.year))) / 10) * 10; y <= 2020; y += 10) dec[y] = D.filter(x => Math.floor(x.year / 10) * 10 === y);
    const gone = D.filter(x => x.leftYear).map(x => [x, x.leftYear - x.year]).sort((x, y) => x[1] - y[1]);
    const chart = (t, note, rows, heads, body) => box(t, `<p>${note}</p>${bars(rows)}${table(heads, body)}`);
    return page('Formulary reports', `<p>Worked out from the ${D.length} drugs in <a href="/drugs/">the database</a> each time the site is built. They describe what is on this site and not every drug ever sold.</p>`)
      + chart('Drugs by decade', 'By the year each entry uses, which is the first patient where a source gives one.', Object.entries(dec).map(([y, l]) => [y + 's', l.length]), ['Decade', 'Number', 'Drugs'], Object.entries(dec).map(([y, l]) => [y + 's', l.length, l.map(x => a('drug-' + x.id)).join(', ')]))
      + (gone.length ? chart('How long the withdrawn ones lasted', 'Years from the year each entry uses to the year the drug was withdrawn or given up, where both have a source.', gone.map(([x, n]) => [x.name, n]), ['Drug', 'From', 'To', 'Years', 'Why'], gone.map(([x, n]) => [a('drug-' + x.id), x.year, x.leftYear, n, bare(x.spec?.left ?? '')])) : '')
      + (most(x => x.origin) ? chart('Where they came from', 'The country where each was first made or first given.', tally(x => x.origin), ['Country', 'Number', 'Drugs'], tally(x => x.origin).map(([k, n]) => [k, n, D.filter(x => [x.origin].flat().includes(k)).map(x => a('drug-' + x.id)).join(', ')])) : '')
      + (most(x => x.firm) ? chart('Who made them', 'The firm or university behind the first version, where a source names it.', tally(x => x.firm).slice(0, 12), ['Maker', 'Number', 'Drugs'], tally(x => x.firm).map(([k, n]) => [k, n, D.filter(x => x.firm === k).map(x => a('drug-' + x.id)).join(', ')])) : '')
      + (D.filter(x => x.spec?.who).length >= 10 ? box('On the WHO list', table(['Drug', 'What the list says'], D.filter(x => x.spec?.who).map(x => [a('drug-' + x.id), link(x.spec.who)]))) : '')
      + (D.some(x => x.shortage) ? box('In shortage', table(['Drug', 'Status', 'As of'], D.filter(x => x.shortage).map(x => [a('drug-' + x.id), x.shortage.split('|')[0], x.shortage.split('|')[1]]))) : '');
  };

  /* Family trees, from the "from" field. No page until one drug has a sourced parent. */
  const hasTrees = d.DRUGS.some(x => x.from);
  const trees = () => {
    const D = d.DRUGS, kids = id => D.filter(x => x.from === id), node = x => `<li>${a('drug-' + x.id)} <span class="mute">${x.year}${x.status === 'gone' ? ', gone' : ''}</span>${kids(x.id).length ? `<ul>${kids(x.id).map(node).join('')}</ul>` : ''}</li>`;
    const groups = [['Inhaled agents', ['vol']], ['Muscle relaxants and the drugs that undo them', ['rel', 'rev']], ['Opioids', ['opi', 'oan']], ['Local anesthetics', ['loc']], ['Induction agents and sedatives', ['ind', 'ben']]];
    return page('Family trees', '<p>A drug set under another is a later version or a close relative of it. The page of the later drug, or of the older one, says how, with a source.</p>') + groups.map(([t, cls]) => { const roots = D.filter(x => cls.includes(x.cls) && (!x.from || !cls.includes(byRef['drug-' + x.from]?.x.cls))), fam = roots.filter(x => kids(x.id).length), lone = roots.filter(x => !kids(x.id).length); return box(t, `<ul class="tree">${fam.map(node).join('')}</ul>${lone.length ? `<p class="mute">Not placed in a tree: ${lone.map(x => a('drug-' + x.id)).join(', ')}.</p>` : ''}`); }).join('');
  };

  // One order for every drug, the order of its page. "Not found" is only for what somebody looked for.
  const drugFacts = x => {
    const s = x.spec ?? {}, looked = c.SEARCHED['drug-' + x.id] ?? {}, name = k => k === 'left' ? 'Why it left or is limited' : c.SPEC[k], spec = k => s[k] ? [[name(k), bare(s[k])]] : looked[k] ? [[name(k), 'Not found']] : [];
    return [['Class', d.CLASSES[x.cls][0]], ['Status', d.STATUS[x.status][0]], ...spec('family'), ['Year', `${x.year}, ${x.yearIs}`], ...['made', 'firstPatient'].flatMap(spec), ['Who', x.who], ...['approvals', 'maker', 'origin', 'route', 'who', 'replacedBy', 'left', 'aka'].flatMap(spec),
      ...(s.formula ? [['Formula', s.formula.replace(/(?<=[A-Za-z])\d+/g, n => [...n].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join(''))]] : []), ...['mac', 'bloodGas', 'gwp'].flatMap(spec), ...comparison(d, x), ['In a line', bare(x.one)]];
  };
  const compareIndex = () => Object.fromEntries([
    ...d.DRUGS.map(x => ['drug-' + x.id, { n: x.name, k: 'Drugs', u: `/drugs/${x.id}/`, f: drugFacts(x) }]),
    ...d.PEOPLE.map(x => ['person-' + x.id, { n: x.name, k: 'People', u: `/people/${x.id}/`, f: [['Life', x.life], ['Country', x.country], ['In a line', bare(x.one)]] }]),
    ...known.map(p => ['country-' + p.id, { n: p.name, k: 'Countries', u: `/countries/${p.id}/`, f: countryFacts(p).filter(f => f[1]).map(([k, v]) => [k, v.replace(/<[^>]+>/g, '')]) }])
  ]);

  /* Waveforms: line drawings made here from the descriptions in the data */
  const waves = () => page('Waveforms', '<p>Drawings of what the monitor shows, made in code from published descriptions. They are not recordings.</p>') + d.WAVEFORMS.map(w => box(w.name, `<svg class="wave" viewBox="0 0 640 150" role="img" aria-label="${esc(w.alt)}"><path class="grid" d="M0 130H640M0 30H640"/><path class="line" d="${w.path}"/></svg><div class="body"><p>${link(w.text)}${refs(w.sources)}</p></div>`, '', w.id)).join('');

  // The open data: one JSON and one CSV file for each table. The same list makes the files and the page that explains them.
  const tables = () => [...Object.entries(KINDS), ...Object.entries(ROWS)].filter(([k, K]) => k !== 'page' && d[K.list].length).map(([k, K]) => [K.file, k === 'term' ? 'Terms' : k === 'event' ? 'Timeline' : k === 'news' ? 'News' : k === 'country' ? 'Written histories of countries' : K.title, K]);
  const downloads = () => `<p><a href="/numbers/">Drug numbers</a> give the study group, units, source keys and quotes. JSON groups figures by drug. CSV has one row per field or organ. Match source keys to Sources. The comparison number is for sorting. See the drug numbers table for the weight used in conversions.</p><ul class="links">${[...tables(), ['numbers', 'Drug numbers'], ['workforce', 'Who gives anesthesia, by country'], ['sources', 'Sources']].map(([f, t]) => `<li>${t}: <a href="/data/${f}.json">JSON</a>, <a href="/data/${f}.csv">CSV</a></li>`).join('')}</ul>`;

  const siteText = (id, title, html, desc) => ({ path: id, title, section: 'This site', desc, active: id, body: page(title, `<div class="body${['about', 'method', 'corrections', 'disclaimer'].includes(id) ? ' halves' : ''}">${html}</div>`) });

  const nav = () => [
    ['Drugs', [['Drug database', 'drugs'], ['Drug numbers', 'numbers'], ...(hasTrees ? [['Family trees', 'trees']] : []), ['Formulary reports', 'reports'], ['The graveyard', 'graveyard'], ['Label color code', 'labels']]],
    ['Practice', [['Fields', 'fields', 'FIELDS'], ['Techniques', 'techniques', 'TECHNIQUES'], ['Ideas', 'ideas', 'IDEAS'], ['The job', 'job', 'JOB'], ['Kit', 'kit'], ['Waveforms', 'waveforms', 'WAVEFORMS'], ['Terms and slang', 'terms']]],
    ['History', [['People', 'people'], ['Case files', 'cases'], ['Timeline', 'timeline'], ['Documents', 'documents', 'DOCUMENTS'], ['Places', 'places', 'PLACES'], ['Hard history', 'hard-history', 'HARD'], ['Culture', 'culture', 'CULTURE'], ['Myths', 'myths', 'MYTHS']]],
    ['World', [['Access map', 'access'], ['Countries', 'countries'], ['Death rates', 'mortality'], ['News', 'news']]],
    ['This site', [['About', 'about'], ['How entries are made', 'method'], ['Sources', 'sources'], ['Corrections', 'corrections'], ['What changed', 'changes'], ['Compare', 'compare'], ['Open data', 'data'], ['Disclaimer', 'disclaimer']]]
  ].map(([n, items]) => [n, items.filter(i => !i[2] || d[i[2]].length).map(i => i.slice(0, 2))]);

  const STEPS = [[1, 'Under 1'], [3, '1 to 3'], [5, '3 to 5'], [10, '5 to 10'], [20, '10 to 20'], [Infinity, '20 or more']];
  const mapHtml = () => { const short5 = known.filter(p => p.value < 5).length; return `<div class="map" id="map">
<p class="map-lead">Doctors who give anesthesia, for every 100,000 people. The World Federation says a country needs at least 5. <b>${short5} of the ${known.length} places with a figure fall short.</b></p>
<div class="map-tools"><select id="mf" aria-label="Find a country"><option value="">Find a country</option></select><select id="mw" aria-label="What the map shows"><option value="doctors">Doctors</option><option value="everyone">Everyone who gives anesthesia</option><option value="change">Change since 2016</option></select><span class="map-zoom"><button id="mi" aria-label="Zoom in">+</button><button id="mo" aria-label="Zoom out">&minus;</button><button id="mr">Whole world</button></span></div>
<div class="map-box"><svg id="ms" viewBox="0 0 ${d.WORLD.width} ${d.WORLD.height}" role="img" aria-label="World map of who gives anesthesia. The same numbers are in the table below."></svg><div class="map-tip" id="mt" hidden></div></div>
<ul class="map-key" id="mk">${STEPS.map((s, i) => `<li><i class="k${i}"></i>${s[1]}</li>`).join('')}<li><i class="kx"></i>No figure</li></ul>
<p class="map-out" id="mp" role="status">Point at a country, or tap one.</p></div>`; };
  const bigTable = () => `<details class="map-table"><summary>Every country in a table</summary><div class="scroll" tabindex="0" role="region" aria-label="Table of countries">${table(['Country', 'Doctors', 'Nurses and others', '2016 survey'], known.map(p => [`<a href="/countries/${p.id}/">${p.name}</a>`, p.rate === undefined ? 'No newer figure' : p.rate + (p.survey === undefined ? '' : ` (survey: ${p.survey})`), p.others ?? 'Not reported', p.rate2016 ?? '']), '')}</div></details>`;

  const pages = ({ entryPage, simpleSources }) => {
    const out = numberPages(c);
    out.push({ path: 'access', title: 'Access map', section: 'World', desc: 'Who gives anesthesia, country by country.', active: 'access', scripts: ['map.js'], body: page('Access map', mapHtml() + bigTable()) + `<div class="two">${box('A few to compare', '<p>Doctors who give anesthesia, per 100,000 people</p>' + bars(d.FIGURES.compare.map(k => [`<a href="/countries/${byCode[k].id}/">${byCode[k].name}</a>${old(byCode[k])}`, byCode[k].value]), 40))}${simpleSources(d.FIGURES.accessSources)}</div>` });
    const dr = d.FIGURES.deaths;
    out.push({ path: 'mortality', title: 'Death rates', section: 'World', desc: 'How often anesthesia has killed, then and now.', active: 'mortality', body: page('Death rates', '<p>How often anesthesia has killed, then and now, in deaths per million anesthetics.</p>' + bars(dr.rows, Math.max(...dr.rows.map(r => r[1])))) + simpleSources(dr.sources) });
    out.push({ path: 'countries', title: 'Countries', section: 'World', desc: `${known.length} countries and who gives anesthesia in each.`, active: 'countries', body: page('Countries', `<p>Doctors who give anesthesia, per 100,000 people. ${d.COUNTRIES.length ? `Names in bold have a written history. ` : ''}<a href="/access/">See the map</a>.</p>` + table(['Country', 'Doctors', 'Nurses and others', 'Change since 2016'], known.map(p => [written[p.id] ? `<b><a href="/countries/${p.id}/">${p.name}</a></b>` : `<a href="/countries/${p.id}/">${p.name}</a>`, p.value + (p.rate === undefined ? ' (2016)' : ''), p.others ?? 'Not reported', change(p) ? `${change(p) >= 1 ? '+' : ''}${Math.round((change(p) - 1) * 100)}%` : '']), 'stack sort')) });
    for (const p of known) out.push(written[p.id] ? entryPage('country', written[p.id]) : { path: `countries/${p.id}`, title: p.name, section: 'Countries', desc: `Anesthesia in ${p.name}: ${p.value} doctors for every 100,000 people, and how that compares.`, active: 'countries', crumb: ['countries', 'Countries'], body: plainCountry(p) });
    out.push({ path: 'news', title: 'News', section: 'World', desc: 'Dated news about anesthesia. Items older than a year move to the archive.', active: 'news', body: page('News', '<p>Dated news about anesthesia. Items older than a year move to the archive.</p>' + (newsList(fresh) || '<p>Nothing in the last year.</p>')) + (news.length > fresh.length ? box('Archive, older than a year', newsList(news.filter(n => !fresh.includes(n)))) : '') });
    out.push({ path: 'reports', title: 'Formulary reports', section: 'Drugs', desc: 'Drugs by decade and other counts, worked out from the database.', active: 'reports', body: reports() });
    if (hasTrees) out.push({ path: 'trees', title: 'Family trees', section: 'Drugs', desc: 'Which anesthetic drug came from which.', active: 'trees', body: trees() });
    out.push({ path: 'compare', title: 'Compare', section: 'This site', desc: 'Two drugs, two people or two countries side by side.', active: 'compare', scripts: ['compare.js'], body: page('Compare', '<div class="f"><select id="ca" aria-label="First"></select><select id="cb" aria-label="Second"></select></div><div id="co"><noscript><p>This page needs JavaScript. The same facts are on each entry.</p></noscript></div>') });
    if (d.WAVEFORMS.length) out.push({ path: 'waveforms', title: 'Waveforms', section: 'Practice', desc: 'What the traces on the monitor look like and what they mean.', active: 'waveforms', body: waves() });
    for (const s of d.SITE_PAGES ?? []) out.push(siteText(s.id, s.title, s.html.replace(/\{(\w+)\}/g, (_, k) => ({ entries: all.filter(e => e.kind !== 'page').length, sources: Object.keys(d.SOURCES).length, noted: ((n, all) => n === all ? `All ${n} entries` : `${n} of the ${all} entries`)(all.filter(e => e.kind !== 'page' && c.ledger(e.kind, e.x.id)).length, all.filter(e => e.kind !== 'page').length), drugs: d.DRUGS.length, dosed: d.DRUGS.filter(x => x.dose).length, downloads: downloads() })[k] ?? '') + (s.id === 'changes' ? (d.CHANGES ?? []).map(x => `<p id="${x.on}"><b>${when(x.on)}</b><br>${link(x.text)}</p>`).join('') : ''), s.desc));
    return out;
  };

  /* Files the scripts load when they need them, the feed and the open data */
  const files = made => {
    const f = {}, fold = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/gi, 'o').replace(/[‘’]/g, "'").toLowerCase();
    const common = new Set('the a an of in on at to for and or was were is are it its he she his her they their that this with by from as be had has have not but who which when after before into than then them no one two first more most other said'.split(' '));
    const keys = t => [...new Set(fold(bare(t)).match(/[a-z0-9]{3,}/g) ?? [])].filter(w => !common.has(w)).join(' ');
    f['js/search.json'] = [
      ...all.filter(e => e.kind !== 'page').map(({ kind, x, ref }) => [c.href(ref), x.name, KINDS[kind].title, bare(x.one), keys([x.spec?.aka, x.who, x.year, x.country, x.where, x.life].filter(Boolean).join(' ')), keys(partsOf(kind, x).map(p => p[1]).join(' '))]),
      ...d.TERMS.map(t => [`/terms/#${t.id}`, t.name, 'Terms', short(t.text, 120), '', keys(t.text)]),
      ...known.filter(p => !written[p.id]).map(p => [`/countries/${p.id}/`, p.name, 'Countries', `${p.value} doctors per 100,000 people`, '', '']),
      // Every page that is not an entry, a country or the front page, taken from what was built, so that none is missed and none is made up
      ...made.filter(p => p.path && p.path !== '404' && !p.path.includes('/')).map(p => { const x = d.PAGES_TEXT.find(t => t.id === p.path); return [`/${p.path}/`, p.title, 'Pages', p.desc ?? '', '', x ? keys(x.body) : '']; }),
      ...d.EVENTS.map(e => [`/timeline/#${e.id}`, when(e.on), 'Timeline', bare(e.text), '', keys(e.text)]),
      ...news.map(n => [`/news/#${n.id}`, n.title, 'News', short(n.text, 120), String(n.date.slice(-4)), keys(n.text)])
    ];
    f['js/previews.json'] = Object.fromEntries([...all.filter(e => e.kind !== 'page').map(({ x, ref }) => [href(ref), bare(x.one)]), ...d.TERMS.map(t => [href('term-' + t.id), short(t.text, 180)])]);
    f['js/compare.json'] = compareIndex();
    f['js/world.json'] = { width: d.WORLD.width, height: d.WORLD.height, places: Object.fromEntries(places.map(p => [p.code, { name: p.name, id: p.value !== undefined ? p.id : undefined, shape: p.shape, dot: p.dot, doctors: p.doctors, rate: p.rate, others: p.others, rate2016: p.rate2016, survey: p.survey, from: p.from }])) };
    f['js/home.json'] = { today: inFull.map(e => [e.on, link(e.text)]), drug: d.DRUGS.map(x => dayCard('drug', x)), person: d.PEOPLE.map(x => dayCard('person', x)), case: d.CASES.map(x => dayCard('case', x)), term: d.TERMS.map(x => dayCard('term', x)), all: all.filter(e => e.kind !== 'page').map(e => c.href(e.ref)) };
    const iso = t => new Date(t).toISOString(), items = [...news.map(n => ({ id: `${c.SITE}/news/#${n.id}`, t: n.title, u: n.url, on: iso(n.date), s: bare(n.text) })), ...(d.CHANGES ?? []).map(x => ({ id: `${c.SITE}/changes/#${x.on}`, t: 'New on the site', u: `${c.SITE}/changes/#${x.on}`, on: iso(x.on), s: bare(x.text) }))].sort((x, y) => y.on.localeCompare(x.on)).slice(0, 40);
    f['feed.xml'] = `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"><title>etherscreen.net</title><id>${c.SITE}/</id><link href="${c.SITE}/"/><link rel="self" href="${c.SITE}/feed.xml"/><updated>${items[0]?.on ?? iso(Date.now())}</updated><author><name>etherscreen.net</name></author>\n${items.map(i => `<entry><title>${esc(i.t)}</title><id>${esc(i.id)}</id><link href="${esc(i.u)}"/><updated>${i.on}</updated><summary>${esc(i.s)}</summary></entry>`).join('\n')}\n</feed>\n`;
    const csv = rows => { const h = [...new Set(rows.flatMap(r => Object.keys(r)))]; return [h.join(','), ...rows.map(r => h.map(k => { const v = r[k] === undefined ? '' : String(typeof r[k] === 'object' ? JSON.stringify(r[k]) : r[k]); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }).join(','))].join('\n') + '\n'; };
    const clean = x => Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined).map(([k, v]) => [k, typeof v === 'string' ? bare(v) : k === 'spec' ? Object.fromEntries(Object.entries(v).map(([a, b]) => [a, bare(b)])) : v]));
    for (const [file, , K] of tables()) { const l = d[K.list].map(clean); f[`data/${file}.json`] = l; f[`data/${file}.csv`] = csv(l); }
    // Notes are optional. Keep dose-bearing editorial notes in the private ledger.
    const exported = structuredClone(d.NUMBERS.drugs);
    for (const x of exported) for (const {v} of rows(x)) if (v.note) {
      v.note = list(v.note).filter(t => !dose(JSON.stringify(t)));
      if (!v.note.length) delete v.note;
    }
    f['data/numbers.json'] = exported;
    f['data/numbers.csv'] = csv(exported.flatMap(x => rows(x).map(({group,key,v}) => ({
      id:x.id, name:x.name, plain:x.plain, route:x.route, group, key,
      ...Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'compare')),
      n:v.compare?.n, common_unit:v.compare?.unit, converted:v.compare?.converted, comparable:v.compare?.comparable, why:v.compare?.why
    }))));
    const wf = known.map(p => ({ code: p.code, name: p.name, doctors: p.doctors, rate: p.rate, others: p.others, rate2016: p.rate2016, survey: p.survey, from: p.from })); f['data/workforce.json'] = wf; f['data/workforce.csv'] = csv(wf);
    const src = Object.entries(d.SOURCES).map(([key, s]) => ({ key, label: s[0], address: s[1], grade: s[2] })); f['data/sources.json'] = src; f['data/sources.csv'] = csv(src);
    return f;
  };

  return { nav, pages, files, newsDate, facts: x => place(x) ? countryFacts(place(x)) : [], side: country(onSite), under: country(ranking), end: country(links), today, dayCard, country: k => byCode[k], freshNews: () => fresh, homeExtra: () => box('The kit', `<ul class="d">${d.KIT.slice(0, 8).map(x => `<li>${a('kit-' + x.id)}<span>${x.year}</span></li>`).join('')}</ul><p class="more"><a href="/kit/">All ${d.KIT.length} pieces of kit</a></p>`) };
}
