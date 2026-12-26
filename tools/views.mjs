// Every page of the site as HTML. build.mjs calls this and writes the files.
import { numberBoxes } from './number-views.mjs';
import { missing } from './numbers.mjs';
import { KINDS, entries, bare, slug, linksIn, partsOf, cites, sentences } from './lib.mjs';
import * as extra from './views-extra.mjs';
import { svg, pretty } from './structure.mjs';

export const MONTHS = 'January February March April May June July August September October November December'.split(' ');
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const box = (title, html, cls = '', id = '') => `<section class="box ${cls}"${id ? ` id="${id}"` : ''}><h2>${title}</h2><div class="in">${html}</div></section>`;
export const page = (title, html) => `<section class="box"><h1 tabindex="-1">${title}</h1><div class="in">${html}</div></section>`;
export const table = (heads, rows, cls = 'stack', repeatLabels = true) => `<table class="${cls}"><thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${repeatLabels ? ` data-l="${heads[i]}"` : ''}>${c ?? ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
export const bars = (rows, max = Math.max(...rows.map(r => r[1])), unit = '') => rows.map(([name, v]) => `<div class="row"><span>${name}</span><div><i style="width:${(v / max * 100).toFixed(1)}%"></i></div><b>${v}${unit}</b></div>`).join('');
export const when = on => { const [y, m, d] = on.split('-').map(Number); return d ? `${MONTHS[m - 1]} ${d}, ${y}` : m ? `${MONTHS[m - 1]} ${y}` : String(y); };
const day = Math.floor(Date.now() / 864e5), daily = l => l[day % l.length];

export function setup(d, { links, ledger, SITE }) {
  const by = { drug: 'year', kit: 'year', case: 'year', person: 'born', doc: 'year' };
  for (const [k, K] of Object.entries(KINDS)) d[K.list].sort((a, b) => by[k] ? (a[by[k]] ?? a.order) - (b[by[k]] ?? b.order) : (a.order ?? 99) - (b.order ?? 99) || a.name.replace(/^The /, '').localeCompare(b.name.replace(/^The /, '')));
  d.EVENTS.sort((a, b) => a.on < b.on ? -1 : a.on > b.on ? 1 : 0);
  d.TERMS.sort((a, b) => a.name.replace(/^The /, '').localeCompare(b.name.replace(/^The /, ''), 'en', { sensitivity: 'base' }));
  const all = entries(d), byRef = Object.fromEntries(all.map(e => [e.ref, e])), terms = Object.fromEntries(d.TERMS.map(t => ['term-' + t.id, t]));
  const PAGES = { home: '', slang: 'terms' };
  const href = ref => { const e = byRef[ref]; if (e) return `/${KINDS[e.kind].path ? KINDS[e.kind].path + '/' : ''}${e.x.id}/`; if (terms[ref]) return `/terms/#${terms[ref].id}`; const p = PAGES[ref] ?? ref; return p ? `/${p}/` : '/'; };
  const link = t => t.replace(/&(?!\w+;)/g, '&amp;').replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, r, w) => `<a href="${href(r)}"${byRef[r] || terms[r] ? ` data-r="${r}"` : ''}>${w}</a>`);
  const S = d.SOURCES;
  const sourceLink = k => `<a href="${esc(S[k][1])}">${esc(S[k][0])}</a>${links[k]?.archive ? ` <a class="arc" href="${esc(links[k].archive)}">archived copy</a>` : ''}`;

  // Numbered footnotes. A marker covers the sentences before it, back to the last marker or the start of the paragraph.
  const notes = () => {
    const order = [], uses = {}; let n = 0;
    const mark = keys => `<sup class="fn">${keys.map(k => { if (!order.includes(k)) order.push(k); const i = order.indexOf(k) + 1, id = `r${++n}`; (uses[k] ??= []).push(id); return `<a id="${id}" href="#s${i}" aria-label="Source ${i}">${i}</a>`; }).join('')}</sup>`;
    const prose = (rows, text) => {
      if (!rows?.length) return text.split('\n\n').map(p => p.startsWith('## ') ? `<h2>${p.slice(3)}</h2>` : `<p>${link(p)}</p>`).join('');
      let html = '', open = false; const keysOf = r => [...new Set(cites(r).map(c => c.source))];
      rows.forEach((r, i) => {
        if (r.head) { if (open) html += '</p>'; open = false; html += `<h2>${esc(r.head)}</h2>`; }
        if (r.para && open) { html += '</p>'; open = false; }
        html += open ? ' ' : '<p>'; open = true; html += link(r.text);
        const k = keysOf(r), nx = rows[i + 1], same = nx && !nx.para && !nx.head && keysOf(nx).join() === k.join();
        if (k.length && !same) html += mark(k);
      });
      return html + (open ? '</p>' : '');
    };
    const list = () => order.length ? `<ol class="notes">${order.map((k, i) => `<li id="s${i + 1}">${uses[k].map((id, j) => `<a class="back" href="#${id}" aria-label="Back to the text, place ${j + 1}">${uses[k].length > 1 ? (j > 25 ? String.fromCharCode(96 + Math.floor(j / 26)) : '') + String.fromCharCode(97 + j % 26) : '↑'}</a>`).join(' ')} ${sourceLink(k)}</li>`).join('')}</ol>` : '';
    // Sources of an entry whose older text has no numbered notes yet
    const rest = keys => { const l = (keys ?? []).filter(k => !order.includes(k)); return l.length ? `<ul class="links">${l.map(k => `<li>${sourceLink(k)}</li>`).join('')}</ul>` : ''; };
    return { prose, mark, list, rest };
  };

  const SPEC = { family: 'Family', made: 'First made', firstPatient: 'First patient', approvals: 'Approvals', maker: 'Maker', origin: 'Origin', who: 'WHO list', route: 'Route', replacedBy: 'Replaced by', left: 'Why it left', aka: 'Other names', mac: 'MAC', bloodGas: 'Blood gas partition', gwp: 'Warming potential' };
  const statusTag = s => `<span class="tag" style="--c:${d.STATUS[s][1]}">${d.STATUS[s][0]}</span>`;
  const striped = c => d.CLASSES[c][1].startsWith('repeating') ? ' striped' : '';
  const classTag = c => `<span class="lab${striped(c)}" style="background:${d.CLASSES[c][1]}">${d.CLASSES[c][0]}</span>`;
  const syringe = (cls, name, l, r) => `<div class="syr${striped(cls)}" style="background:${d.CLASSES[cls][1]}"><b>${name}</b><span><i>${l}</i><i>${r}</i></span></div>`;
  const a = (ref, label) => `<a href="${href(ref)}" data-r="${ref}">${label ?? byRef[ref]?.x.name ?? terms[ref]?.name}</a>`;
  const dl = rows => `<dl>${rows.filter(r => r[1] !== undefined && r[1] !== '').map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>`;
  const short = (t, n = 155) => { t = bare(t).replace(/\s+/g, ' '); if (t.length <= n) return t; t = t.slice(0, n); return t.slice(0, t.lastIndexOf(' ')).replace(/[,.:]$/, '') + ' …'; };

  const picture = (id, cls = '') => { const p = d.PICTURES.find(p => p.id === id); return p ? `<figure class="${cls}"><img src="/img/${p.file}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy"><figcaption>${link(p.caption)} <span class="mute">${esc(p.creator)}, ${esc(p.date)}. <a href="${esc(p.page)}">${esc(p.license)}</a>.${p.license === "CC BY-SA 4.0" ? ' Resized under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.' : ""}</span></figcaption></figure>` : ''; };

  // What links here, from every text on the site
  const into = {}; for (const e of all) for (const l of new Set(partsOf(e.kind, e.x).flatMap(p => linksIn(p[1])))) if (l !== e.ref) (into[l] ??= []).push(e.ref);
  const eventsOf = ref => d.EVENTS.filter(e => linksIn(e.text).includes(ref));

  // Spec sheet fields that somebody looked for without success, and where they looked. A field that is empty and not in here has its row left out.
  const SEARCHED = d.SEARCHED ?? {};
  const ctx = { ledger, d, all, byRef, terms, href, link, a, dl, box, page, table, bars, when, esc, notes, ledger, picture, sourceLink, statusTag, classTag, syringe, SPEC, short, eventsOf, into, SITE, daily, MONTHS };
  const X = extra.setup(ctx);

  const facts = {
    drug: (x, f) => [['Class', classTag(x.cls)], ['Year', `${x.year} <span class="yr">${x.yearIs}</span>`], ['Who', x.who], ['Status', statusTag(x.status)], ['Older relative', x.from ? a('drug-' + x.from) : undefined]],
    person: x => [['Life', x.life], ['Country', x.country], ['Teachers', x.teachers?.map(t => a('person-' + t)).join(', ')], ['Students', d.PEOPLE.filter(p => p.teachers?.includes(x.id)).map(p => a('person-' + p.id)).join(', ')]],
    kit: x => [['Year', `${x.year} <span class="yr">${x.yearIs}</span>`], ['Who', x.who]],
    case: x => [['Year', x.year], ['Where', x.where], ['Cause', d.CAUSES[x.cause]], ['Field', x.field && byRef['field-' + x.field] ? a('field-' + x.field) : undefined]],
    tech: x => [['First done', x.year], ['Who', x.who]], idea: x => [['Year', x.year], ['Who', x.who]],
    place: x => [['Where', x.where], ['Open to visitors', x.open], ['Checked', x.checked && when(x.checked)]],
    doc: x => [['Year', x.year], ['Who', x.who], ['Read it', x.link ? `<a href="${esc(x.link)}">The original</a>` : undefined]],
    culture: x => [['Year', x.year], ['What', x.type]]
  };
  const TYPES = { person: x => ({ '@type': 'Person', name: x.name, ...(x.born && !/ and /.test(x.name) && { birthDate: String(x.born) }), ...(x.died && { deathDate: String(x.died) }) }), drug: x => ({ '@type': 'Drug', name: x.name, ...(x.spec?.aka && { alternateName: bare(x.spec.aka) }) }), place: x => ({ '@type': 'Place', name: x.name, address: x.where, ...(x.lat && { geo: { '@type': 'GeoCoordinates', latitude: +x.lat, longitude: +x.lon } }) }) };

  // The formula and the skeletal structure, small and inside the entry. The drawing comes from data/structures.js.
  function molecule(x, rows, f) {
    const s = d.STRUCTURES[x.id]; if (!s) return '';
    const noted = p => x.spec?.[p] ? f.mark([...new Set(rows('spec.' + p).flatMap(cites).map(c => c.source))]) : '', pics = (s.parts ?? []).map(p => svg(p, (s.parts.length > 1 ? p.title : x.name).toLowerCase())), wide = pics.some(p => +p.match(/width="(\d+)"/)[1] > 310);
    const formula = (s.parts ?? []).map(p => p.formula).reduce((t, m) => t.replace(m, pretty(m)), x.spec?.formula ?? '');
    return `<figure class="molecule${wide ? ' wide' : ''}">${pics.join('')}<figcaption>${formula ? `<b>${formula}</b>${noted('formula')}` : ''}${x.spec?.form ? ` ${link(x.spec.form)}${noted('form')}` : ''}</figcaption></figure>`;
  }

  function entryPage(kind, x) {
    const K = KINDS[kind], ref = `${kind}-${x.id}`, L = ledger(kind, x.id) ?? [], f = notes(), rows = p => L.filter(r => r.part === p), list = d[K.list], i = list.indexOf(x), prev = list[i - 1], next = list[i + 1];
    const one = `<div class="one">${f.prose(rows('one'), x.one)}</div>${kind === 'drug' ? molecule(x, rows, f) : ''}`;
    const text = K.parts.map(p => (K.parts.length > 1 ? `<h2>${{ happened: 'What happened', why: 'Why', changed: 'What changed' }[p]}</h2>` : '') + f.prose(rows(p), x[p])).join('');
    const how = ['works', 'dose'].map((p, i) => x[p] ? box(['How it works', x.status === 'gone' ? 'Dose when it was in use' : 'Standard dose'][i], f.prose(rows(p), x[p]) + (p === 'dose' ? '<p class="mute">No anesthesiologist has <a href="/method/#checks">reviewed</a> this section.</p>' : '')) : '').join(''), dis = x.disagree ? box('Where the sources disagree', f.prose(rows('disagree'), x.disagree)) : '';
    const numbers = kind === 'drug' && d.NUMBERS.drugs.find(a => a.id === x.id);
    const spec = kind === 'drug' ? box('Spec sheet', dl(Object.entries(SPEC).filter(([k]) => !numbers || !['mac','bloodGas'].includes(k) || missing(numbers.fields[k === 'mac' ? 'mac' : 'blood_gas'])).map(([k, label]) => { const r = rows('spec.' + k); return [label, x.spec?.[k] ? link(x.spec[k]) + (r.length ? f.mark([...new Set(r.flatMap(cites).map(c => c.source))]) : '') : ['mac', 'bloodGas', 'gwp'].includes(k) && x.cls !== 'vol' ? undefined : k === 'left' && x.status === 'use' || k === 'replacedBy' && x.status !== 'gone' ? undefined : SEARCHED[ref]?.[k] ? '<span class="mute">Not found</span>' : undefined]; }))) : '';
    const others = kind === 'drug' ? d.DRUGS.filter(o => o.cls === x.cls && o !== x) : [], dates = eventsOf(ref), back = (into[ref] ?? []), F = facts[kind]?.(x) ?? [];
    const side = [kind === 'drug' ? syringe(x.cls, x.name, 'Date', 'Initials') : '', x.picture ? picture(x.picture) : '', F.some(r => r[1]) ? box('Data', dl(F)) : '', spec, numberBoxes(numbers, x.spec, f, {box,dl,esc}), X.side?.(kind, x) ?? '', dates.length ? box('On the timeline', dates.slice(0, 8).map(e => `<p><b>${when(e.on)}</b><br>${bare(e.text)}</p>`).join('')) : '',
      back.length ? box('What links here', `<ul class="d">${back.slice(0, 14).map(b => `<li>${a(b)}<span>${KINDS[byRef[b].kind].title}</span></li>`).join('')}</ul>${back.length > 14 ? `<p class="mute">And ${back.length - 14} more.</p>` : ''}`) : '',
      others.length ? box('Same class', `<ul class="d">${others.slice(0, 14).map(o => `<li>${a('drug-' + o.id)}<span>${o.year}</span></li>`).join('')}</ul>`) : '', kind === 'drug' || kind === 'person' ? `<p class="more"><a href="/compare/?a=${ref}">Compare with another</a></p>` : ''].join('');
    const body = `<div class="cols"><div>${page(x.name, `<div class="body">${one}${text}</div>${X.after?.(kind, x) ?? ''}<div class="pn"><span>${prev ? `Previous: ${a(`${kind}-${prev.id}`)}` : ''}</span><span>${next ? `Next: ${a(`${kind}-${next.id}`)}` : ''}</span></div>`)}${how}${dis}@@NOTES@@</div><div>${side}</div></div>`;
    const kindName = K.title;
    return { path: `${K.path}/${x.id}`, title: x.name, section: kindName, desc: short(x.one.length > 60 ? x.one : x.one + ' ' + x[K.parts[0]]), body: body.replace('@@NOTES@@', () => f.list() ? box('Sources', f.list() + f.rest(x.sources), 'srcs') : x.sources?.length ? box('Sources', `<ul class="links">${x.sources.map(k => `<li>${sourceLink(k)}</li>`).join('')}</ul>`) : ''), ld: [{ '@context': 'https://schema.org', ...(TYPES[kind]?.(x) ?? { '@type': 'Article', headline: x.name }), description: short(x.one), url: `${SITE}/${K.path}/${x.id}/` }], crumb: [K.path, kindName], active: K.path };
  }

  const opt = l => l.map(([v, t]) => `<option value="${esc(v)}">${t}</option>`).join('');
  const LISTS = {
    drug: { title: 'Drug database', desc: 'Every drug on the site in one table that sorts and filters by year, class and status.', html: () => `<div class="f" data-filter="drugs" hidden><select data-col="4" aria-label="Status"><option value="">Any status</option>${opt(Object.values(d.STATUS).map(s => [s[0], s[0]]))}</select><select data-col="2" aria-label="Class"><option value="">Any class</option>${opt(Object.values(d.CLASSES).map(c => [c[0], c[0]]))}</select></div>` + table(['Drug', 'Year', 'Class', 'Who', 'Status'], d.DRUGS.map(x => [`<b>${a('drug-' + x.id)}</b>`, `${x.year} <span class="yr">${x.yearIs}</span>`, classTag(x.cls), x.who, statusTag(x.status)]), 'stack sort') + '<p class="mute">The year is the first patient where a source gives one. Where it is something else, such as an approval, the table says so.</p>' },
    person: { title: 'People', desc: 'The people who made anesthesia, in order of birth.', html: () => table(['Name', 'Life', 'Country', 'Known for'], d.PEOPLE.map(x => [`<b>${a('person-' + x.id)}</b>`, x.life, x.country, bare(x.one)]), 'stack sort') },
    kit: { title: 'Kit', desc: 'A short list of the things that changed the job.', html: () => table(['What', 'Year', 'Who', 'In a line'], d.KIT.map(x => [`<b>${a('kit-' + x.id)}</b>`, x.year, x.who, bare(x.one)])) },
    case: { title: 'Case files', desc: 'What went wrong, or nearly did, and what changed because of it.', html: () => `<p>Each file says what happened, why, and what changed.</p><div class="f" data-filter="cases" hidden><select data-col="3" aria-label="Cause"><option value="">Any cause</option>${opt([...new Set(d.CASES.map(c => d.CAUSES[c.cause]).filter(Boolean))].sort().map(c => [c, c]))}</select></div>` + table(['Year', 'Case', 'Where', 'Cause', 'In a line'], d.CASES.map(x => [x.year, `<b>${a('case-' + x.id)}</b>`, x.where, d.CAUSES[x.cause] ?? '', bare(x.one)]), 'stack sort') },
    doc: { title: 'Documents', desc: 'The papers and letters that made the field, with a link to each original.', html: () => table(['Year', 'Document', 'Who', 'In a line'], d.DOCUMENTS.map(x => [x.year, `<b>${a('doc-' + x.id)}</b>`, x.who, bare(x.one)])) },
    place: { title: 'Places', desc: 'Where it happened, and what is there now.', html: () => (X.placeMap?.() ?? '') + table(['Place', 'Where', 'In a line'], d.PLACES.map(x => [`<b>${a('place-' + x.id)}</b>`, x.where, bare(x.one)])) },
    culture: { title: 'Culture', desc: 'Paintings, films, novels, stamps and words.', html: () => table(['What', 'Year', 'Kind', 'In a line'], d.CULTURE.map(x => [`<b>${a('culture-' + x.id)}</b>`, x.year, x.type, bare(x.one)])) }
  };
  const INTRO = { tech: 'How anesthesia is given, who first did it that way, and what it replaced.', idea: 'The concepts behind the work and where they came from.', field: 'One long page for each part of the specialty.', job: 'Who gives anesthesia, how they train and what the work is.', myth: 'What people say, what the evidence says, and where the story came from.', hard: 'Who was experimented on, who was left out, and what the profession refused to do.' };
  const listPage = kind => { const K = KINDS[kind], L = LISTS[kind]; return { path: K.path, title: L?.title ?? K.title, section: 'Database', desc: L?.desc ?? INTRO[kind], active: K.path, body: page(L?.title ?? K.title, (L ? '' : `<p>${INTRO[kind]}</p>`) + (L ? L.html() : table([K.title, 'In a line'], d[K.list].map(x => [`<b>${a(`${kind}-${x.id}`)}</b>`, bare(x.one)])))) }; };

  // A page made of an entry of the kind "page", with something added around it
  const prosePage = (id, extraHtml, o = {}) => { const x = d.PAGES_TEXT.find(p => p.id === id); if (!x) return null; const f = notes(), L = ledger('page', id) ?? [], rows = p => L.filter(r => r.part === p); const text = `<div class="body"><div class="one">${f.prose(rows('one'), x.one)}</div>${f.prose(rows('body'), x.body)}</div>`; return { path: id, title: x.name, section: o.section ?? 'Reference', desc: short(x.one + ' ' + x.body), active: id, body: page(x.name, extraHtml(text, f)) + (f.list() ? box('Sources', f.list(), 'srcs') : ''), scripts: o.scripts }; };

  const simpleSources = keys => box('Sources', `<ul class="links">${keys.map(k => `<li>${sourceLink(k)}</li>`).join('')}</ul>`);
  function home() {
    const DR = daily(d.DRUGS), P = daily(d.PEOPLE), T = daily(d.TERMS), C = daily(d.CASES), order = Object.keys(d.STATUS).reverse(), count = s => d.DRUGS.filter(x => x.status === s).length;
    const news = X.freshNews().slice(0, 6), wide = (t, h, i) => `<section class="box" id="${i}"><h2>${t}</h2><div class="in">${h}</div></section>`;
    return { path: '', title: '', desc: 'The ultimate anesthesiology site.', active: '', scripts: ['home.js'], ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'etherscreen.net', url: SITE + '/' }], body: `<h1 class="unseen" tabindex="-1">etherscreen.net</h1><div class="cols home"><div>
${box('Anesthesia news', (news.length ? news.map(n => `<p><a href="${esc(n.url)}">${n.title}</a><br>${link(n.text)} <span class="mute">${n.from}, ${n.date}</span></p>`).join('') : '') + '<p class="more"><a href="/news/">All news</a></p>', 'news')}
${wide('Person of the day', `<div id="d-person">${X.dayCard('person', P)}</div><p class="more">More <a href="/people/">profiles</a></p>`, 'h-person')}
<div class="two">${box('Formulary status', `<div class="fleet"><div class="stack-b" aria-hidden="true">${order.map(s => `<i class="${d.STATUS[s][2]}" style="flex:${count(s)}"></i>`).join('')}</div><div><div class="key">${order.map(s => `<span>${d.STATUS[s][0]}</span><b>${count(s)}</b><i class="${d.STATUS[s][2]}"></i>`).join('')}</div><p class="mute">${d.DRUGS.length} drugs in the database, ${d.DRUGS[0].year} to ${d.DRUGS.at(-1).year}.</p></div></div><p class="more"><a href="/reports/">Formulary reports</a></p>`)}
${wide('Today in anesthesia history', `<div id="today">${X.today(new Date())}</div><p class="more"><a href="/timeline/">Full timeline</a></p>`, 'h-today')}</div>
${wide('From the case files', `<div id="d-case">${X.dayCard('case', C)}</div><p class="more">All <a href="/cases/">${d.CASES.length} cases</a></p>`, 'h-case')}
</div><div>
${wide('Drug of the day', `<div id="d-drug">${X.dayCard('drug', DR)}</div>`, 'h-drug')}
${box('Who gets an anesthesiologist', `<p>Doctors who give anesthesia, per 100,000 people</p>${bars(d.FIGURES.compareHome.map(c => [X.country(c).name, X.country(c).value]), 16)}<p class="more"><a href="/access/">World map</a></p>`)}
${wide('Term of the day', `<div id="d-term">${X.dayCard('term', T)}</div><p class="more"><a href="/terms/">All ${d.TERMS.length} terms</a></p>`, 'h-term')}
${X.homeExtra?.() ?? ''}
${box('Wander', `<p><a id="random" href="${href(daily(all.filter(e => e.kind !== 'page')).ref)}">Open an entry at random</a></p><p class="mute">${all.filter(e => e.kind !== 'page').length} entries, ${d.EVENTS.length} dates, ${Object.keys(S).length} sources.</p>`)}
</div></div>` };
  }

  function lists() {
    const out = [];
    for (const [kind, K] of Object.entries(KINDS)) if (!['page', 'country'].includes(kind) && d[K.list].length) { out.push(listPage(kind)); for (const x of d[K.list]) out.push(entryPage(kind, x)); }
    const gone = d.DRUGS.filter(x => ['lim', 'gone'].includes(x.status));
    out.push({ path: 'graveyard', title: 'The graveyard', section: 'Drugs', desc: 'Drugs that were withdrawn, restricted or replaced.', active: 'drugs', body: page('The graveyard', '<p>Drugs that were withdrawn, restricted or replaced.</p>' + table(['Drug', 'Year', 'Status', 'Why'], gone.map(x => [`<b>${a('drug-' + x.id)}</b>`, x.year, statusTag(x.status), bare(x.spec?.left ?? x.one)]))) });
    out.push(prosePage('labels', (text) => text + `<div class="two">${Object.keys(d.CLASSES).filter(k => !['vol', 'old', 'oth'].includes(k)).map(k => `<div class="syr${striped(k)}" style="background:${d.CLASSES[k][1]}"><b>${d.CLASSES[k][0]}</b><span class="list">${d.DRUGS.filter(x => x.cls === k).map(x => a('drug-' + x.id)).join(', ')}</span></div>`).join('')}</div>`, { section: 'Drugs' }) ?? { path: 'labels', title: 'Label color code', section: 'Drugs', desc: 'The colors of American syringe labels and the drugs behind each.', body: page('Label color code', `<div class="two">${Object.keys(d.CLASSES).filter(k => !['vol', 'old', 'oth'].includes(k)).map(k => `<div class="syr${striped(k)}" style="background:${d.CLASSES[k][1]}"><b>${d.CLASSES[k][0]}</b><span class="list">${d.DRUGS.filter(x => x.cls === k).map(x => a('drug-' + x.id)).join(', ')}</span></div>`).join('')}</div>`) + simpleSources(d.FIGURES.labelSources) });
    out.push({ path: 'timeline', title: 'Timeline', section: 'History', desc: `${d.EVENTS.length} dated events in the history of anesthesia.`, active: 'timeline', body: page('Timeline', `<div class="f" data-filter="timeline" hidden><select data-col="1" aria-label="Kind"><option value="">Everything</option>${opt([...new Set(d.EVENTS.map(e => e.kind))].sort().map(k => [k, k]))}</select></div>` + table(['Date', 'Kind', 'What happened'], d.EVENTS.map(e => [`<b id="${e.id}">${when(e.on)}</b>`, e.kind, `${link(e.text)} <span class="src">[${(e.sources ?? []).map((k, i) => `<a href="${esc(S[k][1])}" aria-label="${i + 1}, source: ${esc(S[k][0])}">${i + 1}</a>`).join(', ')}]</span>`]))) });
    out.push({ path: 'terms', title: 'Terms and slang', section: 'Reference', desc: `${d.TERMS.length} words from the operating room, explained.`, active: 'terms', body: page('Terms and slang', `<div class="body terms">${d.TERMS.map(t => `<p id="${t.id}"><b>${t.name}</b><br>${link(t.text)} <span class="src">[${t.sources.map((k, i) => `<a href="${esc(S[k][1])}" aria-label="${i + 1}, source: ${esc(S[k][0])}">${i + 1}</a>`).join(', ')}]</span></p>`).join('')}</div>`) });
    const used = Object.entries(S).sort((x, y) => x[1][0].localeCompare(y[1][0])), names = { A: 'Primary papers, courts, coroners, regulators and archives', B: 'Scholarly histories, reviews, museums and societies', C: 'Journalism', D: 'Encyclopedias, blogs and forums' };
    out.push({ path: 'sources', title: 'Sources', section: 'Reference', desc: `All ${used.length} sources, by kind.`, active: 'sources', body: page('Sources', `<p>${used.length} sources, by kind. <a href="/method/">How they are used</a>.</p><p>${'ABCD'.split('').map(g => `<a href="#${g.toLowerCase()}">${names[g]}</a>`).join(' | ')}</p>`) + 'ABCD'.split('').map(g => box(`${g}. ${names[g]}`, `<ul class="links cols2">${used.filter(s => s[1][2] === g).map(([k]) => `<li>${sourceLink(k)}</li>`).join('')}</ul>`, '', g.toLowerCase())).join('') + box('Where the sources disagree', `<ul class="links">${all.filter(e => e.x.disagree).map(e => `<li>${a(e.ref)}. ${bare(e.x.disagree)}</li>`).join('')}</ul>`) });
    return out;
  }

  const NAV = X.nav();
  const shell = (p, pic) => {
    const url = `${SITE}/${p.path ? p.path + '/' : ''}`, title = p.title ? `${p.title} | etherscreen.net` : 'etherscreen.net', first = p.path.split('/')[0];
    const ld = [...(p.ld ?? []), ...(p.crumb ? [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['etherscreen.net', SITE + '/'], [p.crumb[1], `${SITE}/${p.crumb[0]}/`], [p.title, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }] : [])];
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.desc ?? '')}">
<meta name="viewport" content="width=device-width,initial-scale=1">
${p.path === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(p.title || 'etherscreen.net')}"><meta property="og:description" content="${esc(p.desc ?? '')}"><meta property="og:url" content="${url}"><meta property="og:type" content="${p.crumb ? 'article' : 'website'}"><meta property="og:site_name" content="etherscreen.net"><meta property="og:image" content="${SITE}/${pic}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${esc(p.title || 'etherscreen.net')}, on the green cloth of an ether screen"><meta name="twitter:card" content="summary_large_image">`}
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#16302d">
<link rel="alternate" type="application/atom+xml" title="etherscreen.net" href="/feed.xml">
<link rel="preload" href="/fonts/archivo-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
${ld.map(x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('')}
</head>
<body>
<a class="skip" href="#main" id="skip">Skip to content</a>
<header class="screen">
<div class="w">
<a class="name" href="/"><b>etherscreen.net</b><i>The ultimate anesthesiology site.</i></a>
<div class="top"><span id="date"></span><span id="tally">${d.DRUGS.length} drugs | ${d.PEOPLE.length} profiles | ${d.CASES.length} cases</span></div>
</div>
</header>
<div class="w">
<nav aria-label="Main">
<a href="/"${p.path === '' ? ' aria-current="page"' : ''}>Home</a>
${NAV.map(([name, items]) => `<div class="m${items.some(i => i[1] === first) ? ' here' : ''}"><button aria-expanded="false">${name}</button><div class="sub">${items.map(([t, u]) => `<a href="/${u}/"${u === p.path ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</div></div>`).join('\n')}
<div class="find"><input id="q" type="search" placeholder="Search" aria-label="Search the site" autocomplete="off"><div id="results" hidden></div></div>
</nav>
<main id="main">
${p.body}
</main>
<footer>${NAV.map(([name, items]) => `<p><b>${name}</b> ${items.map(([t, u]) => `<a href="/${u}/">${t}</a>`).join(' | ')}</p>`).join('')}<p>History and reference only. It is not medical advice. Check any dose against the current label. <a href="/disclaimer/">Read more</a></p></footer>
</div>
<script src="/js/site.js" defer></script><script src="/js/drape.js" defer></script>${(p.scripts ?? []).map(s => `<script src="/js/${s}" defer></script>`).join('')}
</body>
</html>
`;
  };
  let made; // the search index lists what was built
  const pages = () => made = [home(), ...lists(), ...X.pages({ prosePage, entryPage, simpleSources }), { path: '404', title: 'No such page', desc: 'Nothing lives at this address.', body: page('No such page', '<p>Nothing lives at this address. Try the search box, the <a href="/drugs/">drug database</a> or the <a href="/people/">people</a>.</p>') }].filter(Boolean);
  return { pages, shell, files: () => X.files(made ?? pages()) };
}
