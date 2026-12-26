// Runs on every page: menus, search, preview cards, table filters, the date, and old # addresses. The pages read without it.
{
  const $ = s => document.querySelector(s),
    $$ = s => document.querySelectorAll(s);
  const MONTHS = 'January February March April May June July August September October November December'.split(' ');
  const now = new Date();
  $('#date').textContent = `${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
  const get = u => (get[u] ??= fetch(u).then(r => r.json()));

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

  /* Menus */
  const closeMenus = () =>
    $$('.m.on').forEach(m => {
      m.classList.remove('on');
      m.firstElementChild.setAttribute('aria-expanded', 'false');
    });
  $$('.m button').forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        const open = b.parentNode.classList.contains('on');
        closeMenus();
        if (!open) {
          b.parentNode.classList.add('on');
          b.setAttribute('aria-expanded', 'true');
          const s = b.nextElementSibling;
          s.style.left = '';
          const over = s.getBoundingClientRect().right - document.documentElement.clientWidth + 6;
          if (over > 0) s.style.left = -over + 'px';
        }
      })
  );
  document.addEventListener('click', e => {
    closeMenus();
    if (!e.target.closest('.find')) hide();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const m = $('.m.on');
    if (m) {
      closeMenus();
      m.firstElementChild.focus();
    }
    if (!results.hidden) {
      hide();
      q.focus();
    }
    card.hidden = true;
  });
  $('#skip').onclick = e => {
    e.preventDefault();
    const h = $('#main h1');
    h.tabIndex = -1;
    h.focus();
  };

  /* Light or dark. Auto follows the reader's device. The choice stays in this browser. */
  const themes = $('.theme'),
    root = document.documentElement;
  const showTheme = () => {
    let t;
    try {
      t = localStorage.theme;
    } catch {
      t = root.dataset.theme;
    }
    if (t !== 'light' && t !== 'dark') t = 'auto';
    if (t === 'auto') delete root.dataset.theme;
    else root.dataset.theme = t;
    themes.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.value === t));
  };
  themes.onclick = e => {
    const t = e.target.value;
    if (!t) return;
    root.dataset.theme = t;
    try {
      localStorage.theme = t;
    } catch {}
    showTheme();
  };
  addEventListener('pageshow', showTheme); // also after the back button
  showTheme();
  themes.hidden = false;

  /* Search. The index loads when the box is first used. */
  const q = $('#q'),
    results = $('#results'),
    hide = () => {
      results.hidden = true;
    };
  const fold = s =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ø/gi, 'o')
      .replace(/[‘’]/g, "'")
      .toLowerCase();
  const near = (a, b, max) => {
    // edit distance, given up once it passes max
    if (Math.abs(a.length - b.length) > max) return false;
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      let low = i;
      for (let j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
        low = Math.min(low, c[j]);
      }
      if (low > max) return false;
      p = c;
    }
    return p[b.length] <= max;
  };
  const score = (r, tokens) => {
    let s = 0;
    for (const t of tokens) {
      const slack = t.length > 7 ? 2 : t.length > 3 ? 1 : 0;
      if (r.name === t) s += 60;
      else if (r.names.some(w => w === t)) s += 40;
      else if (r.names.some(w => w.startsWith(t))) s += 28;
      else if (r.name.includes(t)) s += 20;
      else if (r.more.includes(t)) s += 12;
      else if (r.one.includes(t)) s += 9;
      else if (r.names.some(w => slack && near(t, w, slack))) s += 16;
      else if (r.text.includes(' ' + t)) s += 5;
      else if (slack && t.length > 4 && r.words().some(w => near(t, w, 1))) s += 2;
      else return 0;
    }
    return s;
  };
  let index;
  const load = () =>
    (index ??= get('/js/search.json').then(l =>
      l.map(([url, title, kind, line, more, text]) => {
        const name = fold(title),
          T = ' ' + text;
        let w;
        return {
          url,
          title,
          kind,
          line,
          name,
          names: name.split(/[^a-z0-9]+/),
          one: fold(line),
          more,
          text: T,
          words: () => (w ??= text.split(' '))
        };
      })
    ));
  const find = async () => {
    const asked = q.value.trim(),
      tokens = fold(asked)
        .split(/[^a-z0-9]+/)
        .filter(Boolean);
    if (asked.length < 2 || !tokens.length) return hide();
    const all = await load();
    if (q.value.trim() !== asked) return;
    const hits = all
      .map(r => [score(r, tokens) * (r.kind === 'Timeline' ? 0.5 : 1), r])
      .filter(h => h[0])
      .sort((a, b) => b[0] - a[0])
      .slice(0, 30);
    results.textContent = '';
    const say = document.createElement('p');
    say.className = 'mute';
    say.setAttribute('role', 'status');
    say.textContent = hits.length
      ? `${hits.length === 30 ? 'The first 30' : hits.length} for “${asked}”`
      : `Nothing for “${asked}”. Try a drug, a surname or a year.`;
    results.append(say);
    for (const [, r] of hits) {
      const a = document.createElement('a'),
        b = document.createElement('b'),
        k = document.createElement('i'),
        s = document.createElement('span');
      a.href = r.url;
      b.textContent = r.title;
      k.textContent = r.kind;
      s.textContent = r.line;
      a.append(b, k, s);
      results.append(a);
    }
    results.hidden = false;
  };
  q.onfocus = load;
  q.oninput = find;
  q.parentNode.onkeydown = e => {
    const l = [...results.querySelectorAll('a')],
      i = l.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && l.length) {
      e.preventDefault();
      l[Math.min(i + 1, l.length - 1)].focus();
    } else if (e.key === 'ArrowUp' && i >= 0) {
      e.preventDefault();
      i ? l[i - 1].focus() : q.focus();
    } else if (e.key === 'Enter' && document.activeElement === q && l.length) l[0].click();
  };
  q.parentNode.addEventListener('focusout', e => {
    if (e.relatedTarget && !q.parentNode.contains(e.relatedTarget)) hide();
  });

  /* Preview cards: the one-liner of the entry a link leads to. Mouse and keyboard only, so a tap still just follows the link. */
  const card = document.createElement('div');
  card.className = 'peek';
  card.hidden = true;
  card.setAttribute('aria-hidden', 'true');
  document.body.append(card);
  let timer;
  const peek = a => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const t = (await get('/js/previews.json'))[a.getAttribute('href')];
      if (!t || !a.matches(':hover,:focus-visible')) return;
      card.textContent = t;
      card.hidden = false;
      const r = a.getBoundingClientRect(),
        W = document.documentElement.clientWidth;
      card.style.left = Math.max(6, Math.min(r.left, W - card.offsetWidth - 6)) + scrollX + 'px';
      card.style.top =
        (r.bottom + card.offsetHeight + 10 > innerHeight ? r.top - card.offsetHeight - 6 : r.bottom + 6) +
        scrollY +
        'px';
    }, 250);
  };
  const main = $('#main'),
    unpeek = () => {
      clearTimeout(timer);
      card.hidden = true;
    };
  main.addEventListener('pointerover', e => {
    const a = e.target.closest('a[data-r]');
    if (a && e.pointerType === 'mouse') peek(a);
  });
  main.addEventListener('pointerout', e => {
    if (e.target.closest('a[data-r]')) unpeek();
  });
  main.addEventListener('focusin', e => {
    const a = e.target.closest('a[data-r]');
    a && a.matches(':focus-visible') ? peek(a) : unpeek();
  });

  /* Tables that sort and filter */
  $$('.f[data-filter]').forEach(f => {
    const rows = [...f.parentNode.querySelectorAll('tbody tr')],
      picks = [...f.querySelectorAll('select')],
      none = document.createElement('p');
    none.textContent = 'Nothing matches.';
    none.hidden = true;
    none.setAttribute('role', 'status');
    f.after(none);
    f.hidden = false;
    f.onchange = () => {
      let n = 0;
      for (const r of rows) {
        r.hidden = picks.some(p => p.value && r.cells[p.dataset.col].textContent !== p.value);
        n += !r.hidden;
      }
      none.hidden = n > 0;
    };
  });
  $$('table.sort').forEach(t =>
    t.querySelectorAll('th').forEach((th, i) => {
      const b = document.createElement('button');
      b.textContent = th.textContent;
      th.replaceChildren(b);
      b.onclick = () => {
        const up = th.getAttribute('aria-sort') !== 'ascending',
          val = r => {
            const s = r.cells[i].textContent.trim(),
              n = parseFloat(s.replace(/,/g, ''));
            return Number.isNaN(n) ? s : n;
          };
        t.querySelectorAll('th').forEach(x => x.removeAttribute('aria-sort'));
        th.setAttribute('aria-sort', up ? 'ascending' : 'descending');
        t.tBodies[0].append(
          ...[...t.tBodies[0].rows].sort((x, y) => {
            const a = val(x),
              b = val(y);
            return (
              (typeof a === 'number' && typeof b === 'number'
                ? a - b
                : String(a).localeCompare(String(b), undefined, { numeric: true })) * (up ? 1 : -1)
            );
          })
        );
      };
    })
  );
}
