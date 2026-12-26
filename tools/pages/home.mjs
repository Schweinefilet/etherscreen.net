// The front page. The build fills in the cards of the day, and js/home.js corrects them for the reader's own date.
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
        syringe(x.cls, x.name, d.CLASSES[x.cls][0], x.year),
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

  // Events of this day in any year. On a day with none, the last two before it.
  const dated = d.EVENTS.filter(e => e.on.length === 10);
  const today = now => {
    const two = n => String(n).padStart(2, '0'),
      hits = dated.filter(e => e.on.slice(5) === `${two(now.getMonth() + 1)}-${two(now.getDate())}`);
    if (hits.length) return html(hits.map(e => `<p><b>${e.on.slice(0, 4)}</b> ${link(e.text)}</p>`));
    const ago = e => {
      const [, m, day] = e.on.split('-').map(Number);
      let t = Date.UTC(now.getFullYear(), m - 1, day);
      if (t > now) t = Date.UTC(now.getFullYear() - 1, m - 1, day);
      return now - t;
    };
    const last = [...dated].sort((x, y) => ago(x) - ago(y)).slice(0, 2);
    return html(last.map(e => `<p><b>${when(e.on)}</b><br>${link(e.text)}</p>`));
  };

  const status = () => {
    const order = Object.keys(d.STATUS).reverse(),
      count = s => d.DRUGS.filter(x => x.status === s).length,
      color = s => d.STATUS[s][2];
    return html(
      '<div class="fleet">',
      `<div class="stack-b" aria-hidden="true">`,
      order.map(s => `<i class="${color(s)}" style="flex:${count(s)}"></i>`),
      '</div><div><div class="key">',
      order.map(
        s =>
          `<a href="/drugs/?status=${encodeURIComponent(d.STATUS[s][0])}">${d.STATUS[s][0]}</a><b>${count(s)}</b><i class="${color(s)}"></i>`
      ),
      '</div>',
      `<p class="mute">${d.DRUGS.length} drugs in the database, ${d.DRUGS[0].year} to ${d.DRUGS.at(-1).year}.</p>`,
      '</div></div>',
      more('/reports/', 'Formulary reports')
    );
  };

  const access = () => {
    const rows = d.FIGURES.compareHome.map(code => [countries.byCode[code].name, countries.byCode[code].value]);
    return `<p>Doctors who give anesthesia, per 100,000 people</p>${bars(rows, 16)}${more('/access/', 'Access map')}`;
  };

  const wander = () => {
    const somewhere = href(daily(written).ref);
    return html(
      `<p><a id="random" href="${somewhere}">Open an entry at random</a></p>`,
      `<p class="mute">${written.length} entries, ${d.EVENTS.length} dates, ${Object.keys(d.SOURCES).length} sources.</p>`
    );
  };

  const home = () => {
    // A box that a phone moves by its id, and a card that js/home.js replaces
    const dayBox = (kind, title, list, rest) =>
      box(title, `<div id="d-${kind}">${CARDS[kind](daily(list))}</div>${rest}`, '', 'h-' + kind);
    const history = `<div id="today">${today(new Date())}</div>${more('/timeline/', `All ${d.EVENTS.length} dates`)}`;
    const left = html(
      box('Anesthesia news', news.list(news.fresh.slice(0, 6), false) + more('/news/', 'All news'), 'news'),
      '\n',
      dayBox('person', 'Person of the day', d.PEOPLE, more('/people/', `All ${d.PEOPLE.length} people`)),
      '\n<div class="two">',
      box('Formulary status', status()),
      '\n',
      box('Today in anesthesia history', history, '', 'h-today'),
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
      desc: 'The ultimate anesthesiology site.',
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
    all: written.map(e => href(e.ref))
  });

  return { home, homeData };
}
