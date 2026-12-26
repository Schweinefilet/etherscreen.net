// The small pieces that every page is made of. Nothing here knows about the data.
export const MONTHS = 'January February March April May June July August September October November December'.split(
  ' '
);

export const esc = s =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Joins pieces of markup and leaves out the ones that are missing, so a page can be written one piece to a line
export const html = (...parts) =>
  parts
    .flat(Infinity)
    .filter(p => p !== undefined && p !== null && p !== false)
    .join('');

// A box with a heading. page() is the first box of a page, whose heading is the title.
export const box = (title, inner, cls = '', id = '') =>
  html(
    `<section class="box${cls && ' ' + cls}"${id ? ` id="${id}"` : ''}>`,
    `<h2>${title}</h2>`,
    `<div class="in">${inner}</div>`,
    '</section>'
  );
export const page = (title, inner) =>
  html('<section class="box">', `<h1 tabindex="-1">${title}</h1>`, `<div class="in">${inner}</div>`, '</section>');

// "stack" turns the rows into cards on a phone, with each heading beside its value. "rows" makes them two or three short lines instead.
// "sort" lets a click on a heading sort, and "by" names the heading that the rows are in order of.
export const table = (heads, rows, cls = 'stack', repeatLabels = true, by = '') =>
  html(
    `<table class="${cls}">`,
    `<thead><tr>${heads.map(h => `<th scope="col"${h === by ? ' aria-sort="ascending"' : ''}>${h}</th>`).join('')}</tr></thead>`,
    '<tbody>',
    rows.map(r =>
      html(
        '<tr>',
        r.map((c, i) => `<td${repeatLabels ? ` data-l="${heads[i]}"` : ''}>${c ?? ''}</td>`),
        '</tr>'
      )
    ),
    '</tbody></table>'
  );

export const bars = (rows, max = Math.max(...rows.map(r => r[1]))) =>
  html(
    rows.map(([name, v, color]) =>
      html(
        '<div class="row">',
        `<span>${name}</span>`,
        `<div><i style="width:${((v / max) * 100).toFixed(1)}%${color ? `;background:${color}` : ''}"></i></div>`,
        `<b>${v}</b>`,
        '</div>'
      )
    )
  );

// Names and values, as in a Facts box. A row with no value is left out.
export const dl = rows =>
  html(
    '<dl>',
    rows.filter(r => r[1] !== undefined && r[1] !== '').map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`),
    '</dl>'
  );

// The first rows of a long list, and the rest behind a line that says how many there are
export const folded = (list, wrap, n = 8) =>
  wrap(list.slice(0, n)) +
  (list.length > n ? `<details><summary>${list.length - n} more</summary>${wrap(list.slice(n))}</details>` : '');

// "1846-10-16" as October 16, 1846. A year or a month alone stays as short as it is.
export const when = on => {
  const [y, m, d] = on.split('-').map(Number);
  return d ? `${MONTHS[m - 1]} ${d}, ${y}` : m ? `${MONTHS[m - 1]} ${y}` : String(y);
};

// A row of links to places further down the page
export const jump = (label, links) =>
  html(
    `<p class="jump" role="navigation" aria-label="${label}">`,
    links.map(([id, words]) => `<a href="#${id}">${words}</a>`),
    '</p>'
  );

export const options = list => html(list.map(([value, text]) => `<option value="${esc(value)}">${text}</option>`));
