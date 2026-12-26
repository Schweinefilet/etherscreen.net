// The news page, and the list of items that the front page uses too.
import { box, page, html, esc, MONTHS } from './html.mjs';

const YEAR = 365 * 864e5;

export function setup(c) {
  const { d, link } = c,
    all = [...d.NEWS].sort((x, y) => Date.parse(y.date) - Date.parse(x.date)),
    fresh = all.filter(n => Date.now() - Date.parse(n.date) < YEAR);

  // "Dec 21, 2026" in full
  const date = n => {
    const t = new Date(n.date);
    return `${MONTHS[t.getMonth()]} ${t.getDate()}, ${t.getFullYear()}`;
  };
  // Only the news page itself gives each item an id
  const list = (items, ids = true) =>
    html(
      items.map(n =>
        html(
          `<p${ids ? ` id="${n.id}"` : ''}><a href="${esc(n.url)}">${n.title}</a><br>`,
          `${link(n.text)} <span class="mute">${n.from}, ${date(n)}</span></p>`
        )
      )
    );

  const newsPage = () => {
    const desc = 'Dated news about anesthesia. Items older than a year move to the archive.',
      old = all.filter(n => !fresh.includes(n));
    return {
      path: 'news',
      title: 'News',
      section: 'World',
      desc,
      active: 'news',
      body: html(
        page('News', `<p>${desc}</p>` + (list(fresh) || '<p>Nothing in the last year.</p>')),
        old.length > 0 && box('Archive, older than a year', list(old))
      )
    };
  };
  return { all, fresh, list, newsPage };
}
