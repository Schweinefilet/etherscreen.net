// Searches the full text of old books and journals at archive.org.
//   node tools/fulltext.mjs '"ether screen"' 1890 1925
// Then read the hit with: node tools/read.mjs https://archive.org/stream/ID/ID_djvu.txt "phrase"
const [q, from = '1500', to = '1929', n = '15'] = process.argv.slice(2);
const u = new URL('https://archive.org/services/search/beta/page_production/');
for (const [k, v] of Object.entries({
  service_backend: 'fts',
  user_query: q,
  hits_per_page: n,
  filter_map: JSON.stringify({ year: { [from]: 'gte', [to]: 'lte' } })
}))
  u.searchParams.set(k, v);
const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; source-checker/1.0)' } });
const hits = (await r.json()).response?.body?.hits?.hits ?? [];
if (!hits.length) console.log('Nothing.');
for (const h of hits)
  console.log(
    `${h.fields.identifier} | ${(h.fields.date ?? '').slice(0, 4)} | ${(h.fields.title ?? '').slice(0, 80)}\n    ${(
      h.highlight?.text ?? []
    )
      .join(' ')
      .replace(/\{\{\{|\}\}\}/g, '')
      .replace(/\s+/g, ' ')
      .slice(0, 330)}`
  );
