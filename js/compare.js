// Two entries side by side. The address holds both, so it can be shared: /compare/?a=drug-ether&b=drug-halothane
fetch('/js/compare.json')
  .then(r => r.json())
  .then(all => {
    const $ = id => document.getElementById(id),
      a = $('ca'),
      b = $('cb'),
      u = new URLSearchParams(location.search),
      kinds = [...new Set(Object.values(all).map(x => x.k))];
    const make = (s, only) => {
      const was = s.value;
      s.replaceChildren();
      for (const k of only ? [only] : kinds) {
        const g = document.createElement('optgroup');
        g.label = k;
        for (const [id, x] of Object.entries(all)) if (x.k === k) g.append(new Option(x.n, id));
        s.append(g);
      }
      if (all[was]) s.value = was;
    };
    make(a);
    a.value = all[u.get('a')] ? u.get('a') : 'drug-ether';
    const second = want => {
      make(b, all[a.value].k);
      const same = [...b.options].map(o => o.value);
      b.value = same.includes(want) ? want : same.find(v => v !== a.value);
    };
    const el = (t, text) => {
      const e = document.createElement(t);
      if (text !== undefined) e.textContent = text;
      return e;
    };
    const draw = push => {
      const x = all[a.value],
        y = all[b.value],
        t = el('table'),
        h = el('tr'),
        body = el('tbody'),
        head = el('thead');
      t.className = 'versus';
      h.append(el('td'));
      for (const z of [x, y]) {
        const th = el('th'),
          l = el('a', z.n);
        th.scope = 'col';
        l.href = z.u;
        th.append(l);
        h.append(th);
      }
      head.append(h);
      // The rows keep the order of the first, and a row that only the second has goes where the second has it
      const keys = x.f.map(f => f[0]);
      y.f.forEach(([k], i) => {
        if (!keys.includes(k)) keys.splice(i ? keys.indexOf(y.f[i - 1][0]) + 1 : 0, 0, k);
      });
      for (const k of keys) {
        const r = el('tr'),
          th = el('th', k);
        th.scope = 'row';
        r.append(th);
        const pair = [x, y].map(z => z.f.find(f => f[0] === k));
        const [m, n] = pair.map(f => f?.[2]);
        if (
          (m || n) &&
          (!m ||
            !n ||
            !m.endpoint ||
            m.endpoint !== n.endpoint ||
            !m.unit ||
            m.mode === 'no' ||
            n.mode === 'no' ||
            m.unit !== n.unit ||
            ([m.mode, n.mode].includes('within class') && m.cls !== n.cls))
        ) {
          const no = el('span', 'Cannot compare');
          no.className = 'no';
          th.append(no);
        }
        for (const f of pair) r.append(el('td', f?.[1] ?? 'Not listed'));
        body.append(r);
      }
      t.append(head, body);
      $('co').replaceChildren(t);
      document.title = `${x.n} and ${y.n} | etherscreen.net`;
      if (push) history.replaceState(null, '', `?a=${a.value}&b=${b.value}`);
    };
    second(u.get('b'));
    draw();
    a.onchange = () => {
      second(b.value);
      draw(true);
    };
    b.onchange = () => draw(true);
  });
