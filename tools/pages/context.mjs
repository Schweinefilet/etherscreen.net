// What the pages share: the data in its order, the links between entries, footnotes, tags and pictures.
// Every other file in this folder gets it as "c".
import { KINDS, entries, bare, linksIn, partsOf, cites, slug } from '../lib.mjs';
import { svg, pretty } from '../structure.mjs';
import { esc, html } from './html.mjs';

// The labels of the facts under "spec" in data/drugs.js
export const SPEC = {
  family: 'Family',
  made: 'First made',
  firstPatient: 'First patient',
  approvals: 'Approvals',
  maker: 'Maker',
  origin: 'Origin',
  who: 'WHO list',
  route: 'Route',
  replacedBy: 'Replaced by',
  left: 'Why it left',
  aka: 'Other names',
  mac: 'MAC',
  bloodGas: 'Blood gas partition',
  gwp: 'Warming potential'
};

// Lists run by year or by birth where they can, then by the "order" of the entry, then by name
const SORT_BY = { drug: 'year', kit: 'year', case: 'year', person: 'born', doc: 'year' };
const plainName = x => x.name.replace(/^The /, '');
function sortData(d) {
  for (const [kind, K] of Object.entries(KINDS)) {
    const key = SORT_BY[kind];
    d[K.list].sort((a, b) =>
      key
        ? (a[key] ?? a.order) - (b[key] ?? b.order)
        : (a.order ?? 99) - (b.order ?? 99) || plainName(a).localeCompare(plainName(b))
    );
  }
  d.EVENTS.sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
  d.TERMS.sort((a, b) => plainName(a).localeCompare(plainName(b), 'en', { sensitivity: 'base' }));
}

