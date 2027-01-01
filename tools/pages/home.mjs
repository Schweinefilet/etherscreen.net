// The front page. The build fills in the cards of the day, and js/home.js corrects them for the reader's own date.
import { counts, grouped } from '../lib.mjs';
import { box, html, bars, when, esc } from './html.mjs';

const DAY = Math.floor(Date.now() / 864e5);
const daily = list => list[DAY % list.length];

export function setup(c, { news, countries }) {
  const { d, SITE, all, href, link, a, syringe } = c;
  const written = all.filter(e => e.kind !== 'page');
  const more = (url, words) => `<p class="more"><a href="${url}">${words}</a></p>`;
  const first = text => link(text.split('\n\n')[0]); // the first paragraph

  // What stands in the box of the day, for any entry. js/home.json carries one for each.
  const CARDS = {
    drug: x =>
      html(
        syringe(x),
        `<p><b>${link(x.one)}</b></p>`,
        `<p>${first(x.body)}</p>`,
        more(`/drugs/${x.id}/`, 'Open the entry')
      ),
    person: x =>
      html(
        `<p><b>${a('person-' + x.id)}</b> <span class="mute">${x.life}</span></p>`,
        `<p>${link(x.one)}</p>`,
        `<p>${first(x.body)}</p>`
      ),
    kit: x =>
      html(
        `<p><b>${a('kit-' + x.id)}</b> <span class="mute">${x.year}, ${x.yearIs}</span></p>`,
        `<p>${link(x.one)}</p>`,
        `<p>${first(x.body)}</p>`
      ),
    case: x =>
      html(
        `<p>${a('case-' + x.id)} <span class="mute">${x.where}, ${x.year}</span></p>`,
        `<p><b>${link(x.one)}</b></p>`,
        `<p>${first(x.happened)}</p>`
      ),
    term: x => `<p><b>${x.name}</b></p><p>${link(x.text)}</p>`
  };

  // Dates of the last seven days in any year, the latest first: two of them, or all of today's if there are more.
  // In a week with none, the next one to come. js/home.js does the same for the reader's own date.
  const dated = d.EVENTS.filter(e => e.on.length === 10);
  const week = now => {
    const year = now.getFullYear(),
      today = Date.UTC(year, now.getMonth(), now.getDate());
    const ago = e => {
      const [, m, day] = e.on.split('-').map(Number),
        t = Date.UTC(year, m - 1, day);
      return (today - (t > today ? Date.UTC(year - 1, m - 1, day) : t)) / 864e5;
    };
    const near = [...dated].sort((x, y) => ago(x) - ago(y)),
      last = near.filter(e => ago(e) < 7),
      show = last.length ? last.slice(0, Math.max(2, last.filter(e => !ago(e)).length)) : near.slice(-1);
    return html(show.map(e => `<p><b>${when(e.on)}</b><br>${link(e.text)}</p>`));
  };

  // One bar for each status, in its own color. A full bar would be every drug.
  const status = () => {
    const rows = Object.values(d.STATUS).map(([name, color]) => [
      `<a href="/drugs/?status=${encodeURIComponent(name)}">${name}</a>`,
      d.DRUGS.filter(x => d.STATUS[x.status][0] === name).length,
      color
    ]);
    rows.sort((x, y) => y[1] - x[1]);
    return html(
      `<p>${d.DRUGS.length} drugs in the database, ${d.DRUGS[0].year} to ${d.DRUGS.at(-1).year}</p>`,
      bars(rows, d.DRUGS.length),
      more('/reports/', 'Formulary reports')
    );
  };

  const access = () => {
    const rows = d.FIGURES.compareHome.map(code => [countries.byCode[code].name, countries.byCode[code].value]);
    // js/home.js puts five other countries here at each visit
    return `<p>Doctors who give anesthesia, per 100,000 people</p><div id="access">${bars(rows)}</div>${more('/access/', 'Access map')}`;
  };

  const wander = () => {
    const somewhere = href(daily(written).ref);
    return html(
      `<p><a id="random" href="${somewhere}">Open an entry at random</a></p>`,
      `<p class="mute">${written.length} entries, ${d.EVENTS.length} dates, ${grouped(counts(d).sources)} sources.</p>`
    );
  };

  const home = () => {
    // A box that a phone moves by its id, and a card that js/home.js replaces
    const dayBox = (kind, title, list, rest) =>
      box(title, `<div id="d-${kind}">${CARDS[kind](daily(list))}</div>${rest}`, '', 'h-' + kind);
    const history = `<div id="today">${week(new Date())}</div>${more('/timeline/', `All ${d.EVENTS.length} dates`)}`;
    const left = html(
      box('Anesthesia news', news.list(news.fresh.slice(0, 6), false) + more('/news/', 'All news'), 'news'),
      '\n',
      dayBox('person', 'Person of the day', d.PEOPLE, more('/people/', `All ${d.PEOPLE.length} people`)),
      '\n<div class="two">',
      box('Formulary status', status()),
      '\n',
      box('This week in anesthesia history', history, '', 'h-today'),
      '</div>\n',
      dayBox('case', 'From the case files', d.CASES, more('/cases/', `All ${d.CASES.length} cases`))
    );
    const right = [
      dayBox('drug', 'Drug of the day', d.DRUGS, more('/drugs/', `All ${d.DRUGS.length} drugs`)),
      box('Who gets an anesthesiologist', access()),
      dayBox('term', 'Term of the day', d.TERMS, more('/terms/', `All ${d.TERMS.length} terms`)),
      dayBox('kit', 'Kit of the day', d.KIT, more('/kit/', `All ${d.KIT.length} pieces of kit`)),
      box('Wander', wander())
    ].join('\n');
    return {
      path: '',
      title: '',
      desc: 'Anything anesthesia. An anesthesiology reference.',
      active: '',
      scripts: ['home.js'],
      ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'etherscreen.net', url: SITE + '/' }],
      body: html(
        '<h1 class="unseen" tabindex="-1">etherscreen.net</h1>',
        `<div class="cols home"><div>\n${left}\n</div><div>\n${right}\n</div></div>`
      )
    };
  };

  // js/home.json: everything the page may need on another day
  const homeData = () => ({
    today: dated.map(e => [e.on, link(e.text)]),
    drug: d.DRUGS.map(CARDS.drug),
    person: d.PEOPLE.map(CARDS.person),
    case: d.CASES.map(CARDS.case),
    term: d.TERMS.map(CARDS.term),
    kit: d.KIT.map(CARDS.kit),
    // Every country with a current figure, the most doctors first
    access: countries.rated.filter(p => p.rate !== undefined).map(p => [p.name, p.rate]),
    all: written.map(e => href(e.ref))
  });

  return { home, homeData };
}
