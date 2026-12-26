// Tables that filter and sort. What the reader picked goes in the address, so it can be shared:
// /drugs/?class=Muscle+relaxant&status=Gone&sort=drug, or sort=year-down for the other way round.
{
  const $$ = (s, at = document) => [...at.querySelectorAll(s)],
    asked = new URLSearchParams(location.search);
  const keep = (name, value) => {
    value ? asked.set(name, value) : asked.delete(name);
    const all = asked.toString();
    history.replaceState(null, '', location.pathname + (all && '?' + all));
  };

  $$('.f[data-filter]').forEach(f => {
    const bodies = $$('tbody', f.parentNode),
      rows = $$('tbody tr:not(.era)', f.parentNode),
      picks = $$('select', f),
      nameOf = p => p.getAttribute('aria-label').toLowerCase(),
      count = document.createElement('p');
    count.className = 'mute';
    count.setAttribute('role', 'status');
    f.after(count);
    const draw = () => {
      for (const r of rows) r.hidden = picks.some(p => p.value && r.cells[p.dataset.col].textContent !== p.value);
      const n = rows.filter(r => !r.hidden).length;
      count.textContent = n === rows.length ? '' : n ? `${n} of ${rows.length}` : 'Nothing matches.';
      count.hidden = n === rows.length;
      // On the timeline an era with nothing left in it goes, and so does the link to it
      for (const b of bodies.filter(b => b.id)) {
        b.hidden = $$('tr:not(.era)', b).every(r => r.hidden);
        $$(`.jump a[href="#${b.id}"]`).forEach(a => (a.hidden = b.hidden));
      }
    };
    for (const p of picks) {
      p.value = asked.get(nameOf(p)) ?? '';
      if (p.selectedIndex < 0) p.value = '';
      p.onchange = () => {
        keep(nameOf(p), p.value);
        draw();
      };
    }
    f.hidden = false;
    draw();
  });

  $$('table.sort').forEach(t => {
    const heads = $$('th', t),
      nameOf = th => th.textContent.toLowerCase().replaceAll(' ', '-');
    const value = (r, i) => {
      const s = r.cells[i].textContent.trim(),
        n = parseFloat(s.replace(/,/g, ''));
      return Number.isNaN(n) ? s : n;
    };
    const sort = (th, down) => {
      const i = heads.indexOf(th),
        sign = down ? -1 : 1;
      heads.forEach(x => x.removeAttribute('aria-sort'));
      th.setAttribute('aria-sort', down ? 'descending' : 'ascending');
      t.tBodies[0].append(
        ...[...t.tBodies[0].rows].sort((x, y) => {
          const a = value(x, i),
            b = value(y, i);
          return (
            (typeof a === 'number' && typeof b === 'number'
              ? a - b
              : String(a).localeCompare(String(b), undefined, { numeric: true })) * sign
          );
        })
      );
    };
    heads.forEach(th => {
      const b = document.createElement('button');
      b.textContent = th.textContent;
      th.replaceChildren(b);
      b.onclick = () => {
        const down = th.getAttribute('aria-sort') === 'ascending';
        sort(th, down);
        keep('sort', nameOf(th) + (down ? '-down' : ''));
      };
    });
    const want = asked.get('sort') ?? '',
      first = heads.find(th => nameOf(th) === want.replace(/-down$/, ''));
    if (first) sort(first, want.endsWith('-down'));
  });
}