export function context(d, { links, ledger, SITE }) {
  sortData(d);
  const all = entries(d),
    byRef = Object.fromEntries(all.map(e => [e.ref, e])),
    terms = Object.fromEntries(d.TERMS.map(t => ['term-' + t.id, t])),
    S = d.SOURCES;

  /* Links. A text says [[drug-ether|ether]], and a page can be named the same way: [[timeline|the timeline]]. */
  const PAGES = { home: '', slang: 'terms' };
  const href = ref => {
    const e = byRef[ref];
    if (e) return `/${KINDS[e.kind].path ? KINDS[e.kind].path + '/' : ''}${e.x.id}/`;
    if (terms[ref]) return `/terms/#${terms[ref].id}`;
    const p = PAGES[ref] ?? ref;
    return p ? `/${p}/` : '/';
  };
  // data-r marks a link that shows a preview when it is pointed at
  const link = t =>
    t
      .replace(/&(?!\w+;)/g, '&amp;')
      .replace(
        /\[\[([^|\]]+)\|([^\]]+)\]\]/g,
        (_, ref, words) => `<a href="${href(ref)}"${byRef[ref] || terms[ref] ? ' data-r' : ''}>${words}</a>`
      );
  const a = (ref, label) => `<a href="${href(ref)}" data-r>${label ?? byRef[ref]?.x.name ?? terms[ref]?.name}</a>`;
  const sourceLink = k => {
    const archive = links[k]?.archive;
    return html(
      `<a href="${esc(S[k][1])}">${esc(S[k][0])}</a>`,
      archive && ` <a class="arc" href="${esc(archive)}">archived copy</a>`
    );
  };
  const sourceList = keys => `<ul class="links">${keys.map(k => `<li>${sourceLink(k)}</li>`).join('')}</ul>`;

  // Small numbers that lead straight to the sources: terms, dates and waveforms
  const refs = keys =>
    html(
      '<sup class="fn">',
      (keys ?? []).map(
        (k, i) => `<a href="${esc(S[k][1])}" aria-label="Source ${i + 1}, ${esc(S[k][0])}">${i + 1}</a>`
      ),
      '</sup>'
    );

  /* Tags and pictures */
  const statusTag = s => `<span class="tag" style="--c:${d.STATUS[s][1]}">${d.STATUS[s][0]}</span>`;
  const striped = cls => (d.CLASSES[cls][1].startsWith('repeating') ? ' striped' : '');
  const classTag = cls =>
    `<span class="lab${striped(cls)}" style="background:${d.CLASSES[cls][1]}">${d.CLASSES[cls][0]}</span>`;
  const label = (cls, name, under) =>
    `<div class="syr${striped(cls)}" style="background:${d.CLASSES[cls][1]}">${name}${under}</div>`;
  // The syringe label of a drug. On the drug's own page the name on it is the title of the page, elsewhere it leads there.
  const syringe = (x, title = false) =>
    label(
      x.cls,
      title ? `<h1 tabindex="-1">${x.name}</h1>` : `<b><a href="${href('drug-' + x.id)}">${x.name}</a></b>`,
      `<span><i>${d.CLASSES[x.cls][0]}</i><i>${x.year}</i></span>`
    );

  // The Creative Commons licenses ask for a link to their text and a word on what was changed
  const resized = ({ license, cropped }) => {
    const [, kind, ...where] = license.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: (\w\w))?$/) ?? [];
    if (!kind) return '';
    const deed = [kind.toLowerCase(), ...where.filter(Boolean)].join('/');
    return ` ${cropped ? 'Cropped and resized' : 'Resized'} under <a href="https://creativecommons.org/licenses/${deed}/">${license}</a>.`;
  };
  const picture = id => {
    const p = d.PICTURES.find(p => p.id === id);
    if (!p) return '';
    return html(
      '<figure class="">',
      `<img src="/img/${p.file}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy">`,
      `<figcaption>${link(p.caption)} <span class="mute">${esc(p.creator)}, ${esc(p.date)}. `,
      `<a href="${esc(p.page)}">${esc(p.license)}</a>.${resized(p)}`,
      '</span></figcaption></figure>'
    );
  };

  // The formula and the skeletal structure of a drug. The drawing comes from data/structures.js.
  const molecule = (x, rows, f) => {
    const s = d.STRUCTURES[x.id];
    if (!s) return '';
    const parts = s.parts ?? [],
      noted = p =>
        x.spec?.[p]
          ? f.mark([
              ...new Set(
                rows('spec.' + p)
                  .flatMap(cites)
                  .map(c => c.source)
              )
            ])
          : '',
      pics = parts.map(p => svg(p, (parts.length > 1 ? p.title : x.name).toLowerCase())),
      wide = pics.length > 1 || pics.some(p => +p.match(/width="(\d+)"/)[1] > 310),
      formula = parts.map(p => p.formula).reduce((t, m) => t.replace(m, pretty(m)), x.spec?.formula ?? '');
    return html(
      `<figure class="molecule${wide ? ' wide' : ''}${pics.length > 1 ? ' pair' : ''}">`,
      pics,
      '<figcaption>',
      d.STUDY?.[x.id]?.find(c => c.id === 'structure') && '<a href="#study-structure">Read the drawing</a> ',
      formula && `<b>${formula}</b>${noted('formula')}`,
      x.spec?.form && ` ${link(x.spec.form)}${noted('form')}`,
      '</figcaption></figure>'
    );
  };

  /* What refers to an entry */
  const into = {}; // ref: the entries whose text links to it
  for (const e of all)
    for (const l of new Set(partsOf(e.kind, e.x).flatMap(p => linksIn(p[1]))))
      if (l !== e.ref) (into[l] ??= []).push(e.ref);
  const eventsOf = ref => d.EVENTS.filter(e => linksIn(e.text).includes(ref));

  // Cuts a text at a word, for descriptions
  const short = (t, n = 155) => {
    t = bare(t).replace(/\s+/g, ' ');
    if (t.length <= n) return t;
    t = t.slice(0, n);
    return t.slice(0, t.lastIndexOf(' ')).replace(/[,.:]$/, '') + ' …';
  };

  return {
    d,
    SITE,
    all,
    byRef,
    terms,
    href,
    link,
    a,
    sourceLink,
    sourceList,
    refs,
    statusTag,
    classTag,
    label,
    syringe,
    picture,
    molecule,
    into,
    eventsOf,
    short,
    SPEC,
    ledger,
    notes: locators => footnotes({ link, sourceLink, sourceList }, locators),
    // Spec fields that somebody looked for without success, and where they looked. A field that is empty and not in here is left out.
    SEARCHED: d.SEARCHED ?? {}
  };
}

