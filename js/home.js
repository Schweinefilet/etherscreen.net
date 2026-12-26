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
    const md = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`,
      hits = h.today.filter(e => e[0].slice(5) === md);
    const ago = ([on]) => {
      const [, m, d] = on.split('-').map(Number),
        t = new Date(now.getFullYear(), m - 1, d);
      if (t > now) t.setFullYear(t.getFullYear() - 1);
      return now - t;
    };
    $('today').innerHTML = hits.length
      ? hits.map(e => `<p><b>${e[0].slice(0, 4)}</b> ${e[1]}</p>`).join('')
      : [...h.today]
          .sort((a, b) => ago(a) - ago(b))
          .slice(0, 2)
          .map(e => `<p><b>${full(e[0])}</b><br>${e[1]}</p>`)
          .join('');
    for (const k of ['drug', 'person', 'case', 'term']) $('d-' + k).innerHTML = h[k][day % h[k].length];
    $('random').onclick = e => {
      e.preventDefault();
      location.href = h.all[Math.floor(Math.random() * h.all.length)];
    };
  });
