// The map on the Access page. Shapes come from data/world.js and numbers from data/workforce.js.
// Usage: put accessMap.html() on the page, then call accessMap.start(code) with an optional country to open on.
const accessMap = (() => {
  // Color steps. The break at 5 matters: it is the minimum the World Federation recommends.
  const STEPS = [[1, 'Under 1'], [3, '1 to 3'], [5, '3 to 5'], [10, '5 to 10'], [20, '10 to 20'], [Infinity, '20 or more']];
  const places = Object.entries(WORLD.places).map(([code, [name, shape, dot]]) => ({ code, name, shape, dot, ...WORKFORCE[code] }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const byCode = Object.fromEntries(places.map(p => [p.code, p]));
  const value = p => p.rate ?? p.rate2016;
  const step = p => value(p) === undefined ? 'x' : STEPS.findIndex(s => value(p) < s[0]);
  const known = places.filter(p => value(p) !== undefined);
  const say = n => n.toLocaleString('en-US');

  const details = p => {
    if (value(p) === undefined) return p.others === undefined ? 'The survey has no figure.' : `The survey has no figure for doctors. Nurses and others: ${p.others} per 100,000.`;
    const people = p.rate === undefined ? `${p.rate2016} doctors per 100,000 people, from the 2016 survey.` : `${p.rate} doctors per 100,000 people. That is ${say(p.doctors)} ${p.doctors === 1 ? 'doctor' : 'doctors'} for the whole country${p.survey === undefined ? '' : `, by ${p.from}. The 2024 survey says ${p.survey}, which looks wrong`}.`;
    return people + (p.others === undefined ? '' : ` Nurses and others add ${p.others}.`);
  };

  const html = () => `<div class="map" id="map">
<p class="map-lead">Doctors who give anesthesia, for every 100,000 people. The World Federation says a country needs at least 5. <b>${known.filter(p => value(p) < 5).length} of the ${known.length} places with a figure fall short.</b></p>
<div class="map-tools"><select id="mf" aria-label="Find a country"><option value="">Find a country</option>${places.filter(p => value(p) !== undefined || p.shape).map(p => `<option value="${p.code}">${p.name}</option>`).join('')}</select><span class="map-zoom"><button id="mi" aria-label="Zoom in">+</button><button id="mo" aria-label="Zoom out">&minus;</button><button id="mr">Whole world</button></span></div>
<div class="map-box"><svg id="ms" viewBox="0 0 ${WORLD.width} ${WORLD.height}" role="img" aria-label="World map of doctors who give anesthesia per 100,000 people. The same numbers are in the table below.">
<defs><pattern id="nofig" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H5V5H0z" class="nf"/><path d="M0 0V5" class="nl"/></pattern></defs>
<g id="mg">${places.map(p => p.shape ? `<path data-c="${p.code}" class="k${step(p)}" d="${p.shape}"/>` : '').join('')}${known.filter(p => p.dot).map(p => `<circle data-c="${p.code}" class="k${step(p)}" cx="${p.dot[0]}" cy="${p.dot[1]}" r="3.4"/>`).join('')}</g></svg><div class="map-tip" id="mt" hidden></div></div>
<ul class="map-key">${STEPS.map((s, i) => `<li><i class="k${i}"></i>${s[1]}</li>`).join('')}<li><i class="kx"></i>No figure</li></ul>
<p class="map-out" id="mp" role="status">Point at a country, or tap one.</p>
</div>`;

  const table = () => `<details class="map-table"><summary>Every country in a table</summary><table><thead><tr><th scope="col">Country</th><th scope="col">Doctors per 100,000</th><th scope="col">Nurses and others per 100,000</th></tr></thead><tbody>${places.filter(p => value(p) !== undefined || p.others !== undefined).map(p => `<tr><td>${p.name}</td><td>${value(p) === undefined ? 'No figure' : value(p) + (p.rate === undefined ? ' (2016)' : p.survey === undefined ? '' : ` (survey: ${p.survey})`)}</td><td>${p.others ?? 'Not reported'}</td></tr>`).join('')}</tbody></table></details>`;

  const start = first => {
    const $ = id => document.getElementById(id);
    const svg = $('ms'), tip = $('mt'), W = WORLD.width, H = WORLD.height, MAX = 12;
    let zoom = 1, x = 0, y = 0, picked = null;

    const draw = () => {
      const w = W / zoom, h = H / zoom;
      x = Math.min(Math.max(x, 0), W - w); y = Math.min(Math.max(y, 0), H - h);
      svg.setAttribute('viewBox', `${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`);
      svg.classList.toggle('zoomed', zoom > 1);
      // Dots keep their size on screen, and grow a little on small screens so a thumb can find them.
      const r = 3.4 / zoom * Math.max(1, Math.min(2, 700 / (svg.clientWidth || 700)));
      svg.querySelectorAll('circle').forEach(c => c.setAttribute('r', r.toFixed(2)));
      $('mo').disabled = $('mr').disabled = zoom === 1; $('mi').disabled = zoom >= MAX;
    };
    const zoomTo = (z, cx = x + W / zoom / 2, cy = y + H / zoom / 2) => {
      z = Math.min(Math.max(z, 1), MAX);
      x = cx - (cx - x) * zoom / z; y = cy - (cy - y) * zoom / z; zoom = z; draw();
    };
    const at = e => { const b = svg.getBoundingClientRect(); return [x + (e.clientX - b.left) / b.width * W / zoom, y + (e.clientY - b.top) / b.height * H / zoom]; };

    const mark = (cls, code) => {
      svg.querySelectorAll('.' + cls).forEach(n => n.classList.remove(cls));
      if (!code) return;
      svg.querySelectorAll(`[data-c="${code}"]`).forEach(n => { n.classList.add(cls); if (n.tagName === 'path') { const f = svg.querySelector('circle'); f ? f.before(n) : n.parentNode.append(n); } });
    };
    const pick = code => {
      picked = code; mark('picked', code); $('mf').value = code || '';
      const out = $('mp'); out.textContent = '';
      if (!code) { out.textContent = 'Point at a country, or tap one.'; return; }
      const b = document.createElement('b'); b.textContent = byCode[code].name;
      out.append(b, ' ' + details(byCode[code]));
    };
    const goTo = code => {
      const p = byCode[code], el = svg.querySelector(`path[data-c="${code}"]`);
      let b = el && el.getBBox();
      if (p.dot || !b) b = { x: (p.dot || [0])[0] - 25, y: (p.dot || [0, 0])[1] - 12, width: 50, height: 24 };
      zoom = Math.min(Math.max(Math.min(W / b.width, H / b.height) * .35, 1), 9);
      x = b.x + b.width / 2 - W / zoom / 2; y = b.y + b.height / 2 - H / zoom / 2; draw();
    };

    const showTip = e => {
      const code = e.target.dataset && e.target.dataset.c;
      mark('over', code);
      tip.hidden = !code; if (!code) return;
      const p = byCode[code], box = svg.parentNode.getBoundingClientRect();
      tip.textContent = '';
      const b = document.createElement('b'); b.textContent = p.name;
      tip.append(b, value(p) === undefined ? 'No figure' : `${value(p)} per 100,000`);
      const left = e.clientX - box.left, top = e.clientY - box.top;
      tip.style.left = Math.min(Math.max(left - tip.offsetWidth / 2, 4), box.width - tip.offsetWidth - 4) + 'px';
      tip.style.top = (top > tip.offsetHeight + 18 ? top - tip.offsetHeight - 12 : top + 20) + 'px';
    };

    // One finger or the mouse drags once zoomed in. Two fingers pinch.
    const down = new Map(); let moved = 0, gap = 0;
    svg.onpointerdown = e => { if (e.pointerType === 'mouse' && e.button) return; down.set(e.pointerId, [e.clientX, e.clientY]); moved = down.size > 1 ? 99 : 0; gap = 0; };
    svg.onpointermove = e => {
      const last = down.get(e.pointerId);
      if (!last) { if (e.pointerType === 'mouse') showTip(e); return; }
      const dx = e.clientX - last[0], dy = e.clientY - last[1], box = svg.getBoundingClientRect();
      moved += Math.abs(dx) + Math.abs(dy); down.set(e.pointerId, [e.clientX, e.clientY]);
      if (down.size === 2) {
        const [a, b] = [...down.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (gap) zoomTo(zoom * g / gap, ...at({ clientX: (a[0] + b[0]) / 2, clientY: (a[1] + b[1]) / 2 }));
        gap = g;
      } else if (zoom > 1 && moved > 4) {
        if (!svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
        tip.hidden = true; x -= dx / box.width * W / zoom; y -= dy / box.height * H / zoom; draw();
      }
    };
    const up = e => { down.delete(e.pointerId); gap = 0; };
    svg.onpointerup = svg.onpointercancel = up;
    svg.onpointerleave = e => { if (e.pointerType === 'mouse') { tip.hidden = true; mark('over'); } };
    svg.onclick = e => { if (moved > 6) return; const c = e.target.dataset.c; pick(c && c !== picked ? c : null); };
    svg.ondblclick = e => { e.preventDefault(); zoomTo(zoom * 2, ...at(e)); };
    // A pinch on a trackpad arrives as a wheel with ctrl held. A plain wheel is left alone so the page still scrolls.
    svg.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoomTo(zoom * Math.exp(-e.deltaY / 120), ...at(e)); }, { passive: false });
    $('mi').onclick = () => zoomTo(zoom * 1.8);
    $('mo').onclick = () => zoomTo(zoom / 1.8);
    $('mr').onclick = () => { zoom = 1; draw(); pick(null); };
    $('mf').onchange = e => { const c = e.target.value; if (c) { goTo(c); pick(c); } else { zoom = 1; draw(); pick(null); } };

    draw();
    if (first && byCode[first]) { goTo(first); pick(first); }
  };

  return { html, table, start, places, value, details, byCode };
})();
