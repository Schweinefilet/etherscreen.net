// Only on the front page: addresses from before the site had real ones, and the cards of the day.

/* Addresses from before the site had real ones, such as /#drug-ether */
if (location.pathname === '/' && location.hash.length > 1) {
  const h = location.hash.slice(1),
    m = h.match(/^(drug|person|kit|case)-([a-z0-9-]+)$/),
    c = h.match(/^access-([a-z]{3})$/);
  const pages = {
    home: '/',
    slang: '/terms/',
    drugs: 0,
    graveyard: 0,
    labels: 0,
    people: 0,
    kit: 0,
    cases: 0,
    timeline: 0,
    access: 0,
    mortality: 0,
    sources: 0
  };
  const to = m
    ? `/${{ drug: 'drugs', person: 'people', kit: 'kit', case: 'cases' }[m[1]]}/${m[2]}/`
    : c
      ? `/access/?c=${c[1]}`
      : h in pages
        ? pages[h] || `/${h}/`
        : null;
  if (to === '/') history.replaceState(null, '', '/');
  else if (to) location.replace(to);
}

// On a phone css/site.css shows the drug of the day first. This puts it there for the keyboard and a screen reader too, and back in its column on a wide screen.
const drug = document.getElementById('h-drug'),
  column = drug.parentNode,
  phone = matchMedia('(max-width: 700px)'),
  place = () => (phone.matches ? document.querySelector('.home .news').before(drug) : column.prepend(drug));
place();
phone.addEventListener('change', place);

// The home page changes with the reader's date. The build fills it in for the day it ran, and this puts that right.
fetch('/js/home.json')
  .then(r => r.json())
  .then(h => {
    const now = new Date(),
      day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5),
      $ = id => document.getElementById(id);
    const MONTHS = 'January February March April May June July August September October November December'.split(' '),
      full = on => {
        const [y, m, d] = on.split('-').map(Number);
        return `${MONTHS[m - 1]} ${d}, ${y}`;
      };
    // Dates of the last seven days, as in tools/pages/home.mjs
    const year = now.getFullYear(),
      today = Date.UTC(year, now.getMonth(), now.getDate());
    const ago = ([on]) => {
      const [, m, d] = on.split('-').map(Number),
        t = Date.UTC(year, m - 1, d);
      return (today - (t > today ? Date.UTC(year - 1, m - 1, d) : t)) / 864e5;
    };
    const near = [...h.today].sort((a, b) => ago(a) - ago(b)),
      last = near.filter(e => ago(e) < 7),
      show = last.length ? last.slice(0, Math.max(2, last.filter(e => !ago(e)).length)) : near.slice(-1);
    $('today').innerHTML = show.map(e => `<p><b>${full(e[0])}</b><br>${e[1]}</p>`).join('');
    for (const k of ['drug', 'person', 'case', 'term', 'kit']) $('d-' + k).innerHTML = h[k][day % h[k].length];
    // Five other countries at each visit, one drawn from each fifth of the list, so that the box runs from many doctors to few
    const five = [0, 1, 2, 3, 4].map(i => {
      const [from, to] = [i, i + 1].map(n => Math.floor((n * h.access.length) / 5));
      return h.access[from + Math.floor(Math.random() * (to - from))];
    });
    [...$('access').children].forEach((row, i) => {
      const [name, rate] = five[i];
      row.querySelector('span').textContent = name;
      row.querySelector('i').style.width = ((rate / five[0][1]) * 100).toFixed(1) + '%';
      row.querySelector('b').textContent = rate;
    });
    $('random').onclick = e => {
      e.preventDefault();
      location.href = h.all[Math.floor(Math.random() * h.all.length)];
    };
  });