// Numbered footnotes for one page. mark() gives the number, list() the sources at the foot.
// In prose() a number covers the sentences before it, back to the last number or the start of the paragraph.
function footnotes({ link, sourceLink, sourceList }, locators) {
  const order = [], // source keys in the order they are first used
    uses = {}; // key: the ids of its numbers in the text
  let n = 0;

  const mark = keys =>
    html(
      '<sup class="fn">',
      keys.map(k => {
        if (!order.includes(k)) order.push(k);
        const i = order.indexOf(k) + 1,
          id = `r${++n}`;
        (uses[k] ??= []).push(id);
        return `<a id="${id}" href="#s${i}${locators ? '-' + id : ''}" aria-label="Source ${i}">${i}</a>`;
      }),
      '</sup>'
    );

  const prose = (rows, text) => {
    // A text with no ledger yet
    if (!rows?.length)
      return html(text.split('\n\n').map(p => (p.startsWith('## ') ? `<h2>${p.slice(3)}</h2>` : `<p>${link(p)}</p>`)));
    const keysOf = r => [...new Set(cites(r).map(c => c.source))];
    let out = '',
      open = false;
    rows.forEach((r, i) => {
      if (r.head) {
        if (open) out += '</p>';
        open = false;
        out += `<h2 id="${slug(r.head)}">${esc(r.head)}</h2>`;
      }
      if (r.para && open) {
        out += '</p>';
        open = false;
      }
      out += open ? ' ' : '<p>';
      open = true;
      out += link(r.text);
      const keys = keysOf(r),
        next = rows[i + 1],
        same = next && !next.para && !next.head && keysOf(next).join() === keys.join();
      if (keys.length && !same) out += mark(keys);
    });
    return out + (open ? '</p>' : '');
  };

  // The way back to each use: an arrow for one, a, b, c for several. "first" gives only the first.
  const letter = j => (j > 25 ? String.fromCharCode(96 + Math.floor(j / 26)) : '') + String.fromCharCode(97 + (j % 26));
  const back = (k, first) =>
    (first ? uses[k].slice(0, 1) : uses[k])
      .map(
        (id, j) =>
          `<a class="back" href="#${id}" aria-label="Back to the text${first ? '' : `, place ${j + 1}`}">` +
          `${!first && uses[k].length > 1 ? letter(j) : '↑'}</a>`
      )
      .join(' ');
  // On long study pages the fragment selects one return link even without script.
  const studyNote = (k, i, locator) => {
    const returns = uses[k]
      .map(id => `<span class="return" id="s${i}-${id}"><a class="back" href="#${id}">Back to text</a></span>`)
      .join('');
    return `<li id="s${i}">${returns} ${sourceLink(k)}${locator ? ' · ' + esc(locator) : ''}</li>`;
  };
  const list = first => {
    if (!order.length) return '';
    const notes = order.map((k, i) =>
      locators ? studyNote(k, i + 1, locators[k]) : `<li id="s${i + 1}">${back(k, first)} ${sourceLink(k)}</li>`
    );
    return `<ol class="notes">${notes.join('')}</ol>`;
  };

  // Sources of an entry that no number leads to
  const rest = keys => {
    const l = (keys ?? []).filter(k => !order.includes(k));
    return l.length ? sourceList(l) : '';
  };
  return { prose, mark, list, rest };
}
