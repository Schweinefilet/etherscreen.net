// The world map on the Access page. The outlines and the numbers arrive in one file, js/world.json, which only this page loads.
// /access/?c=ken opens the map on Kenya, and any other country works the same way.
fetch('/js/world.json')
  .then(r => r.json())
  .then(WORLD => {
    const $ = id => document.getElementById(id),
      NS = 'http://www.w3.org/2000/svg';
    const places = Object.entries(WORLD.places)
        .map(([code, p]) => ({ code, ...p }))
        .sort((a, b) => a.name.localeCompare(b.name)),
      byCode = Object.fromEntries(places.map(p => [p.code, p]));
    const doctors = p => p.rate ?? p.rate2016,
      say = n => n.toLocaleString('en-US'),
      round = n => +n.toFixed(2);
    // Each view: the number, the color steps, the lead line. In the first two the break at 5 matters: it is the minimum the World Federation recommends.
    const RATES = [
      [1, 'Under 1'],
      [3, '1 to 3'],
      [5, '3 to 5'],
      [10, '5 to 10'],
      [20, '10 to 20'],
      [Infinity, '20 or more']
    ];
    const VIEWS = {
      doctors: {
        value: doctors,
        steps: RATES,
        brief: v => `${v} per 100,000`,
        lead: 'Doctors who give anesthesia, for every 100,000 people. The World Federation says a country needs at least 5.',
        tally: l => `${l.filter(v => v < 5).length} of the ${l.length} places with a figure fall short.`
      },
      everyone: {
        value: p => (doctors(p) === undefined ? undefined : round(doctors(p) + (p.others ?? 0))),
        steps: RATES,
        brief: v => `${v} per 100,000`,
        lead: 'Everyone who gives anesthesia, doctors, nurses and others together, for every 100,000 people.',
        tally: l => `${l.filter(v => v < 5).length} of ${l.length} places are under 5.`
      },
      change: {
        value: p => p.change,
        steps: [
          [0.5, 'Less than half'],
          [0.8, 'Down more than 20% to 50%'],
          [1, 'Down 20% or less'],
          [1.25, 'Up less than 25%'],
          [2, 'Up 25% to under 100%'],
          [Infinity, 'Double or more']
        ],
        brief: v => (v === 1 ? 'No change' : `${v > 1 ? 'Up' : 'Down'} ${+Math.abs((v - 1) * 100).toFixed(1)}%`),
        lead: 'Doctors who give anesthesia per 100,000 people in the 2016 and 2024 surveys.',
        tally: l => `${l.filter(v => v > 1).length} of ${l.length} places with both figures had a higher rate in the 2024 survey.`
      }
    };
    // The HTML and the map data may have been cached at different times.
    if (!places.some(p => p.change !== undefined)) $('mw').querySelector('option[value="change"]')?.remove();
    let view = VIEWS.doctors;
    const step = p => {
      const v = view.value(p);
      return v === undefined ? 'x' : view.steps.findIndex(s => v < s[0]);
    };
    const brief = p => {
      const v = view.value(p);
      return v === undefined ? 'No figure' : view.brief(v);
    };
    const details = p => {
      if (view === VIEWS.change) {
        if (p.change === undefined) return 'No comparison available.';
        return (
          `2016 survey: ${p.rate2016} per 100,000. 2024 survey: ${p.survey ?? p.rate} per 100,000. ${brief(p)}.` +
          (p.from ? ` The Doctors view uses ${p.from}.` : '')
        );
      }
      if (doctors(p) === undefined)
        return p.others === undefined
          ? 'The survey has no figure.'
          : `The survey has no figure for doctors. Nurses and others: ${p.others} per 100,000.`;
      return (
        (p.rate === undefined
          ? `${p.rate2016} doctors per 100,000 people, from the 2016 survey.`
          : `${p.rate} doctors per 100,000 people${p.doctors ? `, ${say(p.doctors)} in all` : ''}${p.survey === undefined ? '' : `, by ${p.from}. The 2024 survey says ${p.survey}`}.`) +
        (p.others === undefined ? '' : ` Nurses and others add ${p.others}.`) +
        (p.rate !== undefined && p.rate2016 ? ` In 2016 it was ${p.rate2016}.` : '')
      );
    };
    $('ms').innerHTML =
      `<defs><pattern id="nofig" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H5V5H0z" class="nf"/><path d="M0 0V5" class="nl"/></pattern></defs><g>${places.map(p => (p.shape ? `<path data-c="${p.code}" d="${p.shape}"/>` : '')).join('')}${places
        .filter(p => p.dot && doctors(p) !== undefined)
        .map(p => `<circle data-c="${p.code}" cx="${p.dot[0]}" cy="${p.dot[1]}" r="3.4"/>`)
        .join('')}</g>`;
    for (const p of places) if (doctors(p) !== undefined || p.shape) $('mf').append(new Option(p.name, p.code));
    const paint = () => {
      for (const n of $('ms').querySelectorAll('[data-c]')) n.setAttribute('class', 'k' + step(byCode[n.dataset.c]));
      const l = places.map(p => view.value(p)).filter(v => v !== undefined),
        lead = document.querySelector('.map-lead'),
        b = document.createElement('b');
      b.textContent = view.tally(l);
      lead.replaceChildren(view.lead + ' ', b);
      $('mk').innerHTML =
        view.steps.map((s, i) => `<li><i class="k${i}"></i>${s[1]}</li>`).join('') +
        '<li><i class="kx"></i>No figure</li>';
    };
    const svg = $('ms'),
      tip = $('mt'),
      W = WORLD.width,
      H = WORLD.height,
      MAX = 12;
    let zoom = 1,
      x = 0,
      y = 0,
      picked = null;

    const draw = () => {
      const w = W / zoom,
        h = H / zoom;
      x = Math.min(Math.max(x, 0), W - w);
      y = Math.min(Math.max(y, 0), H - h);
      svg.setAttribute('viewBox', `${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`);
      svg.classList.toggle('zoomed', zoom > 1);
      // Dots keep their size on screen, and grow a little on small screens so a thumb can find them.
      const r = (3.4 / zoom) * Math.max(1, Math.min(2, 700 / (svg.clientWidth || 700)));
      svg.querySelectorAll('circle').forEach(c => c.setAttribute('r', r.toFixed(2)));
      $('mo').disabled = $('mr').disabled = zoom === 1;
      $('mi').disabled = zoom >= MAX;
    };
    const zoomTo = (z, cx = x + W / zoom / 2, cy = y + H / zoom / 2) => {
      z = Math.min(Math.max(z, 1), MAX);
      x = cx - ((cx - x) * zoom) / z;
      y = cy - ((cy - y) * zoom) / z;
      zoom = z;
      draw();
    };
    const at = e => {
      const b = svg.getBoundingClientRect();
      return [x + (((e.clientX - b.left) / b.width) * W) / zoom, y + (((e.clientY - b.top) / b.height) * H) / zoom];
    };

    const mark = (cls, code) => {
      svg.querySelectorAll('.' + cls).forEach(n => n.classList.remove(cls));
      if (!code) return;
      svg.querySelectorAll(`[data-c="${code}"]`).forEach(n => {
        n.classList.add(cls);
        if (n.tagName === 'path') {
          const f = svg.querySelector('circle');
          f ? f.before(n) : n.parentNode.append(n);
        }
      });
    };
    const pick = code => {
      picked = code;
      mark('picked', code);
      $('mf').value = code || '';
      const out = $('mp');
      out.textContent = '';
      if (!code) {
        out.textContent = 'Point at a country, or tap one.';
        return;
      }
      const b = document.createElement('b');
      b.textContent = byCode[code].name;
      out.append(b, ' ' + details(byCode[code]));
      if (byCode[code].id) {
        const l = document.createElement('a');
        l.href = `/countries/${byCode[code].id}/`;
        l.textContent = 'Open its page';
        out.append(' ', l, '.');
      }
    };
    const goTo = code => {
      const p = byCode[code],
        el = svg.querySelector(`path[data-c="${code}"]`);
      let b = el && el.getBBox();
      if (p.dot || !b) b = { x: (p.dot || [0])[0] - 25, y: (p.dot || [0, 0])[1] - 12, width: 50, height: 24 };
      zoom = Math.min(Math.max(Math.min(W / b.width, H / b.height) * 0.35, 1), 9);
      x = b.x + b.width / 2 - W / zoom / 2;
      y = b.y + b.height / 2 - H / zoom / 2;
      draw();
    };

    const showTip = e => {
      const code = e.target.dataset && e.target.dataset.c;
      mark('over', code);
      tip.hidden = !code;
      if (!code) return;
      const p = byCode[code],
        box = svg.parentNode.getBoundingClientRect();
      tip.textContent = '';
      const b = document.createElement('b');
      b.textContent = p.name;
      tip.append(b, brief(p));
      const left = e.clientX - box.left,
        top = e.clientY - box.top;
      tip.style.left = Math.min(Math.max(left - tip.offsetWidth / 2, 4), box.width - tip.offsetWidth - 4) + 'px';
      tip.style.top = (top > tip.offsetHeight + 18 ? top - tip.offsetHeight - 12 : top + 20) + 'px';
    };

    // One finger or the mouse drags once zoomed in. Two fingers pinch.
    const down = new Map();
    let moved = 0,
      gap = 0;
    svg.onpointerdown = e => {
      if (e.pointerType === 'mouse' && e.button) return;
      down.set(e.pointerId, [e.clientX, e.clientY]);
      moved = down.size > 1 ? 99 : 0;
      gap = 0;
    };
    svg.onpointermove = e => {
      const last = down.get(e.pointerId);
      if (!last) {
        if (e.pointerType === 'mouse') showTip(e);
        return;
      }
      const dx = e.clientX - last[0],
        dy = e.clientY - last[1],
        box = svg.getBoundingClientRect();
      moved += Math.abs(dx) + Math.abs(dy);
      down.set(e.pointerId, [e.clientX, e.clientY]);
      if (down.size === 2) {
        const [a, b] = [...down.values()],
          g = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (gap) zoomTo((zoom * g) / gap, ...at({ clientX: (a[0] + b[0]) / 2, clientY: (a[1] + b[1]) / 2 }));
        gap = g;
      } else if (zoom > 1 && moved > 4) {
        if (!svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
        tip.hidden = true;
        x -= ((dx / box.width) * W) / zoom;
        y -= ((dy / box.height) * H) / zoom;
        draw();
      }
    };
    const up = e => {
      down.delete(e.pointerId);
      gap = 0;
    };
    svg.onpointerup = svg.onpointercancel = up;
    svg.onpointerleave = e => {
      if (e.pointerType === 'mouse') {
        tip.hidden = true;
        mark('over');
      }
    };
    svg.onclick = e => {
      if (moved > 6) return;
      const c = e.target.dataset.c;
      pick(c && c !== picked ? c : null);
    };
    svg.ondblclick = e => {
      e.preventDefault();
      zoomTo(zoom * 2, ...at(e));
    };
    // A pinch on a trackpad arrives as a wheel with ctrl held. A plain wheel is left alone so the page still scrolls.
    svg.addEventListener(
      'wheel',
      e => {
        if (!e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        zoomTo(zoom * Math.exp(-e.deltaY / 120), ...at(e));
      },
      { passive: false }
    );
    $('mi').onclick = () => zoomTo(zoom * 1.8);
    $('mo').onclick = () => zoomTo(zoom / 1.8);
    $('mr').onclick = () => {
      zoom = 1;
      draw();
      pick(null);
    };
    $('mf').onchange = e => {
      const c = e.target.value;
      if (c) {
        goTo(c);
        pick(c);
      } else {
        zoom = 1;
        draw();
        pick(null);
      }
    };
    $('mw').onchange = e => {
      view = VIEWS[e.target.value];
      paint();
      if (picked) pick(picked);
    };
    const open = () => {
      const c = (new URLSearchParams(location.search).get('c') ?? '').toUpperCase();
      if (byCode[c]) {
        goTo(c);
        pick(c);
      }
    };
    paint();
    draw();
    open();
  });
