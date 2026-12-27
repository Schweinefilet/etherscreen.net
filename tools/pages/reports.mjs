// Pages counted from the drugs: the formulary reports and the family trees.
import { bare } from '../lib.mjs';
import { box, page, table, html, bars } from './html.mjs';

export function setup(c) {
  const { d, byRef, a, link } = c,
    D = d.DRUGS,
    names = l => l.map(x => a('drug-' + x.id)).join(', ');

  /* Formulary reports. A chart that fewer than half of the drugs have the facts for is left out. */
  const most = has => D.filter(has).length * 2 >= D.length;
  const tally = value => {
    const count = {};
    for (const x of D) for (const k of [value(x)].flat()) if (k) count[k] = (count[k] ?? 0) + 1;
    return Object.entries(count).sort((x, y) => y[1] - x[1]);
  };
  const chart = (title, note, rows, heads, body) => box(title, `<p>${note}</p>${bars(rows)}${table(heads, body)}`);

  const decades = () => {
    const from = Math.floor(Math.max(1800, Math.min(...D.map(x => x.year))) / 10) * 10,
      rows = [];
    for (let y = from; y <= 2020; y += 10) rows.push([y + 's', D.filter(x => Math.floor(x.year / 10) * 10 === y)]);
    return chart(
      'Drugs by decade',
      'By the year each entry uses, which is the first patient where a source gives one.',
      rows.map(([y, l]) => [y, l.length]),
      ['Decade', 'Number', 'Drugs'],
      rows.map(([y, l]) => [y, l.length, names(l)])
    );
  };
  const withdrawn = () => {
    const gone = D.filter(x => x.leftYear)
      .map(x => [x, x.leftYear - x.year])
      .sort((x, y) => x[1] - y[1]);
    if (!gone.length) return '';
    return chart(
      'How long the withdrawn ones lasted',
      'Years from the year each entry uses to the year the drug was withdrawn or given up, where both have a source.',
      gone.map(([x, n]) => [x.name, n]),
      ['Drug', 'From', 'To', 'Years', 'Why'],
      gone.map(([x, n]) => [a('drug-' + x.id), x.year, x.leftYear, n, bare(x.spec?.left ?? '')])
    );
  };
  const origins = () =>
    most(x => x.origin) &&
    chart(
      'Where they came from',
      'The country where each was first made or first given.',
      tally(x => x.origin),
      ['Country', 'Number', 'Drugs'],
      tally(x => x.origin).map(([k, n]) => [k, n, names(D.filter(x => [x.origin].flat().includes(k)))])
    );
  const makers = () =>
    most(x => x.firm) &&
    chart(
      'Who made them',
      'The firm or university behind the first version, where a source names it.',
      tally(x => x.firm).slice(0, 12),
      ['Maker', 'Number', 'Drugs'],
      tally(x => x.firm).map(([k, n]) => [k, n, names(D.filter(x => x.firm === k))])
    );
  const whoList = () => {
    const listed = D.filter(x => x.spec?.who);
    if (listed.length < 10) return '';
    const rows = listed.map(x => [a('drug-' + x.id), link(x.spec.who)]);
    return box('On the WHO list', table(['Drug', 'What the list says'], rows));
  };
  const shortages = () => {
    const rows = D.filter(x => x.shortage).map(x => [a('drug-' + x.id), ...x.shortage.split('|').slice(0, 2)]);
    return rows.length > 0 && box('In shortage', table(['Drug', 'Status', 'As of'], rows));
  };
  const reports = () => ({
    path: 'reports',
    title: 'Formulary reports',
    section: 'Drugs',
    desc: 'Drugs by decade and other counts, worked out from the database.',
    active: 'reports',
    body: html(
      page(
        'Formulary reports',
        `<p>Worked out from the ${D.length} drugs in <a href="/drugs/">the database</a> each time the site is built. ` +
          'They describe what is on this site and not every drug ever sold.</p>'
      ),
      decades(),
      withdrawn(),
      origins(),
      makers(),
      whoList(),
      shortages()
    )
  });

  /* Family trees, from the "from" field of a drug, which names the older drug it comes from */
  const GROUPS = [
    ['Inhaled agents', ['vol']],
    ['Muscle relaxants and the drugs that undo them', ['rel', 'rev']],
    ['Opioids', ['opi', 'oan']],
    ['Local anesthetics', ['loc']],
    ['Induction agents and sedatives', ['ind', 'ben', 'ban']],
    ['Drugs for blood pressure and heart rate', ['vas', 'bet', 'hyp']],
    ['Antiemetics', ['eme']],
    ['Anticholinergics', ['ach']],
    ['Other drugs', ['oth', 'old']]
  ];
  const kids = x => D.filter(y => y.from === x.id);
  const branch = x =>
    html(
      `<li>${a('drug-' + x.id)} <span class="mute">${x.year}${x.status === 'gone' ? ', gone' : ''}</span>`,
      kids(x).length > 0 && `<ul>${html(kids(x).map(branch))}</ul>`,
      '</li>'
    );
  const group = ([title, classes]) => {
    const parentClass = x => byRef['drug-' + x.from]?.x.cls,
      roots = D.filter(x => classes.includes(x.cls) && (!x.from || !classes.includes(parentClass(x)))),
      alone = roots.filter(x => !kids(x).length);
    return box(
      title,
      html(
        `<ul class="tree">${html(roots.filter(x => kids(x).length).map(branch))}</ul>`,
        alone.length > 0 && `<p class="mute">Not placed in a tree: ${names(alone)}.</p>`
      )
    );
  };
  const trees = () => ({
    path: 'trees',
    title: 'Family trees',
    section: 'Drugs',
    desc: 'Which anesthetic drug came from which.',
    active: 'trees',
    body: html(
      page(
        'Family trees',
        '<p>A drug set under another is a later version or a close relative of it. ' +
          'The page of the later drug, or of the older one, says how, with a source.</p>'
      ),
      GROUPS.map(group)
    )
  });

  // No page until one drug has a parent
  const hasTrees = D.some(x => x.from);
  return { hasTrees, reports, trees: () => (hasTrees ? trees() : undefined) };
}
