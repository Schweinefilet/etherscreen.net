// What stands around every page: the head, the header with its menus, and the footer.
import { counts, grouped } from '../lib.mjs';
import { html, esc } from './html.mjs';

// [name of the menu, [name of the page, address, list in data/ that it needs]]. A page whose list is empty is left out.
const MENUS = [
  [
    'Drugs',
    [
      ['Drug database', 'drugs'],
      ['Drug numbers', 'numbers'],
      ['Compare', 'compare'],
      ['Family trees', 'trees'],
      ['Formulary reports', 'reports'],
      ['The graveyard', 'graveyard'],
      ['Label color code', 'labels']
    ]
  ],
  [
    'Practice',
    [
      ['Fields', 'fields', 'FIELDS'],
      ['Techniques', 'techniques', 'TECHNIQUES'],
      ['Ideas', 'ideas', 'IDEAS'],
      ['The job', 'job', 'JOB'],
      ['Kit', 'kit'],
      ['Waveforms', 'waveforms', 'WAVEFORMS'],
      ['Terms and slang', 'terms']
    ]
  ],
  [
    'History',
    [
      ['People', 'people'],
      ['Case files', 'cases'],
      ['Timeline', 'timeline'],
      ['Documents', 'documents', 'DOCUMENTS'],
      ['Places', 'places', 'PLACES'],
      ['Hard history', 'hard-history', 'HARD'],
      ['Culture', 'culture', 'CULTURE'],
      ['Myths', 'myths', 'MYTHS']
    ]
  ],
  [
    'World',
    [
      ['Access map', 'access'],
      ['Countries', 'countries'],
      ['Death rates', 'mortality'],
      ['News', 'news']
    ]
  ],
  [
    'This site',
    [
      ['About', 'about'],
      ['Clarifications', 'method'],
      ['Sources', 'sources'],
      ['Corrections', 'corrections'],
      ['What changed', 'changes'],
      ['Open data', 'data'],
      ['Disclaimer', 'disclaimer']
    ]
  ]
];

export function setup({ d, SITE }, { hasTrees }) {
  const archived = new Set(d.SITE_PAGES.filter(p => p.archived).map(p => p.id));
  const menus = MENUS.map(([name, items]) => [
    name,
    items.filter(([, url, needs]) => !archived.has(url) && (needs ? d[needs].length : url !== 'trees' || hasTrees))
  ]);

  // Structured data for search engines, with the way back up for a page inside a section
  const jsonLd = (p, url) => {
    const ld = [...(p.ld ?? [])];
    if (p.crumb) {
      const [path, name] = p.crumb,
        steps = [
          ['etherscreen.net', SITE + '/'],
          [name, `${SITE}/${path}/`],
          [p.title, url]
        ];
      ld.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: steps.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item }))
      });
    }
    return html(
      ld.map(x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`)
    );
  };

  // How the page looks when somebody shares a link to it
  const sharing = (p, url, pic) => {
    const name = esc(p.title || 'etherscreen.net'),
      og = (property, content) => `<meta property="og:${property}" content="${content}">`;
    return html(
      `<link rel="canonical" href="${url}">\n`,
      og('title', name),
      og('description', esc(p.desc ?? '')),
      og('url', url),
      og('type', p.crumb ? 'article' : 'website'),
      og('site_name', 'etherscreen.net'),
      og('image', `${SITE}/${pic}`),
      og('image:width', '1200'),
      og('image:height', '630'),
      og('image:type', 'image/jpeg'),
      og('image:alt', `${name}, on the green cloth of an ether screen`),
      '<meta name="twitter:card" content="summary_large_image">'
    );
  };

  const menu = (p, [name, items]) => {
    const here = items.some(([, url]) => url === p.path.split('/')[0]),
      links = items.map(([t, url]) => `<a href="/${url}/"${url === p.path ? ' aria-current="page"' : ''}>${t}</a>`);
    return html(
      `<div class="m${here ? ' here' : ''}">`,
      `<button aria-expanded="false">${name}</button>`,
      `<div class="sub">${html(links)}</div></div>`
    );
  };
  const footerRow = ([name, items]) =>
    `<p><b>${name}</b> ${items.map(([t, url]) => `<a href="/${url}/">${t}</a>`).join(' | ')}</p>`;

  // The count line in the header, from data/. css/site.css leaves out the cases, then the people, where a phone has no room.
  const n = Object.fromEntries(Object.entries(counts(d)).map(([k, v]) => [k, grouped(v)]));
  const tally = html(
    `<span id="tally">${n.drugs} drugs | <a href="/sources/">${n.sources} sources</a>`,
    `<span class="t-people"> | ${n.people} people</span><span class="t-cases"> | ${n.cases} cases</span></span>`
  );

  // The open data has its own license. The page /data/ and the README say the same.
  const rights = archived.has('data')
    ? '© 2026 Keith Duong. All rights reserved.'
    : `© 2026 Keith Duong. All rights reserved, except for the <a href="/data/#license">open data</a> and its entry texts, which are ${d.OPEN_DATA.license.short}.`;

  // Light or dark by hand. The first line runs before the page is drawn, so a stored choice does not flash. js/site.js does the rest and shows the buttons.
  const stored =
    "<script>try{let t=localStorage.theme;if(t=='light'||t=='dark')document.documentElement.dataset.theme=t}catch{}</script>";
  const theme = html(
    '<div class="theme" role="group" aria-label="Theme" hidden><b>Theme</b>',
    ['Auto', 'Light', 'Dark'].map(t => `<button value="${t.toLowerCase()}">${t}</button>`),
    '</div>'
  );

  // p is a page as the other files make it: path, title, desc, body, and where needed css, scripts, ld and crumb
  return function shell(p, pic) {
    const url = `${SITE}/${p.path ? p.path + '/' : ''}`,
      title = p.title ? `${p.title} | etherscreen.net` : 'etherscreen.net';
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.desc ?? '')}">
<meta name="viewport" content="width=device-width,initial-scale=1">
${p.path === '404' ? '<meta name="robots" content="noindex">' : sharing(p, url, pic)}
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#16302d">
<link rel="alternate" type="application/atom+xml" title="etherscreen.net" href="/feed.xml">
${stored}
<link rel="preload" href="/fonts/archivo-${p.study ? 'study' : '800'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">${p.css ? `<link rel="stylesheet" href="/css/${p.css}">` : ''}
${jsonLd(p, url)}
</head>
<body${p.study ? ' class="study-page"' : ''}>
<a class="skip" href="#main" id="skip">Skip to content</a>
<header class="screen">
<div class="w">
<a class="name" href="/"><b>etherscreen.net</b><i>Anything anesthesia.</i></a>
<div class="top"><span id="date"></span>${tally}</div>
</div>
</header>
<div class="w">
<nav aria-label="Main">
<a href="/"${p.path === '' ? ' aria-current="page"' : ''}>Home</a>
${menus.map(m => menu(p, m)).join('\n')}
<div class="find"><input id="q" type="search" placeholder="Search" aria-label="Search the site" autocomplete="off"><div id="results" hidden></div></div>
</nav>
<main id="main">
${p.body}
</main>
<footer>${menus.map(footerRow).join('')}${theme}<p>History and reference only. It is not medical advice. Check any dose against the current label. <a href="/disclaimer/">Read more</a></p><p>${rights} For education only, not medical advice.</p></footer>
</div>
<script src="/js/site.js" defer></script><script src="/js/drape.js" defer></script>${(p.scripts ?? []).map(s => `<script src="/js/${s}" defer></script>`).join('')}
</body>
</html>
`;
  };
}
