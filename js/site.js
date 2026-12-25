// Draws every page from the files in data/. No libraries, no build step.
// Pages live at #name (see PAGES) and entries at #drug-id, #person-id, #kit-id and #case-id.
{
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const MONTHS = 'January February March April May June July August September October November December'.split(' ');
const KINDS = { drug: DRUGS, person: PEOPLE, kit: KIT, case: CASES };
CASES.forEach(c => { c.body = [c.happened, c.why, c.changed].join(' '); });

DRUGS.sort((a, b) => a.year - b.year);
PEOPLE.sort((a, b) => a.born - b.born);
KIT.sort((a, b) => a.year - b.year);
CASES.sort((a, b) => a.year - b.year);
EVENTS.sort((a, b) => a.on < b.on ? -1 : a.on > b.on ? 1 : 0);
TERMS.sort((a, b) => sortName(a.name).localeCompare(sortName(b.name)));
function sortName(n) { return n.replace(/^The /, '').toLowerCase(); }

/* Small pieces */
const link = t => t.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<a href="#$1">$2</a>');
const plain = t => t.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');
const box = (title, html, cls = '') => `<section class="box ${cls}"><h2>${title}</h2><div class="in">${html}</div></section>`;
const page = (title, html) => `<section class="box"><h1 tabindex="-1">${title}</h1><div class="in">${html}</div></section>`;
const statusTag = s => `<span class="tag" style="--c:${STATUS[s][1]}">${STATUS[s][0]}</span>`;
const striped = c => CLASSES[c][1].startsWith('repeating') ? ' striped' : '';
const classTag = c => `<span class="lab${striped(c)}" style="background:${CLASSES[c][1]}">${CLASSES[c][0]}</span>`;
const syringe = (cls, name, left, right) => `<div class="syr${striped(cls)}" style="background:${CLASSES[cls][1]}"><b>${name}</b><span><i>${left}</i><i>${right}</i></span></div>`;
const sourceList = keys => `<ul class="links">${keys.map(k => `<li><a href="${SOURCES[k][1]}">${SOURCES[k][0]}</a></li>`).join('')}</ul>`;
const footnotes = keys => `<span class="src">[${keys.map((k, i) => `<a href="${SOURCES[k][1]}" title="${SOURCES[k][0]}" aria-label="Source: ${SOURCES[k][0]}">${i + 1}</a>`).join(', ')}]</span>`;
const compare = codes => codes.map(c => [accessMap.byCode[c].name, accessMap.value(accessMap.byCode[c])]);
const bars = (rows, max) => rows.map(([name, v]) => `<div class="row"><span>${name}</span><div><i style="width:${v / max * 100}%"></i></div><b>${v}</b></div>`).join('');
const table = (heads, body) => `<table class="stack"><thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`;
const row = cells => `<tr>${cells.map(([label, html]) => `<td data-l="${label}">${html}</td>`).join('')}</tr>`;
const options = list => list.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');

/* Dates */
const now = new Date();
const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
const daily = list => list[dayNumber % list.length];
const parts = e => e.on.split('-').map(Number);
const when = e => { const [y, m, d] = parts(e); return d ? `${MONTHS[m - 1]} ${d}, ${y}` : m ? `${MONTHS[m - 1]} ${y}` : String(y); };
const today = () => {
  const dated = EVENTS.filter(e => parts(e).length === 3);
  const hits = dated.filter(e => { const [, m, d] = parts(e); return m === now.getMonth() + 1 && d === now.getDate(); });
  if (hits.length) return hits.map(e => `<p><b>${parts(e)[0]}</b> ${link(e.text)}</p>`).join('');
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysAgo = e => {
    const [, m, d] = parts(e);
    let last = new Date(now.getFullYear(), m - 1, d);
    if (last > midnight) last = new Date(now.getFullYear() - 1, m - 1, d);
    return Math.round((midnight - last) / 864e5);
  };
  return `<p class="mute">Nothing logged for ${MONTHS[now.getMonth()]} ${now.getDate()}. The last two:</p>` +
    [...dated].sort((a, b) => daysAgo(a) - daysAgo(b)).slice(0, 2).map(e => `<p><b>${when(e)}</b><br>${link(e.text)}</p>`).join('');
};

/* Pages. Each has a title for the browser tab and a function that returns its HTML. */
const count = s => DRUGS.filter(d => d.status === s).length;
const order = ['gone', 'lim', 'use'];
const PAGES = {
  home: ['', () => {
    const d = daily(DRUGS), p = daily(PEOPLE), t = daily(TERMS), c = daily(CASES);
    return `<h1 class="unseen" tabindex="-1">etherscreen.net</h1><div class="cols"><div>
${box('Anesthesia news', NEWS.map(n => `<p><a href="${n.url}">${n.title}</a><br>${link(n.text)} <span class="mute">${n.from}, ${n.date}</span></p>`).join(''), 'news')}
<div class="two">${box('Formulary status', `<div class="fleet"><div class="stack-b" aria-hidden="true">${order.map(s => `<i class="${STATUS[s][2]}" style="flex:${count(s)}"></i>`).join('')}</div><div><div class="key">${order.map(s => `<span>${STATUS[s][0]}</span><b>${count(s)}</b><i class="${STATUS[s][2]}"></i>`).join('')}</div><p class="mute">${DRUGS.length} drugs in the database, ${DRUGS[0].year} to ${DRUGS[DRUGS.length - 1].year}.</p></div></div><p class="more">See <a href="#graveyard">the graveyard</a></p>`)}
${box('Today in anesthesia history', today() + '<p class="more"><a href="#timeline">Full timeline</a></p>')}</div>
${box('Drug of the day', `${syringe(d.cls, d.name, CLASSES[d.cls][0], d.year)}<p><b>${d.one}</b></p><p>${link(d.body)}</p><p class="more"><a href="#drug-${d.id}">Open the entry</a></p>`)}
${box('From the case files', `<p><a href="#case-${c.id}"><b>${c.name}</b></a> <span class="mute">${c.where}, ${c.year}</span></p><p>${link(c.happened)}</p><p class="more">All <a href="#cases">${CASES.length} cases</a></p>`)}
${box('Newest drugs', `<ul class="d">${[...DRUGS].reverse().slice(0, 6).map(x => `<li><a href="#drug-${x.id}">${x.name}</a><span>${x.year}</span></li>`).join('')}</ul>`)}
</div><div>
${box('Hall of fame', `<p><a href="#person-${p.id}"><b>${p.name}</b></a> <span class="mute">${p.country}</span></p><p>${link(p.body)}</p><p class="more">More <a href="#people">profiles</a></p>`)}
${box('Who gets an anesthesiologist', `<p>Doctors who give anesthesia, per 100,000 people</p>${bars(compare(FIGURES.compareHome), 16)}<p class="more"><a href="#access">World map</a></p>`)}
${box('Term of the day', `<p><b>${t.name}</b></p><p>${link(t.text)}</p><p class="more"><a href="#slang">More terms</a></p>`)}
${box('The kit', `<ul class="d">${KIT.map(x => `<li><a href="#kit-${x.id}">${x.name}</a><span>${x.year}</span></li>`).join('')}</ul>`)}
${box('Entries wanted', `<ul class="d">${WANTED.map(x => `<li><span>${x[0]}</span><span>${x[1]}</span></li>`).join('')}</ul>`)}
</div></div>`;
  }],

  drugs: ['Drug database', () => page('Drug database', `<div class="f"><select id="fs" aria-label="Status"><option value="">Any status</option>${options(Object.keys(STATUS).map(k => [k, STATUS[k][0]]))}</select><select id="fc" aria-label="Class"><option value="">Any class</option>${options(Object.keys(CLASSES).map(k => [k, CLASSES[k][0]]))}</select></div><table class="stack"><thead><tr>${[['name', 'Drug'], ['year', 'Year'], ['cls', 'Class'], ['who', 'Who'], ['status', 'Status']].map(h => `<th scope="col" data-k="${h[0]}"><button>${h[1]}</button></th>`).join('')}</tr></thead><tbody id="tb"></tbody></table><p class="mute">The year is the first patient where a source gives one. Where it is something else, such as an approval, the table says so.</p>`)],

  graveyard: ['The graveyard', () => page('The graveyard', '<p>Drugs that left, or got sent somewhere else.</p>' + table(['Drug', 'Year', 'Status', 'Epitaph'], DRUGS.filter(d => d.status !== 'use').map(d => row([['Drug', `<a href="#drug-${d.id}">${d.name}</a>`], ['Year', d.year], ['Status', statusTag(d.status)], ['Epitaph', d.one]])).join('')))],

  labels: ['Label color code', () => page('Label color code', `<div class="body"><p>American syringe labels follow a color standard, ASTM D4774, so a tired person can tell a relaxant from an opioid at a glance. The drug pages here use the same colors. A drug and its antidote share a color, and the antidote gets the stripes.</p></div><div class="two">${Object.keys(CLASSES).filter(k => !['vol', 'old', 'oth'].includes(k)).map(k => `<div class="syr${striped(k)}" style="background:${CLASSES[k][1]}"><b>${CLASSES[k][0]}</b><span class="list">${DRUGS.filter(d => d.cls === k).map(d => `<a href="#drug-${d.id}">${d.name}</a>`).join(', ')}</span></div>`).join('')}</div><p class="mute">The standard also gives violet to drugs that raise blood pressure and green to anticholinergics. Nothing here is one of those yet. Inhaled agents do not come in syringes, so they get a neutral label.</p>`) + box('Sources', sourceList(FIGURES.labelSources))],

  people: ['People', () => page('People', table(['Name', 'Life', 'Country', 'Known for'], PEOPLE.map(p => row([['Name', `<a href="#person-${p.id}">${p.name}</a>`], ['Life', p.life], ['Country', p.country], ['Known for', p.one]])).join('')))],

  kit: ['Kit', () => page('Kit', '<p>A short list, on purpose. These changed the job.</p>' + table(['What', 'Year', 'Who', 'Why'], KIT.map(k => row([['What', `<a href="#kit-${k.id}">${k.name}</a>`], ['Year', k.year], ['Who', k.who], ['Why', k.one]])).join('')))],

  cases: ['Case files', () => page('Case files', '<p>What went wrong, or very nearly did, and what the job looks like because of it. Each file says what happened, why, and what changed.</p>' + table(['Year', 'Case', 'Where', 'In a line'], CASES.map(c => row([['Year', c.year], ['Case', `<a href="#case-${c.id}"><b>${c.name}</b></a>`], ['Where', c.where], ['In a line', c.one]])).join('')))],

  timeline: ['Timeline', () => page('Timeline', `<div class="f"><select id="fe" aria-label="Kind"><option value="">Everything</option>${options([...new Set(EVENTS.map(e => e.kind))].sort().map(k => [k, k]))}</select></div><table class="stack"><thead><tr><th scope="col">Date</th><th scope="col">Kind</th><th scope="col">What happened</th></tr></thead><tbody id="te"></tbody></table>`)],

  slang: ['Terms and slang', () => page('Terms and slang', `<div class="body">${TERMS.map(t => `<p><b>${t.name}</b><br>${link(t.text)} ${footnotes(t.sources)}</p>`).join('')}</div>`)],

  access: ['Access', () => page('Access', `${accessMap.html()}
<div class="cols access"><div class="body"><p><span class="big">5 billion</span>people could not get safe, affordable surgery and anesthesia when they needed it. That was the Lancet Commission’s count in 2015. It put the shortfall at 143 million operations a year.</p><p>Drugs are the easy half. Someone has to give them. The 2024 workforce survey covered 172 of the 193 countries in the United Nations and found 8.8 anesthesia providers of every kind for each 100,000 people. Physicians make up 6.6 of that. In much of the world, nurses and others do most of the work.</p><p>Physician numbers have grown in most countries since 2016. They have not in the African region or in the poorest countries.</p><p class="mute">Each country counted its own, and not all counted the same way. Two of the survey’s figures look wrong, so the map uses a better source for them. Japan’s own health ministry counted 10,350 anesthesiologists in 2022, which is about 8 per 100,000. The survey says 3.67. Tanzania’s medical register had 85 in June 2022, about 0.14 per 100,000. The survey says 2.48. We have not checked the other countries this way.</p></div><div>${box('A few to compare', bars(compare(FIGURES.compare), 40))}</div></div>${accessMap.table()}`) + box('Sources', sourceList(FIGURES.accessSources))],

  mortality: ['Death rates', () => page('Death rates', `<div class="body"><p><span class="big">1 in 1,560</span>That was the anesthesia death rate Beecher and Todd found across ten American hospitals from 1948 to 1952. They pointed out that in 1952 it was killing more than twice as many Americans as polio.</p></div>${bars(FIGURES.deaths.rows, 641)}<div class="body"><p>Those are deaths per million anesthetics. The last two bars come from one review in The Lancet, so they are the fairest comparison here: about ten times safer in fifty years. The same review found the risk two to three times higher in developing countries.</p><p>American death certificates from 1999 to 2005 give a lower number, 8.2 per million surgical discharges. That is a different kind of count, and death certificates miss cases, so it does not get a bar. The drop is real. Its exact size is arguable, because every study counted differently.</p></div>`) + box('Sources', sourceList(FIGURES.deaths.sources))],

  sources: ['Sources', () => page('Sources', `<p>Every entry lists where it came from. Where two sources disagree, the entry says so instead of picking quietly. These are all ${Object.keys(SOURCES).length} of them.</p><ul class="links cols2">${Object.values(SOURCES).sort((a, b) => a[0].localeCompare(b[0])).map(s => `<li><a href="${s[1]}">${s[0]}</a></li>`).join('')}</ul>`) + box('Where the sources disagree', `<ul class="links">${Object.keys(KINDS).flatMap(k => KINDS[k].filter(x => x.disagree).map(x => `<li><a href="#${k}-${x.id}">${x.name}</a>. ${x.disagree}</li>`)).join('')}</ul>`)]
};

/* Entry pages */
const entry = (kind, x) => {
  const list = KINDS[kind], i = list.indexOf(x), prev = list[i - 1], next = list[i + 1], me = `${kind}-${x.id}`;
  const back = Object.keys(KINDS).flatMap(k => KINDS[k].filter(o => o !== x && o.body.includes(`[[${me}|`)).map(o => [`${k}-${o.id}`, o.name]));
  const facts = {
    drug: () => [['Class', classTag(x.cls)], ['Year', `${x.year} <span class="yr">${x.yearIs}</span>`], ['Who', x.who], ['Status', statusTag(x.status)]],
    person: () => [['Life', x.life], ['Country', x.country]],
    kit: () => [['Year', `${x.year} <span class="yr">${x.yearIs}</span>`], ['Who', x.who]],
    case: () => [['Year', x.year], ['Where', x.where]]
  }[kind]();
  const text = kind !== 'case' ? `<p>${link(x.body)}</p>` : [['What happened', x.happened], ['Why', x.why], ['What changed', x.changed]].map(s => `<h2>${s[0]}</h2><p>${link(s[1])}</p>`).join('');
  const others = kind === 'drug' ? DRUGS.filter(d => d.cls === x.cls && d !== x) : [];
  const dates = EVENTS.filter(e => e.text.includes(`[[${me}|`));
  return `<div class="cols"><div>${page(x.name, `<div class="body"><p><b>${x.one}</b></p>${text}</div><div class="pn"><span>${prev ? `<a href="#${kind}-${prev.id}">Previous: ${prev.name}</a>` : ''}</span><span style="text-align:right">${next ? `<a href="#${kind}-${next.id}">Next: ${next.name}</a>` : ''}</span></div>`)}
${x.disagree ? box('Where the sources disagree', `<p>${x.disagree}</p>`) : ''}${box('Sources', sourceList(x.sources))}</div><div>
${kind === 'drug' ? syringe(x.cls, x.name, 'Date', 'Initials') : ''}${box('Data', `<dl>${facts.map(f => `<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl>`)}
${dates.length ? box('On the timeline', dates.map(e => `<p><b>${when(e)}</b><br>${plain(e.text)}</p>`).join('')) : ''}
${back.length ? box('What links here', `<ul class="d">${back.map(b => `<li><a href="#${b[0]}">${b[1]}</a></li>`).join('')}</ul>`) : ''}
${others.length ? box('Same class', `<ul class="d">${others.map(d => `<li><a href="#drug-${d.id}">${d.name}</a><span>${d.year}</span></li>`).join('')}</ul>`) : ''}</div></div>`;
};

/* Tables with filters */
let sortKey = 'year', sortDir = 1;
const drugRows = () => {
  const s = $('#fs').value, c = $('#fc').value;
  const val = d => sortKey === 'cls' ? CLASSES[d.cls][0] : sortKey === 'status' ? STATUS[d.status][0] : d[sortKey];
  $('#tb').innerHTML = DRUGS.filter(d => (!s || d.status === s) && (!c || d.cls === c))
    .sort((a, b) => { const x = val(a), y = val(b); return (typeof x === 'number' ? x - y : x.localeCompare(y)) * sortDir; })
    .map(d => row([['Drug', `<a href="#drug-${d.id}"><b>${d.name}</b></a>`], ['Year', `${d.year} <span class="yr">${d.yearIs}</span>`], ['Class', classTag(d.cls)], ['Who', d.who], ['Status', statusTag(d.status)]])).join('') || '<tr><td colspan="5">Nothing matches both filters.</td></tr>';
  $$('th[data-k]').forEach(h => h.setAttribute('aria-sort', h.dataset.k !== sortKey ? 'none' : sortDir > 0 ? 'ascending' : 'descending'));
};
const eventRows = () => {
  const k = $('#fe').value;
  $('#te').innerHTML = EVENTS.filter(e => !k || e.kind === k).map(e => row([['Date', `<b>${when(e)}</b>`], ['Kind', e.kind], ['Event', `${link(e.text)} ${footnotes(e.sources)}`]])).join('');
};

/* Search */
const find = () => {
  const q = $('#q').value.trim().toLowerCase();
  if (q.length < 2) return show();
  const fold = s => String(s).normalize('NFD').replace(/ø/gi, 'o').replace(/[\u0300-\u036f]/g, '').replace(/[‘’]/g, "'").toLowerCase();
  const all = [
    ...DRUGS.map(d => ['drug-' + d.id, d.name, d.one, [d.name, d.id, d.who, d.year, CLASSES[d.cls][0], plain(d.body)]]),
    ...PEOPLE.map(p => ['person-' + p.id, p.name, p.one, [p.name, p.country, p.life, plain(p.body)]]),
    ...KIT.map(k => ['kit-' + k.id, k.name, k.one, [k.name, k.who, k.year, plain(k.body)]]),
    ...CASES.map(c => ['case-' + c.id, c.name, c.one, [c.name, c.where, c.year, plain(c.body)]]),
    ...TERMS.map(t => ['slang', t.name, plain(t.text), [t.name, plain(t.text)]]),
    ...accessMap.places.filter(p => accessMap.value(p) !== undefined).map(p => ['access-' + p.code.toLowerCase(), p.name + ' on the map', accessMap.details(p), [p.name]]),
    ...EVENTS.map(e => ['timeline', when(e), plain(e.text), [when(e), plain(e.text)]])
  ].filter(r => fold(r[3].join(' ')).includes(fold(q))).sort((a, b) => fold(b[1]).includes(fold(q)) - fold(a[1]).includes(fold(q)));
  $('#v').innerHTML = page('Search results', '<p id="sc" role="status"></p>' + all.map(r => `<p><a href="#${r[0]}"><b>${r[1]}</b></a><br>${r[2]}</p>`).join(''));
  $('#sc').textContent = all.length ? `${all.length} for “${q}”` : `Nothing for “${q}”. Try a drug, a surname or a year.`;
  document.title = 'Search | etherscreen.net';
};

/* Routing */
function show() {
  const asked = location.hash.slice(1) || 'home';
  const country = asked.match(/^access-([a-z]{3})$/);
  const hash = country ? 'access' : asked;
  const m = hash.match(/^(drug|person|kit|case)-(.+)$/);
  const x = m && KINDS[m[1]].find(e => e.id === m[2]);
  const p = Object.hasOwn(PAGES, hash) && PAGES[hash];
  $('#v').innerHTML = x ? entry(m[1], x) : p ? p[1]() : page('No such page', '<p>Nothing lives at that address. Try the <a href="#drugs">drug database</a>, the <a href="#people">people</a> or the search box.</p>');
  const title = x ? x.name : p ? p[0] : 'No such page';
  document.title = title ? `${title} | etherscreen.net` : 'etherscreen.net';
  if (hash === 'drugs') {
    drugRows();
    $('#fs').onchange = $('#fc').onchange = drugRows;
    $$('th[data-k] button').forEach(b => b.onclick = () => { const k = b.parentNode.dataset.k; sortDir = sortKey === k ? -sortDir : 1; sortKey = k; drugRows(); });
  }
  if (hash === 'access') accessMap.start(country && country[1].toUpperCase());
  if (hash === 'timeline') { eventRows(); $('#fe').onchange = eventRows; }
}

/* Menus and events */
const closeMenus = () => $$('.m.on').forEach(m => { m.classList.remove('on'); m.firstElementChild.setAttribute('aria-expanded', 'false'); });
$$('.m button').forEach(b => b.onclick = e => {
  e.stopPropagation();
  const open = b.parentNode.classList.contains('on');
  closeMenus();
  if (!open) { b.parentNode.classList.add('on'); b.setAttribute('aria-expanded', 'true'); }
});
document.addEventListener('click', e => {
  closeMenus();
  const a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a) return;
  if (a.id === 'skip') { e.preventDefault(); $('#v h1').focus(); return; }
  $('#q').value = '';
  if (a.getAttribute('href') === (location.hash || '#home')) { show(); scrollTo(0, 0); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenus(); });
$('#q').oninput = find;
addEventListener('hashchange', () => { show(); scrollTo(0, 0); const h = $('#v h1'); if (h) h.focus({ preventScroll: true }); });

$('#date').textContent = `${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
$('#tally').textContent = `${DRUGS.length} drugs | ${PEOPLE.length} profiles | ${CASES.length} cases`;
show();
}
