// Every page of the site as HTML. build.mjs calls this and writes the files.
//
//   context.mjs    what the pages share: links, footnotes, tags, pictures
//   html.mjs       boxes, tables, bars and dates
//   shell.mjs      the head, the menus and the footer around every page
//   home.mjs       the front page
//   lists.mjs      the list of each kind of entry, the graveyard, label colors, timeline, terms, sources
//   entry.mjs      the page of one entry
//   drug.mjs       the page of one drug
//   figures.mjs    the words of a drug figure: its name, value, route and who was studied
//   numbers.mjs    the tables of drug numbers
//   countries.mjs  the countries and the access map
//   reports.mjs    the formulary reports and the family trees
//   news.mjs       the news page
//   site.mjs       death rates, compare, waveforms and the texts about the site
//   files.mjs      search, compare and home data for the scripts, the feed and the open data
//
// A page is an object: path, title, desc, section (shown on its preview card), body, and where needed css and scripts.
import { KINDS } from '../lib.mjs';
import { page } from './html.mjs';
import { context } from './context.mjs';
import { numberPages } from './numbers.mjs';
import * as shell from './shell.mjs';
import * as home from './home.mjs';
import * as lists from './lists.mjs';
import * as entry from './entry.mjs';
import * as country from './countries.mjs';
import * as report from './reports.mjs';
import * as newsroom from './news.mjs';
import * as site from './site.mjs';
import * as extras from './files.mjs';

const notFound = {
  path: '404',
  title: 'No such page',
  desc: 'Nothing lives at this address.',
  body: page(
    'No such page',
    '<p>Nothing lives at this address. Try the search box, the <a href="/drugs/">drug database</a> or the <a href="/people/">people</a>.</p>'
  )
};

export function setup(d, options) {
  const c = context(d, options),
    countries = country.setup(c),
    news = newsroom.setup(c),
    reports = report.setup(c),
    front = home.setup(c, { news, countries }),
    list = lists.setup(c),
    entryPage = entry.setup(c, countries),
    { files, downloads } = extras.setup(c, { countries, news, homeData: front.homeData }),
    other = site.setup(c, { downloads });

  // Countries are added on their own, because most of them have a page without an entry
  const kinds = Object.keys(KINDS).filter(k => !['page', 'country'].includes(k) && d[KINDS[k].list].length);

  let made; // the search index lists what was built
  const pages = () =>
    (made = [
      front.home(),
      ...kinds.flatMap(k => [list.listPage(k), ...d[KINDS[k].list].map(x => entryPage(k, x))]),
      ...list.more(),
      ...numberPages(c),
      countries.access(),
      other.mortality(),
      ...countries.pages(entryPage),
      news.newsPage(),
      reports.reports(),
      reports.trees(),
      other.compare(),
      other.waveforms(),
      ...other.texts(),
      notFound
    ].filter(Boolean));
  return { pages, shell: shell.setup(c, reports), files: () => files(made ?? pages()) };
}
