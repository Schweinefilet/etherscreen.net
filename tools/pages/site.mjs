// The rest of the pages: death rates, compare, waveforms, and the texts about the site from data/site.js.
import { counts, grouped } from '../lib.mjs';
import { box, page, html, bars, when, esc } from './html.mjs';

export function setup(c, { downloads }) {
  const { d, all, link, refs, sourceList, ledger } = c;

  const mortality = () => {
    const { rows, sources } = d.FIGURES.deaths;
    return {
      path: 'mortality',
      title: 'Death rates',
      section: 'World',
      desc: 'How often anesthesia has killed, then and now.',
      active: 'mortality',
      body: html(
        page(
          'Death rates',
          '<p>How often anesthesia has killed, then and now, in deaths per million anesthetics.</p>' + bars(rows)
        ),
        box('Sources', sourceList(sources))
      )
    };
  };

  // js/compare.js fills the menus and the table from js/compare.json
  const compare = () => ({
    path: 'compare',
    title: 'Compare',
    section: 'Drugs',
    desc: 'Two drugs, two people or two countries side by side.',
    active: 'compare',
    css: 'list.css',
    scripts: ['compare.js'],
    body: page(
      'Compare',
      html(
        '<div class="f"><select id="ca" aria-label="First"></select><select id="cb" aria-label="Second"></select></div>',
        '<div id="co"><noscript><p>This page needs JavaScript. The same facts are on each entry.</p></noscript></div>'
      )
    )
  });

  // Line drawings from data/waveforms.js. No page while there are none.
  const wave = w =>
    box(
      w.name,
      html(
        `<svg class="wave" viewBox="0 0 640 150" role="img" aria-label="${esc(w.alt)}">`,
        `<path class="grid" d="M0 130H640M0 30H640"/><path class="line" d="${w.path}"/></svg>`,
        `<div class="body"><p>${link(w.text)}${refs(w.sources)}</p></div>`
      ),
      '',
      w.id
    );
  const waveforms = () =>
    d.WAVEFORMS.length
      ? {
          path: 'waveforms',
          title: 'Waveforms',
          section: 'Practice',
          desc: 'What the traces on the monitor look like and what they mean.',
          active: 'waveforms',
          body: html(
            page(
              'Waveforms',
              '<p>Drawings of what the monitor shows, made in code from published descriptions. They are not recordings.</p>'
            ),
            d.WAVEFORMS.map(wave)
          )
        }
      : undefined;

  /* The texts in data/site.js. A word in braces, such as {drugs}, is filled in here. */
  const written = all.filter(e => e.kind !== 'page');
  const FILL = {
    entries: () => written.length,
    sources: () => grouped(counts(d).sources),
    noted: () => {
      const n = written.filter(e => ledger(e.kind, e.x.id)).length;
      return n === written.length ? `All ${n} entries` : `${n} of the ${written.length} entries`;
    },
    drugs: () => d.DRUGS.length,
    dosed: () => d.DRUGS.filter(x => x.dose).length,
    downloads
  };
  const TWO_COLUMNS = ['about', 'method', 'corrections', 'disclaimer'];
  const text = s => {
    const filled = s.html.replace(/\{(\w+)\}/g, (_, k) => FILL[k]?.() ?? ''),
      changes = d.CHANGES.map(x => `<p id="${x.on}"><b>${when(x.on)}</b><br>${link(x.text)}</p>`),
      body = filled + (s.id === 'changes' ? html(changes) : '');
    return {
      path: s.id,
      title: s.title,
      section: 'This site',
      desc: s.desc,
      active: s.id,
      body: page(s.title, `<div class="body${TWO_COLUMNS.includes(s.id) ? ' halves' : ''}">${body}</div>`)
    };
  };

  return { mortality, compare, waveforms, texts: () => d.SITE_PAGES.filter(s => !s.archived).map(text) };
}
